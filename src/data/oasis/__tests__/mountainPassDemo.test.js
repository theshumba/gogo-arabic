import {describe,it,expect} from 'vitest';
import {freshMountainPass,applyMountainPassEvent,validateMountainPass,mountainPassConversation,mountainPassReadings,passTalkOrder,PASS_VARIANTS,PASS_WEATHER_VARIANTS,PASS_SHELTER_VARIANTS,MOUNTAIN_PASS_DEMO_SKIPS} from '../mountainPass.js';
import {MOUNTAIN_PASS_DEMO_MOMENTS,mountainPassDemoMoment,mountainPassDemoPose} from '../mountainPassDemo.js';
import {canonicalMountainPassCommand,mountainPassPeople} from '../mountainPassCommands.js';
import {MOUNTAIN_PASS_ROUTES as routes} from '../mountainPassPlaces.js';
import {passBlocked,passLedger} from '../mountainPassWork.js';
const contexts=PASS_VARIANTS.flatMap(variant=>Object.keys(routes).flatMap(route=>PASS_WEATHER_VARIANTS.flatMap(weatherVariant=>PASS_SHELTER_VARIANTS.map(shelterVariant=>({variant,route,weatherVariant,shelterVariant})))));
const args=c=>[c.variant,c.route,c.weatherVariant,c.shelterVariant];
const clone=s=>validateMountainPass(JSON.parse(JSON.stringify(s)),{demo:true});
const skip=(s,id,c)=>applyMountainPassEvent(s,{type:'skip',id,...c},{demo:true});
describe('Pass demo chapters and consequences remain separate from normal learning',()=>{
 it('constructs all 432 context/chapter combinations with clear arrival poses',()=>{
  expect(Object.keys(MOUNTAIN_PASS_DEMO_MOMENTS)).toHaveLength(27);expect(contexts).toHaveLength(16);
  for(const c of contexts)for(const id of Object.keys(MOUNTAIN_PASS_DEMO_MOMENTS)){
   const s=mountainPassDemoMoment(id,...args(c)),pose=mountainPassDemoPose(id,...args(c));expect(s,id).toBeTruthy();expect(pose,id).toBeTruthy();expect(clone(s)).toEqual(s);expect(passBlocked(pose.map,pose.position.x,pose.position.y)).toBe(false);expect(mountainPassPeople(pose.map,s).some(p=>p.x===pose.position.x&&p.y===pose.position.y)).toBe(false);
   expect(s.attempts).toEqual([]);expect(s.practised).toEqual([]);
  }
 });
 it('all 432 fresh skips apply their own consequence once and reject an unchanged repeat',()=>{
  expect(MOUNTAIN_PASS_DEMO_SKIPS).toHaveLength(27);
  for(const c of contexts)for(const id of MOUNTAIN_PASS_DEMO_SKIPS){const s=freshMountainPass();expect(skip(s,id,c),id).toBe(true);expect(clone(s)).toEqual(s);const before=structuredClone(s);expect(skip(s,id,c),id).toBe(false);expect(s).toEqual(before);expect(s.attempts).toEqual([]);expect(s.practised).toEqual([]);}
 });
 it('continues every chapter after an answered first turn and a JSON reload',()=>{
  for(const context of contexts)for(const id of Object.keys(MOUNTAIN_PASS_DEMO_MOMENTS)){
   let s=mountainPassDemoMoment(id,...args(context));const c=mountainPassConversation(s);
   if(c){const t=c.turns[0],e={map:c.map,person:c.person,id:c.id,turn:0,revision:s.revision};expect(applyMountainPassEvent(s,{type:'hear',...e},{demo:true})).toBe(true);for(const line of t.choices)expect(applyMountainPassEvent(s,{type:'model',...e,line},{demo:true})).toBe(true);if(t.repeat)expect(applyMountainPassEvent(s,{type:'replay',...e,line:t.repeat},{demo:true})).toBe(true);expect(applyMountainPassEvent(s,{type:'answer',...e,selected:t.answer,mode:'selected',at:1700000000000,token:'chapter-answer'},{demo:true})).toBe(true);}
   s=clone(s);if(s.phase!=='reported'||s.readings.length<4)expect(skip(s,'reading',context)).toBe(true);expect(s.phase).toBe('reported');expect(s.readings).toHaveLength(4);expect(s.oldRetellingRetained&&s.corrected&&s.retellingClarified&&s.conditionAgreed).toBe(true);expect(s.work.checked).toEqual(routes[context.route]);expect(s.work.reported).toBe(true);expect(s.attempts).toEqual([]);expect(s.practised).toEqual([]);
  }
 });
 it('keeps arrival, conversation and actual stop checks separate in sixteen sequential routes',()=>{
  for(const c of contexts){let s=freshMountainPass();const ids=[];const step=id=>{expect(skip(s,id,c),id).toBe(true);ids.push(id);s=clone(s);};
   const order=passTalkOrder(c.route);
   for(const id of order){if(id==='guide-brief')step('guide-meeting');if(id.startsWith('stop-')){step('arrive-'+id.slice(5));expect(s.stopReplies).not.toContain(id.slice(5));expect(s.work.checked).not.toContain(id.slice(5));}if(id==='retelling')step('guide-landing');if(id==='report')step('guide-return');step(id);if(id.startsWith('stop-')){expect(s.phase).toBe('check-'+id.slice(5));expect(s.work.checked).not.toContain(id.slice(5));step('check-'+id.slice(5));}}
   step('reading');expect(ids).toHaveLength(27);expect(new Set(ids).size).toBe(27);expect(passLedger(s.work)).toMatchObject({routeBook:'guide',earlierRetellingRetained:true,correctedRetelling:true,conditionalPlan:true,reported:true});expect(s.attempts).toEqual([]);
  }
 });
 it('rejects a changed context, backward skip and invalid chapter without altering the existing story',()=>{
  const context=contexts[0],s=mountainPassDemoMoment('correction',...args(context)),before=structuredClone(s);
  expect(skip(s,'welcome',context)).toBe(false);expect(skip(s,'reading',{...context,weatherVariant:'west-wet'})).toBe(false);expect(skip(s,'reading',{...context,shelterVariant:'rana-quiet'})).toBe(false);expect(skip(s,'reading',{...context,route:'unknown'})).toBe(false);expect(s).toEqual(before);
  expect(mountainPassDemoMoment('unknown',...args(context))).toBeNull();expect(mountainPassDemoMoment('report','wrong-time','unknown')).toBeNull();
 });
 it('canonical demo skips need no normal progress and do not touch normal records',()=>{
  for(const profile of ['beginner','letters','reader']){const normal={words:{sentinel:{delayedRecallAt:1234}},letters:{sentinel:true},trialHistory:[{district:'older'}],facts:{sentinel:true}},root={opening:structuredClone(normal),oasisJourney:{mountainPass:freshMountainPass()},demo:{opening:{map:'bedroom',position:{x:7,y:3},profile,words:{}}},time:{isPaused:false}};
   const before=structuredClone(root.opening),e=canonicalMountainPassCommand(root,{type:'skip',id:'reading',...contexts[0]},true);expect(e).toBeTruthy();expect(applyMountainPassEvent(root.oasisJourney.mountainPass,e,{demo:true})).toBe(true);expect(root.opening).toEqual(before);expect(root.demo.opening.words).toEqual({});expect(root.oasisJourney.mountainPass.attempts).toEqual([]);expect(canonicalMountainPassCommand(root,{type:'skip',id:'reading'},false)).toBeNull();
  }
 });
 it('frozen physical work and paused time do not accept a skip',()=>{const root={oasisJourney:{mountainPass:freshMountainPass()},demo:{opening:{position:{x:7,y:3},map:'bedroom'}},time:{isPaused:true}};expect(canonicalMountainPassCommand(root,{type:'skip',id:'reading'},true)).toBeNull();root.time.isPaused=false;expect(canonicalMountainPassCommand(root,{type:'skip',id:'reading'},true,{halted:true})).toBeNull();});
 it('retains the wrong detail beside the true detail for both needs and both retellings',()=>{for(const context of contexts){const s=mountainPassDemoMoment('reported',...args(context)),r=mountainPassReadings(s).find(r=>r.id==='earlier-retelling');expect(r.models).toHaveLength(2);expect(r.models[0]).toBe(r.answer);expect(r.models[0]).not.toBe(r.models[1]);expect(s.oldRetellingRetained).toBe(true);}});
});
