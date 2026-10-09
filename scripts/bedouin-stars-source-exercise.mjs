import assert from 'node:assert/strict';
import {freshBedouinStars,validateBedouinStars,applyBedouinStarsEvent,bedouinStarsConversation,bedouinStarsTurn,bedouinStarsReadings,BEDOUIN_STARS_LINES,STARS_RETURNS} from '../src/data/oasis/bedouinStars.js';
import {canonicalBedouinStarsCommand,bedouinStarsCanWrite} from '../src/data/oasis/bedouinStarsCommands.js';
import {BEDOUIN_STARS_WORDS,BEDOUIN_STARS_DISTRICT} from '../src/data/oasis/bedouinStarsCurriculum.js';
import {projectBedouinStarsSpace} from '../src/data/oasis/bedouinStarsProjection.js';
import {nativeSpaceBlocked} from '../src/data/oasis/nativePlaceTools.js';
import {BedouinStarsGuide} from '../src/game/systems/BedouinStarsGuide.js';
import {NativeGridWalker} from '../src/game/systems/NativeGridWalker.js';
import {buildBackup,readBackup} from '../src/services/saveManager.js';
export function exerciseStarsSource(prior,route){
 let state=readBackup(buildBackup(prior)).data,controller,playerWalker,halted=false,serial=0;const events=[],snapshots=[],restores=[],profile=state.opening.profile;
 assert.deepEqual(state.oasisJourney.campStars,freshBedouinStars());
 // Only the ten absent new words receive source teaching fixtures, without review strength.
 const mode=profile==='beginner'?'listen':'read';for(const id of Object.keys(BEDOUIN_STARS_WORDS)){assert.equal(state.opening.words[id],undefined);state.opening.words[id]={taughtAt:1,primary:mode,modalities:{[mode]:{taughtAt:1}}};}
 state.time={...state.time,isPaused:false};state.settings={...state.settings,reducedMotion:false};
 const story=()=>state.oasisJourney.campStars;
 const command=(e,p={})=>{const c=canonicalBedouinStarsCommand(state,e,false,p);if(!c)return null;const changed=applyBedouinStarsEvent(story(),c);assert.deepEqual(validateBedouinStars(story()),story());if(changed)events.push(c);return changed;};
 const reset=()=>controller=new BedouinStarsGuide(()=>state,()=>({map:state.opening.map,walker:playerWalker}),command,()=>halted);
 const move=(map,x,y,dir='up')=>{const projected=projectBedouinStarsSpace(map,story().work,story().personal);assert(projected&&!nativeSpaceBlocked(projected,x,y)&&!projected.people.some(p=>p.x===x&&p.y===y));state.opening.map=map;state.opening.position={x,y,dir};playerWalker=new NativeGridWalker(state.opening.position,()=>false);};
 const save=label=>snapshots.push({label,story:structuredClone(story()),opening:{map:state.opening.map,position:{...state.opening.position}}});
 const restore=()=>{const before=structuredClone(state),loaded=readBackup(buildBackup(state)).data;assert.deepEqual(loaded,before);state=loaded;playerWalker=new NativeGridWalker(state.opening.position,()=>false);reset();restores.push(story().phase);};
 const wait=phase=>{let ticks=0;while(story().work.phase!==phase&&ticks<5000){controller.tick(50);ticks++;if(ticks===50){save('partial-'+story().work.phase);restore();}}assert.equal(story().work.phase,phase);};
 const talk=()=>{
  const c=bedouinStarsConversation(story());assert(c);
  for(let n=0;n<c.turns.length;n++){
   const t=bedouinStarsTurn(story()),ctx={id:c.id,turn:story().turn,revision:story().revision};
   assert.equal(command({...ctx,type:'answer',mode:'selected',selected:t.answer,token:'unheard-'+serial++,at:1}),false);
   assert.equal(command({...ctx,type:'hear'}),true);const written=bedouinStarsCanWrite(state.opening,story());
   if(!written)for(const line of t.choices)assert.equal(command({...ctx,type:'model',line}),true);
   if(t.repeat){assert.equal(command({...ctx,type:'answer',mode:'selected',selected:t.answer,token:'unreplayed-'+serial++,at:1}),false);assert.equal(command({...ctx,type:'replay',line:t.repeat}),true);}
   if(n===0&&['comparison','correction'].includes(c.id)){for(const line of t.choices)command({...ctx,type:'model',line});assert.equal(command({...ctx,type:'answer',mode:'selected',selected:t.choices.find(id=>id!==t.answer),token:'wrong-'+serial++,at:1}),true);assert.equal(story().turn,0);restore();}
   assert.equal(command({...ctx,type:'answer',mode:written?'written':'selected',...(written?{text:BEDOUIN_STARS_LINES[t.answer].ar}:{selected:t.answer}),token:'answer-'+serial++,at:2}),true);
   if(n===0&&c.id==='plan')restore();
  }
 };
 move('watchground',32,29);reset();assert.equal(command({type:'start',route}),true);talk();assert.equal(command({type:'start-guide'}),true);
 move('charttent',13,12);controller.tick(50);const held=structuredClone(story().work);halted=true;for(let i=0;i<30;i++)controller.tick(50);assert.deepEqual(story().work,held);halted=false;
 wait('await-plan');move('watchground',34,26);assert.equal(command({type:'meet',person:'mahdiguide'}),true);talk();
 for(let i=0;i<3;i++){
  move('guidetent',13,12);wait('await-observation');const p=story().work.guide;move(p.map,p.x-1,p.y);assert.equal(command({type:'meet',person:'mahdiguide'}),true);const stop=bedouinStarsConversation(story()).id;talk();save(stop+'-confirmed');restore();
 }
 for(const[map,person,x,y]of [['observationshelter','lamisobserver',13,11],['charttent','sihamchartkeeper',13,11],['travellerstop','nawfaltraveller',28,23]]){move(map,x,y);assert.equal(command({type:'meet',person}),true);const id=bedouinStarsConversation(story()).id;talk();save(id+'-complete');restore();}
 move('guidetent',13,12);wait('await-report');assert.equal(story().reported,false);move('watchground',32,29);assert.equal(command({type:'meet',person:'nafisasurveyor'}),true);talk();save('report-complete');restore();
 for(const r of bedouinStarsReadings(story())){
  const p=projectBedouinStarsSpace(r.map,story().work,story().personal).objects.find(p=>p.id===r.object),support=p.on?projectBedouinStarsSpace(r.map,story().work).objects.find(o=>o.id===p.on):p;
  move(r.map,support.x,support.y+(support.h||1));assert.equal(command({type:'reading',id:r.id,selected:r.answer}),false);
  for(const line of r.models)assert.equal(command({type:'reading-model',id:r.id,line}),true);
  assert.equal(command({type:'reading',id:r.id,selected:r.models.find(id=>id!==r.answer)}),false);assert.equal(command({type:'reading',id:r.id,selected:r.answer}),true);
 }
 for(const[id,person]of Object.entries(STARS_RETURNS)){
  const maps=['watchground','ridgeroute','observationshelter','charttent','travellerstop','guidetent'].map(id=>projectBedouinStarsSpace(id,story().work)),m=maps.find(m=>m.people.some(p=>p.id===person)),p=m.people.find(p=>p.id===person),map=Object.keys({watchground:1,ridgeroute:1,observationshelter:1,charttent:1,travellerstop:1,guidetent:1}).find(id=>projectBedouinStarsSpace(id,story().work).name===m.name);
  move(map,p.x,p.y+1);assert.equal(command({type:'return',id}),true);
 }
 move('travellerstop',41,32);assert.equal(command({type:'discover'}),true);move('watchground',24,33);assert.equal(command({type:'rest'}),true);
 move('observationshelter',13,11);for(const id of ['horizon','peak']){assert.equal(command({type:'personal',id}),true);move('charttent',8,15);save('personal-'+id);move('observationshelter',13,11);}
 restore();assert.equal(story().readings.length,4);assert.equal(story().returns.length,6);assert.equal(story().attempts.filter(a=>a.correct).length,31);assert.equal(story().attempts.filter(a=>!a.correct).length,2);assert.equal(story().attempts.filter(a=>a.mode==='written').length,profile==='beginner'?0:5);assert.equal(story().repetitions,3);
 for(const[k,v]of Object.entries(prior.oasisJourney))if(k!=='campStars')assert.deepEqual(state.oasisJourney[k],v,k);for(const[k,v]of Object.entries(prior.opening.words))assert.deepEqual(state.opening.words[k],v,k);for(const k of ['letters','letterAttempts','trialHistory','facts'])assert.deepEqual(state.opening[k],prior.opening[k]);
 const done=structuredClone(story());assert.equal(command({type:'report-route'}),null);assert.deepEqual(story(),done);
 return {state,events,snapshots,restores,profile,route,panelHoldsGuide:true,sourceFixtures:'Actual retained Stories predecessor. Only ten new word teaching records are explicit fixtures with no review strength; actual source approach assignments and media-ended/model events are fixtures. Guide movement is measured. Public backup parser round-trips source state, not a browser restore into the unregistered places. No new runtime teaching, independent recall, district trial, audio playback or speaking claim.'};
}
