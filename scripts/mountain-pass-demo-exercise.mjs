import assert from 'node:assert/strict';
import {MountainPassGuide} from '../src/game/systems/MountainPassGuide.js';
import {freshMountainPass,validateMountainPass,applyMountainPassEvent,mountainPassConversation,mountainPassReadings} from '../src/data/oasis/mountainPass.js';
import {mountainPassDemoMoment,mountainPassDemoPose} from '../src/data/oasis/mountainPassDemo.js';
import {canonicalMountainPassCommand,mountainPassPeople} from '../src/data/oasis/mountainPassCommands.js';
import {MOUNTAIN_PASS_SPACES as spaces} from '../src/data/oasis/mountainPassPlaces.js';
import {passBlocked} from '../src/data/oasis/mountainPassWork.js';
export function exercisePassDemo(parent,context,{chapter='beginning',skipBefore=null,profile='beginner'}={}){
 let state=structuredClone(parent),controller,events=0,movement=0,answers=0,skips=0,restores=0,token=0;
 const args=[context.variant,context.route,context.weatherVariant,context.shelterVariant];
 state.oasisJourney.mountainPass=skipBefore?freshMountainPass():mountainPassDemoMoment(chapter,...args);assert(state.oasisJourney.mountainPass);
 const pose=mountainPassDemoPose(skipBefore?'beginning':chapter,...args);assert(pose);
 // Source stand-in for the later demo adventure reducer. Normal public codec isolation is not inferred.
 state.demo={opening:{map:pose.map,position:pose.position,profile,words:{},letters:{},facts:{}}};state.time={...state.time,isPaused:false};
 const story=()=>state.oasisJourney.mountainPass;
 const command=(event,physical={})=>{const e=canonicalMountainPassCommand(state,event,true,physical);if(!e)return null;const applied=applyMountainPassEvent(story(),e,{demo:true});if(applied){events++;if(['guide-step','guide-warp'].includes(e.type))movement++;if(e.type==='skip')skips++;if(e.type==='answer')answers++;}return applied;};
 const reset=()=>controller=new MountainPassGuide(()=>state,()=>null,command,()=>false,true);reset();
 const restore=()=>{const before=structuredClone(story());state=JSON.parse(JSON.stringify(state));state.oasisJourney.mountainPass=validateMountainPass(story(),{demo:true});reset();assert.deepEqual(story(),before);restores++;};
 const move=(map,x,y)=>{assert(!passBlocked(map,x,y));assert(!mountainPassPeople(map,story()).some(p=>p.x===x&&p.y===y));state.demo.opening.map=map;state.demo.opening.position={x,y,dir:'up'};};
 const approach=(map,t)=>{const b=t.on?spaces[map].objects.find(p=>p.id===t.on):t;const p=[[b.x-1,b.y],[b.x+(b.w||1),b.y],[b.x,b.y-1],[b.x,b.y+(b.h||1)]].find(([x,y])=>!passBlocked(map,x,y)&&!mountainPassPeople(map,story()).some(n=>n.x===x&&n.y===y));assert(p);move(map,...p);};
 const person=(map,id)=>{const p=mountainPassPeople(map,story()).find(p=>p.id===id);assert(p);approach(map,p);};
 if(skipBefore){assert.equal(command({type:'skip',id:skipBefore,...context}),true);restore();}
 let guard=0;
 while(!story().reported&&guard++<100){
  let s=story(),c=mountainPassConversation(s);
  if(s.phase==='idle'){person('passcourt','passnabilcoordinator');assert.equal(command({type:'start',...context}),true);continue;}
  if(['meeting','walking','onward','returning'].includes(s.phase)){
   move('passcouncil',15,21);let ticks=0;const from=s.phase;
   while(story().phase===from&&ticks<8000){controller.tick(50);ticks++;if(ticks===40)restore();}
   assert.notEqual(story().phase,from);restore();continue;
  }
  if(s.phase.startsWith('check-')){const stop=s.phase.slice(6),map={shelter:'passshelter',station:'passstation',pass:'highpass'}[stop];approach(map,spaces[map].objects.find(p=>p.activity==='pass-stop-check'&&p.stop===stop));assert.equal(command({type:'check-stop',stop}),true);restore();continue;}
  if(!c&&s.phase.startsWith('find-')){c=mountainPassConversation({...s,phase:s.phase.slice(5)+'-talk'});person(c.map,c.person);assert.equal(command({type:'meet',person:c.person}),true);c=mountainPassConversation(story());}
  assert(c,'Continue chapter '+chapter+' phase '+s.phase);person(c.map,c.person);s=story();const t=c.turns[s.turn],e={id:c.id,turn:s.turn,revision:s.revision};
  assert.equal(command({type:'hear',...e}),true);for(const line of t.choices)assert.equal(command({type:'model',...e,line}),true);if(t.repeat)assert.equal(command({type:'replay',...e,line:t.repeat}),true);
  assert.equal(command({type:'answer',...e,selected:t.answer,mode:'selected',token:'demo-'+(++token),at:1700000000000+token}),true);restore();
  if(mountainPassConversation(story())?.id===c.id){assert.equal(command({type:'skip',id:c.id,...context}),true);restore();}
 }
 assert(story().reported&&story().work.reported);
 for(const r of mountainPassReadings(story())){if(story().readings.includes(r.id))continue;approach(r.map,spaces[r.map].objects.find(p=>p.id===r.object));for(const line of r.models)assert.equal(command({type:'reading-model',id:r.id,line}),true);assert.equal(command({type:'reading',id:r.id,selected:r.answer}),true);restore();}
 assert.equal(story().readings.length,4);assert.deepEqual(story().attempts,[]);assert.deepEqual(story().practised,[]);assert.deepEqual(state.opening,parent.opening);assert.deepEqual(state.demo.opening.words,{});assert.deepEqual(state.demo.opening.letters,{});assert.deepEqual(state.demo.opening.facts,{});
 for(const[k,v]of Object.entries(parent.oasisJourney))assert.deepEqual(state.oasisJourney[k],v,k);
 return {chapter,skipBefore,profile,context,events,movement,answers,skips,wholeStoryJSONRestores:restores,reported:true,readings:4,normalOpeningAndEarlierJourneyLeavesExact:true,demoLearningEvidenceEmpty:true,sourceFixtures:'Separate source demo root, player approaches and model audio callbacks. The actual measured guide and canonical story/check commands run after the chapter/skip. No main demo reducer, public save codec, media decoding or browser journey is inferred.'};
}
