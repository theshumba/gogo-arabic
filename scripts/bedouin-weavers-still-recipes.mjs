import assert from 'node:assert/strict';
import {exerciseWeaversStory} from './exercise-bedouin-weavers-story.mjs';
import {getOpeningMap,openingBlocked} from '../src/data/opening/placements.js';
import {BEDOUIN_WEAVERS_DEMO_MOMENTS,bedouinWeaversDemoMoment} from '../src/data/oasis/bedouinWeaversDemo.js';
// Earlier gates, teaching, model acknowledgements, approaches and minutes are source fixtures.
export function bedouinWeaversStillRecipes(){
 const states={};
 const capture=(id,s,map,player)=>{
  const projected=getOpeningMap(map,{},null,undefined,{campWeavers:s});
  assert(!openingBlocked(projected,player.x,player.y),id+' blocked camera square');
  states['camp-weavers-'+id]={map,player,views:[['phone',390,844,2],['laptop',1280,768,4],['monitor',1920,1080,4]],journey:{campWeavers:structuredClone(s)},evidence:'Actual source controller and bounded story; prior gates, teaching, media acknowledgements, player approaches and minutes are fixtures, not normal browser play.'};
 };
 for(const variant of ['stripes','checks']){
  const result=exerciseWeaversStory(variant,'reader');
  for(const [id,s]of Object.entries(result.snapshots)){
   const drying=['drying','dry'].includes(id),map=drying?'dyerslane':'weaverscourt';
   capture(variant+'-'+id,s,map,drying?{x:33,y:26,dir:'up'}:id==='atReport'?{x:37,y:28,dir:'up'}:{x:30,y:24,dir:'up'});
  }
  for(const [id,p]of Object.entries(BEDOUIN_WEAVERS_DEMO_MOMENTS)){
   capture(variant+'-demo-'+id,bedouinWeaversDemoMoment(id,variant,360),p.map,p.position);
  }
 }
 return states;
}
