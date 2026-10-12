import assert from 'node:assert/strict';
import {fileURLToPath} from 'node:url';
import {
  ROOT, OUT, BASE_PROPOSAL, MEDIA_MANIFEST, ENGINE, RESERVE_BYTES, BUILD_HEADROOM_BYTES, SOURCE_MIN_FREE_BYTES, SOURCE_METADATA_BUDGET_BYTES,
  loadContext, sourceClosure, inspectOrdinaryMedia, previewEntrySource, previewOrigins, parseOptions,
  ref, writeNew, requireSourceMetadataCapacity, sha, stable,
} from './campaignCompletePreviewCore.mjs';

export const COMPILER_FILES = [
  'scripts/campaignCompletePreviewCore.mjs', 'scripts/campaignCompletePreviewPrepare.mjs',
  'scripts/campaignCompletePreviewCompile.mjs', 'scripts/campaignCompletePreviewTests.mjs',
  'scripts/campaignCompletePreviewDriver.mjs', 'node_modules/esbuild/package.json',
  'node_modules/esbuild/lib/main.js', 'node_modules/esbuild/lib/main.d.ts',
  'node_modules/esbuild/bin/esbuild', 'node_modules/@esbuild/darwin-arm64/bin/esbuild',
  'node_modules/es-module-lexer/package.json', 'node_modules/es-module-lexer/lexer.js',
  'node_modules/phaser/package.json', 'node_modules/phaser3-rex-plugins/package.json',
  'node_modules/vite/package.json',
];

export async function prepare({overlays = [], origin} = {}) {
  const startedAtUTC = new Date().toISOString();
  await requireSourceMetadataCapacity(0);
  const context = await loadContext(overlays);
  const closure = await sourceClosure(context);
  const ordinaryMedia = await inspectOrdinaryMedia(context, closure);
  const stamp = startedAtUTC.replace(/[^0-9]/g, '') + '-' + process.pid;
  const directory = OUT + '/preparations/' + stamp;
  const entryBytes = Buffer.from(previewEntrySource());
  const entry = {path: directory + '/preview-entry.jsx', sha256: sha(entryBytes), bytes: entryBytes.length};
  const compilerInputs = [];
  for (const file of COMPILER_FILES) compilerInputs.push(await ref(file));
  const media = [...context.media.values()].sort((a, b) => a.file.localeCompare(b.file));
  const mediaBytes = media.reduce((sum, row) => sum + row.bytes, 0);
  const freeBytesBefore = await requireSourceMetadataCapacity(0);
  const buildCapacityAvailable = freeBytesBefore >= mediaBytes + BUILD_HEADROOM_BYTES + RESERVE_BYTES;
  const manifest = {
    schemaVersion: 1, kind: 'ordinary-private-campaign-construction',
    constructionPath: 'ordinary-registered-campaign-exploration',
    startedAtUTC, finishedAtUTC: new Date().toISOString(),
    directory, baseProposal: BASE_PROPOSAL, mediaDeclaration: MEDIA_MANIFEST,
    registeredSources: [...context.source.values()].sort((a, b) => a.file.localeCompare(b.file)),
    baseRegisteredSourceRows: context.baseRows, sourceClosure: closure,
    sourceClosureDigest: sha(Buffer.from(stable(closure.rows))),
    protectedFiles: context.protectedRows, ownerFiles: context.ownerRows,
    receipts: context.receipts, overlays: context.overlays, compilerInputs,
    originalHTML: await ref('index.html'), entry, engine: ENGINE,
    origins: previewOrigins(origin), media, mediaBytes, ordinaryMedia,
    originalMediaBytes: context.originalMediaBytes,
    copiedMediaFileCount: media.length, declaredCopiedMediaBytes: mediaBytes,
    requiredReserveBytes: RESERVE_BYTES, buildHeadroomBytes: BUILD_HEADROOM_BYTES,
    freeBytesBefore, buildCapacityAvailable, parser: 'Installed esbuild transform and es-module-lexer over actual ordinary source files',
    sourceOnlyMetadataAdmission: true, sourceOnlyMinimumFreeBytes: SOURCE_MIN_FREE_BYTES,
    sourceOnlyOutputBudgetBytes: SOURCE_METADATA_BUDGET_BYTES, sourceOnlyNodeHeapMiB: 256,
    fullVocabularySource: closure.rows.find(row => row.file === 'src/data/vocabularyExpanded.js'),
    previewMode: 'demo-before-module-evaluation',
    actualPlayedParents: false, actualSourceApplied: false, actualProductCompiled: false,
    actualPlayerAcceptance: false, actualNativeInstallation: false, actualOfflineAcceptance: false,
    browserLaunches: 0, ownerBrowserActions: 0, published: false,
  };
  assert(manifest.fullVocabularySource, 'The full vocabulary must be a real source dependency');
  const manifestBytes = Buffer.from(stable(manifest));
  const manifestRef = {path: directory + '/source-manifest.json', sha256: sha(manifestBytes), bytes: manifestBytes.length};
  const request = {
    schemaVersion: 1, kind: 'ordinary-private-campaign-build-request',
    manifest: manifestRef, outputDirectory: OUT + '/builds/' + stamp,
    actualNativeParent: false, actualApplicationAcceptance: false,
    actualPlayerAcceptance: false, actualNativeInstallation: false, actualOfflineAcceptance: false,
    published: false,
  };
  const requestBytes = Buffer.from(stable(request));
  const requestRef = {path: directory + '/build-request.json', sha256: sha(requestBytes), bytes: requestBytes.length};
  const declaredSourceMetadataBytes = entryBytes.length + manifestBytes.length + requestBytes.length;
  const metadataAdmission = {
    schemaVersion: 1, kind: 'bounded-source-metadata-only-admission',
    files: [entry, manifestRef, requestRef], declaredSourceMetadataBytes,
    minimumFreeBytes: SOURCE_MIN_FREE_BYTES, outputBudgetBytes: SOURCE_METADATA_BUDGET_BYTES,
    actualExecArgv: process.execArgv, nodeHeapCapMiB: 256,
    productReserveBytesUnchanged: RESERVE_BYTES, actualProductCompiled: false, published: false,
  };
  const admissionBytes = Buffer.from(stable(metadataAdmission));
  await requireSourceMetadataCapacity(declaredSourceMetadataBytes + admissionBytes.length);
  const metadataAdmissionRef = await writeNew(directory + '/source-metadata-admission.json', admissionBytes);
  await writeNew(entry.path, entryBytes);
  await writeNew(manifestRef.path, manifestBytes);
  await writeNew(requestRef.path, requestBytes);
  return {manifest: manifestRef, request: requestRef, sourceModulesParsed: closure.parsedModules,
    baseRegisteredRows: context.baseRows, privateMediaFiles: media.length,
    declaredCopiedMediaBytes: mediaBytes, declaredSourceMetadataBytes, metadataAdmission: metadataAdmissionRef, freeBytesBefore, buildCapacityAvailable, requiredReserveBytes: RESERVE_BYTES,
    actualProductCompiled: false, actualPlayerAcceptance: false, published: false};
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  assert.equal(process.argv[2], '--prepare');
  console.log(JSON.stringify(await prepare(parseOptions(process.argv.slice(3)))));
}
