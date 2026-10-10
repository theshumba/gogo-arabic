// Structural test fixtures only. They never issue predecessor pages or an ending to a player.
import {DAMASCUS_PAGES,DAMASCUS_READINGS} from '../damascus.js';
import {DAMASCUS_TALK_WORDS} from '../damascusCurriculum.js';
import {damascusDemoMoment,damascusDemoPose} from '../damascusDemo.js';
import {DAMASCUS_SPACES} from '../damascusPlaces.js';
import {nativeSpaceBlocked} from '../nativePlaceTools.js';
import {damascusNear} from '../damascusCommands.js';
import {damascusCommandAdapter} from '../damascusIntegration.js';
export const damascusCampaignShapeFixture=()=>({pages:[...DAMASCUS_PAGES],ending:{id:'manuscript-ending',version:1,completed:true,pagesObserved:[...DAMASCUS_PAGES]}});
export function damascusFixture(phase='idle',variant='changed-length',profile='reader',demo=false){const state=damascusDemoMoment(phase,variant);if(!demo){state.demoSkips=[];state.replies=state.replies.map(r=>({...r,demo:false}));}const mode=profile==='beginner'?'listen':'read',ids=[...new Set([...Object.values(DAMASCUS_TALK_WORDS).flat(),...DAMASCUS_READINGS.flatMap(r=>r.words)])],words=Object.fromEntries(ids.map(id=>[id,{taughtAt:1,primary:mode,context:'retained-earlier-fixture',modalities:{[mode]:{taughtAt:1,delayedRecallAt:99,retainedEarlierField:'exact'}}}]));return {sourceOnly:true,opening:{...damascusDemoPose(phase),profile,words},demo:{opening:damascusDemoPose(phase),profile},oasisJourney:{damascus:state,campaign:demo?{pages:[]}:damascusCampaignShapeFixture()},time:{isPaused:false}};}
export function damascusMove(root,id,demo=false){for(const[map,space]of Object.entries(DAMASCUS_SPACES)){const actor=[...space.people,...space.objects].find(o=>o.id===id);if(!actor)continue;const o=demo?root.demo.opening:root.opening;o.map=map;for(let y=actor.y-1;y<=actor.y+(actor.h||1);y++)for(let x=actor.x-1;x<=actor.x+(actor.w||1);x++){if(nativeSpaceBlocked(space,x,y))continue;o.position={x,y,dir:'up'};if(damascusNear(root,id,demo))return;}throw new Error('No safe Damascus approach');}throw new Error('Unknown Damascus target');}
export const damascusFire=(root,event,demo=false)=>damascusCommandAdapter(root,{...event,revision:event.revision??root.oasisJourney.damascus.revision},demo);
