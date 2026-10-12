// Source fixtures only: real, muted Firefox DOM and authored maps, never an earned parent.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import {firefox} from 'playwright';
import {silentFirefoxPrefs,silenceFirefoxPage} from './silent-firefox.mjs';
import {guidedBoatyardGuidance as originalV4} from './guidedBoatyardControlsV4.mjs';
import {getOpeningMap,openingBlocked} from '../src/data/opening/placements.js';
import {freshCoastalBoatyardWork} from '../src/data/oasis/coastalBoatyardWork.js';
import {guidedBoatyardActualTargetAt} from './guidedBoatyardTargetsV3.mjs';

const version=process.env.GOGO_GUIDED_BOATYARD_TEST_VERSION||'5';
const out=process.env.GOGO_GUIDED_BOATYARD_V5_TEST_OUTPUT;
assert(out?.startsWith('.local/guidedBoatyard/diagnosis5/'));
assert.equal(await fs.stat(out).catch(()=>null),null,'Keep earlier fixture evidence');
await fs.mkdir(out,{recursive:true});
const controls=version==='4'?null:await import('./guidedBoatyardControlsV5.mjs');
const motion=version==='4'?null:await import('./guidedBoatyardMotionV5.mjs');
const browser=await firefox.launch({headless:true,firefoxUserPrefs:silentFirefoxPrefs()});
const observations={sourceFixture:true,actualGameLoaded:false,actualSaveLoaded:false,version,checks:[],failures:[],published:false};
const record=()=>fs.writeFile(out+'/observations.json',JSON.stringify(observations,null,2)+'\n');
const initial=()=>({map:'fixture',position:{x:1,y:1,dir:'down'},words:{qarib:{taughtAt:1,modalities:{listen:{taughtAt:1,independent:1}}}},letters:{},trial:null,trialHistory:[]});
function html({review=false,unknown=null,reopens=0,changeLearning=false,returningTop=700}={}){
 return `<style>body{margin:0}#world{position:absolute;inset:0 0 150px 0}[data-opening-guide]{position:absolute;left:15px;top:700px;width:350px;height:110px}[role=dialog]{position:absolute;left:15px;top:400px;width:350px;background:linen}</style><button id="world" aria-label="Fixture world pointer">World</button><div data-opening-guide><span>Reach the harbour path</span><div><button>Look or talk</button></div></div><div id="host"></div><script>
 window.fixtureOpening=${JSON.stringify(initial())};window.fixtureCloses=0;window.fixturePointers=0;window.fixtureRemaining=${reopens};window.fixtureReturningTop=${returningTop};
 window.fixtureShow=function(heading='Do you remember?'){document.querySelector('[data-opening-guide]').style.display='none';document.querySelector('#host').innerHTML='<section role="dialog" aria-label="Opening moment"><h2>'+heading+'</h2>'+(heading==='Do you remember?'?'<div data-opening-question="qarib" data-modality="listen"><button>Hear the question</button><button>Show the word and meaning</button></div>':'')+'<button id="close">Close</button></section>';document.querySelector('#close').onclick=()=>{window.fixtureCloses++;${changeLearning?'window.fixtureOpening.words.qarib.modalities.listen.independent++;':''}document.querySelector('#host').innerHTML='';if(window.fixtureRemaining-->0)window.fixtureShow();else{const guide=document.querySelector('[data-opening-guide]');guide.style.display='block';guide.style.top=window.fixtureReturningTop+'px';}};};
 document.querySelector('#world').onclick=()=>{window.fixturePointers++;setTimeout(()=>window.fixtureShow(),10);};
 ${review?`window.fixtureShow(${JSON.stringify(unknown||'Do you remember?')});`:''}
 </script>`;
}
async function fixturePage(){const p=await browser.newPage({viewport:{width:390,height:844}});await silenceFirefoxPage(p);p.setDefaultTimeout(500);return p;}
const opening=p=>()=>p.evaluate(()=>structuredClone(window.fixtureOpening));
// Characterize the unchanged V4's exact two measurements across a real DOM transition.
async function v4Frame(p,{opening:read,evidence=[],betweenReads}={}){
 const guide=await originalV4(p,{opening:read,evidence});
 if(betweenReads)await betweenReads();
 const controls=await p.getByRole('button',{name:'Look or talk',exact:true}).evaluate(e=>{const r=e.parentElement.parentElement.getBoundingClientRect();return{x:r.x,y:r.y,width:r.width,height:r.height};});
 return {kind:'movement',guide,controls,viewport:{width:390,height:844}};
}
async function v4Outcome(p){await p.getByRole('dialog',{name:'Opening moment',exact:true}).waitFor({timeout:6000});return{kind:'dialog'};}
const frame=(p,opts)=>version==='4'?v4Frame(p,opts):controls.guidedBoatyardMovementFrame(p,opts);
const outcome=(p,opts)=>version==='4'?v4Outcome(p,opts):controls.guidedBoatyardPointerOutcome(p,opts);
async function check(name,body){await test(name,async()=>{const p=await fixturePage();try{observations.checks.push({name,passed:true,...await body(p)});await record();}catch(error){observations.failures.push({name,error:error.stack});await p.screenshot({path:out+'/'+observations.failures.length+'-failure.png'}).catch(()=>{});await record();throw error;}finally{await p.close();}});}

