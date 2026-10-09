import {describe,it,expect} from 'vitest';
import {BedouinStoriesWorkers} from '../../game/systems/BedouinStoriesWorkers.js';
import {NativeGridWalker,GRID_FEEL} from '../../game/systems/NativeGridWalker.js';
import {freshBedouinStoriesWork,validateBedouinStoriesWork,applyBedouinStoriesWorkEvent,STORIES_ACTORS,storiesAt,storiesSame,storiesAllArrived,storiesTerrainBlocked} from '../oasis/bedouinStoriesWork.js';
import {canonicalBedouinStoriesWorkCommand} from '../oasis/bedouinStoriesWorkCommands.js';
import {projectBedouinStoriesMap,projectBedouinStoriesSpace} from '../oasis/bedouinStoriesProjection.js';
import {BEDOUIN_STORIES_SPACES as spaces,BEDOUIN_STORIES_IDS as ids,BEDOUIN_STORIES_ART as assets,BEDOUIN_STORIES_CAST as cast,BEDOUIN_STORIES_STATIONS as stations} from '../oasis/bedouinStoriesPlaces.js';
import {buildOpeningPlacements} from '../opening/placements.js';
const maps=buildOpeningPlacements({spaces,ids,assets,cast}).maps;
const fixture=(variant='stripes')=>({opening:{facts:{campWeaversPassed:true},map:'storycircle',position:{x:32,y:30,dir:'down'}},oasisJourney:{campaign:{pages:['farmland']},campWeavers:{reported:true,work:{reported:true,design:variant,output:'displayed'}},campStories:{variant,agreed:true,corrected:false,work:freshBedouinStoriesWork()}},time:{totalGameMinutes:400,isPaused:false},settings:{reducedMotion:false}});
describe('Stories measured walks and shared projection',()=>{
 for(const variant of ['stripes','checks'])it(variant+' gathers real witnesses, restores walking/work, checks the record and returns to report',()=>{
  let state=fixture(variant),controller;const earlier=structuredClone(state.oasisJourney.campWeavers),events=[],restores=[];
  const work=()=>state.oasisJourney.campStories.work;
  const dispatch=(event,physical={})=>{const e=canonicalBedouinStoriesWorkCommand(state,event,false,physical);if(!e)return null;const changed=applyBedouinStoriesWorkEvent(work(),e);if(changed)events.push(e);return changed;};
  const reset=()=>controller=new BedouinStoriesWorkers(()=>state,()=>null,dispatch);
  const restore=()=>{const before=structuredClone(work());state=JSON.parse(JSON.stringify(state));state.oasisJourney.campStories.work=validateBedouinStoriesWork(work());reset();expect(work()).toEqual(before);restores.push(work().phase);};
  reset();expect(dispatch({type:'start-accounts'})).toBe(true);state.opening.map='quietstorytent';state.opening.position={x:13,y:12,dir:'up'};
  let ticks=0;
  while(work().phase==='gathering'&&ticks<3000){
   controller.tick(50);ticks++;expect(validateBedouinStoriesWork(work())).toEqual(work());
   const occupied=new Map();for(const p of [...STORIES_ACTORS.map(id=>({id,...work().actors[id]})),...controller.physical().entityTargets]){
    expect(storiesTerrainBlocked(p.map,p.x,p.y)).toBe(false);const key=p.map+':'+p.x+','+p.y;expect(occupied.has(key)&&occupied.get(key)!==p.id,key).toBe(false);occupied.set(key,p.id);
   }
   if([70,150,230].includes(ticks))restore();
  }
  expect(work().phase).toBe('await-comparison');expect(storiesAllArrived(work())).toBe(true);
  expect(events.filter(e=>e.type==='worker-warp').map(e=>e.actor).sort()).toEqual([...STORIES_ACTORS].sort());
  state.oasisJourney.campStories.corrected=true;controller.tick(50);expect(work().phase).toBe('recording');
  for(let i=0;i<10;i++)controller.tick(50);expect(work().progress).toBe(0);
  state.time.totalGameMinutes++;controller.tick(50);expect(work().progress).toBe(1);restore();
  state.time.totalGameMinutes++;controller.tick(50);expect(work().phase).toBe('await-check');
  state.opening.map='storycircle';state.opening.position={x:33,y:24,dir:'up'};expect(dispatch({type:'inspect-record'})).toBe(true);restore();
  state.opening.map='quietstorytent';state.opening.position={x:13,y:12,dir:'up'};
  for(let i=0;i<100&&!storiesSame(work().actors.recorder,stations.recorder.report);i++)controller.tick(50);
  expect(storiesSame(work().actors.recorder,stations.recorder.report)).toBe(true);expect(work().reported).toBe(false);
  state.opening.map='storycircle';state.opening.position={x:32,y:30,dir:'down'};expect(dispatch({type:'report-record'})).toBe(true);expect(validateBedouinStoriesWork(work())).toEqual(work());
  expect(restores).toEqual(['gathering','gathering','gathering','recording','return-report']);expect(state.oasisJourney.campWeavers).toEqual(earlier);
  const projected=Object.fromEntries(Object.keys(ids).map(id=>[id,projectBedouinStoriesMap(maps[id],work(),maps)]));
  for(const actor of STORIES_ACTORS){const people=Object.values(projected).flatMap(m=>m.people.filter(p=>p.id===stations[actor].person));expect(people).toHaveLength(1);expect(storiesAt({map:'storycircle',...people[0]},work().actors[actor])).toBe(true);}
  expect(projected.storycircle.sprites.find(s=>s.objectId==='stories-shared-account-card').asset).toBe('camp-stories-shared-reported-'+variant);
  expect(projected.storycircle.sprites.find(s=>s.objectId==='stories-shared-account-card').supportId).toBe('stories-shared-account-table');
  expect(projectBedouinStoriesSpace('memorypath',work()).objects.find(o=>o.id==='stories-overlooked-detail-card').asset).toBe('camp-stories-detail-'+variant);
 });
 it('uses measured steps and pauses all progress when the panel or shared clock is paused',()=>{
  const state=fixture(),work=state.oasisJourney.campStories.work;let halted=false;
  const dispatch=(e,p)=>{const c=canonicalBedouinStoriesWorkCommand(state,e,false,p);return c&&applyBedouinStoriesWorkEvent(work,c);};
  const player={map:'quietstorytent',walker:new NativeGridWalker({x:13,y:12,dir:'up'},()=>false)},controller=new BedouinStoriesWorkers(()=>state,()=>player,dispatch,()=>halted);
  dispatch({type:'start-accounts'},{});const original=structuredClone(work.actors);controller.tick(50);expect(work.actors).toEqual(original);
  expect(controller.currentWalker('witness').motion.duration).toBe(GRID_FEEL.stepMs);
  const before=structuredClone(work),physical=structuredClone(controller.physical());halted=true;for(let i=0;i<20;i++)controller.tick(50);expect(work).toEqual(before);expect(controller.physical().entityTargets).toEqual(physical.entityTargets);
  halted=false;state.time.isPaused=true;for(let i=0;i<20;i++)controller.tick(50);expect(work).toEqual(before);
  state.time.isPaused=false;for(let i=0;i<6;i++)controller.tick(50);expect(work.actors).not.toEqual(original);
 });
 it('retains exact normal state when a player reserves the return doorway arrival',()=>{
  const state=fixture(),work=state.oasisJourney.campStories.work;applyBedouinStoriesWorkEvent(work,{type:'start-accounts',variant:'stripes'});
  work.actors.witness={map:'storyguestshelter',x:13,y:20,dir:'down'};state.opening.map='storycircle';state.opening.position={x:10,y:38,dir:'up'};
  const e={type:'worker-warp',actor:'witness',map:'storycircle',x:10,y:38,dir:'down'},before=structuredClone(work);
  expect(canonicalBedouinStoriesWorkCommand(state,e)).toBe(null);expect(work).toEqual(before);
  state.opening.position.x=11;expect(canonicalBedouinStoriesWorkCommand(state,e)).toEqual(e);
 });
});
