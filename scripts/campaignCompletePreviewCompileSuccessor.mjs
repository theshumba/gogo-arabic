import fs from 'node:fs/promises';
import path from 'node:path';
import assert from 'node:assert/strict';
import {fileURLToPath} from 'node:url';
import {build} from 'esbuild';
import {
  ROOT, OUT, ENV, ENGINE, BUILD_HEADROOM_BYTES, RESERVE_BYTES,
  pin, ref, read, writeNew, relative, physical, requireCapacity,
  sealedContext, sourcePlugin, verifyManifest, bootstrapSource, htmlSource, sha, stable,
} from './campaignCompletePreviewCore.mjs';

export async function loadRequest(requestRef) {
  const request = JSON.parse(await pin(requestRef));
  assert.equal(request.schemaVersion, 1);
  assert.equal(request.kind, 'ordinary-private-campaign-build-request');
  relative(request.outputDirectory);
  assert(request.outputDirectory.startsWith(OUT + '/builds/'));
  for (const key of ['actualNativeParent', 'actualApplicationAcceptance', 'actualPlayerAcceptance', 'actualNativeInstallation', 'actualOfflineAcceptance', 'published']) assert.equal(request[key], false);
  const manifest = await verifyManifest(JSON.parse(await pin(request.manifest)));
  return {request, manifest};
}

async function inventory(site) {
  const files = [];
  async function walk(directory) {
    for (const item of await fs.readdir(physical(directory), {withFileTypes: true})) {
      assert(!item.isSymbolicLink());
      const file = directory + '/' + item.name;
      if (item.isDirectory()) await walk(file);
      else files.push({...await ref(file), file: file.slice(site.length + 1)});
    }
  }
  await walk(site);
  return files.sort((a, b) => a.file.localeCompare(b.file));
}

