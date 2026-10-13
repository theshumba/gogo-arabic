import fs from 'node:fs/promises';
import path from 'node:path';
import assert from 'node:assert/strict';
import {pin,ref,physical,stable,requireCapacity} from './campaignCompletePreviewCore.mjs';

const parentRef={path:'.local/campaignCompletePlayableProduct/final-story-pocket-entry-v8/entry-descriptor.json',sha256:'a1d324a0f78a201760f401867020c6305ec3e338ebb7798e6bbe3e726383dfc1'};
const directory='.local/campaignCompleteNextProduct/origin-3252-v1';
await assert.rejects(fs.access(physical(directory)),{code:'ENOENT'});
await requireCapacity(1024*1024);
const parent=JSON.parse(await pin(parentRef));
assert.deepEqual(parent.origins,['http://127.0.0.1:3250']);
const write=async(file,bytes)=>{await fs.mkdir(path.dirname(physical(file)),{recursive:true});await fs.writeFile(physical(file),bytes,{flag:'wx'});return ref(file);};
const change=async(input,file)=>{
  const original=(await pin(input)).toString();
  const before='"http://127.0.0.1:3250"',after='"http://127.0.0.1:3252"';
  assert.equal(original.split(before).length,2,'Exactly one origin literal must exist');
  const result=original.replace(before,after);
  assert.equal(result.replace(after,before),original);
  return write(file,Buffer.from(result));
};
const bootstrap=await change(parent.bootstrap,directory+'/bootstrap.js');
const nativeBootstrap=await change(parent.nativeGate.effectiveSource,directory+'/source/src/services/campaignCompleteNativeEditionBootstrap.js');
const layer=await write(directory+'/layer-overlay.json',Buffer.from(stable({schemaVersion:1,baseProposalSHA256:'429f6549e17dca808184100c7faaa38089b0dc09f69e46549bb13aa8cd3c58c0',label:'Separate 3252 origin preserving the running 3250 game',files:[{file:parent.nativeGate.file,candidate:nativeBootstrap.path,beforeSHA256:parent.nativeGate.effectiveSource.sha256,afterSHA256:nativeBootstrap.sha256}],media:[],sourceOnly:true,published:false})));
const entryDescriptor=await write(directory+'/entry-descriptor.json',Buffer.from(stable({...parent,parentFinalEntry:parentRef,directory,origins:['http://127.0.0.1:3252'],bootstrap,nativeGate:{...parent.nativeGate,sourceLayer:layer,effectiveSource:nativeBootstrap},constructor:await ref('scripts/campaignCompleteNextProductOriginPrepare.mjs'),storage:'Normal and demo keep their separate keys on 3252. Existing 3001, 3248 and 3250 games and saves are preserved.',sourceEdits:[{file:parent.nativeGate.file,beforeText:'"http://127.0.0.1:3250"',afterText:'"http://127.0.0.1:3252"'}],finalMetadataComposition:{actualChildPID:process.pid,atUTC:new Date().toISOString(),sourceOnly:true,method:'Exact pinned current entry with one loopback origin successor'},testsRun:false,browserLaunches:0,playThroughs:0,published:false})));
console.log(JSON.stringify({entryDescriptor,layer,bootstrap,nativeBootstrap,published:false}));
