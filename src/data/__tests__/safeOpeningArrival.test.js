import {describe,it,expect} from 'vitest';
import {safeOpeningArrival} from '../opening/safeArrival.js';
import {getOpeningMap,openingBlocked,OPENING_PLACEMENTS} from '../opening/placements.js';
import {freshOasisJourney} from '../oasis/journey.js';
import {mountainArrivalDemoMoment} from '../oasis/mountainArrivalDemo.js';
describe('Safe doorway arrivals',()=>{
 for(const situation of ['heat','cold'])it(situation+' stays beside a traveller occupying the requested arrival bay',()=>{
  const journey=freshOasisJourney();journey.mountainArrival=mountainArrivalDemoMoment('escort',situation);
  const mapId=situation==='heat'?'restcourtyard':'travellerslodge',requested=situation==='heat'?{x:6,y:27,dir:'right'}:{x:13,y:18,dir:'up'};
  journey.mountainArrival.work.traveller={map:mapId,...requested};journey.mountainArrival.work.leg=1;
  const map=getOpeningMap(mapId,{},null,undefined,journey),reserved=p=>p.x===requested.x&&p.y===requested.y;
  const point=safeOpeningArrival(map,requested,(x,y)=>reserved({x,y}),true);
  expect(openingBlocked(map,point.x,point.y)).toBe(false);expect(reserved(point)).toBe(false);expect(Math.abs(point.x-requested.x)+Math.abs(point.y-requested.y)).toBe(1);expect(point.dir).toBe(requested.dir);
  const next=safeOpeningArrival(map,requested,(x,y)=>reserved({x,y})||x===point.x&&y===point.y,true);expect(next).not.toEqual(point);expect(Math.abs(next.x-requested.x)+Math.abs(next.y-requested.y)).toBe(1);
 });
 it('retains older district fallback and rejects a place with no safe square',()=>{
  const map=OPENING_PLACEMENTS.maps.bedroom;
  expect(safeOpeningArrival(map,{x:-1,y:-1,dir:'right'})).toEqual({...map.start,dir:'down'});
  expect(safeOpeningArrival(map,map.start,()=>true)).toBeNull();
 });
});
