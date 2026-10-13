// Request-pinned successor of the frozen native binder, isolated from the running3248 edition.
import fs from 'node:fs/promises';
import path from 'node:path';
import assert from 'node:assert/strict';
import {fileURLToPath,pathToFileURL} from 'node:url';
import {ROOT,OUT,sha,stable,read,ref,pin,capacity,writeNew,once} from './campaignCompleteNativeEditionCore.mjs';

export const NEXT_NATIVE_PINS=Object.freeze({
  bindingReady:{path:OUT+'/binding-seals/full384-core-v3/ready.json',sha256:'3ba2090171505683818674917c383370ffc45afe0cd4b706815221b85eaf6fff',bytes:4504},
  producer:{path:'scripts/campaignCompleteNativeEditionBuild.mjs',sha256:'6c76e6b5b7269bb17292180ad645f64ebf8323fb18d03526e273d6c21fa52a4b'},
  originLayer:{path:'.local/campaignCompletePlayableProduct/next-origin/3250-v1/layer-overlay.json',sha256:'ae5ed9633e68d95f5f539933979dda5cdbb0948afe162aa77fadbd89ff401a9e',bytes:674},
  originDescriptor:{path:'.local/campaignCompletePlayableProduct/next-origin/3250-v1/entry-descriptor.json',sha256:'e0da063f2c6bd0bc7cb4fb4fd4cbcb42defed6ccd53b8a16848ceacafe211e8d',bytes:6221},
  bootstrap:{path:'.local/campaignCompletePlayableProduct/next-origin/3250-v1/source/src/services/campaignCompleteNativeEditionBootstrap.js',sha256:'dcae033dfb983b7fd59e70987740a58afe4b837ed78331eed075c005eaf50a26',bytes:1336},
  bootstrapBeforeSHA256:'140a1e1a415c4f69dcf2d106bf4c8839f9bae1ef0237db3f083f7632d3479786',
});
const ORIGIN='http://127.0.0.1:3250';
const OWNED=['scripts/campaignCompleteNativeEditionNextBuild.mjs','docs/complete-game/campaignCompleteNativeEditionNextBuild.md'];
function exactRef(value,label){assert(value&&typeof value.path==='string'&&/^[a-f0-9]{64}$/.test(value.sha256)&&Number.isSafeInteger(value.bytes)&&value.bytes>0,'Exact path/hash/bytes required for '+label);assert.deepEqual(Object.keys(value).sort(),['bytes','path','sha256']);return value;}
function block(text,start,end){const at=text.indexOf(start),finish=text.indexOf(end,at+start.length);assert(at>=0&&finish>at);return text.slice(at,finish);}

