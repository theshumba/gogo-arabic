import {getOpeningMap,openingBlocked} from '../opening/placements.js';
import {FARMLAND_WORLD_FACTS} from './farmlandWorldCurriculum.js';

export function farmlandScholarObjective(map,campaign={},facts={}){
 if(map!=='seedlibrary')return null;
 if(campaign.pages?.includes('farmland'))return 'Your fourth manuscript page is remembered. Return to the Farmland people, word studies or Akram’s desk whenever you like.';
 if(facts.farmlandMasterPassed)return 'Akram’s folio is open on the southeastern desk. Collect the fourth manuscript page.';
 if(facts.harvestPassed)return 'Meet Akram beside the southeastern seed-library desk for the Farmland scholar challenge.';
 return null;
}

export function canonicalFarmlandScholarCommand(state,event,demo=false){
 if(!event||event.world!=='farmland'||!['meet','page'].includes(event.type))return null;
 const o=demo?state.demo?.opening:state.opening,p=o?.position;
 if(o?.map!=='seedlibrary'||!p)return null;
 const map=getOpeningMap(o.map,o.facts,null,undefined,state.oasisJourney);
 if(openingBlocked(map,p.x,p.y))return null;
 const nearby=[...map.interactions,...map.people].some(t=>{
  if(t.activity!=='farmland-scholar')return false;
  const b=t.bounds||{x:t.x,y:t.y,width:1,height:1};
  return Math.max(b.x-p.x,0,p.x-b.x-b.width+1)+Math.max(b.y-p.y,0,p.y-b.y-b.height+1)<=1;
 });
 if(!nearby)return null;
 if(event.type==='page'&&!demo&&(!o.facts.farmlandMasterPassed||!FARMLAND_WORLD_FACTS.every(f=>o.facts[f])||!state.oasisJourney.campaign?.pages.includes('desert_marketplace')))return null;
 return {type:event.type,world:'farmland'};
}
