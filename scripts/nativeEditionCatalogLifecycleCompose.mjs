// Exact source composition only. This does not invoke a game compiler, browser or owner save.
import fs from 'node:fs/promises';
import path from 'node:path';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { build } from 'esbuild';
import { createNativeRuntimeEditionCatalogLifecycle } from '../src/services/nativeRuntimeEditionCatalogLifecycle.js';
import { worldContentPacksStableJSON as stable } from '../src/services/worldContentPacksManifest.js';

const ROOT = path.resolve(import.meta.dirname, '..'), PREFIX = '.local/nativeEditionCatalogLifecycle';
const sha = bytes => createHash('sha256').update(bytes).digest('hex');
const own = ['nativeRuntimeEditionCatalogLifecycle.js', 'nativeRuntimeEditionCatalogLifecycleRegistration.js'];
const peers = ['nativeOfflineIntegrationRecovery.js', 'nativeOfflineIntegrationRecoveryChannel.js', 'nativeOfflineIntegrationRecoveryWorker.js'];
const primitives = {
  'worldContentPacksManifest.js': 'c8606d503b5894734ade4de62bba10950ca5b3288067af8b2ede6fc9c70e5874',
  'worldContentPacksDownload.js': 'ed756530346b8a8b92d8a315ec1b6e4c4ee2ed2ba68535e4495b27b57f26534b',
  'worldContentPacksStorage.js': 'ee9fd5af31257c38f2190b90e2b18205fdf65235d6acf94c02b5ce7f25b46722',
  'worldContentPacksState.js': '3de0b746160e84c53ef6aa6bd24c202fda461d5d3b2a33255e8d064a8990ce60',
  'worldContentPacksOffline.js': '67b8383bb2ea82f2b409feb0a13ce5fc70d74fde55487a4f86f935d2e6e9be9e',
  'worldContentPacksShell.js': '0ba49a92cfc514dbf3cbb137ce020cb847a53eb4f5cceb3ef5caf35e67f0aa0d',
  'worldContentPacksWorker.js': '0cd04571b3d32b3e7627c25c75281e9da89df046106c77130f94adfc8d71f7a2',
  'nativeOfflineIntegrationTransport.js': 'ca7af22c15196581362c2e9c10392a6fc180c0911befbb1622bab5d7614cedd2',
};
const logical = file => {
  assert(typeof file === 'string' && (/^(?:src\/|experiments\/five\/).*\.(js|json)$/.test(file) || file === 'node_modules/ts-fsrs/dist/index.mjs') && !file.includes('\\') && !file.split('/').includes('..'), 'An explicit logical source file is required: ' + file);
  return file;
};
async function pin(row, maxBytes = 16 * 1024 * 1024) {
  assert(row && typeof row.path === 'string' && !path.isAbsolute(row.path) && !row.path.includes('\\') && !row.path.split('/').includes('..') && /^[a-f0-9]{64}$/.test(row.sha256), 'An exact local file pin is required');
  const file = path.join(ROOT, row.path), stat = await fs.lstat(file);
  assert(stat.isFile() && !stat.isSymbolicLink() && stat.nlink === 1 && stat.size <= maxBytes, row.path);
  assert.equal(await fs.realpath(file), file);
  const bytes = await fs.readFile(file);
  assert.equal(sha(bytes), row.sha256, row.path);
  return bytes;
}
async function capacity(bytes = 0) {
  const stat = await fs.statfs(ROOT, { bigint: true });
  assert(stat.bavail * stat.bsize >= 1610612736n + BigInt(bytes), 'Keep the 1.5GiB reserve');
}
async function writeNew(file, bytes) {
  assert(file.startsWith(PREFIX + '/'));
  await fs.mkdir(path.dirname(path.join(ROOT, file)), { recursive: true });
  await fs.writeFile(path.join(ROOT, file), bytes, { flag: 'wx' });
  return { path: file, sha256: sha(bytes), bytes: Buffer.byteLength(bytes) };
}
async function callbacks(row) {
  assert(Array.isArray(row.sources) && row.sources.length >= 3 && row.sources.length <= 1024);
  const sources = new Map();
  for (const source of row.sources) {
    logical(source.file);
    assert(!sources.has(source.file), 'Conflicting source graph row');
    sources.set(source.file, source);
  }
  for (const file of [row.validator, row.access, row.manifest]) assert(sources.has(logical(file)), 'The exact validator/access/finite API input is missing');
  const inputs = new Map();
  const entry = `export {nativeRuntimeEditionIndex as validate} from 'native-catalog:${row.validator}';\nexport {nativeRuntimeEditionCanEnter as canEnter,nativeRuntimeEditionRevision as revision} from 'native-catalog:${row.access}';\nexport {worldContentPacksVerifyManifest as verifyManifest} from 'native-catalog:${row.manifest}';\n`;
  const built = await build({ stdin: { contents: entry, resolveDir: ROOT }, bundle: true, write: false, format: 'esm', platform: 'node', target: 'es2022', logLevel: 'silent', plugins: [{ name: 'only-explicit-pinned-native-catalog-source', setup(api) {
    api.onResolve({ filter: /^native-catalog:/ }, args => ({ path: args.path.slice(15), namespace: 'native-catalog' }));
    api.onResolve({ filter: /.*/, namespace: 'native-catalog' }, args => {
      assert(args.path.startsWith('.') || args.path === 'ts-fsrs', 'No engine or unspecified package/source fallback');
      let file = args.path === 'ts-fsrs' ? 'node_modules/ts-fsrs/dist/index.mjs' : path.posix.normalize(path.posix.join(path.posix.dirname(args.importer), args.path));
      if (!sources.has(file) && args.path.startsWith('.')) {
        const parent = sources.get(args.importer), absolute = path.resolve(ROOT, path.dirname(parent.path), args.path);
        const declared = [...sources.values()].find(row => path.join(ROOT, row.path) === absolute);
        if (declared) file = declared.file;
      }
      assert(sources.has(file), 'Undeclared native catalog dependency: ' + file);
      return { path: file, namespace: 'native-catalog' };
    });
    api.onLoad({ filter: /.*/, namespace: 'native-catalog' }, async args => {
      const source = sources.get(args.path); assert(source);
      const bytes = await pin(source); inputs.set(args.path, source);
      return { contents: bytes.toString(), loader: args.path.endsWith('.json') ? 'json' : 'js' };
    });
  } }] });
  assert.equal(built.outputFiles.length, 1);
  const bytes = built.outputFiles[0].contents;
  assert(bytes.length <= 4 * 1024 * 1024, 'Keep the source callback graph bounded');
  const module = await import('data:text/javascript;base64,' + Buffer.from(bytes).toString('base64'));
  return { module, bytes, inputs: [...inputs.values()], declarationSHA256: sha(entry) };
}