export async function compile(requestRef) {
  await pin({path:'scripts/campaignCompletePreviewCompile.mjs',sha256:'4eaed24f27463edb5f7b165fb5af808335ac661fecbabf676614e8318bdc8409'});
  assert.equal(process.env.CAMPAIGN_COMPLETE_PREVIEW_ROOT_BUILD, '1', 'Only the root invokes the full private build');
  const startedAtUTC = new Date().toISOString();
  const {request, manifest} = await loadRequest(requestRef);
  const output = request.outputDirectory, site = output + '/site';
  await assert.rejects(fs.access(physical(site)), {code: 'ENOENT'});
  const freeBytesBeforeCompile = await requireCapacity(manifest.mediaBytes + BUILD_HEADROOM_BYTES);
  const policy = {
    schemaVersion: 1, kind: 'ordinary-private-campaign-build-policy', request: requestRef,
    manifest: request.manifest, startedAtUTC, actualChildPID: process.pid,
    actualExecArgv: process.execArgv, actualCwd: process.cwd(),
    compiler: await ref('scripts/campaignCompletePreviewCompileSuccessor.mjs'),
    frozenOriginalCompiler: await ref('scripts/campaignCompletePreviewCompile.mjs'),
    explicitMetafileInputMappingSuccessor: true,
    fullPhaser: ENGINE, fullOriginalRexWhenImported: true, fullVocabularyBytesUnchanged: true,
    ordinarySourceNamespace: true, noProductionMainEntry: true, noSourceInjection: true,
    noServiceWorkerEntry: true, modeBeforeModuleEvaluation: true,
    copiedMediaBytesDeclaredBeforeBuild: manifest.mediaBytes,
    copiedMediaFilesDeclaredBeforeBuild: manifest.media.length,
    requiredReserveBytes: RESERVE_BYTES, freeBytesBeforeCompile,
    actualProductCompiled: false, actualPlayerAcceptance: false, actualNativeInstallation: false,
    actualOfflineAcceptance: false, published: false,
  };
  await writeNew(output + '/build-policy-input.json', policy);
  console.log(JSON.stringify({phase: 'before-private-build', declaredCopiedMediaBytes: manifest.mediaBytes, declaredCopiedMediaFiles: manifest.media.length, freeBytesBeforeCompile, requiredReserveBytes: RESERVE_BYTES}));
  const loaded = new Map();
  const result = await build({
    absWorkingDir: ROOT, entryPoints: [physical(manifest.entry.path)],
    bundle: true, splitting: true, format: 'esm', platform: 'browser', target: 'firefox128',
    jsx: 'automatic', define: {'import.meta.env': JSON.stringify(ENV), 'process.env.NODE_ENV': '"production"'},
    outdir: physical(site), entryNames: 'assets/preview-[hash]', chunkNames: 'assets/chunk-[hash]',
    assetNames: 'assets/bundled-[hash]', metafile: true, write: false,
    legalComments: 'inline', charset: 'utf8', logLevel: 'warning',
    loader: {'.png': 'file', '.svg': 'file', '.woff': 'file', '.woff2': 'file', '.ttf': 'file', '.otf': 'file'},
    plugins: [sourcePlugin(sealedContext(manifest), loaded)],
  });
  await writeNew(output + '/raw-compiler-metafile.json', result.metafile);
  const entryOutput = Object.entries(result.metafile.outputs).find(([, row]) => row.entryPoint === manifest.entry.path);
  assert(entryOutput, 'The compiler must emit the actual private entry');
  const entryFile = path.relative(physical(site), path.resolve(ROOT, entryOutput[0]));
  const cssFile = entryOutput[1].cssBundle && path.relative(physical(site), path.resolve(ROOT, entryOutput[1].cssBundle));
  assert(cssFile, 'The ordinary campaign styles must be emitted');
  const loadedRows = [...loaded.values()].sort((a, b) => a.file.localeCompare(b.file));
  assert(loaded.has('src/components/Opening/OpeningWorld.jsx') && loaded.has('src/game/scenes/OpeningScene.js') && loaded.has('src/store/store.js') && loaded.has('src/data/vocabularyExpanded.js'));
  const moduleInputPins = [], syntheticCompilerInputs = [];
  const typedJSONSuffix = " with { type: 'json' }";
  for (const [file, details] of Object.entries(result.metafile.inputs)) {
    if(file === '<define:import.meta.env>') {
      assert(Number.isSafeInteger(details.bytes) && details.bytes >= 0);
      syntheticCompilerInputs.push({compilerInput:file,kind:'esbuild-generated-define',
        expression:'import.meta.env',declaredValue:JSON.stringify(ENV),
        declaredValueSHA256:sha(Buffer.from(JSON.stringify(ENV))),reportedCompilerBytes:details.bytes,
        imports:details.imports,physicalFile:false});
      continue;
    }
    assert(!file.startsWith('<'),'Unknown compiler-generated input requires an explicit mapping');
    const typed=file.endsWith(typedJSONSuffix), measuredKey=typed?file.slice(0,-typedJSONSuffix.length):file;
    if(typed)assert(measuredKey.endsWith('.json'),'Only measured JSON import attributes are admitted');
    if (measuredKey.startsWith('campaign-preview-source:')) {
      const logical = measuredKey.slice('campaign-preview-source:'.length), row = loaded.get(logical);
      assert(row, 'Compiler input must have a measured source load: '+file);
      assert.equal(details.bytes, row.bytes);
      moduleInputPins.push({...row, compilerInput: file, imports: details.imports,
        ...(typed?{importAttributes:{type:'json'}}:{})});
    } else {
      const row = await ref(measuredKey);
      assert.equal(details.bytes, row.bytes);
      moduleInputPins.push({...row, compilerInput: file, imports: details.imports,
        ...(typed?{importAttributes:{type:'json'}}:{})});
    }
  }
  assert.equal(moduleInputPins.length+syntheticCompilerInputs.length,Object.keys(result.metafile.inputs).length);
  moduleInputPins.sort((a, b) => a.compilerInput.localeCompare(b.compilerInput));
  assert(moduleInputPins.some(row => row.path === ENGINE.path), 'The full official Phaser engine must be an actual compiler input');
  for (const row of result.outputFiles) {
    const logical = path.relative(ROOT, row.path);
    assert(logical.startsWith(site + '/'));
    await requireCapacity(row.contents.length);
    await writeNew(logical, Buffer.from(row.contents));
  }
  for (const row of manifest.media) {
    const bytes = await pin(row);
    await requireCapacity(bytes.length);
    await writeNew(site + '/' + row.file, bytes);
  }
  await writeNew(site + '/bootstrap.js', bootstrapSource('/' + entryFile, manifest.origins));
  await writeNew(site + '/index.html', htmlSource((await pin(manifest.originalHTML)).toString(), '/' + cssFile));
  await verifyManifest(manifest);
  for (const row of moduleInputPins) await pin(row);
  const files = await inventory(site);
  assert(!files.some(row => /(?:^|\/)(?:sw|service-worker)\.js$/.test(row.file)));
  const inputsRef = await writeNew(output + '/actual-compiler-inputs.json', {
    schemaVersion: 1, inputs: moduleInputPins, syntheticCompilerInputs, rawMetafileInputCount:Object.keys(result.metafile.inputs).length, sourceModulesActuallyLoaded: loadedRows.length,
    actualModuleInputCount: moduleInputPins.length, actualModuleInputDigest: sha(Buffer.from(stable(moduleInputPins))),
    compilerMetafile: result.metafile,
  });
  const siteInventory = await writeNew(output + '/private-site-inventory.json', {schemaVersion: 1, files, digest: sha(Buffer.from(stable(files))), bytes: files.reduce((sum, row) => sum + row.bytes, 0)});
  const cohort = {
    ...policy, kind: 'ordinary-private-campaign-compiled-product', finishedAtUTC: new Date().toISOString(),
    sourceManifest: request.manifest, site, entryModule: '/' + entryFile, css: '/' + cssFile,
    bootstrap: await ref(site + '/bootstrap.js'), html: await ref(site + '/index.html'),
    copiedMediaFiles: manifest.media.length, copiedMediaBytes: manifest.mediaBytes,
    sourceModulesActuallyLoaded: loadedRows.length,
    actualModuleInputCount: moduleInputPins.length, actualModuleInputDigest: sha(Buffer.from(stable(moduleInputPins))),
    syntheticCompilerInputCount:syntheticCompilerInputs.length, rawMetafileInputCount:Object.keys(result.metafile.inputs).length,
    actualCompilerInputs: inputsRef, privateInventory: siteInventory,
    compiledFileCount: files.length, fullRexInputFilesActuallyUsed: moduleInputPins.filter(row => row.path.startsWith('node_modules/phaser3-rex-plugins/')).length,
    freeBytesAfterCompile: await requireCapacity(), warnings: result.warnings,
    actualProductCompiled: true, actualSourceApplied: false, actualPlayedParents: false,
    browserLaunches: 0, ownerBrowserActions: 0, actualPlayerAcceptance: false,
    actualNativeInstallation: false, actualOfflineAcceptance: false, published: false,
  };
  const cohortRef = await writeNew(output + '/private-product.json', cohort);
  return {cohort: cohortRef, site, privateInventory: siteInventory, actualCompilerInputs: inputsRef,
    actualProductCompiled: true, sourceModulesActuallyLoaded: loadedRows.length,
    actualModuleInputCount: moduleInputPins.length, copiedMediaBytes: manifest.mediaBytes,
    actualPlayerAcceptance: false, actualNativeInstallation: false, actualOfflineAcceptance: false,
    published: false};
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  assert.equal(process.argv.length, 5);
  assert.equal(process.argv[2], '--compile');
  console.log(JSON.stringify(await compile({path: process.argv[3], sha256: process.argv[4]})));
}
