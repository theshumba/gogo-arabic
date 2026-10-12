// Actual muted Firefox DOM fixtures with synthetic learning, no game or player save.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import {firefox} from 'playwright';
import {silentFirefoxPrefs,silenceFirefoxPage} from './silent-firefox.mjs';
import {guardedBoatyardPointer} from './guardedBoatyardPointer.mjs';
import {guidedBoatyardMovementFrame,guidedBoatyardPointerOutcome} from './guidedBoatyardControlsV5.mjs';
const out=process.env.GOGO_GUARDED_POINTER_FIXTURE_OUTPUT;
assert(out?.startsWith('.local/guardedBoatyardPointer/fixtures/'));assert.equal(await fs.stat(out).catch(()=>null),null);
await fs.mkdir(out,{recursive:true});
const before=process.env.GOGO_GUARDED_POINTER_PHASE==='before';
const browser=await firefox.launch({headless:true,firefoxUserPrefs:silentFirefoxPrefs()});
const rows=[];
function html({race=false,unknown=false,target=false,offset=false,changeLearning=false}={}){
 return `<style>body{margin:0}[aria-label="Opening world"]{position:absolute;left:${offset?20:0}px;top:${offset?10:0}px}canvas{display:block;width:${offset?350:390}px;height:${offset?680:700}px}[data-opening-guide]{position:absolute;left:15px;top:700px;width:350px;height:110px}[role=dialog]{position:absolute;left:15px;top:400px;width:350px;height:280px;background:linen}#answer{position:absolute;left:100px;top:90px;width:200px;height:100px}</style><div aria-label="Opening world"><canvas width="390" height="700"></canvas></div><div data-opening-guide><span>Fixture harbour</span><div><button>Look or talk</button></div></div><div id="host"></div><script>
 window.fixtureOpening={words:{qarib:{taughtAt:1,modalities:{read:{taughtAt:1,independent:1}}}},letters:{},trial:null,trialHistory:[]};window.fixtureWorldClicks=0;window.fixtureWrongAnswers=0;window.fixtureCoordinates=[];
 window.fixtureShow=function(unknown=false){document.querySelector('#host').innerHTML='<section role="dialog" aria-label="Opening moment"><h2>'+(unknown?'Fixture story':'Do you remember?')+'</h2>'+(unknown?'':'<div data-opening-question="qarib" data-modality="read"><button>Show the word and meaning</button><button id="answer">Fixture wrong answer</button></div>')+'<button id="close">Close</button></section>';document.querySelector('#close').onclick=()=>document.querySelector('#host').innerHTML='';const answer=document.querySelector('#answer');if(answer)answer.onclick=()=>{window.fixtureWrongAnswers++;window.fixtureOpening.words.qarib.modalities.read.independent++;};};
 const canvas=document.querySelector('canvas');canvas.addEventListener('click',event=>{window.fixtureWorldClicks++;window.fixtureCoordinates.push({x:event.clientX,y:event.clientY});${target?'window.fixtureShow(true);':''}});
 ${race?`canvas.addEventListener('pointermove',()=>{window.fixtureShow();${changeLearning?'window.fixtureOpening.words.qarib.modalities.read.independent++;':''}},{once:true});`:''}
 ${unknown?'window.fixtureShow(true);':''}
 </script>`;
}
const opening=p=>()=>p.evaluate(()=>structuredClone(window.fixtureOpening));
const pointer=async(p,point,options)=>{if(before){await p.mouse.click(point.x,point.y);return true;}return guardedBoatyardPointer(p,point,options);};
async function check(name,body){await test(name,async()=>{
 const p=await browser.newPage({viewport:{width:390,height:844}});await silenceFirefoxPage(p);
 try{const observation=await body(p);rows.push({name,passed:true,...observation});}
 catch(error){rows.push({name,passed:false,error:error.stack});await p.screenshot({path:out+'/'+rows.length+'-failure.png'});throw error;}
 finally{await fs.writeFile(out+'/observations.json',JSON.stringify({sourceFixtureOnly:true,syntheticLearning:true,actualGameLoaded:false,actualSaveLoaded:false,published:false,checks:rows},null,2)+'\n');await p.close();}
});}
try{
 await check('A review born during pointer movement cannot receive an accidental answer',async p=>{
  await p.setContent(html({race:true}));const original=await opening(p)(),evidence=[];
  const delivered=await pointer(p,{x:195,y:520},{opening:opening(p),beforeOpening:original,evidence});
  assert.equal(delivered,false);assert.equal(await p.evaluate(()=>window.fixtureWrongAnswers),0);assert.equal(await p.evaluate(()=>window.fixtureWorldClicks),0);assert.deepEqual(await opening(p)(),original);
  await p.screenshot({path:out+'/review-retained-without-answer.png'});return {blocked:true,learningUnchanged:true,evidence};
 });
 await check('Public Close followed by the same canvas pointer retains learning and real coordinates',async p=>{
  await p.setContent(html({race:true}));const original=await opening(p)();await pointer(p,{x:195,y:520},{opening:opening(p),beforeOpening:original,evidence:[]});
  const closures=[];await guidedBoatyardMovementFrame(p,{opening:opening(p),evidence:closures,beforeOpening:original});
  assert.equal(await pointer(p,{x:195,y:520},{opening:opening(p),beforeOpening:original,evidence:[]}),true);assert.equal(await p.evaluate(()=>window.fixtureWorldClicks),1);assert.deepEqual(await p.evaluate(()=>window.fixtureCoordinates),[{x:195,y:520}]);assert.deepEqual(await opening(p)(),original);return{publicCloses:closures.length};
 });
 await check('An intended world target may open its caller-validated story dialog',async p=>{
  await p.setContent(html({target:true}));const original=await opening(p)();assert.equal(await pointer(p,{x:195,y:300},{opening:opening(p),beforeOpening:original,evidence:[]}),true);
  const outcome=await guidedBoatyardPointerOutcome(p,{opening:opening(p),beforeOpening:original,intent:'target'});assert.equal(outcome.kind,'dialog');assert.equal(outcome.callerMustValidateRequestedAction,true);return{actualWorldClicks:await p.evaluate(()=>window.fixtureWorldClicks)};
 });
 await check('An unknown teaching or story remains untouched before world input',async p=>{
  await p.setContent(html({unknown:true}));const original=await opening(p)();await assert.rejects(pointer(p,{x:195,y:520},{opening:opening(p),beforeOpening:original,evidence:[]}));assert.equal(await p.evaluate(()=>window.fixtureWorldClicks),0);assert.equal(await p.getByRole('heading',{name:'Fixture story',exact:true}).isVisible(),true);return{unrelatedDialogRetained:true};
 });
 await check('Offset canvas input preserves the authored viewport coordinates',async p=>{
  await p.setContent(html({offset:true}));const original=await opening(p)();assert.equal(await pointer(p,{x:195,y:300},{opening:opening(p),beforeOpening:original,evidence:[]}),true);assert.deepEqual(await p.evaluate(()=>window.fixtureCoordinates),[{x:195,y:300}]);return{coordinatesExact:true};
 });
 await check('Outside-canvas input and duplicate canvases are rejected',async p=>{
  await p.setContent(html({offset:true}));const original=await opening(p)();await assert.rejects(pointer(p,{x:1,y:1},{opening:opening(p),beforeOpening:original,evidence:[]}));await p.evaluate(()=>document.querySelector('[aria-label="Opening world"]').append(document.createElement('canvas')));await assert.rejects(pointer(p,{x:195,y:300},{opening:opening(p),beforeOpening:original,evidence:[]}));return{noWorldClicks:await p.evaluate(()=>window.fixtureWorldClicks)===0};
 });
 await check('A blocked input with changed learning is an error rather than a retry',async p=>{
  await p.setContent(html({race:true,changeLearning:true}));const original=await opening(p)();await assert.rejects(pointer(p,{x:195,y:520},{opening:opening(p),beforeOpening:original,evidence:[]}));return{unrelatedLearningChangeRejected:true};
 });
}finally{await browser.close();}
