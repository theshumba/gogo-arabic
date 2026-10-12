// A new receipt is admitted only after its actual files and closed Root tool are read.
// Direct compiler terminals retain their installed shape, without invented PID fields.
import fs from 'node:fs/promises';
import path from 'node:path';
import assert from 'node:assert/strict';
import {fileURLToPath} from 'node:url';
import {worldContentPacksStableJSON as stable} from '../src/services/worldContentPacksManifest.js';
import {ROOT,WORLD,CSS,CSS_SHA,NATIVE_COHORT,pin,read,sha,regular,capacity,rendererDigest} from './boatyardDemoMenuIntegrationCore.mjs';
import {boatyardDemoMenuIntegrationRecipe,boatyardDemoMenuIntegrationPrecacheSource} from './boatyardDemoMenuIntegrationRecipe.mjs';

export function boatyardDemoMenuIntegrationCompiledShape(c,recipe){
 assert(recipe?.sourceOnly&&['ordinary237','nativeSource3'].includes(recipe.edition));
 assert.equal(recipe.applicationRows.length,1);
 for(const key of ['sourceFixtureOnly','sourceFixture','fixture'])assert.equal(c?.[key],undefined);
 assert.equal(c.actualPrivateCompiled,true);assert.equal(c.privateAppliedSource,true);
 assert.equal(c.actualInstalled,false);assert.equal(c.actualPlayerAcceptance,false);assert.equal(c.sourceOnly,true);
 assert.equal(c.sourceIntervalExact,true);assert.deepEqual(c.sourceIntervalExternal,[]);assert(c.freeBytesAfter>=1610612736);
 const extra=c.boatyardDemoMenuIntegration,required=recipe.compileRequirements;
 assert(extra);assert.equal(extra.actualRootPrivatePreparation,true);assert.equal(extra.edition,recipe.edition);
 assert.deepEqual(extra.menuManifest,recipe.manifest);assert.deepEqual(extra.sourceRows,recipe.applicationRows);
 assert.equal(extra.allOtherSourceBytesExact,true);assert.equal(extra.ownerFilesExact,true);
 assert.equal(extra.normalLearningAndSaveCodeExact,true);assert.equal(extra.published,false);
 assert(Array.isArray(c.compileTerminals)&&c.compileTerminals.length>=1);
 assert(Array.isArray(c.files)&&c.files.length>0);
 if(recipe.edition==='nativeSource3'){
  assert.equal(c.edition,'futureBoatyard237');
  assert.deepEqual(extra.baseCompiledCohort,NATIVE_COHORT);
  assert.deepEqual(c.adapterInputs.map(({file,sha256})=>({file,sha256})),required.expectedAdapterInputs);
  assert.equal(c.rendererSourceCohortSHA256,required.expectedRendererInputDigest);
  assert.equal(c.rendererSourceCohortSHA256,rendererDigest(c.adapterInputs));
  assert.equal(c.nativeIndex,required.nativeIndex.path);assert.equal(c.nativeIndexSHA256,required.nativeIndex.sha256);
  assert.equal(c.sourceCohort,required.originalSourceCohort);assert.equal(c.mediaFiles,4035);
  assert.equal(sha(JSON.stringify(c.mediaPins)),required.finiteMediaPins.sha256);
  assert.deepEqual(c.nativeRestoreIntegration.sourceRows,required.retainedNativeRestoreSourceRows);
  assert.deepEqual(c.nativeSavedRouteContinuation,required.retainedNativeSavedRouteDeclaration);
  assert.deepEqual(c.stages,[...required.retainedStreamingAndRuntimeStages,{...recipe.applicationRows[0],privateApplied:true}]);
  assert.equal(c.files.length,4262);assert(c.shellFiles<=256&&c.shellBytes<=32*1024*1024);
  assert.equal(c.actualViteBuilds,1);assert.equal(c.actualWorkerBundleCommands,2);assert.equal(c.compileTerminals.length,2);
  assert.equal(c.worker.fetchHandlers,1);assert.equal(c.worker.retainedSyncTailSHA256,required.retainedSyncTailSHA256);
 }
 return{receiptShapeOnly:true,actualCompiledBytesAndRawTerminalsStillRequireFilePreflight:true,actualBrowserOpened:false,actualPublicMenuAcceptance:false};
}

