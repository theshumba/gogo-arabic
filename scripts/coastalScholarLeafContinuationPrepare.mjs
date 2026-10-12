// One watched leaf changes in a private derivative. Original Scholar code stays exact.
import fs from 'node:fs/promises';
import path from 'node:path';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {fileURLToPath} from 'node:url';
export const SCHOLAR_LEAF_ROOT=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
export const SCHOLAR_LEAF_MANIFEST='.local/coastalScholarLeafContinuation/manifest.json';
export const SCHOLAR_LEAF_ORIGINAL='scripts/coastalScholarRegistration-browser-helpers.mjs';
export const scholarLeafSHA=bytes=>createHash('sha256').update(bytes).digest('hex');
const SOURCE_SHA='dafdb2fb937ccbc3ba2f5dfd22cfb424280ad4cda2e2f3ec5c992d2bbe8089fc';
export function deriveCoastalScholarLeafContinuation(source){
 const lines=source.split('\n'),index=lines.findIndex(line=>line.startsWith(' async function changed(previous)'));assert(index>=0);
 const before=lines[index];assert.equal(before.split('.coastalVoyage').length-1,1,'Require the exact frozen watcher mismatch');
 lines[index]=before.replace('.coastalVoyage','.coastalScholar');
 return{candidate:lines.join('\n'),changedLine:index+1,originalLine:before,newLine:lines[index],unchangedPrefixSHA256:scholarLeafSHA(Buffer.from(lines.slice(0,index).join('\n'))),unchangedSuffixSHA256:scholarLeafSHA(Buffer.from(lines.slice(index+1).join('\n')))};
}
export async function prepareCoastalScholarLeafContinuation(){
 const read=file=>fs.readFile(path.join(SCHOLAR_LEAF_ROOT,file)),baseline=JSON.parse(await read('.local/coastalScholarLeafContinuation/protected-before.json'));
 for(const row of baseline.files)assert.equal(scholarLeafSHA(await read(row.file)),row.sha256,row.file);
 const before=await read(SCHOLAR_LEAF_ORIGINAL);assert.equal(scholarLeafSHA(before),SOURCE_SHA);const derived=deriveCoastalScholarLeafContinuation(before.toString()),after=Buffer.from(derived.candidate);
 const retained='.local/coastalScholarLeafContinuation/before/'+SCHOLAR_LEAF_ORIGINAL,candidate='.local/coastalScholarLeafContinuation/candidate/'+SCHOLAR_LEAF_ORIGINAL;
 for(const file of [retained,candidate]){assert.equal(await fs.stat(path.join(SCHOLAR_LEAF_ROOT,file)).catch(()=>null),null);await fs.mkdir(path.dirname(path.join(SCHOLAR_LEAF_ROOT,file)),{recursive:true});}
 await fs.writeFile(path.join(SCHOLAR_LEAF_ROOT,retained),before,{flag:'wx'});await fs.writeFile(path.join(SCHOLAR_LEAF_ROOT,candidate),after,{flag:'wx'});
 const disk=await fs.statfs(SCHOLAR_LEAF_ROOT);assert(disk.bavail*disk.bsize>=1610612736);
 const manifest={schemaVersion:1,sourceOnly:true,original:SCHOLAR_LEAF_ORIGINAL,originalSHA256:SOURCE_SHA,retained,candidate,loadedSHA256:scholarLeafSHA(after),changedLine:derived.changedLine,originalLine:derived.originalLine,newLine:derived.newLine,unchangedPrefixSHA256:derived.unchangedPrefixSHA256,unchangedSuffixSHA256:derived.unchangedSuffixSHA256,changedLines:1,watchedLeaf:'coastalScholar',voyageWordAndTeachingImportsUnchanged:true,movementReadyAndCanonicalLearningCodeUnchanged:true,originalPreflightAndParentGuardsUnchanged:true,realSaveWrites:0,gameOrClockOrPoseWrites:0,actualPlayedParentsCreated:0,actualScholarAcceptance:false,published:false};
 assert.equal(await fs.stat(path.join(SCHOLAR_LEAF_ROOT,SCHOLAR_LEAF_MANIFEST)).catch(()=>null),null);
 await fs.writeFile(path.join(SCHOLAR_LEAF_ROOT,SCHOLAR_LEAF_MANIFEST),JSON.stringify(manifest,null,2)+'\n',{flag:'wx'});
 return{manifest:SCHOLAR_LEAF_MANIFEST,manifestSHA256:scholarLeafSHA(await read(SCHOLAR_LEAF_MANIFEST)),candidateSHA256:manifest.loadedSHA256,changedLines:1,sourceOnly:true,published:false};
}
if(process.argv[1]===fileURLToPath(import.meta.url))console.log(JSON.stringify(await prepareCoastalScholarLeafContinuation()));
