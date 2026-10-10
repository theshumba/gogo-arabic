// Structural test fixtures only. They never issue predecessor pages or an ending to a player.
import {SAMARKAND_PAGES,SAMARKAND_READINGS} from '../samarkand.js';
import {SAMARKAND_TALK_WORDS} from '../samarkandCurriculum.js';
import {samarkandDemoMoment,samarkandDemoPose} from '../samarkandDemo.js';
import {SAMARKAND_SPACES} from '../samarkandPlaces.js';
import {nativeSpaceBlocked} from '../nativePlaceTools.js';
import {samarkandNear} from '../samarkandCommands.js';
import {samarkandCommandAdapter} from '../samarkandIntegration.js';
export const samarkandCampaignShapeFixture=()=>({pages:[...SAMARKAND_PAGES],ending:{id:'manuscript-ending',version:1,completed:true,pagesObserved:[...SAMARKAND_PAGES]}});
export function samarkandFixture(phase='idle',variant='left-mark',profile='reader',demo=false){const state=samarkandDemoMoment(phase,variant);if(!demo){state.demoSkips=[];state.replies=state.replies.map(r=>({...r,demo:false}));}const mode=profile==='beginner'?'listen':'read',ids=[...new Set([...Object.values(SAMARKAND_TALK_WORDS).flat(),...SAMARKAND_READINGS.flatMap(r=>r.words)])],words=Object.fromEntries(ids.map(id=>[id,{taughtAt:1,primary:mode,context:'retained-earlier-fixture',modalities:{[mode]:{taughtAt:1,delayedRecallAt:99,retainedEarlierField:'exact'}}}]));return {sourceOnly:true,opening:{...samarkandDemoPose(phase,variant),profile,words},demo:{opening:samarkandDemoPose(phase,variant),profile},oasisJourney:{samarkand:state,campaign:demo?{pages:[]}:samarkandCampaignShapeFixture()},time:{isPaused:false}};}
export function samarkandMove(root,id,demo=false){for(const[map,space]of Object.entries(SAMARKAND_SPACES)){const actor=[...space.people,...space.objects].find(o=>o.id===id);if(!actor)continue;const o=demo?root.demo.opening:root.opening;o.map=map;for(let y=actor.y-1;y<=actor.y+(actor.h||1);y++)for(let x=actor.x-1;x<=actor.x+(actor.w||1);x++){if(nativeSpaceBlocked(space,x,y))continue;o.position={x,y,dir:'up'};if(samarkandNear(root,id,demo))return;}throw new Error('No safe Samarkand approach');}throw new Error('Unknown Samarkand target');}
export const samarkandFire=(root,event,demo=false)=>samarkandCommandAdapter(root,{...event,revision:event.revision??root.oasisJourney.samarkand.revision},demo);
