import fs from 'node:fs/promises';
import path from 'node:path';
import assert from 'node:assert/strict';
import {fileURLToPath} from 'node:url';
import {GUIDED_BOATYARD_ROOT,guidedBoatyardSHA,guidedBoatyardAppliedHost as v6Host} from './boatyardPublicTravelPrepare.mjs';
export {GUIDED_BOATYARD_ROOT,guidedBoatyardSHA};
export const GUIDED_BOATYARD_MANIFEST='.local/guidedBoatyard/preparation7-authored-turns/manifest.json';
const V6='.local/guidedBoatyard/preparation6-public-travel/manifest.json',V6_SHA='24cd45eed7ba1b8612bd8639c9162e4530b9f57927216585a0656a717e6b083d';
const ORIGINAL='scripts/coastalBoatyardNormalJourney.mjs',ORIGINAL_SHA='83b6f0e0812dde1029926f46c373bd91a0118bca0248aa3e302050e524e5a25d';
const read=file=>fs.readFile(path.join(GUIDED_BOATYARD_ROOT,file));
const sha=guidedBoatyardSHA;
export async function guidedBoatyardAppliedHost(){
 const host=await v6Host(),bytes=await read(V6);assert.equal(sha(bytes),V6_SHA);
 const manifest=JSON.parse(bytes);assert.deepEqual(manifest.host,host);
 for(const [file,hash]of Object.entries({...manifest.runtimeProvenancePins,...manifest.executables}))assert.equal(sha(await read(file)),hash,file);
 for(const row of manifest.rows)for(const [file,hash]of [[row.file,row.originalSHA256],[row.retained,row.originalSHA256],[row.candidate,row.loadedSHA256]])assert.equal(sha(await read(file)),hash,file);
 assert.equal(sha(await read(ORIGINAL)),ORIGINAL_SHA);
 assert.equal(sha(await read('src/data/oasis/coastalBoatyard.js')),'cc0e9c1c7279cdbcfd06e4e6e52ba2058dc80fef44e249151a1034b2b8d2d697');
 assert.equal(sha(await read('src/data/oasis/coastalBoatyardWork.js')),'aaddd9e81bc427d0ddd40bd99f2fb258165e67fa3343d9f98a6ffa2e67762d3c');
 return host;
}
export function deriveBoatyardAuthoredTurns(text){
 const needle='assert.equal(turns.length,26);';assert.equal(text.split(needle).length-1,1);
 return "import {assertBoatyardAuthoredTurns} from './boatyardAuthoredTurns.mjs';\n"+text.replace(needle,'assertBoatyardAuthoredTurns(turns,variant);');
}
export async function prepareBoatyardAuthoredTurns(){
 const stats=await fs.statfs(GUIDED_BOATYARD_ROOT);assert(stats.bavail*stats.bsize>1.5*1024**3,'Keep the 1.5 GiB reserve');
 const host=await guidedBoatyardAppliedHost(),v6=JSON.parse(await read(V6)),directory=path.dirname(GUIDED_BOATYARD_MANIFEST);
 assert.equal(await fs.lstat(path.join(GUIDED_BOATYARD_ROOT,directory)).catch(()=>null),null,'Keep every earlier preparation');
 const bytes=await read(ORIGINAL),candidateText=deriveBoatyardAuthoredTurns(bytes.toString());
 const retained=directory+'/before/'+ORIGINAL,candidate=directory+'/candidates/'+ORIGINAL;
 for(const file of [retained,candidate])await fs.mkdir(path.dirname(path.join(GUIDED_BOATYARD_ROOT,file)),{recursive:true});
 await fs.writeFile(path.join(GUIDED_BOATYARD_ROOT,retained),bytes,{flag:'wx'});await fs.writeFile(path.join(GUIDED_BOATYARD_ROOT,candidate),candidateText,{flag:'wx'});
 const row={file:ORIGINAL,originalSHA256:ORIGINAL_SHA,retained,candidate,loadedSHA256:sha(Buffer.from(candidateText)),onlyFalseCountAssertionAndGuardImportChanged:true,originalDiskSourceUnchanged:true};
 const executables={};for(const file of ['scripts/boatyardAuthoredTurns.mjs','scripts/boatyardAuthoredTurnsPrepare.mjs','scripts/boatyardAuthoredTurnsFirefox.mjs'])executables[file]=sha(await read(file));
 const inheritedPins={[V6]:V6_SHA,...v6.runtimeProvenancePins,...v6.executables,...Object.fromEntries(v6.rows.map(r=>[r.candidate,r.loadedSHA256]))};
 const manifest={...v6,version:7,scope:'Complete authored conversation identity without the false 26-turn count',rows:[...v6.rows,row],executables,runtimeProvenancePins:inheritedPins,inheritedV6:{path:V6,sha256:V6_SHA,entry:'scripts/boatyardPublicTravelFirefox.mjs',entrySHA256:'c277fef52cebbadf1dea3f2779b25a707fdbfb02281d0c2fdc4e5d06dd9dc375',provenancePins:Object.keys(inheritedPins).length},authoredConversations:8,authoredTurnsPerVariant:24,allAuthoredRepliesRequiredInOrder:true,normalStoryWorkReadingsAndTrialAssertionsPreserved:true,originalNormalStoryAndTrialBytesExact:false,onlyNormalCountGuardDerived:true,actualV6Preflight:false,actualV6WholeJourney:false,actualV7Preflight:false,actualV7WholeJourney:false,actualBrowser:false,actualPlayerAcceptance:false,published:false};
 await fs.writeFile(path.join(GUIDED_BOATYARD_ROOT,GUIDED_BOATYARD_MANIFEST),JSON.stringify(manifest,null,2)+'\n',{flag:'wx'});
 return {manifest:GUIDED_BOATYARD_MANIFEST,sha256:sha(await read(GUIDED_BOATYARD_MANIFEST)),rows:4,originalSourceUnchanged:true,actualBrowser:false,published:false};
}
if(process.argv[1]===fileURLToPath(import.meta.url))console.log(JSON.stringify(await prepareBoatyardAuthoredTurns()));
