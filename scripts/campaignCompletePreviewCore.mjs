import fs from 'node:fs/promises';
import path from 'node:path';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {fileURLToPath} from 'node:url';
import {createRequire} from 'node:module';
import vm from 'node:vm';
import {transform, build} from 'esbuild';
import {init, parse} from 'es-module-lexer';

export const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
export const OUT = '.local/campaignCompletePreview';
export const RESERVE_BYTES = 1610612736;
export const BUILD_HEADROOM_BYTES = 67108864;
export const SOURCE_MIN_FREE_BYTES = 104857600;
export const SOURCE_METADATA_BUDGET_BYTES = 16777216;
export const BASE_PROPOSAL = {path: '.local/palaceEndingRegistration/source-v4/proposal.json', sha256: '429f6549e17dca808184100c7faaa38089b0dc09f69e46549bb13aa8cd3c58c0'};
export const MEDIA_MANIFEST = {path: '.local/palaceEndingNativeHostComposition/manifest-v5.json', sha256: '5af37b820907aedc1b8d3b6886dc081e7c6c84cf1ee4290205ae429bae44f3cb'};
export const ENGINE = {path: 'node_modules/phaser/dist/phaser.min.js', sha256: 'e92ddef111ba42e92d316979c732311757093688ea1810591cb7aa2858eba7a7'};
export const PROTECTED_FILES = [
  'src/services/playMode.js', 'src/store/demoGuard.js',
  'src/services/storage/indexedDBAdapter.js', 'src/data/opening/learning.js',
  'src/data/oasis/palaceEndingCommands.js', 'src/data/oasis/palaceScholarReadiness.js',
  'src/data/oasis/coastalPlayerIntegrationScene.js',
];
export const ENTRY_ROOTS = [
  'src/components/Opening/OpeningWorld.jsx', 'src/store/store.js', 'src/services/playMode.js',
  'src/services/ownerDemo.js', 'src/hooks/useAccessibilitySync.js',
  'src/components/UI/AudioUnlockOverlay.jsx', 'src/styles/variables.css',
];
export const ENV = {DEV: false, PROD: true, MODE: 'private-campaign-preview', BASE_URL: '/', VITE_POSTHOG_KEY: '', VITE_API_URL: ''};
export const sha = bytes => createHash('sha256').update(bytes).digest('hex');
export const stable = value => JSON.stringify(value, null, 2) + '\n';
const require = createRequire(import.meta.url);