async function tree(directory){
 const rows=[];
 async function walk(dir,prefix=''){for(const name of(await fs.readdir(path.resolve(ROOT,dir))).sort()){
  const file=path.join(dir,name),relative=prefix?prefix+'/'+name:name,stat=await fs.lstat(path.resolve(ROOT,file));assert(!stat.isSymbolicLink(),file);
  if(stat.isDirectory())await walk(file,relative);else{await regular(file);rows.push(relative);}
 }}await walk(directory);return rows.sort();
}
export function boatyardDemoMenuIntegrationTerminalShape(terminal){
 assert.equal(terminal.actualExitCode,0);assert.equal(terminal.actualSignal,null);
 assert(Number.isFinite(Date.parse(terminal.startedAtUTC)));assert(Date.parse(terminal.finishedAtUTC)>=Date.parse(terminal.startedAtUTC));
 assert(Array.isArray(terminal.command)&&terminal.command.length>0);assert.equal(terminal.error,undefined);return{installedTerminalShapeOnly:true,newMenuCompileAcceptance:false};
}
async function sourceInterval(required,c){
 const original=await pin(required.sourceBeforeInventory);assert.equal(sha(await read(c.before)),sha(original));
 const before=JSON.parse(original);for(const row of [...before.sourceFiles,...before.transactionRows])await pin({path:row.file,sha256:row.sha256});
 assert.deepEqual(before.ownerPins,required.ownerPins);for(const [file,hash]of Object.entries(before.ownerPins))await pin({path:file,sha256:hash});
 return before;
}
async function independentNativeCopy(c,recipe){
 const required=recipe.compileRequirements,extra=c.boatyardDemoMenuIntegration;
 const previous=JSON.parse(await pin(required.completeCopiedSourceInventory)),copied=JSON.parse(await pin(extra.copiedSourceInventory));
 assert.deepEqual(copied.baseCompiledCohort,NATIVE_COHORT);assert.equal(copied.independentCopies,true);assert.equal(copied.sourceOnly,true);
 assert.equal(copied.copiedSourceFiles.length,6923);assert.equal(previous.copiedSourceFiles.length,6923);
 const configOriginal=await pin(required.originalConfig),needle='outDir: '+JSON.stringify(path.resolve(ROOT,JSON.parse(await pin(NATIVE_COHORT)).copyRoot))+',';
 assert.equal(configOriginal.toString().split(needle).length,2);
 const expectedConfig=configOriginal.toString().replace(needle,'outDir: '+JSON.stringify(path.resolve(ROOT,c.copyRoot))+',');
 assert.equal((await pin(c.config)).toString(),expectedConfig);
 const configRow={file:'nativeStreamingApplication-vite.config.mjs',beforeSHA256:required.originalConfig.sha256,afterSHA256:sha(expectedConfig)};
 assert.deepEqual(copied.exactExceptions,[{file:WORLD,beforeSHA256:recipe.applicationRows[0].beforeSHA256,afterSHA256:recipe.applicationRows[0].afterSHA256},configRow]);
 const base=JSON.parse(await pin(NATIVE_COHORT)),expected=new Map();
 for(const row of previous.copiedSourceFiles){const file=path.relative(path.resolve(ROOT,base.sourceRoot),path.resolve(ROOT,row.path)).split(path.sep).join('/');assert(file&&!file.startsWith('..'));expected.set(file,previous.exactExceptions.find(r=>r.file===file)?.afterSHA256||row.sha256);}
 assert.equal(expected.size,6923);const seen=new Set();
 for(const row of copied.copiedSourceFiles){
  const file=path.relative(path.resolve(ROOT,base.sourceRoot),path.resolve(ROOT,row.beforePath)).split(path.sep).join('/');assert(expected.has(file)&&!seen.has(file));seen.add(file);
  assert.equal(path.resolve(ROOT,row.path),path.resolve(ROOT,c.sourceRoot,file));assert.equal(row.sha256,expected.get(file));
  const before=await pin({path:row.beforePath,sha256:row.sha256});assert.equal(before.length,row.bytes);
  const after=await pin({path:row.path,sha256:copied.exactExceptions.find(r=>r.file===file)?.afterSHA256||row.sha256});
  assert.notEqual((await fs.stat(path.resolve(ROOT,row.beforePath))).ino,(await fs.stat(path.resolve(ROOT,row.path))).ino);
  if(file===WORLD)assert.equal(sha(after),recipe.applicationRows[0].afterSHA256);
 }
 assert.deepEqual((await tree(base.sourceRoot)),[...seen].sort());assert.deepEqual((await tree(c.sourceRoot)),[...seen].sort());
 await pin({path:c.sourceRoot+'/'+CSS,sha256:CSS_SHA});
 for(const row of c.adapterInputs){assert.equal(path.resolve(ROOT,row.path),path.resolve(ROOT,c.sourceRoot,row.file));await pin(row);}
 return copied.copiedSourceFiles.length;
}

