// Structural test fixtures only. They never issue predecessor pages or an ending to a player.
import {GRANADA_PAGES,GRANADA_READINGS} from '../granada.js';
import {GRANADA_TALK_WORDS} from '../granadaCurriculum.js';
import {granadaDemoMoment,granadaDemoPose} from '../granadaDemo.js';
import {GRANADA_SPACES} from '../granadaPlaces.js';
import {nativeSpaceBlocked} from '../nativePlaceTools.js';
import {granadaNear} from '../granadaCommands.js';
import {granadaCommandAdapter} from '../granadaIntegration.js';
export const granadaCampaignShapeFixture=()=>({pages:[...GRANADA_PAGES],ending:{id:'manuscript-ending',version:1,completed:true,pagesObserved:[...GRANADA_PAGES]}});
export function granadaFixture(phase='idle',variant='west-first',profile='reader',demo=false){const state=granadaDemoMoment(phase,variant);if(!demo){state.demoSkips=[];state.replies=state.replies.map(r=>({...r,demo:false}));}const mode=profile==='beginner'?'listen':'read',ids=[...new Set([...Object.values(GRANADA_TALK_WORDS).flat(),...GRANADA_READINGS.flatMap(r=>r.words)])],words=Object.fromEntries(ids.map(id=>[id,{taughtAt:1,primary:mode,context:'retained-earlier-fixture',modalities:{[mode]:{taughtAt:1,delayedRecallAt:99,retainedEarlierField:'exact'}}}]));return {sourceOnly:true,opening:{...granadaDemoPose(phase,variant),profile,words},demo:{opening:granadaDemoPose(phase,variant),profile},oasisJourney:{granada:state,campaign:demo?{pages:[]}:granadaCampaignShapeFixture()},time:{isPaused:false}};}
export function granadaMove(root,id,demo=false){for(const[map,space]of Object.entries(GRANADA_SPACES)){const actor=[...space.people,...space.objects].find(o=>o.id===id);if(!actor)continue;const o=demo?root.demo.opening:root.opening;o.map=map;for(let y=actor.y-1;y<=actor.y+(actor.h||1);y++)for(let x=actor.x-1;x<=actor.x+(actor.w||1);x++){if(nativeSpaceBlocked(space,x,y))continue;o.position={x,y,dir:'up'};if(granadaNear(root,id,demo))return;}throw new Error('No safe Granada approach');}throw new Error('Unknown Granada target');}
export const granadaFire=(root,event,demo=false)=>granadaCommandAdapter(root,{...event,revision:event.revision??root.oasisJourney.granada.revision},demo);
