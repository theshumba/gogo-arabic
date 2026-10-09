import {describe,it,expect} from 'vitest';
import {BEDOUIN_STARS_DEMO_MOMENTS as moments,bedouinStarsDemoMoment} from '../oasis/bedouinStarsDemo.js';
import {freshBedouinStars,applyBedouinStarsEvent,validateBedouinStars,bedouinStarsConversation,bedouinStarsReadings,bedouinStarsTurn} from '../oasis/bedouinStars.js';
import {canonicalBedouinStarsCommand} from '../oasis/bedouinStarsCommands.js';
import {BEDOUIN_STARS_GUIDE as guide,BEDOUIN_STARS_STOPS as stops,BEDOUIN_STARS_ROUTES as routes,BEDOUIN_STARS_SPACES as spaces} from '../oasis/bedouinStarsPlaces.js';
import {projectBedouinStarsSpace} from '../oasis/bedouinStarsProjection.js';
import {nativeSpaceBlocked} from '../oasis/nativePlaceTools.js';
import {BedouinStarsGuide} from '../../game/systems/BedouinStarsGuide.js';
describe('Stars isolated owner-demo chapters and skips',()=>{
 for(const route of Object.keys(routes))it(route+' chapters have coherent positions and active questions without learning records',()=>{
  expect(Object.keys(moments)).toHaveLength(14);
  for(const[id,p]of Object.entries(moments)){
   const s=bedouinStarsDemoMoment(id,route,400);expect(validateBedouinStars(s,{demo:true})).toEqual(s);expect(s.practised).toEqual([]);expect(s.attempts).toEqual([]);
   const map=projectBedouinStarsSpace(p.map,s.work,s.personal);expect(nativeSpaceBlocked(map,p.position.x,p.position.y),id).toBe(false);expect(map.people.some(n=>n.x===p.position.x&&n.y===p.position.y),id).toBe(false);
   expect(Object.keys(spaces).flatMap(id=>projectBedouinStarsSpace(id,s.work).people).filter(p=>p.id===guide.person)).toHaveLength(1);
   if(['plan','brief','hill','slope','valley','comparison','correction','relay','report'].includes(id)){const c=bedouinStarsConversation(s);expect(c,id).toBeTruthy();expect(c.map).toBe(p.map);expect(s.turn).toBe(0);expect(s.heard).toBe(false);expect(s.models).toEqual([]);}
  }
 });
 it('rejects unknown chapter, route and clock',()=>{for(const args of [['unknown','outward',400],['plan','unknown',400],['plan','return',-1],['plan','return',1.2]])expect(bedouinStarsDemoMoment(...args)).toBe(null);});
 for(const route of Object.keys(routes))it(route+' skips advance once, preserve route and leave earlier worlds/normal learning intact',()=>{
  const normal={words:{retained:{taughtAt:1}},facts:{earlier:true}},prior={reported:true,work:{reported:true}},state={opening:structuredClone(normal),demo:{opening:{map:'charttent',position:{x:13,y:12},words:{},facts:{}}},oasisJourney:{campaign:{pages:['farmland']},campStories:structuredClone(prior),campStars:freshBedouinStars()},time:{totalGameMinutes:400,isPaused:false}};
  const order=['plan','brief',...routes[route].map(id=>'stop-'+id),'comparison','correction','relay','return','report','reading'];
  for(const id of order){const e=canonicalBedouinStarsCommand(state,{type:'skip',id,route},true);expect(e).toBeTruthy();expect(applyBedouinStarsEvent(state.oasisJourney.campStars,e,{demo:true})).toBe(true);expect(validateBedouinStars(state.oasisJourney.campStars,{demo:true})).toEqual(state.oasisJourney.campStars);}
  expect(state.oasisJourney.campStars.reported).toBe(true);expect(state.oasisJourney.campStars.readings).toEqual(bedouinStarsReadings(state.oasisJourney.campStars).map(r=>r.id));const before=structuredClone(state);
  for(const id of order){const e=canonicalBedouinStarsCommand(state,{type:'skip',id,route:route==='outward'?'return':'outward'},true);expect(e.route).toBe(route);expect(applyBedouinStarsEvent(state.oasisJourney.campStars,e,{demo:true})).toBe(true);expect(state).toEqual(before);}
  expect(state.opening).toEqual(normal);expect(state.oasisJourney.campStories).toEqual(prior);expect(state.oasisJourney.campaign.pages).toEqual(['farmland']);expect(state.demo.opening.words).toEqual({});
 });
 it('refuses normal skips and normal records entering demo bypasses',()=>{
  const s=freshBedouinStars(),before=structuredClone(s);expect(applyBedouinStarsEvent(s,{type:'skip',id:'report',route:'return',minute:400})).toBe(false);expect(s).toEqual(before);
  const state={opening:{map:'watchground',position:{x:32,y:29},facts:{campStoriesPassed:true}},oasisJourney:{campStories:{reported:true,work:{reported:true}},campaign:{pages:['farmland']},campStars:s},time:{totalGameMinutes:400}};expect(canonicalBedouinStarsCommand(state,{type:'skip',id:'report'})).toBe(null);
  applyBedouinStarsEvent(s,{type:'start',route:'outward'});const c=bedouinStarsConversation(s),t=c.turns[0],ctx={map:c.map,person:c.person,id:c.id,turn:0,revision:1};applyBedouinStarsEvent(s,{type:'hear',...ctx});for(const line of t.choices)applyBedouinStarsEvent(s,{type:'model',line,...ctx});applyBedouinStarsEvent(s,{type:'answer',...ctx,mode:'selected',selected:t.answer,token:'normal-reply',at:1});
  const learned=structuredClone(s);expect(applyBedouinStarsEvent(s,{type:'skip',id:'report',minute:400},{demo:true})).toBe(false);expect(s).toEqual(learned);
 });
 it('resumes measured outward and return walks from presets through a partial save',()=>{
  for(const route of Object.keys(routes))for(const chapter of ['meeting','return']){
   let state={opening:{words:{kept:{taughtAt:1}}},demo:{opening:{map:moments[chapter].map,position:{...moments[chapter].position},words:{},facts:{}}},oasisJourney:{campStars:bedouinStarsDemoMoment(chapter,route,400)},time:{totalGameMinutes:400,isPaused:false}},controller;
   const normal=structuredClone(state.opening),command=(e,p={})=>{const c=canonicalBedouinStarsCommand(state,e,true,p);return c&&applyBedouinStarsEvent(state.oasisJourney.campStars,c,{demo:true});},reset=()=>controller=new BedouinStarsGuide(()=>state,()=>null,command,()=>false,true);reset();
   const phase=chapter==='meeting'?'await-plan':'await-report';for(let i=0;i<3000&&state.oasisJourney.campStars.work.phase!==phase;i++){controller.tick(50);if(i===50){state=JSON.parse(JSON.stringify(state));state.oasisJourney.campStars=validateBedouinStars(state.oasisJourney.campStars,{demo:true});reset();}}
   expect(state.oasisJourney.campStars.work.phase).toBe(phase);expect(state.oasisJourney.campStars.work.guide).toEqual(chapter==='meeting'?guide.meeting:guide.report);expect(state.opening).toEqual(normal);expect(state.oasisJourney.campStars.attempts).toEqual([]);
  }
 });
 for(const route of Object.keys(routes))it(route+' continues real source exchanges and walks after early and late skips',()=>{
  let state={opening:{words:{kept:{taughtAt:1}},facts:{prior:true}},demo:{opening:{profile:'beginner',map:'charttent',position:{x:13,y:12},words:{},facts:{}}},oasisJourney:{campStars:freshBedouinStars()},time:{totalGameMinutes:400,isPaused:false}},controller,serial=0;
  const normal=structuredClone(state.opening),story=()=>state.oasisJourney.campStars,command=(e,p={})=>{const c=canonicalBedouinStarsCommand(state,e,true,p);return c&&applyBedouinStarsEvent(story(),c,{demo:true});},reset=()=>controller=new BedouinStarsGuide(()=>state,()=>null,command,()=>false,true),move=(map,x,y)=>{state.demo.opening.map=map;state.demo.opening.position={x,y,dir:'up'};};
  const restore=()=>{state=JSON.parse(JSON.stringify(state));state.oasisJourney.campStars=validateBedouinStars(story(),{demo:true});reset();};
  const wait=phase=>{for(let i=0;i<5000&&story().work.phase!==phase;i++)controller.tick(50);expect(story().work.phase).toBe(phase);};
  const talk=()=>{const c=bedouinStarsConversation(story());for(let n=0;n<c.turns.length;n++){const t=bedouinStarsTurn(story()),ctx={id:c.id,turn:story().turn,revision:story().revision};expect(command({...ctx,type:'hear'})).toBe(true);for(const line of t.choices)expect(command({...ctx,type:'model',line})).toBe(true);if(t.repeat)expect(command({...ctx,type:'replay',line:t.repeat})).toBe(true);expect(command({...ctx,type:'answer',mode:'selected',selected:t.answer,token:'demo-answer-'+serial++,at:1})).toBe(true);if(n===0)restore();}};
  expect(command({type:'skip',id:'brief',route})).toBe(true);reset();
  for(let i=0;i<3;i++){move('guidetent',13,12);wait('await-observation');const p=story().work.guide;move(p.map,p.x-1,p.y);expect(command({type:'meet',person:guide.person})).toBe(true);talk();expect(validateBedouinStars(story(),{demo:true})).toEqual(story());}
  expect(command({type:'skip',id:'comparison'})).toBe(true);move('charttent',13,11);expect(command({type:'meet',person:'sihamchartkeeper'})).toBe(true);talk();expect(story().corrected).toBe(true);
  expect(command({type:'skip',id:'relay'})).toBe(true);move('guidetent',13,12);wait('await-report');expect(story().reported).toBe(false);move('watchground',32,29);expect(command({type:'meet',person:'nafisasurveyor'})).toBe(true);talk();expect(story().reported).toBe(true);
  const r=bedouinStarsReadings(story()).find(r=>r.id==='route');move('charttent',9,9);for(const line of r.models)expect(command({type:'reading-model',id:r.id,line})).toBe(true);expect(command({type:'reading',id:r.id,selected:r.answer})).toBe(true);
  expect(command({type:'skip',id:'reading'})).toBe(true);expect(story().readings).toHaveLength(4);expect(story().attempts).toEqual([]);expect(story().practised).toEqual([]);expect(state.opening).toEqual(normal);expect(state.demo.opening.words).toEqual({});expect(validateBedouinStars(story(),{demo:true})).toEqual(story());
 });
});