export function relative(value) {
  assert.equal(typeof value, 'string');
  const normalized = path.posix.normalize(value);
  assert.equal(normalized, value, 'Paths must already be normalized');
  assert(!path.isAbsolute(value) && value !== '..' && !value.startsWith('../') && !value.includes('\\') && !value.includes('\0'), 'Path must be repository-relative');
  return value;
}
export function physical(value) {
  const absolute = path.resolve(ROOT, value);
  assert(absolute.startsWith(ROOT + path.sep), 'Input must remain inside the repository');
  return absolute;
}
export async function read(value) {
  const absolute = physical(value);
  const stat = await fs.lstat(absolute);
  assert(stat.isFile() && !stat.isSymbolicLink(), 'Input must be an ordinary file: ' + value);
  assert.equal(await fs.realpath(absolute), absolute, 'Input parents cannot be symlinks');
  return fs.readFile(absolute);
}
export async function pin(value) {
  const bytes = await read(value.path);
  assert.equal(sha(bytes), value.sha256, 'Pinned input changed: ' + value.path);
  if (value.bytes !== undefined) assert.equal(bytes.length, value.bytes, 'Pinned byte count changed: ' + value.path);
  return bytes;
}
export async function ref(value) {
  const bytes = await read(value);
  return {path: path.relative(ROOT, physical(value)), sha256: sha(bytes), bytes: bytes.length};
}
export async function writeNew(value, contents) {
  relative(value);
  assert(value.startsWith(OUT + '/'), 'Private generated output must remain in the owned directory');
  const bytes = typeof contents === 'string' || Buffer.isBuffer(contents) ? contents : stable(contents);
  await fs.mkdir(path.dirname(physical(value)), {recursive: true});
  await fs.writeFile(physical(value), bytes, {flag: 'wx'});
  return ref(value);
}
export async function freeBytes() {
  const stat = await fs.statfs(ROOT);
  return stat.bavail * stat.bsize;
}
export async function requireCapacity(additionalBytes = 0) {
  const free = await freeBytes();
  assert(free - additionalBytes >= RESERVE_BYTES, 'The private build must retain 1.5 GiB free');
  return free;
}
export async function requireSourceMetadataCapacity(exactBytes) {
  assert(Number.isSafeInteger(exactBytes) && exactBytes >= 0 && exactBytes <= SOURCE_METADATA_BUDGET_BYTES, 'Source metadata output is bounded to16MiB');
  const free = await freeBytes();
  assert(free >= SOURCE_MIN_FREE_BYTES + exactBytes, 'Source metadata requires100MiB free plus its exact small output bytes');
  return free;
}
export function previewOrigins(origin = 'http://127.0.0.1:3247') {
  const url = new URL(origin);
  assert(url.protocol === 'http:' && ['127.0.0.1', 'localhost'].includes(url.hostname));
  assert(url.port && !['3001', '3197', '3203'].includes(url.port), 'Existing owner and accepted origins cannot host this preview');
  assert(url.pathname === '/' && !url.search && !url.hash && !url.username && !url.password);
  return ['http://127.0.0.1:' + url.port, 'http://localhost:' + url.port];
}
export function parseOptions(args) {
  const result = {overlays: [], origin: 'http://127.0.0.1:3247'};
  for (let i = 0; i < args.length; i += 2) {
    assert(i + 1 < args.length, 'Each option requires a value');
    if (args[i] === '--overlay') result.overlays.push(args[i + 1]);
    else if (args[i] === '--origin') result.origin = args[i + 1];
    else throw Error('Unknown option: ' + args[i]);
  }
  return result;
}
export async function loadContext(overlayPaths = []) {
  const proposal = JSON.parse(await pin(BASE_PROPOSAL));
  const declaration = JSON.parse(await pin(MEDIA_MANIFEST));
  assert.equal(proposal.files.length, 82);
  const source = new Map();
  for (const row of proposal.files) {
    relative(row.file);
    assert(!source.has(row.file), 'Duplicate logical source');
    const candidate = await ref(row.candidate);
    assert.equal(candidate.sha256, row.afterSHA256, 'Registered source changed: ' + row.file);
    source.set(row.file, {...candidate, file: row.file, registered: true});
  }
  const resolve = async file => {
    relative(file);
    for (const suffix of ['', '.js', '.jsx', '.json', '.css', '/index.js', '/index.jsx']) {
      const logical = file + suffix;
      if (source.has(logical)) return source.get(logical);
      try { return {...await ref(logical), file: logical, registered: false}; }
      catch (error) { if (error.code !== 'ENOENT' && error.code !== 'ENOTDIR') throw error; }
    }
    throw Error('Missing ordinary source dependency: ' + file);
  };
  const protectedRows = {};
  for (const file of PROTECTED_FILES) protectedRows[file] = await resolve(file);
  const media = new Map();
  const addMedia = async (file, row, from) => {
    relative(file);
    assert(!file.startsWith('public/') && !/^(?:sw\.js|service-worker\.js|index\.html|bootstrap\.js)$/.test(file));
    const actual = await ref(row.path || row.candidate);
    assert.equal(actual.sha256, row.sha256, 'Media source changed: ' + file);
    if (row.bytes !== undefined) assert.equal(actual.bytes, row.bytes);
    const old = media.get(file);
    if (old) assert.equal(old.sha256, actual.sha256, 'Conflicting private media: ' + file);
    else media.set(file, {...actual, file, from});
  };
  for (const row of declaration.originalMediaPins) await addMedia(row.file, {...row, path: declaration.originalMediaSourceRoot + '/public/' + row.file}, 'original-finite-media');
  const receipts = [];
  for (const receipt of declaration.predecessorMedia.concat([declaration.endingMedia])) {
    const packet = JSON.parse(await pin(receipt));
    receipts.push(receipt);
    assert(Array.isArray(packet.rows));
    for (const row of packet.rows) {
      assert(row.destination.startsWith('public/'));
      await addMedia(row.destination.slice(7), row, receipt.path);
    }
  }
  const originalMediaBytes = [...media.values()].reduce((sum, row) => sum + row.bytes, 0);
  assert.equal(media.size, 5400);
  const overlays = [];
  for (const file of overlayPaths) {
    const overlayRef = await ref(file);
    const overlay = JSON.parse(await pin(overlayRef));
    assert.equal(overlay.schemaVersion, 1);
    assert.equal(overlay.baseProposalSHA256, BASE_PROPOSAL.sha256);
    assert.equal(typeof overlay.label, 'string');
    assert(Array.isArray(overlay.files) && Array.isArray(overlay.media));
    const seen = new Set();
    for (const row of overlay.files) {
      relative(row.file);
      assert(row.file.startsWith('src/') && !seen.has(row.file));
      seen.add(row.file);
      let previous;
      try { previous = await resolve(row.file); }
      catch (error) { if (!error.message.startsWith('Missing ordinary source dependency:')) throw error; }
      assert.equal(row.beforeSHA256 ?? null, previous?.sha256 ?? null, 'Overlay predecessor changed: ' + row.file);
      const actual = await ref(row.candidate);
      assert.equal(actual.sha256, row.afterSHA256);
      if (protectedRows[row.file]) assert.equal(actual.sha256, protectedRows[row.file].sha256, 'Normal gate/storage bytes cannot change');
      source.set(row.file, {...actual, file: row.file, registered: true, overlay: overlay.label});
    }
    for (const row of overlay.media) await addMedia(row.destination, row, overlay.label);
    overlays.push({...overlayRef, label: overlay.label, sourceRows: overlay.files.length, mediaRows: overlay.media.length});
  }
  const fontFiles = (await fs.readdir(physical('public/assets/fonts'))).filter(file => /\.(?:ttf|otf|woff2?)$/.test(file)).sort();
  for (const file of fontFiles) {
    const actual = await ref('public/assets/fonts/' + file);
    await addMedia('assets/fonts/' + file, actual, 'existing-local-font');
  }
  const ownerRows = [];
  for (const [file, hash] of Object.entries(proposal.ownerMixedFilePins)) {
    const actual = await ref(file);
    assert.equal(actual.sha256, hash, 'Owner file changed: ' + file);
    ownerRows.push(actual);
  }
  await pin(ENGINE);
  return {source, resolve, media, addMedia, overlays, protectedRows, ownerRows, receipts, originalMediaBytes, baseRows: proposal.files.length};
}

