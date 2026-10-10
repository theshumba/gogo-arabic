import {describe,it,expect} from 'vitest';
import {buildOpeningPlacements,OPENING_PLACEMENTS,openingBlocked} from '../opening/placements.js';
import {COASTAL_ARRIVAL_SPACES,COASTAL_ARRIVAL_IDS,COASTAL_ARRIVAL_CAST} from '../oasis/coastalArrivalPlaces.js';
import {COASTAL_ARRIVAL_ART} from '../oasis/coastalArrivalArt.js';
import {MOUNTAIN_SCHOLAR_SPACES,MOUNTAIN_SCHOLAR_MAP} from '../oasis/mountainScholarPlaces.js';
import {coastalArrivalConnectedSourceSpaces,coastalArrivalConnectedInitialSpaces,COASTAL_ARRIVAL_MOUNTAIN_PASSAGE,COASTAL_ARRIVAL_PREVIOUS_PAGES} from '../oasis/coastalArrivalConnection.js';

describe('Prepared earned Coastal passage, unregistered',()=>{
 it('keeps original source spaces and the earlier manuscript-room exit exact',()=>{
  const before=structuredClone({coastal:COASTAL_ARRIVAL_SPACES,scholar:MOUNTAIN_SCHOLAR_SPACES}),spaces=coastalArrivalConnectedSourceSpaces();
  expect(COASTAL_ARRIVAL_SPACES).toEqual(before.coastal);expect(MOUNTAIN_SCHOLAR_SPACES).toEqual(before.scholar);
  expect(spaces[MOUNTAIN_SCHOLAR_MAP].objects.filter(o=>o.id!==COASTAL_ARRIVAL_MOUNTAIN_PASSAGE)).toEqual(before.scholar[MOUNTAIN_SCHOLAR_MAP].objects);
  for(const id of Object.keys(before.coastal))if(id!=='harbourarrival')expect(spaces[id]).toBe(COASTAL_ARRIVAL_SPACES[id]);
 });
 it('requires the actual master fact and every distinct earlier manuscript ID',()=>{
  const door=coastalArrivalConnectedSourceSpaces()[MOUNTAIN_SCHOLAR_MAP].objects.at(-1);
  expect(door.requires).toEqual(['mountainMasterPassed']);expect(door.requiresMasterPage).toBe('mountain_village');
  expect(door.requiresMasterPages).toEqual(COASTAL_ARRIVAL_PREVIOUS_PAGES);expect(new Set(door.requiresMasterPages).size).toBe(6);
 });
 it('compiles clear two-way arrivals without replacing any earlier place or functional object',()=>{
  const spaces=coastalArrivalConnectedSourceSpaces(),built=buildOpeningPlacements({spaces,ids:COASTAL_ARRIVAL_IDS,assets:COASTAL_ARRIVAL_ART,cast:COASTAL_ARRIVAL_CAST});
  for(const[id,map]of Object.entries(OPENING_PLACEMENTS.maps)){
   if(id!==MOUNTAIN_SCHOLAR_MAP)expect(built.maps[id]).toEqual(map);
   else {expect(built.maps[id].sprites.filter(o=>o.objectId!==COASTAL_ARRIVAL_MOUNTAIN_PASSAGE)).toEqual(map.sprites);expect(built.maps[id].interactions.filter(o=>o.id!==COASTAL_ARRIVAL_MOUNTAIN_PASSAGE)).toEqual(map.interactions);expect(built.maps[id].people).toEqual(map.people);expect(built.maps[id].ground).toEqual(map.ground);}
  }
  for(const[id,objectId]of [[MOUNTAIN_SCHOLAR_MAP,COASTAL_ARRIVAL_MOUNTAIN_PASSAGE],['harbourarrival','quay-entrance-mountain-return']]){
   const target=built.maps[id].interactions.find(o=>o.id===objectId),to=built.maps[target.warp.to];
   expect(openingBlocked(to,target.warp.x,target.warp.y)).toBe(false);expect(to.people.some(p=>p.x===target.warp.x&&p.y===target.warp.y)).toBe(false);
   expect(target.requiresIntegration).toBeUndefined();
  }
 });
 it('keeps both initial supported crates and the resolved earlier-world return together',()=>{
  const spaces=coastalArrivalConnectedInitialSpaces(),built=buildOpeningPlacements({spaces,ids:COASTAL_ARRIVAL_IDS,assets:COASTAL_ARRIVAL_ART,cast:COASTAL_ARRIVAL_CAST});
  const cargo=built.maps.arrivalquay.sprites.filter(o=>['quay-crate-one','quay-crate-two'].includes(o.objectId));
  expect(cargo.map(o=>o.objectId)).toEqual(['quay-crate-one','quay-crate-two']);expect(cargo.every(o=>o.supportId==='quay-cargo-rack')).toBe(true);
  const back=built.maps.harbourarrival.interactions.find(o=>o.id==='quay-entrance-mountain-return');expect(back.warp.to).toBe(MOUNTAIN_SCHOLAR_MAP);expect(back.requiresIntegration).toBeUndefined();
 });
});
