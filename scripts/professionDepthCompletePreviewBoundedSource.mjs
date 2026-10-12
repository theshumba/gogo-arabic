// Explicitly authorized small-source successor. Strict original writers and all
// product guards remain byte exact. This command never compiles a product.
import fs from 'node:fs/promises';
import path from 'node:path';
import assert from 'node:assert/strict';
import {fileURLToPath,pathToFileURL} from 'node:url';
import {ROOT,OUT,BASE,read,ref,pin,sha,capacity as strictCapacity,once} from './professionDepthCompletePreviewCompose.mjs';

const MAX_BYTES=20*1024*1024,MIN_FREE_BYTES=512*1024*1024;
async function available(){const value=await fs.statfs(ROOT,{bigint:true});return Number(value.bavail*value.bsize);}
export async function boundedProfessionSource(parentPin,focusLayerPin,name){
  assert(/^[a-z][a-z0-9-]{1,50}$/.test(name));const directory=OUT+'/'+name,toolDirectory=OUT+'/bounded-tools-'+name;
  await assert.rejects(fs.access(path.join(ROOT,directory)),{code:'ENOENT'});
  const originalPins=await Promise.all(['scripts/professionDepthCompletePreviewCompose.mjs','scripts/professionDepthCompletePreviewCheck.mjs','scripts/professionDepthCompletePreviewTemplates.mjs'].map(ref));
  const self=await ref('scripts/professionDepthCompletePreviewBoundedSource.mjs'),selfBytes=(await pin(self)).length;
  let written=selfBytes;const writes=[{...self,bytes:selfBytes,newSourceTool:true}],freeBefore=await available();
  assert(freeBefore-(MAX_BYTES-written)>=MIN_FREE_BYTES,'The declared full source allowance must retain 512 MiB');
  let refusal;
  try{await strictCapacity();refusal={refused:false,availableBytes:await available()};}catch(error){refusal={refused:true,reason:error.message,availableBytes:await available(),requiredReserveBytes:1610612736,actualChildPID:process.pid,originalGuard:originalPins[0]};}
  const budget={async capacity(){const free=await available();assert(free-(MAX_BYTES-written)>=MIN_FREE_BYTES,'Keep the 512 MiB source exception floor after the remaining allowance');return free;},async writeNew(file,value){
    assert(file.startsWith(directory+'/')||file.startsWith(toolDirectory+'/'));const bytes=typeof value==='string'||value instanceof Uint8Array?Buffer.from(value):Buffer.from(JSON.stringify(value,null,2)+'\n');assert(written+bytes.length<=MAX_BYTES,'The total new source allowance is 20 MiB');await budget.capacity();
    await fs.mkdir(path.dirname(path.join(ROOT,file)),{recursive:true});await fs.writeFile(path.join(ROOT,file),bytes,{flag:'wx'});written+=bytes.length;const result=await ref(file);writes.push({...result,bytes:bytes.length});return result;
  }};
  globalThis.__PROFESSION_DEPTH_BOUNDED_SOURCE_BUDGET__=budget;
  let compose=(await pin(originalPins[0])).toString();
  compose=once(compose,"from './professionDepthCompletePreviewTemplates.mjs';","from "+JSON.stringify(pathToFileURL(path.join(ROOT,originalPins[2].path)).href)+';');
  compose=once(compose,"export const ROOT=path.resolve(import.meta.dirname,'..');",'export const ROOT='+JSON.stringify(ROOT)+';');
  const strict=compose.match(/export async function capacity\([^\n]+/);assert(strict);
  compose=once(compose,strict[0],'export async function capacity(){return globalThis.__PROFESSION_DEPTH_BOUNDED_SOURCE_BUDGET__.capacity();}');
  const writer=compose.match(/export async function writeNew\([^\n]+/);assert(writer);
  compose=once(compose,writer[0],'export async function writeNew(file,value){return globalThis.__PROFESSION_DEPTH_BOUNDED_SOURCE_BUDGET__.writeNew(file,value);}');
  const composeTool=await budget.writeNew(toolDirectory+'/compose.mjs',compose);
  let check=(await pin(originalPins[1])).toString();check=once(check,"from './professionDepthCompletePreviewCompose.mjs';","from './compose.mjs';");
  const checkTool=await budget.writeNew(toolDirectory+'/check.mjs',check);
  const composer=await import(pathToFileURL(path.join(ROOT,composeTool.path)).href),result=await composer.composeProfession(parentPin,name,{focusLayerPin});
  const checker=await import(pathToFileURL(path.join(ROOT,checkTool.path)).href),sourceProof=await checker.checkProfession(result.layer,'final-source-01');
  for(const row of originalPins)await pin(row);
  const policy={schemaVersion:1,kind:'explicit-new-bounded-source-successor',authorization:'Root explicitly authorized final metadata and callbacks only, 20 MiB total new files and 512 MiB free after the declared allowance.',sourceOnly:true,parent:parentPin,focusLayer:focusLayerPin,base:BASE,originalPins,successor:self,generatedToolPins:[composeTool,checkTool],maximumNewBytes:MAX_BYTES,minimumFreeAfterDeclaredBytes:MIN_FREE_BYTES,freeBytesBefore:freeBefore,newBytesWrittenBeforeReceipt:written,newWrites:writes,freeBytesAfter:await available(),originalCapacityRefusal:refusal,originalProductReserveBytes:1610612736,productReserveCurrentlyMet:(await available())>=1610612736,originalAndProductGuardsChanged:false,actualSourceChildPID:process.pid,actualExecArgv:process.execArgv,actualCwd:process.cwd(),result,sourceProof,physicalMediaCopies:0,physicalWholeSourceCopies:0,actualProductCompiled:false,actualBrowser:false,actualPlayed:false,sourceFixtureLearnerRecordsEarned:false,actualNativeParent:false,ownerAcceptance:false,qualifiedAcceptance:false,nativeHumanAcceptance:false,rightsAcceptance:false,fullReleaseAcceptance:false,published:false};
  const receipt=await budget.writeNew(directory+'/bounded-source-receipt.json',policy);
  return {...result,...sourceProof,boundedReceipt:receipt,newBytesWritten:written,maximumNewBytes:MAX_BYTES,freeBytesAfter:await budget.capacity(),sourceOnly:true,actualProductCompiled:false};
}
if(process.argv[1]===fileURLToPath(import.meta.url)){
  assert.equal(process.argv.length,7);console.log(JSON.stringify(await boundedProfessionSource({path:process.argv[2],sha256:process.argv[3]},{path:process.argv[4],sha256:process.argv[5]},process.argv[6])));
}
