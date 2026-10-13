// Fixed3250 successor, frozen finalizerSHA 646cbd141b46eaa45989f08b936fe94c1fcf552747b07b14166a7b045748adae.
import fs from 'node:fs/promises';
import path from 'node:path';
import assert from 'node:assert/strict';
import {pin,ref,physical,stable,requireCapacity} from './campaignCompletePreviewCore.mjs';

assert.equal(process.argv.length,6,'Supply actual core product and native artifact descriptors with hashes');
const [corePath,coreSHA,nativePath,nativeSHA]=process.argv.slice(2);
const coreRef={path:corePath,sha256:coreSHA}, nativeRef={path:nativePath,sha256:nativeSHA};
const core=JSON.parse(await pin(coreRef)), native=JSON.parse(await pin(nativeRef));
assert(corePath.startsWith('.local/campaignCompletePlayableProduct/builds/')&&corePath.endsWith('/core-product.json'));
assert.equal(core.actualProductCompiled,true);assert.equal(core.published,false);
assert.equal(native.actualArtifactConstruction,true);assert.equal(native.published,false);
const entry=JSON.parse(await pin(core.entryDescriptor));assert.deepEqual(entry.origins,['http://127.0.0.1:3250']);
const inventory=JSON.parse(await pin(core.servedFiles));
const files=new Map(inventory.files.map(row=>[row.file,row]));
assert(Array.isArray(native.files)&&native.files.length>0);
for(const row of native.files){
  assert(row.file&&!row.file.startsWith('/')&&!row.file.split('/').includes('..'));
  await pin(row);
  const old=files.get(row.file);
  if(old){assert.equal(old.sha256,row.sha256,'Conflicting final file');assert.equal(old.bytes,row.bytes);}
  else files.set(row.file,{...row,borrowed:true,nativeArtifact:true});
}
for(const required of ['index.html','bootstrap.js','sw.js','manifest.webmanifest'])assert(files.has(required),required);
for(const row of files.values())await pin(row);
const directory=path.posix.dirname(corePath);
const write=async(file,value)=>{const bytes=Buffer.from(stable(value));await requireCapacity(bytes.length);await fs.writeFile(physical(file),bytes,{flag:'wx'});return ref(file);};
const servedFiles=await write(directory+'/final-served-files.json',{schemaVersion:1,files:[...files.values()].sort((a,b)=>a.file.localeCompare(b.file)),coreProduct:coreRef,nativeArtifacts:nativeRef,copiedMediaBytes:0});
const product={...core,kind:'campaign-complete-local-playable-product',coreProduct:coreRef,nativeArtifacts:nativeRef,servedFiles,
  nativeWorkerBindingPending:false,nativeArtifactsBuilt:true,fullSourceScopePreserved:true,normalAndDemoEntryBuilt:true,
  actualFinalizerPID:process.pid,finalizedAtUTC:new Date().toISOString(),localURL:'http://127.0.0.1:3250/',
  actualInstalled:false,actualOfflineAcceptance:false,actualPlayerAcceptance:false,qualifiedAcceptance:false,rightsAcceptance:false,ownerAcceptance:false,
  testsRun:false,browserLaunches:0,playThroughs:0,published:false};
const receipt=await write(directory+'/final-product.json',product);
console.log(JSON.stringify({receipt,servedFiles,fileCount:files.size,nativeArtifactsBuilt:true,actualProductCompiled:true,url:product.localURL,published:false}));
