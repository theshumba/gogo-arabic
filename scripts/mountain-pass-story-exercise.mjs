import assert from 'node:assert/strict';
import {MountainPassGuide} from '../src/game/systems/MountainPassGuide.js';
import {freshMountainPass,validateMountainPass,applyMountainPassEvent,mountainPassConversation,mountainPassReadings,PASS_RETURNS,MOUNTAIN_PASS_LINES,passTalkOrder} from '../src/data/oasis/mountainPass.js';
import {canonicalMountainPassCommand,mountainPassPeople,mountainPassCanWrite} from '../src/data/oasis/mountainPassCommands.js';
import {MOUNTAIN_PASS_WORDS} from '../src/data/oasis/mountainPassCurriculum.js';
import {MOUNTAIN_PASS_SPACES as spaces,MOUNTAIN_PASS_GUIDE as guide} from '../src/data/oasis/mountainPassPlaces.js';
import {passBlocked,passCurrentStop,passLedger} from '../src/data/oasis/mountainPassWork.js';
export function exercisePassStory(predecessor,route='shelter-first',variant='wrong-time'){
 let state=structuredClone(predecessor),controller;const events=[],restores=[],snapshots=[],talks=[],usedModels=new Set();let token=0;
 state.oasisJourney.mountainPass=freshMountainPass();state.time={...state.time,isPaused:false};state.settings={...state.settings,reducedMotion:false};
 // Missing Pass teaching records are explicit source fixtures, not live lesson evidence. Preserve any prior teaching records.
 const modality=state.opening.profile==='beginner'?'listen':'read';
 for(const id of Object.keys(MOUNTAIN_PASS_WORDS))if(!state.opening.words[id])state.opening.words[id]={taughtAt:1700000000000,primary:modality,modalities:{[modality]:{taughtAt:1700000000000}}};
 const story=()=>state.oasisJourney.mountainPass,work=()=>story().work;
 const command=(event,physical={})=>{const e=canonicalMountainPassCommand(state,event,false,physical);if(!e)return null;const applied=applyMountainPassEvent(story(),e);if(applied)events.push(e);return applied;};
 const reset=()=>controller=new MountainPassGuide(()=>state,()=>null,command);reset();
 const save=label=>snapshots.push({label,story:structuredClone(story()),opening:{map:state.opening.map,position:{...state.opening.position}}});
 const restore=label=>{const before=structuredClone(story());state=JSON.parse(JSON.stringify(state));state.oasisJourney.mountainPass=validateMountainPass(story());reset();assert.deepEqual(story(),before);restores.push(label);};
 const move=(map,x,y)=>{assert(!passBlocked(map,x,y));assert(!mountainPassPeople(map,story()).some(p=>p.x===x&&p.y===y));state.opening.map=map;state.opening.position={x,y,dir:'up'};};
 const approach=(map,target)=>{const b=target.on?spaces[map].objects.find(p=>p.id===target.on):target;const candidates=[[b.x-1,b.y],[b.x+(b.w||1),b.y],[b.x,b.y-1],[b.x,b.y+(b.h||1)]];const p=candidates.find(([x,y])=>!passBlocked(map,x,y)&&!mountainPassPeople(map,story()).some(n=>n.x===x&&n.y===y));assert(p);move(map,...p);};
 const nearPerson=(map,id)=>{const p=mountainPassPeople(map,story()).find(n=>n.id===id);assert(p,'Actual person '+id+' at '+map);approach(map,p);};
 const talk=()=>{
  let s=story(),c=mountainPassConversation(s);
  if(!c&&s.phase.startsWith('find-')){c=mountainPassConversation({...s,phase:s.phase.slice(5)+'-talk'});nearPerson(c.map,c.person);assert.equal(command({type:'meet',person:c.person}),true);c=mountainPassConversation(story());}
  assert(c,'Conversation at '+s.phase);nearPerson(c.map,c.person);
  while(mountainPassConversation(story())?.id===c.id){
   s=story();const t=c.turns[s.turn],context={id:c.id,turn:s.turn,revision:s.revision};
   for(const id of [t.prompt,...t.choices,...(t.repeat?[t.repeat]:[])]){assert(MOUNTAIN_PASS_LINES[id]?.ar,id);usedModels.add(id);}
   assert.equal(command({type:'answer',...context,selected:t.answer,mode:'selected',token:'early-'+token,at:1700000200000}),false);
   assert.equal(command({type:'hear',...context}),true);
   for(const line of t.choices)assert.equal(command({type:'model',...context,line}),true);
   if(t.repeat){assert.equal(command({type:'answer',...context,selected:t.answer,mode:'selected',token:'no-repeat-'+token,at:1700000200000}),false);assert.equal(command({type:'replay',...context,line:t.repeat}),true);restore(c.id+'-repeated');}
   const answer=(selected,mode='selected')=>({type:'answer',...context,selected,mode,...(mode==='written'?{text:MOUNTAIN_PASS_LINES[selected].ar}:{}),token:'pass-'+route+'-'+variant+'-'+(++token),at:1700000200000+token});
   if(['welcome','weather','retelling'].includes(c.id)&&s.turn===0)assert.equal(command(answer(t.choices.find(id=>id!==t.answer))),true);
   const mode=mountainPassCanWrite(state.opening,story())?'written':'selected';
   assert.equal(command(answer(t.answer,mode)),true,c.id+' turn '+s.turn+' phase '+story().phase);
   if(c.id==='correction'&&story().phase==='correction-talk'&&story().turn===1)restore('partial-correction');
  }
  talks.push(c.id);save(c.id);restore('finished-'+c.id);
 };
 nearPerson('passcourt',PASS_RETURNS.coordinator);
 assert.equal(command({type:'start',route,variant,weatherVariant:'forged',shelterVariant:'forged'}),true);
 assert.equal(story().weatherVariant,predecessor.oasisJourney.mountainWeather.variant);assert.equal(story().shelterVariant,predecessor.oasisJourney.mountainShelter.variant);
 for(const type of ['start-guide','agree-rehearsal','agree-summary','hear-retelling','correct-retelling','agree-condition','report-rehearsal'])assert.equal(command({type}),null);
 for(let n=0;n<7;n++)talk();assert.equal(work().phase,'meeting');
 const tickUntil=target=>{move('passcouncil',15,21);let ticks=0;while(work().phase!==target&&ticks<8000){controller.tick(50);ticks++;assert.deepEqual(validateMountainPass(story()),story());if(ticks===50){save('partial-'+work().phase);restore('partial-'+work().phase);}}assert.equal(work().phase,target);};
 const paused=structuredClone(story());state.time.isPaused=true;for(let n=0;n<30;n++)controller.tick(50);assert.deepEqual(story(),paused);state.time.isPaused=false;
 assert.equal(command({type:'guide-warp',map:'passlanding',x:37,y:30,dir:'left'}),null);
 tickUntil('await-plan');talk();
 for(let n=0;n<3;n++){
  tickUntil('await-stop');const waiting=structuredClone(story());for(let i=0;i<30;i++)controller.tick(50);assert.deepEqual(story(),waiting);const stop=passCurrentStop(work());
  assert.equal(command({type:'check-stop',stop}),null);talk();assert.equal(story().phase,'check-'+stop);
  move('passcouncil',15,21);assert.equal(command({type:'check-stop',stop,map:work().guide.map,x:work().guide.x,y:work().guide.y}),null);
  const map={shelter:'passshelter',station:'passstation',pass:'highpass'}[stop],card=spaces[map].objects.find(p=>p.activity==='pass-stop-check'&&p.stop===stop);approach(map,card);
  assert.equal(command({type:'check-stop',stop:stop==='shelter'?'station':'shelter'}),null);
  assert.equal(command({type:'check-stop',stop}),true);save('checked-'+stop);restore('checked-'+stop);
 }
 talk();tickUntil('await-retelling');for(let n=0;n<4;n++)talk();tickUntil('await-report');talk();assert(story().reported&&work().reported);
 for(const r of mountainPassReadings(story())){approach(r.map,spaces[r.map].objects.find(p=>p.id===r.object));assert.equal(command({type:'reading',id:r.id,selected:r.answer}),false);for(const line of r.models)assert.equal(command({type:'reading-model',id:r.id,line}),true);assert.equal(command({type:'reading',id:r.id,selected:r.models.find(id=>id!==r.answer)}),false);assert.equal(command({type:'reading',id:r.id,selected:r.answer}),true);assert.equal(command({type:'reading',id:r.id,selected:r.answer}),false);restore('reading-'+r.id);}
 for(const[id,person]of Object.entries(PASS_RETURNS)){const map=person===guide.person?work().guide.map:Object.entries(spaces).find(([,s])=>s.people.some(p=>p.id===person))[0];nearPerson(map,person);assert.equal(command({type:'return',id}),true);}
 approach('passshelter',spaces.passshelter.objects.find(p=>p.activity==='pass-rest'));assert.equal(command({type:'rest'}),true);
 approach('passcouncil',spaces.passcouncil.objects.find(p=>p.id==='pass-council-earlier-card'));assert.equal(command({type:'discover'}),true);
 for(const[id,map,person]of [['plan-memory','passcouncil',PASS_RETURNS.planner],['rest-memory','passshelter',PASS_RETURNS.attendant]]){nearPerson(map,person);assert.equal(command({type:'personal',id}),true);restore(id);}
 assert.deepEqual(talks,passTalkOrder(route));assert.equal(story().attempts.filter(a=>a.correct).length,47);assert.equal(story().attempts.filter(a=>!a.correct).length,3);assert.equal(story().repetitions,3);assert.equal(story().attempts.filter(a=>a.mode==='written').length,state.opening.profile==='beginner'?0:2);
 for(const[key,value]of Object.entries(predecessor.oasisJourney))if(key!=='mountainPass')assert.deepEqual(state.oasisJourney[key],value,key);
 for(const[id,value]of Object.entries(predecessor.opening.words))assert.deepEqual(state.opening.words[id],value,id);
 for(const key of ['letters','facts','trialHistory'])assert.deepEqual(state.opening[key],predecessor.opening[key],key);
 assert(!state.opening.facts.mountainPassPassed);assert.deepEqual(state.oasisJourney.campaign.pages,predecessor.oasisJourney.campaign.pages);
 return {state,events,restores,snapshots,route,variant,talks,usedModels:[...usedModels],ledger:passLedger(work()),sourceFixtures:'Actual same-profile completed Shelter parent. Player approaches, model/hear/replay callbacks and missing '+modality+'-teaching records are explicit source fixtures. Real bounded conversations and measured NativeGridWalker guide movement earn all work flags. No live lesson, voice playback, browser journey, public save codec, trial or page is inferred.'};
}
