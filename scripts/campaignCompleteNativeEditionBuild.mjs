// Bind a fresh selective worker to the actual full384 normal/demo production files.
// This never edits the game site, frozen source packets, earlier workers or owner data.
import fs from 'node:fs/promises';
import path from 'node:path';
import assert from 'node:assert/strict';
import {spawn} from 'node:child_process';
import {fileURLToPath,pathToFileURL} from 'node:url';
import {ROOT,OUT,ORIGIN,RESERVE,sha,stable,read,ref,pin,capacity,writeNew,context} from './campaignCompleteNativeEditionCore.mjs';

export const NATIVE_BIND_PINS=Object.freeze({
  ready:{path:OUT+'/source-ready.json',sha256:'3baa3b802fc3b547c66ef268d6c23652bc4df72870ea46c12310a90145ead773'},
  compact:{path:OUT+'/compact/full384-compact-01/compact-preparation.json',sha256:'fb1f78fd3769604141580c071a0ff57a0ee22d740f55365a2fda0ee8f0b19e18'},
  core:{path:'.local/campaignCompletePlayableProduct/builds/complete384-v3-20261013T0000Z/core-product.json',sha256:'bfac20aed5b7cc6c3e33f4e1b273c29e238a62eee8c1d272f0b3815a7ca51547'},
  served:{path:'.local/campaignCompletePlayableProduct/builds/complete384-v3-20261013T0000Z/core-served-files.json',sha256:'060e748c648c204135f542b377bfd6318ae7284b9bade34bc42fb92ea6da1e0c'},
  syncTailSHA256:'b4ec916d9f5c042a94ad31dc627bc7b59ddb03522ed0940ec183bf61bd716a98',
});
const SHELL_PATH=/^(index\.html|bootstrap\.js|assets\/[A-Za-z0-9_./-]+\.(js|css|woff2?|ttf|otf))$/;
const auxiliarySource=`
// Two declared PWA metadata files have their own tiny verified cache, outside the unchanged shell budget.
const auxiliaryCachePrefix='gogo-campaign-native-aux-';
async function auxiliaryBytes(response,row){
  if(!response.ok||response.redirected||response.type==='opaque')throw Error('Native metadata unavailable');
  const length=response.headers.get('content-length');
  if(length&&Number(length)!==row.bytes)throw Error('Native metadata size changed');
  const bytes=await worldContentPacksReadResponseBytes(response,row.bytes);
  if(bytes.byteLength!==row.bytes||await worldContentPacksSHA(bytes)!==row.sha256)throw Error('Native metadata bytes changed');
  return bytes;
}
async function installAuxiliary(){
  const allowed=new Set([configuration.shellManifest.version,configuration.previousShellVersion,configuration.olderShellVersion].filter(Boolean).map(v=>auxiliaryCachePrefix+v));
  if((await self.caches.keys()).some(k=>k.startsWith(auxiliaryCachePrefix)&&!allowed.has(k)))throw Error('An earlier metadata edition is retained; keep its usable game');
  const cache=await self.caches.open(auxiliaryCachePrefix+configuration.shellManifest.version);
  for(const row of configuration.auxiliaryFiles){
    const url=new URL(row.path,self.registration.scope).href,old=await cache.match(url);
    if(old){try{await auxiliaryBytes(old,row);continue;}catch{}}
    const response=await self.fetch(url,{cache:'no-store',credentials:'omit',redirect:'error'}),bytes=await auxiliaryBytes(response,row);
    await cache.put(url,new Response(bytes,{headers:{'Content-Type':row.contentType}}));
  }
}
async function auxiliaryResponse(request,row){
  const cache=await self.caches.open(auxiliaryCachePrefix+configuration.shellManifest.version),old=await cache.match(new URL(row.path,self.registration.scope).href);
  if(old){try{return new Response(await auxiliaryBytes(old,row),{headers:{'Content-Type':row.contentType}});}catch{}}
  try{return new Response(await auxiliaryBytes(await self.fetch(request,{cache:'no-store',credentials:'omit',redirect:'error'}),row),{headers:{'Content-Type':row.contentType}});}
  catch{return new Response('Verified native metadata unavailable',{status:503});}
}
let nativeFetchListeners=0;
const nativeScope=new Proxy(self,{get(target,key){
  if(key==='addEventListener')return(name,listener,options)=>{
    if(name==='install')return target.addEventListener(name,event=>{
      const joined=new Proxy(event,{get(original,field){if(field==='waitUntil')return task=>original.waitUntil(Promise.all([task,installAuxiliary()]));const value=Reflect.get(original,field,original);return typeof value==='function'?value.bind(original):value;}});
      listener(joined);
    },options);
    if(name==='fetch'){
      if(++nativeFetchListeners!==1)throw Error('Exactly one native fetch listener is required');
      return target.addEventListener(name,event=>{
        const url=new URL(event.request.url),base=new URL(target.registration.scope);
        const row=event.request.method==='GET'&&url.origin===base.origin&&url.pathname.startsWith(base.pathname)&&configuration.auxiliaryFiles.find(r=>r.path===url.pathname.slice(base.pathname.length));
        if(row)event.respondWith(auxiliaryResponse(event.request,row));else listener(event);
      },options);
    }
    return target.addEventListener(name,listener,options);
  };
  const value=Reflect.get(target,key,target);return typeof value==='function'?value.bind(target):value;
}});
`;
function sourceImport(entry,candidate){let p=path.posix.relative(path.posix.dirname(entry),candidate);if(!p.startsWith('.'))p='./'+p;return JSON.stringify(p);}
async function compiler(entry,worker,metafile,dir){
  const executable=path.join(ROOT,'node_modules/esbuild/bin/esbuild');
  const args=[path.join(ROOT,entry),'--bundle','--format=esm','--platform=browser','--target=firefox128','--minify','--legal-comments=inline','--outfile='+path.join(ROOT,worker),'--metafile='+path.join(ROOT,metafile)];
  const startedAtUTC=new Date().toISOString(),child=spawn(executable,args,{cwd:ROOT,stdio:['ignore','pipe','pipe']});
  let stdout='',stderr='';child.stdout.on('data',b=>stdout+=b);child.stderr.on('data',b=>stderr+=b);
  const terminal=await new Promise((resolve,reject)=>{child.once('error',reject);child.once('close',(exitCode,signal)=>resolve({exitCode,signal}));});
  const receipt=await writeNew(dir+'/actual-worker-child.process.json',{schema:1,startedAtUTC,finishedAtUTC:new Date().toISOString(),actualChildPID:child.pid??null,executable:'node_modules/esbuild/bin/esbuild',executablePin:await ref('node_modules/esbuild/bin/esbuild'),package:await ref('node_modules/esbuild/package.json'),args,...terminal,stdout,stderr,actualArtifactCompilation:true,testsRun:0,browserLaunches:0,playThroughs:0,published:false});
  assert.equal(terminal.exitCode,0,'The real worker compiler failed; its closed child receipt is retained');
  assert.equal(terminal.signal,null);return receipt;
}