export async function composeNativeEditionCatalogLifecycle(request) {
  assert(request?.schema === 1 && /^[A-Za-z0-9_-]{1,80}$/.test(request.name));
  assert(Array.isArray(request.editions) && request.editions.length > 0 && request.editions.length <= 16);
  assert(Array.isArray(request.runtimeSources));
  const predecessors = request.predecessors || [];
  assert(Array.isArray(predecessors) && predecessors.length <= 32);
  for (const row of predecessors) await pin(row, 32 * 1024 * 1024);
  await capacity(48 * 1024 * 1024);
  const directory = PREFIX + '/compositions/' + request.name;
  await assert.rejects(fs.access(path.join(ROOT, directory)), { code: 'ENOENT' });
  const runtimeRows = new Map(), runtimeBytes = new Map();
  for (const row of request.runtimeSources) {
    logical(row.file); assert(!runtimeRows.has(row.file), 'Conflicting runtime source row');
    runtimeRows.set(row.file, row); runtimeBytes.set(row.file, await pin(row));
  }
  for (const [name, expected] of Object.entries(primitives)) assert.equal(runtimeRows.get('src/services/' + name)?.sha256, expected, 'Keep the exact finite source primitive');
  for (const name of [...own, ...peers, 'nativeWorkerEditionRegistration.js']) {
    const file = 'src/services/' + name;
    assert.equal(runtimeRows.get(file)?.sha256, sha(await fs.readFile(path.join(ROOT, file))), 'The exact supplied product module is required');
  }
  const admitted = [], graphs = [], indexes = [];
  for (const row of request.editions) {
    const raw = JSON.parse(await pin(row.index)), graph = await callbacks(row), indexSHA256 = sha(stable(raw));
    admitted.push({ edition: raw, sourceCohort: raw.sourceCohort, indexSHA256, ...graph.module });
    graphs.push(graph); indexes.push({ index: row.index, sourceCohort: raw.sourceCohort, id: raw.id, indexSHA256, validator: row.sources.find(source => source.file === row.validator), access: row.sources.find(source => source.file === row.access), manifest: row.sources.find(source => source.file === row.manifest), sourceInputs: graph.inputs, callbackSHA256: sha(graph.bytes), callbackDeclarationSHA256: graph.declarationSHA256 });
  }
  const catalog = await createNativeRuntimeEditionCatalogLifecycle(admitted);
  assert.equal(catalog.entries.length, request.editions.length);
  // Every source is re-read before any output. Counts never replace its unchanged validator.
  for (const graph of graphs) for (const row of graph.inputs) await pin(row);
  for (const row of request.runtimeSources) await pin(row);
  for (const row of request.editions) await pin(row.index);
  for (const row of predecessors) await pin(row, 32 * 1024 * 1024);
  const sourceRows = [];
  const sourceRoot = directory + '/source';
  for (const [file, bytes] of runtimeBytes) sourceRows.push({ file, ...await writeNew(sourceRoot + '/' + file, bytes), origin: runtimeRows.get(file) });
  for (let i = 0; i < graphs.length; i++) {
    const file = 'src/services/nativeRuntimeEditionCatalogLifecycleEdition' + i + '.js';
    sourceRows.push({ file, ...await writeNew(sourceRoot + '/' + file, graphs[i].bytes), sourceInputs: graphs[i].inputs });
  }
  const imports = indexes.map((row, i) => `import edition${i} from ${JSON.stringify(path.join(ROOT, row.index.path))} with {type:'json'};\nimport * as binding${i} from './nativeRuntimeEditionCatalogLifecycleEdition${i}.js';`).join('\n');
  const rows = indexes.map((row, i) => `{edition:edition${i},sourceCohort:${JSON.stringify(row.sourceCohort)},indexSHA256:${JSON.stringify(row.indexSHA256)},...binding${i}}`).join(',');
  const moduleSource = `import {createNativeRuntimeEditionCatalogLifecycle} from './nativeRuntimeEditionCatalogLifecycle.js';\n${imports}\nconst freeze=value=>{if(value&&typeof value==='object'){Object.values(value).forEach(freeze);Object.freeze(value);}return value;};\nconst rows=[${rows}],pendingEntries=Object.freeze(rows.map(row=>freeze(row.edition)));\nlet admitted=null;\nexport const nativeRuntimeEditionCatalogLifecycleReady=createNativeRuntimeEditionCatalogLifecycle(rows).then(catalog=>{admitted=catalog;return catalog;});\n// Register worker listeners synchronously. A raw row cannot fetch before asynchronous admission.\nexport const nativeRuntimeEditionCatalogLifecycleWorkerCatalog=Object.freeze({get entries(){return admitted?.entries||pendingEntries;},async resolve(source){return(await nativeRuntimeEditionCatalogLifecycleReady).resolve(source);},async verifyManifest(edition,raw,version){return(await nativeRuntimeEditionCatalogLifecycleReady).verifyManifest(edition,raw,version);}});\n`;
  const catalogModule = await writeNew(sourceRoot + '/src/services/nativeRuntimeEditionCatalogLifecycleSupplied.js', moduleSource);
  sourceRows.push({ file: 'src/services/nativeRuntimeEditionCatalogLifecycleSupplied.js', ...catalogModule });
  const registrationSource = `import {nativeRuntimeEditionCatalogLifecycleReady} from './nativeRuntimeEditionCatalogLifecycleSupplied.js';\nimport {createNativeRuntimeEditionCatalogLifecycleRegistration} from './nativeRuntimeEditionCatalogLifecycleRegistration.js';\nimport {worldContentPacksStorage} from './worldContentPacksStorage.js';\nimport {store,nativeRuntimeEditionAtomicInstalled} from '../store/store.js';\nimport {IS_DEMO} from './playMode.js';\nconst catalog=await nativeRuntimeEditionCatalogLifecycleReady;\nlet instance=null;\nconst get=()=>instance??=createNativeRuntimeEditionCatalogLifecycleRegistration({catalog,storage:worldContentPacksStorage(),store,IS_DEMO,sourceCohort:nativeRuntimeEditionAtomicInstalled,baseURL:new URL(import.meta.env.BASE_URL,window.location.href).href});\nexport const installNativeOfflineIntegration=onUpdate=>get().install(onUpdate);\nexport const closeNativeOfflineIntegration=()=>instance?.close();\nexport const nativeOfflineIntegrationCurrent=()=>instance?instance.current():Promise.reject(Error('Selective offline controller is not ready'));\nexport const nativeOfflineIntegrationApplyUpdate=()=>instance?instance.applyUpdate():Promise.reject(Error('No matching offline update is ready'));\nexport const nativeOfflineIntegrationWaitingDownload=onChange=>instance?instance.waitingDownload(onChange):Promise.reject(Error('No pinned offline update is waiting'));\n`;
  const registration = await writeNew(sourceRoot + '/src/services/nativeOfflineIntegrationRegistration.js', registrationSource);
  sourceRows.push({ file: 'src/services/nativeOfflineIntegrationRegistration.js', ...registration });
  const workerSource = `import {registerNativeOfflineIntegrationRecoveryWorker} from './nativeOfflineIntegrationRecoveryWorker.js';\nimport {nativeRuntimeEditionCatalogLifecycleWorkerCatalog as catalog} from './nativeRuntimeEditionCatalogLifecycleSupplied.js';\nimport {worldContentPacksStableJSON as stable} from './worldContentPacksManifest.js';\nexport function registerNativeOfflineIntegrationWorker(scope,configuration,editions){\n if(!Array.isArray(editions)||!editions.length||new Set(editions.map(e=>e.sourceCohort)).size!==editions.length||!editions.some(e=>e.sourceCohort===configuration.sourceCohort))throw Error('Exact registered worker editions are required');\n for(const edition of editions){const pinned=catalog.entries.find(row=>row.sourceCohort===edition.sourceCohort);if(!pinned||stable(edition)!==stable(pinned))throw Error('Worker index differs from its supplied source');}\n return registerNativeOfflineIntegrationRecoveryWorker(scope,configuration,catalog);\n}\n`;
  const worker = await writeNew(sourceRoot + '/src/services/nativeOfflineIntegrationWorker.js', workerSource);
  sourceRows.push({ file: 'src/services/nativeOfflineIntegrationWorker.js', ...worker });
  const result = { schema: 1, directory, sourceRoot, predecessors, editions: indexes, sourceRows, catalogModule, registration, worker, sourceOnly: true, originalProducersChanged: false, sourceCallbackGraphs: graphs.length, assetsCopied: 0, ownerSavesChanged: 0, browserLaunches: 0, actualCompiled: false, actualInstalled: false, actualUpdateApplied: false, actualPlayerAcceptance: false, published: false };
  const receipt = await writeNew(directory + '/composition.json', JSON.stringify(result, null, 2) + '\n');
  return { ...result, receipt };
}
if (process.argv[1] === fileURLToPath(import.meta.url)) {
  assert.equal(process.argv.length, 4);
  const request = { path: process.argv[2], sha256: process.argv[3] };
  const result = await composeNativeEditionCatalogLifecycle(JSON.parse(await pin(request)));
  console.log(JSON.stringify({ receipt: result.receipt, sourceRows: result.sourceRows.length, sourceOnly: true, actualSourceChildPID: process.pid, actualCompiled: false, actualInstalled: false, published: false }));
}