async function intake(requestPin){
  const requestBytes=await pin(requestPin);assert(requestBytes.length<=1048576,'Bounded native request');const request=JSON.parse(requestBytes);
  assert.equal(request.schemaVersion,1);assert.equal(request.kind,'campaign-complete-native-next-build-request');assert.equal(request.origin,ORIGIN);assert(/^[a-z][a-z0-9-]{1,70}$/.test(request.name));
  const permitted=['schemaVersion','kind','name','origin','actualCore','actualCoreServedFiles','originLayer','originDescriptor','previousArtifact'];assert(Object.keys(request).every(key=>permitted.includes(key)),'Unknown native request field');
  for(const key of ['actualCore','actualCoreServedFiles','originLayer','originDescriptor'])exactRef(request[key],key);
  assert.deepEqual(request.originLayer,NEXT_NATIVE_PINS.originLayer);assert.deepEqual(request.originDescriptor,NEXT_NATIVE_PINS.originDescriptor);
  assert(request.actualCore.path.startsWith('.local/campaignCompletePlayableProduct/builds/')&&request.actualCore.path.endsWith('/core-product.json'));
  assert(request.actualCoreServedFiles.path===path.posix.dirname(request.actualCore.path)+'/core-served-files.json');
  assert.notEqual(request.actualCore.sha256,'bfac20aed5b7cc6c3e33f4e1b273c29e238a62eee8c1d272f0b3815a7ca51547','The old3248 core is not the3250 successor');
  const ready=JSON.parse(await pin(NEXT_NATIVE_PINS.bindingReady));for(const[file,sha256]of Object.entries(ready.files))await pin({path:file,sha256});
  const sourceReady=JSON.parse(await pin(ready.frozenNativeSourceReady));for(const[file,sha256]of Object.entries(sourceReady.files))await pin({path:file,sha256});
  const prep=JSON.parse(await pin(sourceReady.preparation)),layer=JSON.parse(await pin(request.originLayer)),descriptor=JSON.parse(await pin(request.originDescriptor));
  assert.equal(layer.schemaVersion,1);assert.equal(layer.files.length,1);assert.deepEqual(layer.media,[]);assert.equal(layer.published,false);
  const row=layer.files[0];assert.equal(row.file,'src/services/campaignCompleteNativeEditionBootstrap.js');assert.equal(row.beforeSHA256,NEXT_NATIVE_PINS.bootstrapBeforeSHA256);assert.equal(row.candidate,NEXT_NATIVE_PINS.bootstrap.path);assert.equal(row.afterSHA256,NEXT_NATIVE_PINS.bootstrap.sha256);
  const before=prep.sourceRows.find(r=>r.file===row.file);assert(before&&before.afterSHA256===row.beforeSHA256);
  const beforeBytes=await pin({path:before.candidate,sha256:before.afterSHA256,bytes:1336}),candidate=await pin(NEXT_NATIVE_PINS.bootstrap);
  const expected=once(beforeBytes.toString(),'"http://127.0.0.1:3248"','"http://127.0.0.1:3250"');assert.equal(candidate.toString(),expected,'The sole permitted Bootstrap delta is the fixed allowed-origin literal');
  assert.deepEqual(descriptor.layer,request.originLayer);assert.deepEqual(descriptor.origins,[ORIGIN]);assert.deepEqual(descriptor.nativeGate.sourceLayer,request.originLayer);
  assert.equal(descriptor.nativeGate.file,row.file);assert.equal(descriptor.nativeGate.exportName,'campaignCompleteNativeEditionBootstrapGate');assert.equal(descriptor.nativeGate.calledBeforeApplication,true);assert.equal(descriptor.nativeGate.workerURL,'/sw.js');assert.equal(descriptor.nativeGate.scope,'/');
  assert.equal(descriptor.modeBeforeModuleEvaluation,true);assert.equal(descriptor.modeBeforeStoreEvaluation,true);assert.equal(descriptor.ordinaryMaps,384);assert.equal(descriptor.ordinaryCastRows,388);assert.equal(descriptor.newMediaFiles,0);assert.equal(descriptor.newMediaBytes,0);assert.equal(descriptor.published,false);
  const core=JSON.parse(await pin(request.actualCore));await pin(request.actualCoreServedFiles);assert.deepEqual(core.servedFiles,request.actualCoreServedFiles);
  assert.equal(core.actualProductCompiled,true);assert.equal(core.normalAndDemoEntryBuilt,true);assert.equal(core.published,false);assert(Number.isSafeInteger(core.actualBuildPID)&&core.actualBuildPID>0);assert(core.actualExecArgv.includes('--max-old-space-size=2048'),'Preserve Root actual2048MiB game compilation route');
  assert(core.entryDescriptor.path===request.originDescriptor.path&&core.entryDescriptor.sha256===request.originDescriptor.sha256,'The actual core must consume the exact named entry descriptor');
  assert(core.layers.some(r=>r.path===request.originLayer.path&&r.sha256===request.originLayer.sha256),'The actual core must consume the exact origin source layer');
  let previousArtifact=null;
  if(request.previousArtifact!==undefined&&request.previousArtifact!==null){exactRef(request.previousArtifact,'previousArtifact');previousArtifact=JSON.parse(await pin(request.previousArtifact));assert.equal(previousArtifact.actualArtifactConstruction,true);assert.equal(previousArtifact.actualWorkerCompiled,true);assert.equal(previousArtifact.published,false);assert.equal(previousArtifact.sourceCohort,sourceReady.sourceCohort);assert.deepEqual(previousArtifact.files.map(r=>r.file),['sw.js','manifest.webmanifest','assets/icons/icon-192.svg']);for(const file of previousArtifact.files)await pin(file);}
  const originProof={layer:request.originLayer,descriptor:request.originDescriptor,file:row.file,before:{path:before.candidate,sha256:before.afterSHA256,bytes:beforeBytes.length},after:NEXT_NATIVE_PINS.bootstrap,onlyChange:{before:'"http://127.0.0.1:3248"',after:'"http://127.0.0.1:3250"'},sourceCohortUnchanged:sourceReady.sourceCohort,workerChannelCodeUnchanged:true,normalAndDemoStorageCodeUnchanged:true};
  return{request,core,row,originProof,previousArtifact};
}

