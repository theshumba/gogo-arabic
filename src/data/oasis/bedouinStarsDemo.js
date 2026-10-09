import {freshBedouinStars,applyBedouinStarsEvent,validateBedouinStars} from './bedouinStars.js';
import {BEDOUIN_STARS_ROUTES as routes,BEDOUIN_STARS_STOPS as stops,BEDOUIN_STARS_GUIDE as guide} from './bedouinStarsPlaces.js';
export const BEDOUIN_STARS_DEMO_MOMENTS={
 plan:{title:'Agreeing the ridge route',map:'watchground',position:{x:32,y:29,dir:'down'}},
 guide:{title:'Calling Mahdi from his tent',map:'watchground',position:{x:32,y:29,dir:'down'}},
 meeting:{title:'Following Mahdi to the watch ground',map:'watchground',position:{x:33,y:27,dir:'up'}},
 brief:{title:'Clarifying the first landmark',map:'watchground',position:{x:34,y:26,dir:'right'}},
 ...Object.fromEntries(Object.entries(stops).map(([id,p])=>[id,{title:'Describing the '+id+' from its stopping bay',map:p.map,position:{x:p.x-1,y:p.y,dir:'right'}}])),
 comparison:{title:'Comparing the final observation',map:'observationshelter',position:{x:13,y:11,dir:'up'}},
 correction:{title:'Correcting the chart direction',map:'charttent',position:{x:13,y:11,dir:'up'}},
 relay:{title:'Relaying the route to Nawfal',map:'travellerstop',position:{x:28,y:23,dir:'down'}},
 return:{title:'Following Mahdi back to Nafisa',map:'watchground',position:{x:33,y:28,dir:'up'}},
 report:{title:'Reporting the checked route',map:'watchground',position:{x:32,y:29,dir:'down'}},
 remembered:{title:'Reading the remembered landmark',map:'ridgeroute',position:{x:25,y:39,dir:'up'}},
 personal:{title:'Choosing a view for the chart table',map:'observationshelter',position:{x:13,y:11,dir:'up'}},
};
// Explicit authored chapter fixtures. They do not claim walking, replies or learning.
export function bedouinStarsDemoMoment(id,route,minute){
 if(!Object.hasOwn(BEDOUIN_STARS_DEMO_MOMENTS,id)||!Object.hasOwn(routes,route)||!Number.isSafeInteger(minute)||minute<0)return null;
 const s=freshBedouinStars(),event=e=>applyBedouinStarsEvent(s,e,{demo:true}),skip=id=>event({type:'skip',id,route,minute}),meet=person=>event({type:'meet',person});
 if(id==='plan')event({type:'start',route});
 else if(['guide','meeting','brief'].includes(id)){
  skip('plan');if(id!=='guide')event({type:'start-guide',route});
  if(id==='brief'){s.work.phase='await-plan';s.work.guide={...guide.meeting};meet(guide.person);}
 }else if(Object.hasOwn(stops,id)){
  skip('brief');const index=routes[route].indexOf(id);if(index)skip('stop-'+routes[route][index-1]);
  const {map,x,y,dir}=stops[id];s.work.phase='await-observation';s.work.guide={map,x,y,dir};meet(guide.person);
 }else if(id==='comparison'){skip('stop-'+routes[route][2]);meet('lamisobserver');}
 else if(id==='correction'){skip('comparison');meet('sihamchartkeeper');}
 else if(id==='relay'){skip('correction');meet('nawfaltraveller');}
 else if(id==='return')skip('relay');
 else if(id==='report'){skip('return');meet('nafisasurveyor');}
 else if(id==='remembered')skip('report');
 else if(id==='personal')skip('reading');
 return validateBedouinStars(s,{demo:true});
}
