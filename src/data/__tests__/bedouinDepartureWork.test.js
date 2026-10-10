import {describe,it,expect} from 'vitest';
import {exerciseDepartureWork} from '../../../scripts/bedouin-departure-work-exercise.mjs';
import {departureConstruction} from '../../../scripts/bedouin-departure-construction.mjs';
import {freshBedouinDepartureWork,validateBedouinDepartureWork,applyBedouinDepartureWorkEvent,departureManifestAsset} from '../oasis/bedouinDepartureWork.js';
import {canonicalBedouinDepartureWorkCommand,bedouinDepartureAvailable} from '../oasis/bedouinDepartureWorkCommands.js';
import {projectBedouinDepartureMap,departureCarry} from '../oasis/bedouinDepartureProjection.js';
import {BedouinDepartureCompanion} from '../../game/systems/BedouinDepartureCompanion.js';
import {GRID_FEEL,NativeGridWalker} from '../../game/systems/NativeGridWalker.js';
import {OPENING_PLACEMENTS,OPENING_PLACE_IDS} from '../opening/placements.js';
const fixture=()=>({opening:{facts:{campStarsPassed:true},map:'packingroute',position:{x:17,y:22,dir:'right'},words:{old:{taughtAt:1}},trialHistory:[{old:true}]},oasisJourney:{campaign:{pages:['farmland']},campStars:{reported:true,work:{reported:true}},campDeparture:{order:'blue',agreed:true,companionBriefed:true,loadingReported:false,work:freshBedouinDepartureWork()}},time:{isPaused:false},settings:{reducedMotion:false}});
const predecessor=()=>{const s=fixture(),{campDeparture,...prior}=s.oasisJourney;return {...s,oasisJourney:prior};};
const command=(state,e,p={})=>{const c=canonicalBedouinDepartureWorkCommand(state,e,false,p);return c&&applyBedouinDepartureWorkEvent(state.oasisJourney.campDeparture.work,c);};
describe('Departure finite shared loading',()=>{
 for(const order of ['blue','green'])it(order+' player and companion load once, restore both carriers and separately inspect/report',()=>{
  const result=exerciseDepartureWork(predecessor(),order),s=result.state.oasisJourney.campDeparture.work;
  expect(s.phase).toBe('reported');expect(s.loads).toEqual({blue:'loaded',green:'loaded'});expect(result.restores).toContain('carrying/working');expect(result.events.filter(e=>e.type==='take-bundle')).toHaveLength(1);expect(result.events.filter(e=>e.type==='load-bundle')).toHaveLength(1);expect(result.events.filter(e=>e.type==='companion-arrived')).toHaveLength(3);
  expect(result.state.opening.words).toEqual(fixture().opening.words);expect(result.state.opening.trialHistory).toEqual(fixture().opening.trialHistory);expect(result.state.oasisJourney.campaign.pages).toEqual(['farmland']);
 });
 it('requires real prior Stars pass, page, remembered report, agreement and companion brief',()=>{
  for(const mutate of [s=>s.opening.facts.campStarsPassed=false,s=>s.oasisJourney.campaign.pages=[],s=>s.oasisJourney.campStars.reported=false,s=>s.oasisJourney.campStars.work.reported=false,s=>s.oasisJourney.campDeparture.agreed=false,s=>s.oasisJourney.campDeparture.companionBriefed=false,s=>s.oasisJourney.campDeparture.order='red',s=>s.opening.position.x=8]){
   const s=fixture();mutate(s);const before=structuredClone(s);expect(command(s,{type:'start-packing',order:'blue',x:17,y:22})).toBe(null);expect(s).toEqual(before);
  }
  expect(bedouinDepartureAvailable({opening:{}},true)).toBe(true);
 });
 it('rejects teleporting, diagonal or wrong-facing steps and reserves actual and pending player squares',()=>{
  const s=fixture();command(s,{type:'start-packing'});
  for(const e of [{x:22,y:22,dir:'right'},{x:19,y:23,dir:'right'},{x:19,y:22,dir:'left'},{map:'counciltent',x:19,y:22,dir:'right'}])expect(command(s,{type:'companion-step',map:'packingroute',...e})).toBe(null);
  const e={type:'companion-step',map:'packingroute',x:19,y:22,dir:'right'};
  expect(command(s,e,{playerTarget:{map:'packingroute',x:19,y:22}})).toBe(null);expect(command(s,e,{entityTargets:[{id:'other',map:'packingroute',x:19,y:22}]})).toBe(null);
  s.opening.position.x=19;expect(command(s,e)).toBe(null);s.opening.position.x=17;expect(command(s,e)).toBe(true);
 });
 it('holds an actual partial measured step under reading pause and clock pause',()=>{
  const s=fixture();command(s,{type:'start-packing'});let halted=false;
  const player={map:'packingroute',walker:new NativeGridWalker(s.opening.position,()=>false)},controller=new BedouinDepartureCompanion(()=>s,()=>player,(e,p)=>command(s,e,p),()=>halted);
  controller.tick(50);const walker=controller.currentWalker();expect(walker.motion.duration).toBe(GRID_FEEL.stepMs);
  const partial=structuredClone(walker.motion),before=structuredClone(s.oasisJourney.campDeparture.work);halted=true;for(let n=0;n<40;n++)controller.tick(50);expect(walker.motion).toEqual(partial);expect(s.oasisJourney.campDeparture.work).toEqual(before);
  halted=false;s.time.isPaused=true;for(let n=0;n<40;n++)controller.tick(50);expect(walker.motion).toEqual(partial);s.time.isPaused=false;controller.tick(50);expect(walker.motion.elapsed).toBe(partial.elapsed+50);
 });
 it('refuses loading on the wrong receiving bench even with a plausible forged payload',()=>{
  const s=fixture();command(s,{type:'start-packing'});s.opening.position={x:14,y:21,dir:'up'};expect(command(s,{type:'take-bundle',load:'blue'})).toBe(true);
  s.opening.position={x:34,y:26,dir:'up'};const before=structuredClone(s);expect(command(s,{type:'load-bundle',load:'blue',x:34,y:21})).toBe(null);expect(s).toEqual(before);
 });
 it('rejects impossible imported stock, report, version and position combinations without mutation',()=>{
  for(const mutate of [s=>s.version=2,s=>s.extra=true,s=>s.loads.blue='player',s=>s.loads={blue:'source'},s=>s.order='blue',s=>s.phase='reported',s=>s.inspected=true,s=>s.companion.x=-1,s=>s.companion.x=14.5,s=>s.companion.map='mountainroad',s=>s.companion={...s.companion,extra:1}]){
   const s=freshBedouinDepartureWork();mutate(s);const before=structuredClone(s);expect(()=>validateBedouinDepartureWork(s)).toThrow();expect(s).toEqual(before);
  }
  expect(validateBedouinDepartureWork(undefined)).toEqual(freshBedouinDepartureWork());
 });
 it('keeps exactly two physical bundles across both carriers, benches and remembered reports',()=>{
  const maps=departureConstruction().data.maps;
  for(const order of ['blue','green'])for(const snapshot of exerciseDepartureWork(predecessor(),order).snapshots){
   const map=projectBedouinDepartureMap(maps.packingroute,snapshot.work,maps);expect(map.people.filter(p=>p.id==='muradcompanion')).toHaveLength(1);
   for(const key of ['blue','green']){
    const count=map.sprites.filter(p=>p.objectId==='departure-'+key+'-bundle').length;
    expect(count).toBe(['player','companion'].includes(snapshot.work.loads[key])?0:1);
    if(snapshot.work.loads[key]==='loaded')expect(map.sprites.find(p=>p.objectId==='departure-'+key+'-bundle').supportId).toBe('departure-'+key+'-receiving-bench');
   }
   const held=departureCarry(snapshot.work,'player',snapshot.opening.position.dir);expect(Boolean(held.carryAsset)).toBe(snapshot.work.loads[order]==='player');
  }
 });
 it('the manifest identifies whichever bundle is actually loaded first',()=>{
  const s=freshBedouinDepartureWork();s.loads.green='loaded';expect(departureManifestAsset(s)).toBe('camp-departure-manifest-green');s.loads.green='source';s.loads.blue='loaded';expect(departureManifestAsset(s)).toBe('camp-departure-manifest-blue');
 });
 it('registered construction preserves earlier cast rows and exposes six source places with pending review',()=>{
  const c=departureConstruction();expect(c.registeredDeparture).toBe(true);expect(c.data.peopleRows.slice(0,168)).toEqual(OPENING_PLACEMENTS.peopleRows.slice(0,168));expect((c.data.peopleRows).length).toBeGreaterThanOrEqual(198);
  for(const map of Object.values(c.data.maps)){expect(OPENING_PLACE_IDS).toContain(map.id);expect(map.review.composition).toContain('pending-owner-review');expect(map.review.audio).toContain('native-review-require-separate-build-evidence');}
  expect(Object.keys(c.reachability)).toHaveLength(6);
 });
});
