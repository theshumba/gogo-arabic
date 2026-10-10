import {getOpeningMap,openingBlocked} from '../opening/placements.js';
import {BEDOUIN_WORLD_FACTS} from './bedouinWorldCurriculum.js';

export function bedouinScholarObjective(map,campaign={},facts={}){
 if(map!=='counciltent')return null;
 if(campaign.pages?.includes('bedouin_camp'))return 'Your fifth manuscript page is remembered. Return to the Camp people, word studies or Sufyan’s desk whenever you like.';
 if(facts.campMasterPassed)return 'Sufyan’s folio is open on the northeastern desk. Collect the fifth manuscript page.';
 if(facts.campDeparturePassed)return 'Meet Sufyan beside the council-tent desk for the Camp scholar challenge.';
 return null;
}

export function canonicalBedouinScholarCommand(state,event,demo=false){
 if(!event||event.world!=='bedouin_camp'||!['meet','page'].includes(event.type))return null;
 const o=demo?state.demo?.opening:state.opening,p=o?.position;
 if(o?.map!=='counciltent'||!p)return null;
 const map=getOpeningMap(o.map,o.facts,null,undefined,state.oasisJourney);
 if(openingBlocked(map,p.x,p.y))return null;
 const nearby=[...map.interactions,...map.people].some(t=>{
  if(t.id!=='departure-master-folio-card'&&t.id!=='sufyanscholar')return false;
  const b=t.bounds||{x:t.x,y:t.y,width:1,height:1};
  return Math.max(b.x-p.x,0,p.x-b.x-b.width+1)+Math.max(b.y-p.y,0,p.y-b.y-b.height+1)<=1;
 });
 if(!nearby)return null;
 if(event.type==='page'&&!demo&&(!o.facts.campMasterPassed||!BEDOUIN_WORLD_FACTS.every(f=>o.facts[f])||!state.oasisJourney.campaign?.pages.includes('farmland')))return null;
 return {type:event.type,world:'bedouin_camp'};
}