export async function buildNextNative(requestPin){
  await capacity();const {request,originProof}=await intake(requestPin),requestRef=await ref(requestPin.path),dir=OUT+'/next/'+request.name;
  await assert.rejects(fs.access(path.join(ROOT,dir)),{code:'ENOENT'});
  const frozen=(await pin(NEXT_NATIVE_PINS.producer)).toString(),deltas=[];let source=frozen;
  function change(label,before,after){source=once(source,before,after);deltas.push({label,beforeSHA256:sha(before),afterSHA256:sha(after)});}
  change('Resolve the exact frozen helper from the private derived producer',"'./campaignCompleteNativeEditionCore.mjs'",JSON.stringify(path.join(ROOT,'scripts/campaignCompleteNativeEditionCore.mjs')));
  change('Actual request-pinned compiled core',"core:{path:'.local/campaignCompletePlayableProduct/builds/complete384-v3-20261013T0000Z/core-product.json',sha256:'bfac20aed5b7cc6c3e33f4e1b273c29e238a62eee8c1d272f0b3815a7ca51547'}",'core:'+JSON.stringify(request.actualCore));
  change('Actual request-pinned served-file inventory',"served:{path:'.local/campaignCompletePlayableProduct/builds/complete384-v3-20261013T0000Z/core-served-files.json',sha256:'060e748c648c204135f542b377bfd6318ae7284b9bade34bc42fb92ea6da1e0c'}",'served:'+JSON.stringify(request.actualCoreServedFiles));
  change('Fresh owned output namespace',"dir=OUT+'/builds/'+name,site=dir+'/site'","dir=OUT+'/next/'+name+'/artifacts',site=dir+'/site'");
  change('Check exact declared inventory bytes','assert.deepEqual(core.servedFiles,{...NATIVE_BIND_PINS.served,bytes:2645791});','assert.deepEqual(core.servedFiles,NATIVE_BIND_PINS.served);');
  const bootstrapHook="  const bootstrapRow="+JSON.stringify({file:originProof.file,candidate:originProof.after.path,beforeSHA256:originProof.before.sha256,afterSHA256:originProof.after.sha256})+";assert.equal(effective.get(bootstrapRow.file)?.afterSHA256,bootstrapRow.beforeSHA256);await pin("+JSON.stringify(originProof.after)+");effective.set(bootstrapRow.file,bootstrapRow);\n";
  change('Only the exact verified Bootstrap successor changes a native main-source binding','  const workerIndexes=(await import(',bootstrapHook+'  const workerIndexes=(await import(');
  change('Declare3250 artifact origin','origin:ORIGIN,workerURL:',"origin:'http://127.0.0.1:3250',workerURL:");
  change('Distinct actual supplement identity',"kind:'actual-full384-native-supplement'","kind:'actual-full384-native-next-supplement'");
  change('Distinct actual worker-product identity',"kind:'actual-full384-native-worker-product'","kind:'actual-full384-native-next-worker-product'");
  change('Actual successor producer pin',"binder:await ref('scripts/campaignCompleteNativeEditionBuild.mjs')","binder:await ref('scripts/campaignCompleteNativeEditionNextBuild.mjs'),frozenProducer:"+JSON.stringify(NEXT_NATIVE_PINS.producer)+",nativeNextRequest:"+JSON.stringify(requestRef)+",originProof:"+JSON.stringify(originProof)+",origin:'http://127.0.0.1:3250'");
  const identityPrefix='const compilationIdentity=sha(stable({actualCore:';
  change('Bind compilation identity to exact request and sole source delta',identityPrefix,'const compilationIdentity=sha(stable({nativeNextRequest:'+JSON.stringify(requestRef)+',originProof:'+JSON.stringify(originProof)+',previousArtifactHistory:'+JSON.stringify(request.previousArtifact??null)+',actualCore:');
  change('Earlier artifact is declared history on a separate origin','previousNativeProduct:previousPin,','previousNativeProduct:null,previousArtifactHistory:'+JSON.stringify(request.previousArtifact??null)+',previousArtifactIsDeclaredHistoryOnly:true,actualInstalledPackUpdateProof:false,');
  const preservedRegions=[
    ['auxiliary metadata handler','const auxiliarySource=`','function sourceImport('],
    ['actual compiler child','async function compiler(','export async function bindNative('],
    ['original sync tail and synchronous worker producer','  const originalSW=','  const rawMetafile='],
    ['metafile collector and all required27 original inputs','  const rawMetafile=','  for(const row of served.files)await pin(row);await pin(NATIVE_BIND_PINS.core);'],
  ].map(([label,start,end])=>{const before=block(frozen,start,end),after=block(source,start,end);assert.equal(after,before,label+' must remain byte exact');return{label,sha256:sha(before),bytes:Buffer.byteLength(before)};});
  const derived=await writeNew(dir+'/source/native-next-driver.mjs',source),proof=await writeNew(dir+'/source-construction.json',{schemaVersion:1,kind:'explicit-request-pinned-native-binder-successor',request:requestRef,frozenProducer:NEXT_NATIVE_PINS.producer,derivedProducer:derived,declaredSourceDeltas:deltas,byteExactPreservedRegions:preservedRegions,originProof,previousArtifactHistory:request.previousArtifact??null,previousArtifactIsDeclaredHistoryOnly:true,actualInstalledPackUpdateProof:false,sourceOnly:true,testsRun:0,browserLaunches:0,playThroughs:0,published:false});
  const module=await import(pathToFileURL(path.join(ROOT,derived.path)).href),result=await module.bindNative(request.name,null);
  const product=JSON.parse(await pin(result.product)),artifact=JSON.parse(await pin(result.artifact)),child=JSON.parse(await pin(product.actualWorkerChild)),audit=JSON.parse(await pin(product.actualWorkerInputs));
  assert.equal(artifact.origin,ORIGIN);assert.equal(artifact.actualArtifactConstruction,true);assert.equal(artifact.published,false);assert.equal(product.actualInstalledPackUpdateProof,false);assert.equal(product.configuration.previousShellVersion,null);assert.equal(product.configuration.olderShellVersion,null);assert.equal(audit.requiredActualInputs.length,27);assert.equal(audit.actualInputs,27);assert.equal(child.exitCode,0);assert.equal(child.signal,null);
  for(const file of artifact.files)await pin(file);await intake(requestPin);await pin(NEXT_NATIVE_PINS.producer);await pin(NEXT_NATIVE_PINS.bindingReady);
  const ownedFiles=[];for(const file of OWNED)ownedFiles.push(await ref(file));const privateFiles=[];
  async function inventory(directory){for(const item of await fs.readdir(path.join(ROOT,directory),{withFileTypes:true})){assert(!item.isSymbolicLink());const file=directory+'/'+item.name;if(item.isDirectory())await inventory(file);else{assert(item.isFile());privateFiles.push(await ref(file));}}}
  await inventory(dir);privateFiles.sort((a,b)=>a.path.localeCompare(b.path));const privateInventory=await writeNew(dir+'/private-inventory.json',{schemaVersion:1,namespace:dir,files:privateFiles,privateBytes:privateFiles.reduce((n,r)=>n+r.bytes,0),readyInventoryAndLaterActualOuterToolExcluded:true,copiedMediaBytes:0,published:false});
  const ready=await writeNew(dir+'/ready.json',{schemaVersion:1,kind:'actual-full384-next-native-binding-ready',request:requestRef,sourceConstruction:proof,derivedProducer:derived,ownedFiles,privateInventory,artifact:result.artifact,nativeProduct:result.product,frozenPredecessor:NEXT_NATIVE_PINS.bindingReady,actualCore:request.actualCore,actualCoreServedFiles:request.actualCoreServedFiles,originProof,origin:ORIGIN,sourceCohort:product.sourceCohort,productCompilationIdentity:product.productCompilationIdentity,actualNativeSourceChildPID:process.pid,actualOuterToolID:null,actualWorkerChild:product.actualWorkerChild,actualWorkerChildPID:child.actualChildPID,actualWorkerInputs:product.actualWorkerInputs,actualWorkerInputCount:audit.actualInputs,originalRequiredWorkerInputCount:27,maps:384,castRows:388,shellFiles:product.shellFiles,shellBytes:product.shellBytes,workerBytes:product.worker.bytes,previousArtifactHistory:request.previousArtifact??null,previousArtifactIsDeclaredHistoryOnly:true,actualInstalledPackUpdateProof:false,actualArtifactConstruction:true,actualWorkerCompiled:true,actualNativeInstallation:false,actualOfflineAcceptance:false,actualPlayerAcceptance:false,qualifiedAcceptance:false,rightsAcceptance:false,humanAcceptance:false,deviceAcceptance:false,published:false,testsRun:0,browserLaunches:0,playThroughs:0,copiedMediaBytes:0,freeBytesAtSeal:await capacity()});
  console.log(JSON.stringify({ready,artifact:result.artifact,nativeProduct:result.product,privateInventory,actualSourceChildPID:process.pid,actualWorkerChildPID:child.actualChildPID,actualArtifactConstruction:true,origin:ORIGIN,maps:384,castRows:388,actualNativeInstallation:false,actualOfflineAcceptance:false,actualPlayerAcceptance:false,published:false}));return{...result,ready};
}
if(process.argv[1]===fileURLToPath(import.meta.url)){assert.equal(process.argv.length,4);await buildNextNative({path:process.argv[2],sha256:process.argv[3]});}
