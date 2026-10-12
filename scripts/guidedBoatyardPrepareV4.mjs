// Pin two private executable derivatives without changing the signed game hosts.
import fs from 'node:fs/promises';
import path from 'node:path';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {fileURLToPath} from 'node:url';
export const GUIDED_BOATYARD_ROOT=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
export const GUIDED_BOATYARD_MANIFEST='.local/guidedBoatyard/preparation4/manifest.json';
const transaction='.local/complete-game-evidence/coastalBoatyard-after-whole-arrival-20261011T232730Z/transaction.json';
const transactionSHA='edd5282c3e7ca22d36018f4f30d3601c12fdbc7bbf7239c1837d5f5cf5bf1518';
export const guidedBoatyardSHA=b=>createHash('sha256').update(b).digest('hex');
export async function guidedBoatyardAppliedHost(){
  const bytes=await fs.readFile(path.join(GUIDED_BOATYARD_ROOT,transaction));assert.equal(guidedBoatyardSHA(bytes),transactionSHA);
  const t=JSON.parse(bytes);assert.equal(t.rows.length,182);assert.equal(t.applied.length,182);
  for(const r of t.rows)assert.equal(guidedBoatyardSHA(await fs.readFile(path.join(GUIDED_BOATYARD_ROOT,r.file))),r.after,r.file);
  for(const [f,h]of Object.entries(t.ownerMixedFilePins))assert.equal(guidedBoatyardSHA(await fs.readFile(path.join(GUIDED_BOATYARD_ROOT,f))),h,f);
  const compiled='dist/sw.js',compiledSHA='99ea35010b46c28e34cb9347581c034ef42cb1ed9837f4ac6f0329008ab5a04b';
  assert.equal(guidedBoatyardSHA(await fs.readFile(path.join(GUIDED_BOATYARD_ROOT,compiled))),compiledSHA);
  const disk=await fs.statfs(GUIDED_BOATYARD_ROOT);assert(disk.bavail*disk.bsize>=1610612736,'Retain the actual disk reserve');
  return {transaction,transactionSHA256:transactionSHA,actualAppliedRows:182,ownerFilesExact:6,compiled,compiledSHA256:compiledSHA,published:false};
}
export async function prepareGuidedBoatyard(){
  const host=await guidedBoatyardAppliedHost(),directory=path.dirname(path.join(GUIDED_BOATYARD_ROOT,GUIDED_BOATYARD_MANIFEST));
  assert.equal(await fs.stat(directory).catch(()=>null),null,'Use fresh private preparation; preserve earlier evidence');
  const definitions=[
    {file:'scripts/coastalBoatyardBrowserHelpers.mjs',sha:'72f8a8078c64e30afb2c97d59079893598a54f281922906d3e265bddde4c7af5',derive(text){const needle="page.locator('[data-opening-guide]').boundingBox()";assert.equal(text.split(needle).length-1,2);const lookup="assert(target,'Actual registered native target '+id);";assert.equal(text.split(lookup).length-1,1);assert.equal(text.split('project(target)').length-1,2);return "import {guidedBoatyardGuidance} from './guidedBoatyardControlsV4.mjs';\nimport {guidedBoatyardPointerTarget} from './guidedBoatyardTargetsV3.mjs';\n"+text.replaceAll(needle,'guidedBoatyardGuidance(page,{opening})').replace(lookup,lookup+'const pointerTarget=guidedBoatyardPointerTarget(map,target);').replaceAll('project(target)','project(pointerTarget)');}},
    {file:'scripts/coastalBoatyardFirefoxDriver.mjs',sha:'4ea23b41bc1fc833c07c1780e4155367b48b375264fc89cf985ba139b575e6f7',derive(text){const needle="out='.local/coastalBoatyard/player/'+mode+'-'+profile+'-'+variant";assert.equal(text.split(needle).length-1,1);return text.replace(needle,'out=process.env.GOGO_GUIDED_BOATYARD_OUTPUT');}}
  ];
  const rows=[];
  for(const d of definitions){const before=await fs.readFile(path.join(GUIDED_BOATYARD_ROOT,d.file));assert.equal(guidedBoatyardSHA(before),d.sha);const candidate=Buffer.from(d.derive(before.toString())),base='.local/guidedBoatyard/preparation4/';const retained=base+'before/'+d.file,file=base+'candidates/'+d.file;await fs.mkdir(path.dirname(path.join(GUIDED_BOATYARD_ROOT,retained)),{recursive:true});await fs.mkdir(path.dirname(path.join(GUIDED_BOATYARD_ROOT,file)),{recursive:true});await fs.writeFile(path.join(GUIDED_BOATYARD_ROOT,retained),before,{flag:'wx'});await fs.writeFile(path.join(GUIDED_BOATYARD_ROOT,file),candidate,{flag:'wx'});rows.push({file:d.file,originalSHA256:d.sha,retained,candidate:file,loadedSHA256:guidedBoatyardSHA(candidate),originalDiskSourceUnchanged:true});}
  const executableFiles=['scripts/guidedBoatyardTargetsV3.mjs','scripts/guidedBoatyardControlsV4.mjs','scripts/guidedBoatyardPrepareV4.mjs','scripts/guidedBoatyardFirefoxV4.mjs','scripts/silent-firefox.mjs','scripts/recordWholeGoalProcess.mjs'],executables={};
  for(const f of executableFiles)executables[f]=guidedBoatyardSHA(await fs.readFile(path.join(GUIDED_BOATYARD_ROOT,f)));
  const manifest={schemaVersion:1,host,rows,executables,publicMovementOnly:true,requestedTileUsesActualSceneTargetAt:true,maximumRecognizedPublicReviewCloses:4,transitionTimeoutMilliseconds:5000,unchangedLearningVerifiedAfterClose:true,sceneStoreClockWrites:false,creditedLearning:false,actualPlayerAcceptance:false};
  await fs.writeFile(path.join(GUIDED_BOATYARD_ROOT,GUIDED_BOATYARD_MANIFEST),JSON.stringify(manifest,null,2)+'\n',{flag:'wx'});
  return {manifest:GUIDED_BOATYARD_MANIFEST,sha256:guidedBoatyardSHA(await fs.readFile(path.join(GUIDED_BOATYARD_ROOT,GUIDED_BOATYARD_MANIFEST))),rows:rows.length,host,actualPlayerAcceptance:false};
}
if(process.argv[1]===fileURLToPath(import.meta.url))console.log(JSON.stringify(await prepareGuidedBoatyard()));
