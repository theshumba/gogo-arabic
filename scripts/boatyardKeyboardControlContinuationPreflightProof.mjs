// Read-only entry admission over three already genuine Arrival accounts. No browser or output reservation.
import fs from 'node:fs/promises';
import path from 'node:path';
import assert from 'node:assert/strict';
import {ROOT,NS,read,sha,pin,capacity,writeNew} from './boatyardKeyboardControlContinuationCore.mjs';
import {runBoatyardKeyboardControlContinuationFirefox} from './boatyardKeyboardControlContinuationFirefox.mjs';
import {coastalBoatyardRuntimePreflight} from './coastalBoatyardBrowserEvidence.mjs';

const base='.local/complete-game-evidence/coastal-arrival-delivery-reruns/reader-after-disk-recovery-20261011T225509Z/independent-played-arrival-cohort';
const cohort={file:base+'/cohort.json',sha256:'9e129a272529e83339be89bd4ba91ae9e7615b72e8a710fc70a0183d851f644c'};
const output=NS+'/preflight-proof01.json';
const runBase=path.join(ROOT,'.local/guidedBoatyard/runs');
const keys=['GOGO_PROFILE','GOGO_BOATYARD_PREDECESSOR','GOGO_BOATYARD_BASE_URL','GOGO_GUIDED_BOATYARD_MODE','GOGO_GUIDED_BOATYARD_OUTPUT'];
const saved=Object.fromEntries(keys.map(k=>[k,process.env[k]]));
const restore=()=>{for(const[k,v]of Object.entries(saved))v===undefined?delete process.env[k]:process.env[k]=v;};
await capacity();
await pin(cohort);
await assert.rejects(fs.access(path.join(ROOT,output)));
const before=await coastalBoatyardRuntimePreflight();
assert.equal(Object.keys(before).length,240);
const runsBefore=(await fs.readdir(runBase)).sort(),checks=[],parents=[];
async function check(name,fn){try{checks.push({name,passed:true,...await fn()});}catch(error){checks.push({name,passed:false,error:error.message,stack:error.stack});console.error(name+': '+error.message);}}
try{
  for(const profile of ['reader','letters','beginner']){
    const predecessor=base+'/evidence/gogo-coastal-arrival-'+profile+'-'+(profile==='letters'?'court-first':'warehouse-first');
    process.env.GOGO_PROFILE=profile;
    process.env.GOGO_BOATYARD_PREDECESSOR=predecessor;
    process.env.GOGO_BOATYARD_BASE_URL='http://127.0.0.1:3197';
    process.env.GOGO_GUIDED_BOATYARD_MODE='normal';
    process.env.GOGO_GUIDED_BOATYARD_OUTPUT='.local/guidedBoatyard/runs/keyboard15-readonly-'+process.pid+'-'+profile;
    await check('The real '+profile+' Arrival is admitted by the exact normal15 entry without a browser',async()=>{
      const result=await runBoatyardKeyboardControlContinuationFirefox({preflightOnly:true});
      assert.equal(result.version,15);assert.equal(result.profile,profile);assert.equal(result.actualArrivalPredecessor,true);assert.equal(result.actualBrowser,false);assert.equal(result.actualOutputCreated,false);
      await assert.rejects(fs.access(path.join(ROOT,process.env.GOGO_GUIDED_BOATYARD_OUTPUT)));
      const pins={};for(const file of['result.json','final-state.json','actual-coastal-arrival-backup.json','exit-code.txt'])pins[predecessor+'/'+file]=sha(await read(predecessor+'/'+file));
      parents.push({profile,predecessor,existingGenuineArrivalOnly:true,pins,entryReadOnlyPreflight:result});
      return{profile,actualExistingParent:true,actualNewParent:false,outputCreated:false};
    });
  }
  await check('The installed Phaser keyboard input receives window bubble events after the document guard',async()=>{
    const file='node_modules/phaser/src/input/keyboard/KeyboardManager.js',source=(await read(file)).toString();
    assert(source.includes('this.target = config.inputKeyboardEventTarget;'));
    assert(/if \(!this\.target && window\)\s*\{\s*this\.target = window;/.test(source));
    assert(source.includes("target.addEventListener('keydown', this.onKeyDown, false);"));
    assert(source.includes("target.addEventListener('keyup', this.onKeyUp, false);"));
    assert(source.includes('event.defaultPrevented || !_this.enabled || !_this.manager'));
    const scene='src/game/scenes/OpeningScene.js',s=(await read(scene)).toString();assert(s.includes("this.input.keyboard.addKeys('UP,DOWN,LEFT,RIGHT,W,A,S,D,SPACE,SHIFT')"));
    const world='src/components/Opening/OpeningWorld.jsx',w=(await read(world)).toString();assert(!w.includes('eventTarget:'));assert(!w.includes('inputKeyboardEventTarget'));
    return{installedSourcePins:{[file]:sha(await read(file)),[scene]:sha(await read(scene)),[world]:sha(await read(world))},documentCaptureBeforeActualAppBubble:true,keyupNeverCancelled:true,actualNativeKeyboardEvents:false};
  });
  await check('Demo is rejected by the normal15 entry before browser or output creation',async()=>{
    process.env.GOGO_GUIDED_BOATYARD_MODE='demo';await assert.rejects(runBoatyardKeyboardControlContinuationFirefox({preflightOnly:true}));process.env.GOGO_GUIDED_BOATYARD_MODE='normal';
    return{actualBrowser:0};
  });
  await check('A real different-profile parent cannot be projected as a beginner Arrival',async()=>{
    process.env.GOGO_PROFILE='beginner';process.env.GOGO_BOATYARD_PREDECESSOR=base+'/evidence/gogo-coastal-arrival-letters-court-first';await assert.rejects(runBoatyardKeyboardControlContinuationFirefox({preflightOnly:true}));return{actualBrowser:0};
  });
  await check('Preflight created no game output and changed no original runtime byte',async()=>{
    assert.deepEqual((await fs.readdir(runBase)).sort(),runsBefore);assert.deepEqual(await coastalBoatyardRuntimePreflight(),before);return{originalRuntimeFilesExact:240,gameOutputsCreated:0};
  });
}finally{restore();}
const failed=checks.filter(c=>!c.passed).length;
const proof={schemaVersion:1,sourceOnly:true,readOnlyEntryPreflights:true,cohort,parents,checks,passed:checks.length-failed,failed,skipped:0,actualExistingArrivalParentsValidated:parents.length,normalVersion:15,actualNewPlayedParents:0,actualGame:false,actualBrowser:0,actualNativeKeyboardInput:false,actualPlan:false,actualCohort:false,actualBuild:false,actualWhole:false,sharedWrites:0,published:false};
await writeNew(output,proof);
console.log(JSON.stringify({sourceOnly:true,normalVersion:15,passed:proof.passed,failed,skipped:0,actualExistingArrivalParentsValidated:parents.length,actualNewPlayedParents:0,actualBrowser:0,actualWhole:false,published:false}));
if(failed)process.exitCode=1;
