// Structural test fixtures only. They never issue predecessor pages or an ending to a player.
import {CORDOBA_PAGES,CORDOBA_READINGS} from '../cordoba.js';
import {CORDOBA_TALK_WORDS} from '../cordobaCurriculum.js';
import {cordobaDemoMoment,cordobaDemoPose} from '../cordobaDemo.js';
import {CORDOBA_SPACES} from '../cordobaPlaces.js';
import {nativeSpaceBlocked} from '../nativePlaceTools.js';
import {cordobaNear} from '../cordobaCommands.js';
import {cordobaCommandAdapter} from '../cordobaIntegration.js';
export const campaignFixture=()=>({pages:[...CORDOBA_PAGES],ending:{id:'manuscript-ending',version:1,completed:true,pagesObserved:[...CORDOBA_PAGES]}});
export function cordobaFixture(phase='idle',variant='changed-place',profile='reader',demo=false){const state=cordobaDemoMoment(phase,variant);if(!demo){state.demoSkips=[];state.replies=state.replies.map(r=>({...r,demo:false}));}const mode=profile==='beginner'?'listen':'read',ids=[...new Set([...Object.values(CORDOBA_TALK_WORDS).flat(),...CORDOBA_READINGS.flatMap(r=>r.words)])],words=Object.fromEntries(ids.map(id=>[id,{taughtAt:1,primary:mode,context:'retained-earlier-fixture',modalities:{[mode]:{taughtAt:1,delayedRecallAt:99,retainedEarlierField:'exact'}}}]));return {opening:{...cordobaDemoPose(phase),profile,words},demo:{opening:cordobaDemoPose(phase),profile},oasisJourney:{cordoba:state,campaign:demo?{pages:[]}:campaignFixture()},time:{isPaused:false}};}
export function cordobaMove(root,id,demo=false){for(const[map,space]of Object.entries(CORDOBA_SPACES)){const actor=[...space.people,...space.objects].find(o=>o.id===id);if(!actor)continue;const o=demo?root.demo.opening:root.opening;o.map=map;for(let y=actor.y-1;y<=actor.y+(actor.h||1);y++)for(let x=actor.x-1;x<=actor.x+(actor.w||1);x++){if(nativeSpaceBlocked(space,x,y))continue;o.position={x,y,dir:'up'};if(cordobaNear(root,id,demo))return;}throw new Error('No safe Córdoba approach');}throw new Error('Unknown Córdoba target');}
export const cordobaFire=(root,event,demo=false)=>cordobaCommandAdapter(root,{...event,revision:event.revision??root.oasisJourney.cordoba.revision},demo);