export function loaderFor(file) {
  if (file.endsWith('.module.css')) return 'local-css';
  return ({'.jsx': 'jsx', '.js': 'js', '.mjs': 'js', '.json': 'json', '.css': 'css'})[path.extname(file)] || 'file';
}
export function relativeDependency(file, specifier) {
  if (specifier.startsWith('/src/')) return specifier.slice(1);
  if (!specifier.startsWith('.')) return null;
  const logical = path.posix.normalize(path.posix.join(path.posix.dirname(file), specifier));
  relative(logical);
  assert(logical.startsWith('src/') || logical.startsWith('experiments/five/'), 'Ordinary source imports must stay within existing game sources');
  return logical;
}
export async function sourceClosure(context, roots = ENTRY_ROOTS) {
  await init;
  const rows = new Map(), packages = new Set(), edges = [];
  const pending = [...roots];
  while (pending.length) {
    const row = await context.resolve(pending.shift());
    if (rows.has(row.file)) continue;
    assert(row.file.startsWith('src/') || row.file.startsWith('experiments/five/'));
    const bytes = await pin(row), code = bytes.toString(), loader = loaderFor(row.file);
    assert(!/\bnavigator\s*\.\s*serviceWorker\s*\.\s*register\s*\(/.test(code), 'Preview closure cannot register a service worker');
    assert(!/(?:^|\/)main\.jsx$|(?:swRegistration|nativeOfflineIntegrationInstaller|nativeInstaller)/i.test(row.file), 'Production/native entry cannot enter the preview closure');
    rows.set(row.file, row);
    if (!['js', 'jsx', 'json', 'css', 'local-css'].includes(loader)) continue;
    const parsed = await transform(code, {loader, jsx: 'automatic', sourcefile: row.file, target: 'firefox128'});
    const imports = loader === 'css' || loader === 'local-css'
      ? [...code.matchAll(/@import\s+(?:url\(\s*)?['"]([^'"]+)['"]/g)].map(match => ({n: match[1]}))
      : parse(parsed.code, row.file)[0];
    for (const item of imports) {
      if (item.d === -2) continue;
      assert(item.n !== undefined, 'Computed source imports require a declared pinned closure: ' + row.file);
      const dependency = relativeDependency(row.file, item.n);
      edges.push({from: row.file, specifier: item.n, ...(dependency ? {logical: dependency} : {package: true})});
      if (dependency) pending.push(dependency);
      else {
        assert(!/^(?:https?:|data:|node:)/.test(item.n), 'Unexpected external source dependency');
        require.resolve(item.n);
        packages.add(item.n);
      }
    }
  }
  return {rows: [...rows.values()].sort((a, b) => a.file.localeCompare(b.file)), edges, packages: [...packages].sort(), parsedModules: rows.size};
}

export function sourcePlugin(context, loaded = new Map(), {externalPackages = false} = {}) {
  return {name: 'ordinary-private-campaign-source', setup(build) {
    build.onResolve({filter: /^phaser$/}, () => externalPackages ? {path: 'phaser', external: true} : {path: physical(ENGINE.path)});
    build.onResolve({filter: /^\/src\//}, async args => ({path: (await context.resolve(args.path.slice(1))).file, namespace: 'campaign-preview-source'}));
    build.onResolve({filter: /.*/, namespace: 'campaign-preview-source'}, async args => {
      const logical = relativeDependency(args.importer, args.path);
      if (logical) return {path: (await context.resolve(logical)).file, namespace: 'campaign-preview-source'};
      if (args.path.startsWith('/') && args.kind === 'url-token') return {path: args.path, external: true};
      if (externalPackages) return {path: args.path, external: true};
      if (args.path === 'phaser') return {path: physical(ENGINE.path)};
      return build.resolve(args.path, {resolveDir: ROOT, kind: args.kind});
    });
    build.onLoad({filter: /.*/, namespace: 'campaign-preview-source'}, async args => {
      const row = await context.resolve(args.path);
      const bytes = await pin(row);
      loaded.set(row.file, row);
      return {contents: bytes, loader: loaderFor(row.file), resolveDir: ROOT};
    });
  }};
}

export async function inspectOrdinaryMedia(context, closure) {
  const loaded = new Map();
  const result = await build({
    absWorkingDir: ROOT,
    stdin: {contents: "export {OPENING_PLACEMENTS} from '/src/data/opening/placements.js';\nexport {nativePeopleAtlasInfo} from '/src/data/oasis/nativePeopleAtlas.js';", sourcefile: 'bounded-ordinary-media-references.js', resolveDir: ROOT, loader: 'js'},
    bundle: true, write: false, platform: 'node', format: 'cjs', target: 'node22',
    define: {'import.meta.env': JSON.stringify(ENV)}, logLevel: 'warning',
    plugins: [sourcePlugin(context, loaded)],
  });
  const module = {exports: {}};
  vm.runInNewContext(result.outputFiles[0].text, {module, exports: module.exports, console, URLSearchParams, Date, TextEncoder, TextDecoder, structuredClone}, {timeout: 30000});
  const placements = module.exports.OPENING_PLACEMENTS, people = module.exports.nativePeopleAtlasInfo(placements.peopleRows);
  assert(people, 'The ordinary cast must preserve its original rows');
  const requirements = new Map();
  const add = (file, from, expectedSHA256) => {
    relative(file);
    const prior = requirements.get(file);
    if (prior?.expectedSHA256 && expectedSHA256) assert.equal(prior.expectedSHA256, expectedSHA256, 'Audio declarations conflict: ' + file);
    requirements.set(file, {file, from, ...(expectedSHA256 ? {expectedSHA256} : {})});
  };
  for (const id of Object.keys(placements.assets)) add('assets/opening/' + (id === 'people' ? people.filename : id + '.png'), 'actual-ordinary-placement-art');
  for (const id of Object.keys(placements.maps)) add('assets/opening/ground-' + id + '.png', 'actual-ordinary-ground');
  for (const id of ['backlanes', 'grovechannel', 'datefarm', 'reedbanks']) add('assets/opening/ground-' + id + '-wet.png', 'actual-ordinary-wet-ground');
  for (const row of closure.rows.filter(row => /(?:\/audioModels|AudioModels)\.json$/.test(row.file))) {
    const audio = JSON.parse(await pin(row));
    for (const model of Object.values(audio)) if (model && typeof model.file === 'string' && /\.(?:wav|mp3|ogg|m4a)$/.test(model.file)) add('assets/opening/audio/' + model.file, row.file, model.sha256);
  }
  const added = [];
  for (const row of requirements.values()) {
    const current = context.media.get(row.file);
    if (current) {
      if (row.expectedSHA256) assert.equal(current.sha256, row.expectedSHA256, 'Registered audio bytes disagree with the ordinary manifest: ' + row.file);
    } else {
      let candidate;
      try {candidate = await ref('public/' + row.file);}
      catch (error) {
        if (error.code !== 'ENOENT' || row.from !== 'actual-ordinary-placement-art') throw error;
        candidate = await ref('experiments/five/v1-pixel/assets/' + path.posix.basename(row.file));
      }
      if (row.expectedSHA256) assert.equal(candidate.sha256, row.expectedSHA256, 'Existing public audio bytes disagree with the ordinary manifest: ' + row.file);
      await context.addMedia(row.file, candidate, row.from);
      added.push(context.media.get(row.file));
    }
  }
  return {actualGroundMaps: Object.keys(placements.maps).length, actualCastRows: people.rowCount,
    actualArtAssets: Object.keys(placements.assets).length, actualReferencedMedia: [...requirements.values()].sort((a, b) => a.file.localeCompare(b.file)),
    additionalExistingPublicMedia: added, boundedPureDataModuleCount: loaded.size, boundedPureDataOnly: true, actualProductCompiled: false};
}

export function previewEntrySource() {
  return `import {Component} from 'react';
import {createRoot} from 'react-dom/client';
import {Provider} from 'react-redux';
import {PersistGate} from 'redux-persist/integration/react';
import {store, persistor} from '/src/store/store.js';
import {IS_DEMO} from '/src/services/playMode.js';
import {initializeOwnerDemo} from '/src/services/ownerDemo.js';
import {useAccessibilitySync} from '/src/hooks/useAccessibilitySync.js';
import AudioUnlockOverlay from '/src/components/UI/AudioUnlockOverlay.jsx';
import OpeningWorld from '/src/components/Opening/OpeningWorld.jsx';
import '/src/styles/variables.css';
if (!IS_DEMO) throw new Error('This private campaign entry requires the separate demo save.');
function AccessibilityBridge(){useAccessibilitySync();return null;}
class PreviewBoundary extends Component {
  state={error:null};
  static getDerivedStateFromError(error){return {error};}
  render(){return this.state.error ? <main role="alert" className="preview-recovery"><h1>The private world could not open.</h1><p>{this.state.error.message}</p><button onClick={()=>window.location.reload()}>Reload the demo</button><p>Your normal save is separate.</p></main> : this.props.children;}
}
createRoot(document.getElementById('root')).render(<Provider store={store}><PersistGate persistor={persistor} loading={<main className="preview-recovery">Opening the private campaign...</main>} onBeforeLift={()=>initializeOwnerDemo(store)}><PreviewBoundary><AccessibilityBridge/><AudioUnlockOverlay/><OpeningWorld/></PreviewBoundary></PersistGate></Provider>);
`;
}
export function bootstrapSource(moduleURL, origins) {
  return `(() => {
  const root=document.getElementById('root');
  function fail(error){root.textContent='The private preview could not open: '+(error.message||String(error));root.setAttribute('role','alert');}
  try {
    if (!${JSON.stringify(origins)}.includes(window.location.origin)) throw Error('Use the separate local preview address.');
    if (navigator.serviceWorker && navigator.serviceWorker.controller) throw Error('This origin is already controlled by a service worker. Use a fresh local preview address.');
    const url=new URL(window.location.href);
    url.searchParams.set('mode','demo');
    if (new URLSearchParams(window.location.search).get('mode')!=='demo') window.history.replaceState(null,'',url.href);
    if (new URLSearchParams(window.location.search).get('mode')!=='demo') throw Error('Could not select the separate demo save.');
    try {window.sessionStorage.setItem('gogo-play-mode','demo');} catch {}
    import(${JSON.stringify(moduleURL)}).catch(fail);
  } catch(error){fail(error);}
})();
`;
}
export function htmlSource(originalHTML, cssURL) {
  const style = originalHTML.match(/<style>([\s\S]*?)<\/style>/)?.[1];
  assert(style, 'Actual existing campaign page styles are required');
  return `<!DOCTYPE html>\n<html lang="ar" dir="ltr"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><title>Gogo Arabic: Private campaign exploration</title><style>${style}\n:root{--preview-recovery-background:var(--surface-parchment-light);--preview-recovery-ink:var(--ink-primary);} .preview-recovery{padding:24px;color:var(--preview-recovery-ink);background:var(--preview-recovery-background);font:16px/1.6 sans-serif;} .preview-recovery button{font:inherit;padding:12px;}</style>${cssURL ? '<link rel="stylesheet" href="' + cssURL + '">' : ''}</head><body><div id="root">Opening the private campaign...</div><script src="/bootstrap.js"></script></body></html>\n`;
}
export function sealedContext(manifest) {
  const source = new Map(manifest.sourceClosure.rows.map(row => [row.file, row]));
  return {source, resolve: async file => {
    relative(file);
    for (const suffix of ['', '.js', '.jsx', '.json', '.css', '/index.js', '/index.jsx']) if (source.has(file + suffix)) return source.get(file + suffix);
    throw Error('Module is outside the frozen ordinary closure: ' + file);
  }};
}
export async function verifyManifest(manifest) {
  assert.equal(manifest.schemaVersion, 1);
  assert.equal(manifest.kind, 'ordinary-private-campaign-construction');
  assert.equal(manifest.baseProposal.sha256, BASE_PROPOSAL.sha256);
  for (const row of [manifest.baseProposal, manifest.mediaDeclaration, manifest.engine, manifest.entry, manifest.originalHTML, ...manifest.sourceClosure.rows, ...manifest.registeredSources, ...manifest.media, ...manifest.ownerFiles, ...manifest.compilerInputs, ...manifest.overlays, ...manifest.receipts]) await pin(row);
  assert.equal(manifest.mediaBytes, manifest.media.reduce((sum, row) => sum + row.bytes, 0));
  for (const [file, row] of Object.entries(manifest.protectedFiles)) {
    await pin(row);
    assert.equal(manifest.sourceClosure.rows.find(item => item.file === file)?.sha256, row.sha256);
  }
  for (const key of ['actualPlayedParents', 'actualSourceApplied', 'actualProductCompiled', 'actualPlayerAcceptance', 'actualNativeInstallation', 'actualOfflineAcceptance', 'published']) assert.equal(manifest[key], false);
  return manifest;
}