export async function boatyardDemoMenuIntegrationPreflight({edition,cohort,rootClosedTool}){
 await capacity();const recipe=await boatyardDemoMenuIntegrationRecipe(edition);
 assert.notEqual(cohort?.path,NATIVE_COHORT.path,'Old4a is historical, never menu application proof');
 const expectedPrefix=edition==='nativeSource3'?'.local/nativeRestoreIntegration/root-preparations/root-boatyard-demo-menu-':'.local/boatyardDemoMenuIntegration/root-preparations/root-boatyard-demo-menu-';
 assert(cohort?.path.startsWith(expectedPrefix));const suffix=path.dirname(cohort.path).slice(expectedPrefix.length);assert(/^[A-Za-z0-9_-]+$/.test(suffix));assert.equal(path.basename(cohort.path),edition==='nativeSource3'?'nativeStreamingApplication-cohort.json':'ordinary237-cohort.json');
 const c=JSON.parse(await pin(cohort));boatyardDemoMenuIntegrationCompiledShape(c,recipe);
 const directory=path.dirname(cohort.path);assert.equal(c.sourceRoot,directory+'/source');assert.equal(c.copyRoot,directory+'/site');
 assert.equal(path.dirname(c.before),directory);assert.equal(path.dirname(c.boatyardDemoMenuIntegration.copiedSourceInventory.path),directory);
 const tool=JSON.parse(await pin(rootClosedTool));assert.equal(tool.exit_code,0);assert.equal(tool.session_id,undefined);
 const output=JSON.parse(tool.output.trim());assert.equal(output.cohort,cohort.path);assert.equal(output.sha256,cohort.sha256);assert.equal(output.actualPrivateCompiled,true);assert.equal(output.actualInstalled,false);assert.equal(output.published,false);
 if(edition==='nativeSource3'){assert.deepEqual(output.compilerSuccessorLoaded,[recipe.compileRequirements.compiler.namespaceOnlyOverride]);assert.equal(output.originalCompilerUnchanged,true);}
 const before=await sourceInterval(recipe.compileRequirements,c);let copiedFiles;
 if(edition==='nativeSource3')copiedFiles=await independentNativeCopy(c,recipe);
 else{
  const copy=JSON.parse(await pin(c.boatyardDemoMenuIntegration.copiedSourceInventory));assert.equal(copy.independentCopies,true);assert.equal(copy.sourceOnly,true);
  assert.deepEqual(copy.exactExceptions,[{file:WORLD,beforeSHA256:recipe.applicationRows[0].beforeSHA256,afterSHA256:recipe.applicationRows[0].afterSHA256}]);
  const seen=new Set();for(const row of copy.copiedSourceFiles){const file=path.relative(ROOT,path.resolve(ROOT,row.beforePath)).split(path.sep).join('/');assert(!seen.has(file)&&!file.startsWith('..'));seen.add(file);assert.equal(path.resolve(ROOT,row.path),path.resolve(ROOT,c.sourceRoot,file));const b=await pin({path:row.beforePath,sha256:row.sha256});assert.equal(b.length,row.bytes);await pin({path:row.path,sha256:file===WORLD?recipe.applicationRows[0].afterSHA256:row.sha256});assert.notEqual((await fs.stat(path.resolve(ROOT,row.beforePath))).ino,(await fs.stat(path.resolve(ROOT,row.path))).ino);}
  for(const row of before.sourceFiles)assert(seen.has(row.file));assert(seen.has('courtyard.html')&&seen.has('scripts/generate-precache.mjs'));
  for(const name of ['src','public'])for(const file of await tree(name))assert(seen.has(name+'/'+file),'Complete original source/assets copy required');
  assert.deepEqual(await tree(c.sourceRoot),[...seen].sort());copiedFiles=seen.size;
  const tool=c.boatyardDemoMenuIntegration.precacheToolRow;assert.equal(tool.file,'scripts/generate-precache.mjs');assert.equal(tool.onlyExactPrivateDistPathChanged,true);assert.equal(path.dirname(tool.candidate),directory);const original=await pin({path:tool.file,sha256:tool.beforeSHA256});assert.equal((await pin({path:tool.candidate,sha256:tool.afterSHA256})).toString(),boatyardDemoMenuIntegrationPrecacheSource(original.toString(),c.copyRoot).candidate);assert.equal(c.actualViteBuilds,1);assert.equal(c.actualPrecacheCommands,1);
 }
 const files=new Set();for(const row of c.files){assert(!path.isAbsolute(row.file)&&!row.file.split('/').includes('..')&&!files.has(row.file));files.add(row.file);const bytes=await pin({path:c.copyRoot+'/'+row.file,sha256:row.sha256});assert.equal(bytes.length,row.bytes);}
 assert.deepEqual(await tree(c.copyRoot),[...files].sort());
 for(const row of c.compileTerminals){assert.equal(path.dirname(row.path),directory);const terminal=JSON.parse(await pin(row));boatyardDemoMenuIntegrationTerminalShape(terminal);assert.equal(terminal.cwd,c.sourceRoot);assert((await read(row.path.replace(/\.terminal\.json$/,''))).length>0);}
 if(edition==='nativeSource3'){
  const base=JSON.parse(await pin(NATIVE_COHORT));assert.deepEqual(c.mediaPins,base.mediaPins);for(const row of c.mediaPins){const r=c.files.find(f=>f.file===row.file);assert.deepEqual(r,row);}assert(!c.files.some(f=>f.file.startsWith('assets/maps/')));
  const shell=JSON.parse(await pin(c.shellManifest));assert.equal(shell.version,c.shellVersion);assert.equal(sha(stable(shell.files)),shell.version);assert.equal(shell.files.length,c.shellFiles);assert.equal(shell.bytes,c.shellBytes);for(const row of shell.files){const r=c.files.find(f=>f.file===row.path);assert(r&&r.sha256===row.sha256&&r.bytes===row.bytes);}
  const worker=(await pin(c.worker)).toString();assert.equal(c.worker.path,c.copyRoot+'/sw.js');assert(!worker.includes('BUILD.files')&&worker.includes('QUEUE_REVIEW'));assert.equal((worker.match(/addEventListener\(["']fetch["']/g)||[]).length,1);
  const bundle=JSON.parse(await pin(c.baseWorkerRecipe));assert.equal(bundle.bundleTerminal.actualExitCode,0);assert.equal(bundle.bundleTerminal.actualSignal,null);assert.equal(bundle.shellRoot,c.copyRoot);assert.equal(bundle.shellVersion,c.shellVersion);assert.equal(bundle.installed,false);assert.equal(bundle.published,false);assert.equal(bundle.retainedSyncTailSHA256,recipe.compileRequirements.retainedSyncTailSHA256);
  const vite=JSON.parse(await pin(c.compileTerminals[0])),workerTerminal=JSON.parse(await pin(c.compileTerminals[1]));assert.deepEqual(vite.command,[process.execPath,path.join(ROOT,'node_modules/vite/bin/vite.js'),'build','--configLoader','native','--config',path.resolve(ROOT,c.config.path)]);assert.equal(workerTerminal.command[0],path.join(ROOT,'node_modules/esbuild/bin/esbuild'));assert(workerTerminal.command.includes('--outfile='+path.resolve(ROOT,c.copyRoot,'sw.js')));
 }
 return{actualReadOnlyCompiledPreflight:true,edition,cohort,rootClosedTool,copiedFiles,compiledFiles:files.size,actualBrowserOpened:false,actualInstalled:false,actualPublicMenuAcceptance:false,published:false};
}
export function boatyardDemoMenuIntegrationJourneyRequirements(){return{scope:'bounded public demo menu acceptance after actual isolated application, compile and new preflight',editions:['ordinary237','nativeSource3'],profiles:['reader','letters','beginner'],sixSelectionsMustUseActualOpeningPlaceDropdown:true,physicalHarbourFallbackIsNotMenuProof:true,allSixDefaultSpawnsMustMatchRegisteredMapStarts:true,travelMustPreserveBoatyardAndEarlierStoryLeaves:true,enterMomentAndResetRemainDistinctPublicActions:true,bothMaterialVariantsAndBoatyardResetRequired:true,normalLocalAndIndexedDbMustRemainExact:true,unknownDialogsNeverDismissed:true,sceneStoreClockWrites:false,realMutedFirefoxOnly:true,noOwnerBrowserOrMicrophone:true,oldPublic6IsHistoricalPhysicalJourneyOnly:true,actualCompiledHostSourceDigestAndRawChildToolRequired:true,newDistrictOrHumanAcceptanceGranted:false};}
if(process.argv[1]===fileURLToPath(import.meta.url)){assert.equal(process.argv.length,3,'Pass a Root-created new preflight declaration JSON');const declaration=JSON.parse(await read(process.argv[2]));console.log(JSON.stringify(await boatyardDemoMenuIntegrationPreflight(declaration)));}
