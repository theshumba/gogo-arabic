// Structural test fixtures only. They never issue predecessor pages or an ending to a player.
import {STAR_OASIS_PAGES,STAR_OASIS_READINGS} from '../starOasis.js';
import {STAR_OASIS_TALK_WORDS} from '../starOasisCurriculum.js';
import {starOasisDemoMoment,starOasisDemoPose} from '../starOasisDemo.js';
import {STAR_OASIS_SPACES} from '../starOasisPlaces.js';
import {nativeSpaceBlocked} from '../nativePlaceTools.js';
import {starOasisNear} from '../starOasisCommands.js';
import {starOasisCommandAdapter} from '../starOasisIntegration.js';
export const starOasisCampaignShapeFixture=()=>({pages:[...STAR_OASIS_PAGES],ending:{id:'manuscript-ending',version:1,completed:true,pagesObserved:[...STAR_OASIS_PAGES]}});
export function starOasisFixture(phase='idle',variant='reed-arch',profile='reader',demo=false){const state=starOasisDemoMoment(phase,variant);if(!demo){state.demoSkips=[];state.replies=state.replies.map(r=>({...r,demo:false}));}const mode=profile==='beginner'?'listen':'read',ids=[...new Set([...Object.values(STAR_OASIS_TALK_WORDS).flat(),...STAR_OASIS_READINGS.flatMap(r=>r.words),'jiha','layl','masar'])],words=Object.fromEntries(ids.map(id=>[id,{taughtAt:1,primary:mode,context:'retained-earlier-fixture',modalities:{[mode]:{taughtAt:1,delayedRecallAt:99,retainedEarlierField:'exact'}}}]));return {sourceOnly:true,opening:{...starOasisDemoPose(phase,variant),profile,words},demo:{opening:starOasisDemoPose(phase,variant),profile},oasisJourney:{starOasis:state,campaign:demo?{pages:[]}:starOasisCampaignShapeFixture()},time:{isPaused:false}};}
export function starOasisMove(root,id,demo=false){for(const[map,space]of Object.entries(STAR_OASIS_SPACES)){const actor=[...space.people,...space.objects].find(o=>o.id===id);if(!actor)continue;const o=demo?root.demo.opening:root.opening;o.map=map;for(let y=actor.y-1;y<=actor.y+(actor.h||1);y++)for(let x=actor.x-1;x<=actor.x+(actor.w||1);x++){if(nativeSpaceBlocked(space,x,y))continue;o.position={x,y,dir:'up'};if(starOasisNear(root,id,demo))return;}throw new Error('No safe StarOasis approach');}throw new Error('Unknown StarOasis target');}
export const starOasisFire=(root,event,demo=false)=>starOasisCommandAdapter(root,{...event,revision:event.revision??root.oasisJourney.starOasis.revision},demo);
