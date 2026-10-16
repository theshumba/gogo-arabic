import {describe,it,expect} from 'vitest';
import {exerciseMountainArrivalWork} from '../../../scripts/mountain-arrival-work-exercise.mjs';
import {freshMountainArrivalWork,validateMountainArrivalWork,applyMountainArrivalWorkEvent,arrivalPortals} from '../oasis/mountainArrivalWork.js';
import {canonicalMountainArrivalWorkCommand,mountainArrivalAvailable} from '../oasis/mountainArrivalWorkCommands.js';
import {MountainArrivalTraveller} from '../../game/systems/MountainArrivalTraveller.js';
import {NativeGridWalker,GRID_FEEL} from '../../game/systems/NativeGridWalker.js';
import {buildOpeningPlacements,OPENING_PLACEMENTS} from '../opening/placements.js';
import {MOUNTAIN_ARRIVAL_SPACES as spaces,MOUNTAIN_ARRIVAL_IDS as ids,MOUNTAIN_ARRIVAL_ART as assets,MOUNTAIN_ARRIVAL_CAST as cast} from '../oasis/mountainArrivalPlaces.js';
import {projectMountainArrivalMap} from '../oasis/mountainArrivalProjection.js';
const fixture=()=>({opening:{facts:{campMasterPassed:true},map:'ridgesquare',position:{x:34,y:29,dir:'right'},profile:'reader',words:{old:{taughtAt:1}},letters:{old:true},trialHistory:[{old:true}]},oasisJourney:{campaign:{pages:['bedouin_camp']},campDeparture:{reported:true,work:{reported:true}},mountainArrival:{destination:'shade',requested:true,clarified:false,confirmed:false,restConfirmed:false,accountReceived:false,reported:false,work:freshMountainArrivalWork()}},time:{isPaused:false},settings:{reducedMotion:false}});
const command=(s,e,p={})=>{const c=canonicalMountainArrivalWorkCommand(s,e,false,p);return c&&applyMountainArrivalWorkEvent(s.oasisJourney.mountainArrival.work,c);};
describe('Mountain Arrival request, measured escort and separate return account',()=>{
 for(const destination of ['shade','inside'])it(destination+' walks through actual portals, rests, returns and reports once',()=>{
  const prior=fixture(),result=exerciseMountainArrivalWork(prior,destination),work=result.state.oasisJourney.mountainArrival.work;
  expect(work.phase).toBe('reported');expect(work.traveller).toEqual(freshMountainArrivalWork().traveller);expect(result.events.filter(e=>e.type==='traveller-warp')).toHaveLength(2);
  expect(result.restores).toContain('walking');expect(result.restores).toContain('returning');expect(result.restores).toContain('await-account');
  expect(result.snapshots.find(p=>p.label==='rest-arrival').work.traveller.map).toBe(destination==='shade'?'restcourtyard':'travellerslodge');
  const maps=buildOpeningPlacements({spaces,ids,assets,cast}).maps;
  for(const snapshot of result.snapshots){const projected=Object.values(maps).map(m=>projectMountainArrivalMap(m,snapshot.work,maps));expect(projected.flatMap(m=>m.people.filter(p=>p.id==='ridgekamaltraveller'))).toHaveLength(1);for(const[id,map]of Object.entries(OPENING_PLACEMENTS.maps))if(!ids[id])expect(projected.find(m=>m.id===id)).toEqual(map);}
 });
 it('requires the actual fifth page/pass and canonical request, ignoring payload location and destination',()=>{
  for(const mutate of [s=>s.opening.facts.campMasterPassed=false,s=>s.oasisJourney.campaign.pages=[],s=>s.oasisJourney.mountainArrival.requested=false,s=>s.oasisJourney.mountainArrival.destination='unknown',s=>s.opening.position.x=4]){const s=fixture();mutate(s);const before=structuredClone(s);expect(command(s,{type:'start-request',destination:'shade',map:'ridgesquare',x:34,y:29})).toBe(null);expect(s).toEqual(before);}
  const s=fixture();expect(command(s,{type:'start-request',destination:'inside'})).toBe(true);expect(s.oasisJourney.mountainArrival.work.destination).toBe('shade');expect(mountainArrivalAvailable(s,true)).toBe(true);
 });
 it('rejects diagonal/remote steps and unearned warps, reserving saved player and physical targets',()=>{
  const s=fixture(),w=s.oasisJourney.mountainArrival.work;command(s,{type:'start-request'});s.oasisJourney.mountainArrival.clarified=true;command(s,{type:'clarify-request'});s.oasisJourney.mountainArrival.confirmed=true;command(s,{type:'confirm-plan'});
  for(const e of [{type:'traveller-step',map:'ridgesquare',x:36,y:30,dir:'right'},{type:'traveller-step',map:'ridgesquare',x:39,y:29,dir:'right'},{type:'traveller-warp',map:'restcourtyard',x:6,y:27,dir:'right'}])expect(command(s,e)).toBe(null);
  const e={type:'traveller-step',map:'ridgesquare',x:36,y:29,dir:'right'};
  expect(command(s,e,{playerTarget:{map:'ridgesquare',x:36,y:29}})).toBe(null);expect(command(s,e,{entityTargets:[{id:'other',map:'ridgesquare',x:36,y:29}]})).toBe(null);s.opening.position.x=36;expect(command(s,e)).toBe(null);s.opening.position.x=34;expect(command(s,e)).toBe(true);
  w.traveller={map:'ridgesquare',x:75,y:31,dir:'right'};w.leg=1;s.opening.position={x:74,y:31,dir:'right'};const warp={type:'traveller-warp',map:'restcourtyard',x:6,y:27,dir:'right'};
  expect(command(s,warp,{entityTargets:[{id:'other',map:'restcourtyard',x:6,y:27}]})).toBe(null);expect(command(s,warp)).toBe(true);expect(arrivalPortals('ridgesquare').some(p=>p.warp.to==='travellerslodge')).toBe(true);
 });
 it('waits when the escort is distant and preserves its measured in-flight target during reading',()=>{
  const s=fixture(),story=s.oasisJourney.mountainArrival;command(s,{type:'start-request'});story.clarified=true;command(s,{type:'clarify-request'});story.confirmed=true;command(s,{type:'confirm-plan'});
  let halted=false;const player={map:'ridgesquare',walker:new NativeGridWalker(s.opening.position,()=>false)},controller=new MountainArrivalTraveller(()=>s,()=>player,(e,p)=>command(s,e,p),()=>halted);
  controller.tick(50);expect(controller.currentWalker().motion.duration).toBe(GRID_FEEL.stepMs);const before=structuredClone(story.work),target=controller.physical().entityTargets;
  halted=true;for(let i=0;i<30;i++)controller.tick(50);expect(story.work).toEqual(before);expect(controller.physical().entityTargets).toEqual(target);
  halted=false;s.time.isPaused=true;for(let i=0;i<30;i++)controller.tick(50);expect(story.work).toEqual(before);
  s.time.isPaused=false;s.opening.map='ridgeentry';s.opening.position={x:28,y:28,dir:'right'};for(let i=0;i<30;i++)controller.tick(50);expect(story.work).toEqual(before);expect(controller.physical().entityTargets).toEqual(target);
  s.opening.map='ridgesquare';s.opening.position={x:34,y:29,dir:'right'};for(let i=0;i<7;i++)controller.tick(50);expect(story.work).not.toEqual(before);
 });
 it('rejects malformed imported phases, flags, destinations and colliding positions',()=>{
  expect(validateMountainArrivalWork(undefined)).toEqual(freshMountainArrivalWork());
  for(const mutate of [w=>w.extra='reply',w=>w.leg=1,w=>w.destination='shade',w=>w.reported=true,w=>w.traveller.x=30,w=>w.traveller.map='ridgeentry',w=>w.traveller={map:'restcourtyard',x:26,y:25,dir:'up'}]){const w=freshMountainArrivalWork();mutate(w);expect(()=>validateMountainArrivalWork(w)).toThrow();}
  const done=exerciseMountainArrivalWork(fixture(),'inside').state.oasisJourney.mountainArrival.work;
  for(const mutate of [w=>w.leg=2,w=>w.accounted=false,w=>w.reported=false,w=>w.traveller.x++,w=>w.destination='unknown']){const w=structuredClone(done);mutate(w);expect(()=>validateMountainArrivalWork(w)).toThrow();}
 });
});