try{
await check('atomic movement frame does not combine the pre-review guide with the returning controls layout',async p=>{
 await p.setContent(html({returningTop:430}));const evidence=[];
 const betweenReads=async()=>{await p.evaluate(()=>window.fixtureShow());await p.getByRole('dialog',{name:'Opening moment'}).getByRole('button',{name:'Close',exact:true}).click();};
 const sample=await frame(p,{opening:opening(p),evidence,betweenReads});
 assert.equal(sample.guide.y,sample.controls.y,'Guide and movement controls must describe the same real DOM frame');
 assert.equal(sample.kind,'movement');assert.equal(sample.viewport.width,390);assert.equal(sample.viewport.height,844);
 await p.screenshot({path:out+'/atomic-frame.png'});return{sample,sourceFixture:true};
});
await check('atomic movement frame remains coherent while the real DOM reflows between browser turns',async p=>{
 await p.setContent(html());await p.evaluate(()=>{window.fixtureReflow=setInterval(()=>{const e=document.querySelector('[data-opening-guide]');e.style.top=e.style.top==='430px'?'700px':'430px';},3);});
 try{for(let n=0;n<30;n++){const sample=await frame(p,{opening:opening(p)});assert.equal(sample.guide.y,sample.controls.y,'No mixed screen layouts');}}finally{await p.evaluate(()=>clearInterval(window.fixtureReflow));}
 return{actualDOMSamples:30};
});
await check('a review appearing after a real pointer is retried instead of being accepted as a story dialog',async p=>{
 await p.setContent(html());const before=await opening(p)(),evidence=[];await p.mouse.click(195,300);
 const actual=await outcome(p,{opening:opening(p),beforeOpening:before,intent:'target',evidence});
 assert.equal(actual.kind,'review-retry','A due-word review is not the requested story or work dialog');assert.equal(await p.evaluate(()=>window.fixtureCloses),1);assert.equal(await p.evaluate(()=>window.fixturePointers),1);
 assert.equal(evidence.length,1);assert(evidence[0].actualPublicClose&&evidence[0].unchangedLearningVerified&&!evidence[0].creditedLearning);assert.deepEqual(await opening(p)(),before);
 return{actualPublicPointer:true,recognizedReviewClosed:true,learningCredited:false};
});
await check('a recognized review is closed before a coherent guide and controls frame is returned',async p=>{
 await p.setContent(html({review:true,reopens:1,returningTop:430}));const before=await opening(p)(),evidence=[];
 const sample=await frame(p,{opening:opening(p),evidence});assert.equal(sample.guide.y,430);assert.equal(sample.controls.y,430);assert.equal(evidence.length,2);assert.deepEqual(await opening(p)(),before);return{actualRecognizedCloses:2,frame:sample};
});
await check('unknown story teaching and trial dialogs are retained without movement or automatic dismissal',async p=>{
 for(const heading of ['Actual story turn','Learn this word','District trial']){await p.setContent(html({review:true,unknown:heading}));await assert.rejects(()=>frame(p,{opening:opening(p),evidence:[]}),/Do not dismiss story, teaching or trial dialogs/);assert.equal(await p.evaluate(()=>window.fixtureCloses),0);assert(await p.getByRole('heading',{name:heading,exact:true}).isVisible());}
 return{unknownDismissals:0};
});
await check('four recognized Close attempts are bounded and leave a persistent current review intact',async p=>{
 await p.setContent(html({review:true,reopens:10}));const evidence=[];await assert.rejects(()=>frame(p,{opening:opening(p),evidence}),/Four public review closures/);assert.equal(evidence.length,4);assert.equal(await p.evaluate(()=>window.fixtureCloses),4);assert(await p.getByRole('heading',{name:'Do you remember?',exact:true}).isVisible());return{actualCloses:4,currentReviewRetained:true};
});
await check('untaught or changed-learning reviews cannot be silently closed or credited',async p=>{
 await p.setContent(html({review:true}));await p.evaluate(()=>{window.fixtureOpening.words={};});await assert.rejects(()=>frame(p,{opening:opening(p),evidence:[]}),/genuinely taught/);assert.equal(await p.evaluate(()=>window.fixtureCloses),0);
 await p.setContent(html({review:true,changeLearning:true}));const evidence=[];await assert.rejects(()=>frame(p,{opening:opening(p),evidence}),/Public Close must not alter learning/);assert.equal(evidence.length,1);assert.equal(evidence[0].unchangedLearningVerified,false);assert.equal(evidence[0].transition,'failed');return{untaughtClosePrevented:true,changedLearningRejected:true};
});
await check('post-pointer unknown movement dialogs are retained and target dialogs remain caller validated',async p=>{
 await p.setContent(html({review:true,unknown:'Actual story turn'}));await assert.rejects(()=>outcome(p,{opening:opening(p),intent:'movement',evidence:[]}),/Unexpected dialog after a movement pointer/);assert.equal(await p.evaluate(()=>window.fixtureCloses),0);
 assert.equal((await outcome(p,{opening:opening(p),intent:'target',evidence:[]})).kind,'dialog');assert(await p.getByRole('heading',{name:'Actual story turn',exact:true}).isVisible());return{automaticUnknownCloses:0};
});
await check('actual authored harbour and supported kit targets use collision-valid public pointer plans',async()=>{
 const quay=getOpeningMap('arrivalquay',{}),target=quay.interactions.find(t=>t.id==='quay-lookout-path');assert(target);
 const coherent={kind:'movement',guide:{x:15,y:700,width:350,height:110},controls:{x:15,y:700,width:350,height:110},viewport:{width:390,height:844}};
 const plan=motion.guidedBoatyardApproachPlan(quay,{x:29,y:28,dir:'up'},target,coherent);assert.equal(plan.kind,'movement');assert(plan.route.length>0);assert(plan.route.every(p=>!openingBlocked(quay,p.x,p.y)));assert.equal(plan.route.at(-1).x,29);assert.equal(plan.route.at(-1).y,9);assert.deepEqual(plan.pointerTile,{x:29,y:8});
 const timber=getOpeningMap('coastalBoatyardTimber',{},undefined,undefined,{coastalBoatyard:{work:freshCoastalBoatyardWork()}}),rack=timber.interactions.find(t=>t.id==='coastalBoatyard-kit-rack');
 const supported=motion.guidedBoatyardApproachPlan(timber,{x:11,y:13,dir:'up'},rack,coherent);assert.equal(supported.kind,'target');assert.deepEqual(supported.pointerTile,{x:11,y:12});assert.equal(guidedBoatyardActualTargetAt(timber,supported.pointerTile.x,supported.pointerTile.y).id,rack.id);
 return{actualAuthoredMaps:2,sourceFixtureOnly:true};
});
await check('actual carry planning avoids authored people and portals and rejects mismatched frames',async()=>{
 const map=getOpeningMap('coastalBoatyardGate',{},undefined,undefined,{coastalBoatyard:{work:freshCoastalBoatyardWork()}});
 const coherent={kind:'movement',guide:{x:15,y:700,width:350,height:110},controls:{x:15,y:700,width:350,height:110},viewport:{width:390,height:844}};
 const plan=motion.guidedBoatyardCarryPlan(map,{x:29,y:27,dir:'down'},{x:31,y:27},coherent);assert(plan.route.length>0);assert(plan.route.every(p=>!openingBlocked(map,p.x,p.y)&&!map.people.some(t=>t.x===p.x&&t.y===p.y)&&!map.interactions.some(t=>t.warp&&t.x===p.x&&t.y===p.y)));assert.deepEqual(plan.route.at(-1),{x:31,y:27});
 assert.throws(()=>motion.guidedBoatyardCarryPlan(map,{x:29,y:27},{x:31,y:27},{...coherent,controls:{...coherent.controls,y:400}}),/movement frame/);return{actualCarryPlan:true,sourceFixtureOnly:true};
});
await check('a wide authored boat remains selectable from its right adjacent edge',async()=>{
 const map=getOpeningMap('coastalBoatyardSlip',{},undefined,undefined,{coastalBoatyard:{work:freshCoastalBoatyardWork()}}),boat=map.interactions.find(t=>t.id==='coastalBoatyard-boat');
 const actualLayout={kind:'movement',guide:{x:14,y:721,width:362,height:110},controls:{x:14,y:721,width:362,height:110},viewport:{width:390,height:844}};
 const plan=motion.guidedBoatyardApproachPlan(map,{x:30,y:22,dir:'left'},boat,actualLayout);
 assert.equal(plan.kind,'target');assert(plan.point.x>16&&plan.point.x<374&&plan.point.y>80&&plan.point.y<670);assert.equal(guidedBoatyardActualTargetAt(map,plan.pointerTile.x,plan.pointerTile.y).id,boat.id);
 assert.deepEqual(plan.pointerTile,{x:25,y:21});return{actualAuthoredWideObject:true,adjacentPosition:{x:30,y:22},requestedTargetPreserved:true,sourceFixtureOnly:true};
});
await check('a review after a completed map transition cannot demand a second pointer at the old portal',async p=>{
 await p.setContent(html({review:true}));const before=await opening(p)(),evidence=[];
 const actual=await outcome(p,{opening:opening(p),beforeOpening:before,intent:'warp',expectedMap:'fixture',evidence});
 assert.equal(actual.kind,'warp','The real persisted destination remains authoritative after a review Close');assert.equal(actual.map,'fixture');assert.equal(await p.evaluate(()=>window.fixtureCloses),1);assert.deepEqual(await opening(p)(),before);
 return{completedDestinationPreserved:true,sourceFixtureOnly:true};
});
await check('learning changed after a pointer is rejected before any review Close',async p=>{
 await p.setContent(html({review:true}));const before=await opening(p)();await p.evaluate(()=>window.fixtureOpening.words.qarib.modalities.listen.independent++);
 await assert.rejects(()=>outcome(p,{opening:opening(p),beforeOpening:before,intent:'target',evidence:[]}),/Public Close must not alter learning/);assert.equal(await p.evaluate(()=>window.fixtureCloses),0);return{preCloseCreditMismatchRejected:true,sourceFixtureOnly:true};
});
}finally{await browser.close();await record();}
