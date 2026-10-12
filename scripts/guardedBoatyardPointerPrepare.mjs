import fs from 'node:fs/promises';
import path from 'node:path';
import assert from 'node:assert/strict';
import {fileURLToPath} from 'node:url';
import {GUIDED_BOATYARD_ROOT,guidedBoatyardSHA,guidedBoatyardAppliedHost as v7Host} from './boatyardAuthoredTurnsPrepare.mjs';
export {GUIDED_BOATYARD_ROOT,guidedBoatyardSHA};
export const GUIDED_BOATYARD_MANIFEST='.local/guidedBoatyard/preparation8-guarded-pointer/manifest.json';
const V7='.local/guidedBoatyard/preparation7-authored-turns/manifest.json',V7_SHA='e91e7fce13901308827716ba39a34c95e5a43af487e7884f521a43acd2555968';
const read=file=>fs.readFile(path.join(GUIDED_BOATYARD_ROOT,file)),sha=guidedBoatyardSHA;
const originalPointer='await page.mouse.click(plan.point.x,plan.point.y);';
const guardedPointer="if(mode==='demo') await page.mouse.click(plan.point.x,plan.point.y);else if(!await guardedBoatyardPointer(page,plan.point,{opening,beforeOpening:o}))continue;";
export function deriveGuardedBoatyardHelper(text){
 assert.equal(text.split(originalPointer).length-1,2);
 return "import {guardedBoatyardPointer} from './guardedBoatyardPointer.mjs';\n"+text.replaceAll(originalPointer,guardedPointer);
}
export function restoreOriginalPublicHelper(text){
 const prefix="import {guardedBoatyardPointer} from './guardedBoatyardPointer.mjs';\n";
 assert(text.startsWith(prefix));assert.equal(text.split(guardedPointer).length-1,2);
 return text.slice(prefix.length).replaceAll(guardedPointer,originalPointer);
}
export async function guidedBoatyardAppliedHost(){
 const host=await v7Host(),bytes=await read(V7);assert.equal(sha(bytes),V7_SHA);
 const m=JSON.parse(bytes);assert.deepEqual(m.host,host);
 for(const [file,h]of Object.entries({...m.runtimeProvenancePins,...m.executables}))assert.equal(sha(await read(file)),h,file);
 for(const row of m.rows)for(const [file,h]of [[row.file,row.originalSHA256],[row.retained,row.originalSHA256],[row.candidate,row.loadedSHA256]])assert.equal(sha(await read(file)),h,file);
 return host;
}
export async function prepareGuardedBoatyardPointer(){
 const stats=await fs.statfs(GUIDED_BOATYARD_ROOT);assert(stats.bavail*stats.bsize>1.5*1024**3,'Keep the 1.5 GiB reserve');
 const host=await guidedBoatyardAppliedHost(),parent=JSON.parse(await read(V7)),row=parent.rows[0],bytes=await read(row.candidate);
 assert.equal(row.loadedSHA256,'5b4e69ff76b902aefcd8012b3cbc5600ad63fbd3cb02277aa5c76e4b564f3384');
 const directory=path.dirname(GUIDED_BOATYARD_MANIFEST);assert.equal(await fs.lstat(path.join(GUIDED_BOATYARD_ROOT,directory)).catch(()=>null),null);
 const candidate=directory+'/candidates/'+row.file,derived=deriveGuardedBoatyardHelper(bytes.toString());assert.equal(restoreOriginalPublicHelper(derived),bytes.toString());
 await fs.mkdir(path.dirname(path.join(GUIDED_BOATYARD_ROOT,candidate)),{recursive:true});await fs.writeFile(path.join(GUIDED_BOATYARD_ROOT,candidate),derived,{flag:'wx'});
 const updated={...row,candidate,loadedSHA256:sha(Buffer.from(derived)),inheritedCandidate:{path:row.candidate,sha256:row.loadedSHA256},onlyTwoNormalPointerDeliveriesAndImportChanged:true,demoPointerBranchExact:true,originalAuthoredBFSAndCollisionRules:true};
 const executables={};for(const file of ['scripts/guardedBoatyardPointer.mjs','scripts/guardedBoatyardPointerPrepare.mjs','scripts/guardedBoatyardPointerFirefox.mjs'])executables[file]=sha(await read(file));
 const inheritedPins={[V7]:V7_SHA,...parent.runtimeProvenancePins,...parent.executables,...Object.fromEntries(parent.rows.map(r=>[r.candidate,r.loadedSHA256]))};
 const manifest={...parent,version:8,scope:'Prevent a normal world pointer from answering a newly appeared automatic review',rows:[updated,...parent.rows.slice(1)],executables,runtimeProvenancePins:inheritedPins,inheritedV7:{path:V7,sha256:V7_SHA,provenancePins:Object.keys(inheritedPins).length},normalPointersUseCanvasActionability:true,demoPointerBranchExact:true,maximumCanvasClickWaitMilliseconds:1500,forcedCanvasClicks:false,unknownDialogsRetained:true,blockedPointerRequiresUnchangedLearning:true,authoredTurnGuardUnchanged:true,freshWholeNormalJourneyRequired:true,actualV8Preflight:false,actualV8WholeJourney:false,actualBrowser:false,actualPlayerAcceptance:false,published:false};
 await fs.writeFile(path.join(GUIDED_BOATYARD_ROOT,GUIDED_BOATYARD_MANIFEST),JSON.stringify(manifest,null,2)+'\n',{flag:'wx'});
 return{manifest:GUIDED_BOATYARD_MANIFEST,sha256:sha(await read(GUIDED_BOATYARD_MANIFEST)),rows:4,demoPointerBranchExact:true,originalSourceUnchanged:true,actualBrowser:false,published:false};
}
if(process.argv[1]===fileURLToPath(import.meta.url))console.log(JSON.stringify(await prepareGuardedBoatyardPointer()));
