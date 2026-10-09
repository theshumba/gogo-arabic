import {describe,it,expect} from 'vitest';
import {exerciseStarsWork} from '../../../scripts/bedouin-stars-work-exercise.mjs';
import {freshBedouinStarsWork,validateBedouinStarsWork,applyBedouinStarsWorkEvent,starsPortals} from '../oasis/bedouinStarsWork.js';
import {canonicalBedouinStarsWorkCommand,bedouinStarsAvailable} from '../oasis/bedouinStarsWorkCommands.js';
import {BedouinStarsGuide} from '../../game/systems/BedouinStarsGuide.js';
import {NativeGridWalker,GRID_FEEL} from '../../game/systems/NativeGridWalker.js';
import {starsConstruction} from '../../../scripts/bedouin-stars-construction.mjs';
import {projectBedouinStarsMap} from '../oasis/bedouinStarsProjection.js';
const fixture=()=>({opening:{facts:{campStoriesPassed:true},map:'watchground',position:{x:32,y:29,dir:'down'},words:{old:{taughtAt:1}},trialHistory:[{old:true}]},oasisJourney:{campaign:{pages:['farmland']},campStories:{reported:true,work:{reported:true}},campStars:{route:'outward',agreed:true,briefed:false,stopReplies:[],compared:false,corrected:false,relayed:false,reported:false,work:freshBedouinStarsWork()}},time:{totalGameMinutes:400,isPaused:false},settings:{reducedMotion:false}});
const command=(s,e,p={})=>{const c=canonicalBedouinStarsWorkCommand(s,e,false,p);return c&&applyBedouinStarsWorkEvent(s.oasisJourney.campStars.work,c);};
describe('Stars physical guide and separate route consequences',()=>{
 for(const route of ['outward','return'])it(route+' walks three actual stops, restores progress and separates comparison, correction, relay and report',()=>{
  const result=exerciseStarsWork(fixture(),route);expect(result.state.oasisJourney.campStars.work.phase).toBe('reported');expect(result.state.oasisJourney.campStars.work.observations).toEqual(route==='outward'?['hill','slope','valley']:['valley','slope','hill']);expect(result.events.filter(e=>e.type==='guide-warp')).toHaveLength(3);expect(result.restores).toContain('walking');
  const maps=starsConstruction().data.maps,projected=Object.values(maps).map(m=>projectBedouinStarsMap(m,result.state.oasisJourney.campStars.work,maps));expect(projected.flatMap(m=>m.people.filter(p=>p.id==='mahdiguide'))).toHaveLength(1);expect(projected.find(m=>m.id==='charttent').sprites.find(p=>p.objectId==='stars-corrected-route-card').asset).toBe('camp-stars-route-reported-'+route);
 });
 it('requires the actual Stories pass/page and actual player, ignoring payload route/position',()=>{
  for(const mutate of [s=>s.opening.facts.campStoriesPassed=false,s=>s.oasisJourney.campaign.pages=[],s=>s.oasisJourney.campStories.reported=false,s=>s.oasisJourney.campStories.work.reported=false,s=>s.opening.position.x=10,s=>s.oasisJourney.campStars.agreed=false,s=>s.oasisJourney.campStars.route='unknown']){const s=fixture();mutate(s);const before=structuredClone(s);expect(command(s,{type:'start-guide',route:'outward',map:'watchground',x:32,y:29})).toBe(null);expect(s).toEqual(before);}
  const s=fixture();expect(command(s,{type:'start-guide',route:'return'})).toBe(true);expect(s.oasisJourney.campStars.work.route).toBe('outward');expect(bedouinStarsAvailable(s,true)).toBe(true);
 });
 it('accepts one measured square or authored warp and refuses reserved player positions/targets',()=>{
  const s=fixture();command(s,{type:'start-guide'});expect(command(s,{type:'guide-step',map:'guidetent',x:14,y:10,dir:'right'})).toBe(true);
  for(const e of [{type:'guide-step',map:'guidetent',x:18,y:10,dir:'right'},{type:'guide-step',map:'watchground',x:35,y:26,dir:'left'},{type:'guide-warp',map:'watchground',x:35,y:26,dir:'left'}])expect(command(s,e)).toBe(null);
  s.oasisJourney.campStars.work.guide={map:'guidetent',x:13,y:20,dir:'down'};const e={type:'guide-warp',map:'watchground',x:12,y:38,dir:'down'};
  expect(command(s,e,{playerTarget:{map:'watchground',x:12,y:38}})).toBe(null);expect(command(s,e,{entityTargets:[{id:'other',map:'watchground',x:12,y:38}]})).toBe(null);
  s.opening.position={x:12,y:38,dir:'up'};expect(command(s,e)).toBe(null);s.opening.position.x=13;expect(command(s,e)).toBe(true);expect(starsPortals('guidetent')).toHaveLength(1);
 });
 it('freezes measured movement and all consequences while reading or the clock is paused',()=>{
  const s=fixture();let halted=false;command(s,{type:'start-guide'});const player={map:'charttent',walker:new NativeGridWalker({x:13,y:12,dir:'up'},()=>false)},controller=new BedouinStarsGuide(()=>s,()=>player,(e,p)=>command(s,e,p),()=>halted);
  controller.tick(50);expect(controller.currentWalker().motion.duration).toBe(GRID_FEEL.stepMs);const before=structuredClone(s.oasisJourney.campStars.work),targets=controller.physical().entityTargets;
  halted=true;for(let i=0;i<30;i++)controller.tick(50);expect(s.oasisJourney.campStars.work).toEqual(before);expect(controller.physical().entityTargets).toEqual(targets);
  halted=false;s.time.isPaused=true;for(let i=0;i<30;i++)controller.tick(50);expect(s.oasisJourney.campStars.work).toEqual(before);s.time.isPaused=false;for(let i=0;i<7;i++)controller.tick(50);expect(s.oasisJourney.campStars.work).not.toEqual(before);
 });
 it('rejects impossible imported positions, prefixes and report combinations',()=>{
  expect(validateBedouinStarsWork(undefined)).toEqual(freshBedouinStarsWork());
  for(const change of [w=>w.extra='reply',w=>w.index=1,w=>w.route='outward',w=>w.guide.x=-1,w=>w.guide.map='charttent',w=>w.reported=true,w=>w.guide={map:'watchground',x:32,y:30,dir:'down'}]){const w=freshBedouinStarsWork();change(w);expect(()=>validateBedouinStarsWork(w)).toThrow();}
  const done=exerciseStarsWork(fixture()).state.oasisJourney.campStars.work;
  for(const change of [w=>w.observations.reverse(),w=>w.reported=false,w=>w.index=2,w=>w.guide.x--,w=>w.corrected=false]){const w=structuredClone(done);change(w);expect(()=>validateBedouinStarsWork(w)).toThrow();}
 });
});
