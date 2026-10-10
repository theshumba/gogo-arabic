// Structural test fixtures only. They never issue predecessor pages or an ending to a player.
import {TIMBUKTU_PAGES,TIMBUKTU_READINGS} from '../timbuktu.js';
import {TIMBUKTU_TALK_WORDS} from '../timbuktuCurriculum.js';
import {timbuktuDemoMoment,timbuktuDemoPose} from '../timbuktuDemo.js';
import {TIMBUKTU_SPACES} from '../timbuktuPlaces.js';
import {nativeSpaceBlocked} from '../nativePlaceTools.js';
import {timbuktuNear} from '../timbuktuCommands.js';
import {timbuktuCommandAdapter} from '../timbuktuIntegration.js';
export const timbuktuCampaignShapeFixture=()=>({pages:[...TIMBUKTU_PAGES],ending:{id:'manuscript-ending',version:1,completed:true,pagesObserved:[...TIMBUKTU_PAGES]}});
export function timbuktuFixture(phase='idle',variant='changed-witness',profile='reader',demo=false){const state=timbuktuDemoMoment(phase,variant);if(!demo){state.demoSkips=[];state.replies=state.replies.map(r=>({...r,demo:false}));}const mode=profile==='beginner'?'listen':'read',ids=[...new Set([...Object.values(TIMBUKTU_TALK_WORDS).flat(),...TIMBUKTU_READINGS.flatMap(r=>r.words)])],words=Object.fromEntries(ids.map(id=>[id,{taughtAt:1,primary:mode,context:'retained-earlier-fixture',modalities:{[mode]:{taughtAt:1,delayedRecallAt:99,retainedEarlierField:'exact'}}}]));return {sourceOnly:true,opening:{...timbuktuDemoPose(phase),profile,words},demo:{opening:timbuktuDemoPose(phase),profile},oasisJourney:{timbuktu:state,campaign:demo?{pages:[]}:timbuktuCampaignShapeFixture()},time:{isPaused:false}};}
export function timbuktuMove(root,id,demo=false){for(const[map,space]of Object.entries(TIMBUKTU_SPACES)){const actor=[...space.people,...space.objects].find(o=>o.id===id);if(!actor)continue;const o=demo?root.demo.opening:root.opening;o.map=map;for(let y=actor.y-1;y<=actor.y+(actor.h||1);y++)for(let x=actor.x-1;x<=actor.x+(actor.w||1);x++){if(nativeSpaceBlocked(space,x,y))continue;o.position={x,y,dir:'up'};if(timbuktuNear(root,id,demo))return;}throw new Error('No safe Timbuktu approach');}throw new Error('Unknown Timbuktu target');}
export const timbuktuFire=(root,event,demo=false)=>timbuktuCommandAdapter(root,{...event,revision:event.revision??root.oasisJourney.timbuktu.revision},demo);
