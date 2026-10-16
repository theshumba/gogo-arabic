import {describe,it,expect} from 'vitest';
import {mountainArrivalDemoMoment} from '../oasis/mountainArrivalDemo.js';
import {mountainArrivalRestPose,projectMountainArrivalStoryMap,projectMountainArrivalSpace} from '../oasis/mountainArrivalProjection.js';
import {mountainArrivalConstruction} from '../../../scripts/mountain-arrival-construction.mjs';
describe('Mountain Arrival seated presentation from the actual confirmed stop',()=>{
 for(const situation of ['heat','cold'])it(situation+' sits only at the confirmed destination, preserving logical work, supports and collision',()=>{
  const base=mountainArrivalConstruction().data.maps;
  for(const id of ['arrived','rest','account','returning','weather','remembered']){
   const s=mountainArrivalDemoMoment(id,situation),before=structuredClone(s),map=projectMountainArrivalStoryMap(base[s.work.traveller.map],s,base),person=map.people.find(n=>n.id==='ridgekamaltraveller'),space=projectMountainArrivalSpace(map.id,s.work);
   expect(person.poseAsset).toBe(id==='account'?'ridge-arrival-seated-kamal':undefined);expect(space.people.find(n=>n.id==='ridgekamaltraveller').poseAsset).toBe(person.poseAsset);expect(person.x).toBe(s.work.traveller.x);expect(person.y).toBe(s.work.traveller.y);expect(map.collision).toEqual(base[map.id].collision);expect(map.supports).toEqual(base[map.id].supports);expect(s).toEqual(before);
   if(id==='account'){expect(person.yPx).toBe(person.y*16+(situation==='heat'?-24:-26));expect(person.poseFrame).toBe(0);}
  }
  const s=mountainArrivalDemoMoment('account',situation);s.work.traveller.x++;expect(mountainArrivalRestPose(s.work)).toEqual({});s.work.traveller.x--;s.work.rested=false;expect(mountainArrivalRestPose(s.work)).toEqual({});
 });
});
