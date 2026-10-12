import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {ROOT,OUT,read,json,sha,write} from './postStoryCompletePreviewCompose.mjs';
import {distinctRuntimeSource,NATIVE_SNAPSHOTS,ORIGINAL_SOURCE_SHA,ORIGINAL_PROOF_SHA,DistinctRefusal} from './postStoryCompletePreviewDistinctMaterialize.mjs';
export const FUNCTIONAL_OUT=OUT+'/functional';
export async function prepareFunctional({baseOverlayPath,baseOverlaySHA256}={}){
 if(!baseOverlayPath||!/^[a-f0-9]{64}$/.test(baseOverlaySHA256||''))throw new DistinctRefusal('BASE_PIN_REQUIRED','Declare the default materialized380 overlay and exact SHA256');
 const bytes=await read(baseOverlayPath);if(sha(bytes)!==baseOverlaySHA256)throw new DistinctRefusal('BASE_PIN','The default materialized overlay changed');
 if(sha(await read(OUT+'/source-overlay.json'))!==ORIGINAL_SOURCE_SHA||sha(await read(OUT+'/proof/source-proof.json'))!==ORIGINAL_PROOF_SHA)throw new DistinctRefusal('ORIGINAL_SOURCE_CHANGED','Preserve the original source/proof bytes');
 const base=JSON.parse(bytes);if(!base.mediaMaterializedPrivately||base.postStoryMaps!==80||base.postStoryCastRoles!==96)throw new DistinctRefusal('BASE_MEDIA_REQUIRED','The actual80-ground/382-row default materialization is required');
 const files=[...base.files],deltas=[],runtime=base.files.find(r=>r.file==='src/data/oasis/postStoryCompletePreviewRuntime.js');
 if(!runtime||sha(await read(runtime.candidate))!==runtime.afterSHA256)throw new DistinctRefusal('RUNTIME_FILE_PIN','The actual original callback source differs');
 const inputs=[{file:runtime.file,text:distinctRuntimeSource((await read(runtime.candidate)).toString()),before:runtime.afterSHA256},...await Promise.all(NATIVE_SNAPSHOTS.map(async key=>{const file='src/data/oasis/'+key+'Scene.js',prior=base.files.find(r=>r.file===file),bytes=await read(prior?.candidate||file);return {file,text:bytes.toString(),before:prior?.afterSHA256||sha(bytes)};}))];
 for(const row of inputs){const candidate=FUNCTIONAL_OUT+'/source/'+row.file;await write(candidate,row.text);const old=files.findIndex(r=>r.file===row.file),delta={file:row.file,candidate,beforeSHA256:row.before,afterSHA256:sha(Buffer.from(row.text))};deltas.push(delta);if(old<0)files.push(delta);else files[old]={...delta,beforeSHA256:files[old].beforeSHA256};}
 const overlay={...base,label:'Preserved380 source successor using the actual native work-object callbacks',files,sourceOnly:true,functionalSourceParent:{file:baseOverlayPath,sha256:baseOverlaySHA256},castPlaceholderRoles:84,actualApplication:false,actualBuild:false,actualBrowser:false,actualPlayed:false,ownerAcceptance:false};
 await write(FUNCTIONAL_OUT+'/overlay.json',JSON.stringify(overlay,null,2)+'\n');await write(FUNCTIONAL_OUT+'/source-delta.json',JSON.stringify({sourceOnly:true,parent:{file:baseOverlayPath,sha256:baseOverlaySHA256},rows:deltas,oldSourceOverlaySHA256:ORIGINAL_SOURCE_SHA,oldSourceProofSHA256:ORIGINAL_PROOF_SHA,actualApplication:false,actualBuild:false,actualPlayed:false},null,2)+'\n');
 return overlay;
}
if(process.argv[1]&&path.resolve(process.argv[1])===fileURLToPath(import.meta.url)){const at=process.argv.indexOf('--base-overlay'),h=process.argv.indexOf('--base-sha');try{const result=await prepareFunctional({baseOverlayPath:at<0?null:process.argv[at+1],baseOverlaySHA256:h<0?null:process.argv[h+1]});console.log(JSON.stringify({overlay:FUNCTIONAL_OUT+'/overlay.json',sha256:sha(await read(FUNCTIONAL_OUT+'/overlay.json')),sourceRows:result.files.length,sourceOnly:true,actualPlayed:false}));}catch(error){console.error(JSON.stringify({refusal:error.code||'SOURCE_EXCEPTION',message:error.message}));process.exitCode=1;}}
