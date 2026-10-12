import fs from 'node:fs/promises';import {getOpeningMap} from '../src/data/opening/placements.js';import {coastalBoatyardDemoMoment,coastalBoatyardSourceApproach} from '../src/data/oasis/coastalBoatyardDemo.js';import {validateCoastalBoatyard,freshCoastalBoatyard,applyCoastalBoatyardEvent,coastalBoatyardConversation,coastalBoatyardTurn,coastalBoatyardDemoAdvance} from '../src/data/oasis/coastalBoatyard.js';
// Authored chapter fixtures only. Model-end progression here is synthetic, no played story/media/learning evidence.
export function workSurfaceIntegrationFixture(n,variant='two-piece'){
 const phase=n<4?'hull-work':n<6?'sail-work':'attach-sail',s=freshCoastalBoatyard();let steps=0;
 applyCoastalBoatyardEvent(s,{type:'start',variant});
 while(s.phase!==phase||s.work.tasks.length!==n){if(++steps>80)throw Error('Bounded authored fixture failed');const c=coastalBoatyardConversation(s);
  if(c){const t=coastalBoatyardTurn(s),base={id:c.id,turn:s.turn,revision:s.revision,map:c.map,person:c.person};applyCoastalBoatyardEvent(s,{...base,type:'hear'});for(const line of t.choices)applyCoastalBoatyardEvent(s,{...base,type:'model',line});if(t.repeat)applyCoastalBoatyardEvent(s,{...base,type:'replay',line:t.repeat});if(!applyCoastalBoatyardEvent(s,{...base,type:'answer',selected:t.answer,mode:'selected',token:'work-surface-source-fixture:'+variant+':'+steps,at:123+steps}))throw Error('Authored fixture reply failed');}
  else if(!coastalBoatyardDemoAdvance(s))throw Error('Authored fixture work failed');
 }
 return validateCoastalBoatyard(s,{demo:false});
}
export const workSurfaceIntegrationMap=(id,s)=>getOpeningMap(id,{},null,undefined,{coastalBoatyard:s});
export function workSurfaceIntegrationMethod(){return fs.readFile('src/game/scenes/OpeningScene.js','utf8').then(s=>{const a=s.indexOf('  targetAt(x, y) {'),b=s.indexOf('  interact(target)',a);if(a<0||b<0)throw Error('Exact actual targetAt method boundary changed');const body=s.slice(a,b).trim();return{source:body,call:new Function('MOUNTAIN_SHELTER_IDS','MOUNTAIN_WEATHER_IDS','MOUNTAIN_HEARTH_IDS','MOUNTAIN_ARRIVAL_IDS','MOUNTAIN_HEALER_IDS','return function '+body)({}, {}, {}, {}, {})};});}
export async function workSurfaceIntegrationSelection(){const r=JSON.parse(await fs.readFile('.local/workSurfaceIntegration/candidate-guards.json'));return new Function('getOpeningMap',r.helper.replace('export function','function')+'\nreturn workSurfaceIntegrationSelected;')(getOpeningMap);}