export async function bindNative(name,previousPin=null){
  assert(/^[a-z][a-z0-9-]{1,70}$/.test(name));const startedAtUTC=new Date().toISOString();
  await capacity();const dir=OUT+'/builds/'+name,site=dir+'/site';await assert.rejects(fs.access(path.join(ROOT,dir)),{code:'ENOENT'});
  const ready=JSON.parse(await pin(NATIVE_BIND_PINS.ready)),prep=JSON.parse(await pin(ready.preparation)),compact=JSON.parse(await pin(NATIVE_BIND_PINS.compact)),core=JSON.parse(await pin(NATIVE_BIND_PINS.core)),served=JSON.parse(await pin(NATIVE_BIND_PINS.served));
  assert.equal(core.actualProductCompiled,true);assert.equal(core.normalAndDemoEntryBuilt,true);assert.equal(core.fullOriginalPhaser,true);assert.equal(core.fullOriginalVocabulary,true);assert.equal(core.published,false);assert.deepEqual(core.servedFiles,{...NATIVE_BIND_PINS.served,bytes:2645791});
  assert.equal(core.sourceManifest.sha256,prep.sourceManifest.sha256);assert.equal(compact.sourceCohort,prep.sourceCohort);assert.deepEqual(compact.parentReady,NATIVE_BIND_PINS.ready);assert.deepEqual(compact.originalIndexStableDigests,compact.rehydratedStableDigests);
  for(const[file,sha256]of Object.entries(ready.files))await pin({path:file,sha256});await pin(ready.layer);await pin(ready.privateInventory);await pin(compact.layer);
  const effective=new Map();for(const row of prep.sourceRows){await pin({path:row.candidate,sha256:row.afterSHA256});effective.set(row.file,row);}
  for(const row of compact.sourceRows){if(row.beforeSHA256!==null)assert.equal(effective.get(row.file)?.afterSHA256,row.beforeSHA256,row.file);else assert(!effective.has(row.file),row.file);await pin({path:row.candidate,sha256:row.afterSHA256});effective.set(row.file,row);}
  const workerIndexes=(await import(pathToFileURL(path.join(ROOT,compact.workerIndexes.path)).href)).indexes;
  assert.equal(workerIndexes.length,4);assert.deepEqual(workerIndexes.map(v=>sha(stable(v))),compact.originalIndexStableDigests);assert.equal(Object.keys(workerIndexes[3].maps).length,384);assert.equal(workerIndexes[3].atlas.rows.length,388);
  const source=file=>{const row=effective.get('src/services/'+file);assert(row,file);return row.candidate;};
  const original=await context(),seen=new Set();for(const row of served.files){assert(!seen.has(row.file));seen.add(row.file);assert(!row.file.includes('..')&&!row.file.startsWith('/')&&!row.file.includes('\\'));await pin(row);}
  for(const row of original.manifest.media){const actual=served.files.find(r=>r.file===row.file);assert(actual&&actual.sha256===row.sha256&&actual.bytes===row.bytes&&actual.borrowed===true,row.file);}
  const mainInputs=JSON.parse(await pin(core.actualCompilerInputs)),actualMain=new Map(mainInputs.inputs.map(r=>[r.file,r]));
  const mainRequired=['campaignCompleteNativeEditionBootstrap.js','CampaignCompleteNativeEditionControls.jsx','campaignCompleteNativeEditionRuntime.js','campaignCompleteNativeEditionCatalog.js','campaignCompleteNativeEditionIndexes.js','campaignCompleteNativeEditionProjection.js','nativeRuntimeEditionCatalogLifecycleRegistration.js','nativeWorkerEditionRegistration.js'];
  for(const file of mainRequired){const row=effective.get('src/services/'+file),actual=actualMain.get(row.file);assert(actual&&actual.path===row.candidate&&actual.sha256===row.afterSHA256,'Actual entry must consume '+file);}
  const downloads=effective.get('src/components/Opening/WorldContentPacksDownload.jsx');assert.equal(actualMain.get(downloads.file)?.sha256,downloads.afterSHA256);
  const shellFiles=served.files.filter(r=>SHELL_PATH.test(r.file)).sort((a,b)=>a.file.localeCompare(b.file)).map(r=>({path:r.file,sha256:r.sha256,bytes:r.bytes}));
  assert(shellFiles.length>0&&shellFiles.length<=256&&shellFiles.some(r=>r.path==='index.html')&&shellFiles.some(r=>r.path==='bootstrap.js'));
  for(const row of shellFiles)assert(row.bytes>0&&row.bytes<=16777216&&!row.path.includes('..')&&!row.path.includes('//'),'Original shell per-file bound');
  const shellBytes=shellFiles.reduce((sum,r)=>sum+r.bytes,0);assert(shellBytes<=33554432,'Original shell total bound');
  const shellManifest={version:sha(stable(shellFiles)),files:shellFiles};
  const auxiliaryFiles=[];for(const row of prep.supplementalFiles){await pin(row);assert(['manifest.webmanifest','assets/icons/icon-192.svg'].includes(row.file));assert(!seen.has(row.file));auxiliaryFiles.push({path:row.file,sha256:row.sha256,bytes:row.bytes,contentType:row.file.endsWith('.webmanifest')?'application/manifest+json':'image/svg+xml'});}
  assert.equal(auxiliaryFiles.length,2);assert(auxiliaryFiles.reduce((n,r)=>n+r.bytes,0)<=1048576);
  let previousShellVersion=null,olderShellVersion=null;
  if(previousPin){const earlier=JSON.parse(await pin(previousPin));assert.equal(earlier.actualWorkerCompiled,true);assert.equal(earlier.published,false);assert(earlier.shellManifest?.version&&/^[a-f0-9]{64}$/.test(earlier.shellManifest.version));assert.equal(sha(stable(earlier.shellManifest.files)),earlier.shellManifest.version);previousShellVersion=earlier.shellManifest.version;olderShellVersion=earlier.configuration.previousShellVersion??null;}
  const configuration={sourceCohort:prep.sourceCohort,shellManifest,previousShellVersion,olderShellVersion,auxiliaryFiles};
  const configurationRef=await writeNew(dir+'/worker-configuration.json',configuration);
  const originalSW=(await read('public/sw.js')).toString(),syncTail=originalSW.slice(originalSW.indexOf('const SYNC_DB_NAME ='));
  assert.equal(sha(syncTail),NATIVE_BIND_PINS.syncTailSHA256);const entry=dir+'/worker-entry.mjs';
  const catalogText=(await pin({path:source('campaignCompleteNativeEditionCatalog.js'),sha256:effective.get('src/services/campaignCompleteNativeEditionCatalog.js').afterSHA256})).toString();
  const rowsStart=catalogText.indexOf('const rows='),rowsEnd=catalogText.indexOf(';pending=',rowsStart);assert(rowsStart>=0&&rowsEnd>rowsStart);const rowsExpression=catalogText.slice(rowsStart+'const rows='.length,rowsEnd).replace(',...binding,project}',',...binding}');assert(!rowsExpression.includes('project'));
  const entryText=`import {registerNativeOfflineIntegrationRecoveryWorker} from ${sourceImport(entry,source('nativeOfflineIntegrationRecoveryWorker.js'))};\nimport {createNativeRuntimeEditionCatalogLifecycle} from ${sourceImport(entry,source('nativeRuntimeEditionCatalogLifecycle.js'))};\nimport {worldContentPacksSHA} from ${sourceImport(entry,source('worldContentPacksManifest.js'))};\nimport {worldContentPacksReadResponseBytes} from ${sourceImport(entry,source('worldContentPacksDownload.js'))};\nimport {indexes} from ${sourceImport(entry,compact.workerIndexes.path)};\nimport * as binding from ${sourceImport(entry,source('campaignCompleteNativeEditionIndex.js'))};\n${[0,1,2].map(i=>`import * as binding${i} from ${sourceImport(entry,source('campaignCompleteNativeEditionLegacy'+i+'.js'))};`).join('\n')}\nconst [old0,old1,old2,edition]=indexes;\nconst rows=${rowsExpression};\nconst pending=Object.freeze(rows.map(r=>r.edition));let admitted=null;\nconst ready=createNativeRuntimeEditionCatalogLifecycle(rows).then(c=>{admitted=c;return c;});\n// Index bytes exist before listener registration; admission hashes complete inside request work.\nconst workerCatalog=Object.freeze({get entries(){return admitted?.entries||pending;},resolve:async source=>(await ready).resolve(source),verifyManifest:async(e,raw,version)=>(await ready).verifyManifest(e,raw,version)});\nconst configuration=${JSON.stringify(configuration)};\n${auxiliarySource}\nregisterNativeOfflineIntegrationRecoveryWorker(nativeScope,configuration,workerCatalog);\nif(nativeFetchListeners!==1)throw Error('The native fetch listener must be registered synchronously');\nself.addEventListener('message',event=>{if(event.data?.type==='NATIVE_WORKER_EDITION_STATUS'&&event.ports?.[0])event.ports[0].postMessage({type:'NATIVE_WORKER_EDITION_STATUS',schema:1,requestID:event.data.requestID,sourceCohort:configuration.sourceCohort,shellVersion:configuration.shellManifest.version});});\n${syncTail}`;
  const entryRef=await writeNew(entry,entryText);await fs.mkdir(path.join(ROOT,site),{recursive:true});
  const workerFile=site+'/sw.js',metafile=dir+'/actual-worker-metafile.json',workerChild=await compiler(entry,workerFile,metafile,dir);
  const rawMetafile=await ref(metafile),meta=JSON.parse(await pin(rawMetafile)),inputs=[];
  const declaredJSON=new Set(compact.originalIndexPins.map(r=>r.path));
  for(const[raw,row]of Object.entries(meta.inputs)){
    let physical=raw,jsonType=null;
    if(raw.includes(' with ')){const suffix=" with { type: 'json' }";assert(raw.endsWith(suffix),'Unknown metafile decoration');physical=raw.slice(0,-suffix.length);assert(declaredJSON.has(physical),'Decorated JSON is not declared');jsonType='json';}
    assert(!physical.includes('<')&&!physical.includes('>')&&!physical.includes(' with '),'Unknown synthetic or malformed actual worker input');
    if(path.isAbsolute(physical)){physical=path.relative(ROOT,physical).split(path.sep).join('/');assert(!physical.startsWith('../'));}
    const actual=await ref(physical);await pin(actual);assert.equal(actual.bytes,row.bytes);assert(!row.imports.some(r=>r.external),'Actual worker has an undeclared external dependency');inputs.push({rawCompilerInput:raw,...actual,jsonType,imports:row.imports});
  }
  const measured=new Map(inputs.map(r=>[r.path,r]));
  const required=[entry,compact.workerIndexes.path,...compact.sourceRows.filter(r=>/SharedValues|ValuesPart/.test(r.file)).map(r=>r.candidate),...['nativeOfflineIntegrationRecoveryWorker.js','nativeRuntimeEditionCatalogLifecycle.js','campaignCompleteNativeEditionIndex.js','campaignCompleteNativeEditionLegacy0.js','campaignCompleteNativeEditionLegacy1.js','campaignCompleteNativeEditionLegacy2.js','worldContentPacksManifest.js','worldContentPacksState.js','worldContentPacksStorage.js','worldContentPacksDownload.js','worldContentPacksOffline.js','worldContentPacksShell.js','worldContentPacksWorker.js','nativeOfflineIntegrationTransport.js','nativeOfflineIntegrationRecovery.js','nativeOfflineIntegrationRecoveryChannel.js'].map(source)];
  for(const file of required)assert(measured.has(file),'Required original production worker input '+file);
  assert.equal(Object.keys(meta.outputs).length,1);const worker=await ref(workerFile);await pin(worker);assert(worker.bytes>0&&worker.bytes<=16777216,'Actual worker artifact bound');
  const workerText=(await read(workerFile)).toString();assert(workerText.includes('QUEUE_REVIEW')&&workerText.includes('GET_QUEUED_REVIEWS')&&workerText.includes('CLEAR_REVIEW_QUEUE')&&workerText.includes('SKIP_WAITING')&&workerText.includes('NATIVE_WORKER_EDITION_STATUS'));
  const sourceAudit=await writeNew(dir+'/actual-worker-inputs.json',{schema:1,rawMetafile,inputs,requiredActualInputs:required,actualInputs:inputs.length,typedJSONMapping:inputs.filter(r=>r.jsonType).map(r=>({raw:r.rawCompilerInput,path:r.path,type:r.jsonType})),allFourIndexStableDigests:compact.originalIndexStableDigests,rawIndexArchives:compact.originalIndexPins,rawIndexArchivesMeasuredByWorker:false,exactSyncTailSHA256:NATIVE_BIND_PINS.syncTailSHA256,synchronousFetchRegistrationSource:true,topLevelAwaitInWorkerEntry:false});
  for(const row of served.files)await pin(row);await pin(NATIVE_BIND_PINS.core);await pin(NATIVE_BIND_PINS.served);await pin(NATIVE_BIND_PINS.ready);await pin(NATIVE_BIND_PINS.compact);await context();
  const files=[{file:'sw.js',...worker},...prep.supplementalFiles];
  const compilationIdentity=sha(stable({actualCore:NATIVE_BIND_PINS.core,sourceReady:NATIVE_BIND_PINS.ready,compact:NATIVE_BIND_PINS.compact,entry:entryRef,configuration:configurationRef,sourceAudit,worker}));
  const artifact=await writeNew(dir+'/native-artifacts.json',{schema:1,kind:'actual-full384-native-supplement',actualArtifactConstruction:true,published:false,files,origin:ORIGIN,workerURL:'/sw.js',workerScope:'/',workerType:'module',sourceCohort:prep.sourceCohort,productCompilationIdentity:compilationIdentity,actualCore:NATIVE_BIND_PINS.core,actualCoreServedFiles:NATIVE_BIND_PINS.served,sourceReady:NATIVE_BIND_PINS.ready,compactPreparation:NATIVE_BIND_PINS.compact,actualWorkerCompiled:true,actualNativeInstallation:false,actualOfflineAcceptance:false,actualPlayerAcceptance:false,qualifiedAcceptance:false,testsRun:0,browserLaunches:0,playThroughs:0});
  const product=await writeNew(dir+'/native-product.json',{schema:1,kind:'actual-full384-native-worker-product',startedAtUTC,finishedAtUTC:new Date().toISOString(),actualBinderPID:process.pid,actualExecArgv:process.execArgv,binder:await ref('scripts/campaignCompleteNativeEditionBuild.mjs'),actualCore:NATIVE_BIND_PINS.core,actualCoreServedFiles:NATIVE_BIND_PINS.served,sourceReady:NATIVE_BIND_PINS.ready,compactPreparation:NATIVE_BIND_PINS.compact,originalContentProduct:prep.actualContentProduct,originalCatalog:prep.originalCatalog,sourceCohort:prep.sourceCohort,productCompilationIdentity:compilationIdentity,maps:384,castRows:388,districts:prep.actualDistricts,registeredModels:prep.registeredModels,unresolvedMeanings:prep.unresolvedModelMeanings,configuration,configurationRef,shellManifest,shellFiles:shellFiles.length,shellBytes,largestShellFileBytes:Math.max(...shellFiles.map(r=>r.bytes)),originalShellBounds:{files:256,totalBytes:33554432,perFileBytes:16777216},auxiliaryFiles,auxiliaryBudgetBytes:1048576,worker,workerEntry:entryRef,actualWorkerChild:workerChild,actualWorkerInputs:sourceAudit,rawMetafile,artifact,previousNativeProduct:previousPin,exactReviewQueueTailSHA256:NATIVE_BIND_PINS.syncTailSHA256,originalDownloadPrimitivesPreserved:true,lastUsableActiveAndPreviousPacksRetained:true,earlyFetchListenerBeforeCatalogAdmission:true,fullOriginalEngineAndVocabulary:true,immutableAliasedMediaFiles:7582,copiedMediaBytes:0,actualFinalNormalDemoCoreCompiled:true,actualWorkerCompiled:true,actualArtifactConstruction:true,actualNativeInstallation:false,actualOfflineAcceptance:false,actualPlayerAcceptance:false,qualifiedAcceptance:false,testSuiteRuns:0,browserLaunches:0,playThroughs:0,published:false,requiredReserveBytes:RESERVE,freeBytesAfterBinding:await capacity()});
  console.log(JSON.stringify({artifact,product,actualWorkerChild:workerChild,actualBinderPID:process.pid,workerBytes:worker.bytes,shellFiles:shellFiles.length,shellBytes,maps:384,castRows:388,copiedMediaBytes:0,actualArtifactConstruction:true,actualNativeInstallation:false,actualOfflineAcceptance:false,actualPlayerAcceptance:false,published:false}));return{artifact,product};
}
if(process.argv[1]===fileURLToPath(import.meta.url)){assert(process.argv.length===3||process.argv.length===5);await bindNative(process.argv[2],process.argv.length===5?{path:process.argv[3],sha256:process.argv[4]}:null);}
