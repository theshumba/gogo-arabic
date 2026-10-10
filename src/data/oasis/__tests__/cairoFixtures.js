// Structural test fixtures only. They never issue predecessor pages or an ending to a player.
import {CAIRO_PAGES,CAIRO_READINGS} from '../cairo.js';
import {CAIRO_TALK_WORDS} from '../cairoCurriculum.js';
import {cairoDemoMoment,cairoDemoPose} from '../cairoDemo.js';
import {CAIRO_SPACES} from '../cairoPlaces.js';
import {nativeSpaceBlocked} from '../nativePlaceTools.js';
import {cairoNear} from '../cairoCommands.js';
import {cairoCommandAdapter} from '../cairoIntegration.js';
export const cairoCampaignShapeFixture=()=>({pages:[...CAIRO_PAGES],ending:{id:'manuscript-ending',version:1,completed:true,pagesObserved:[...CAIRO_PAGES]}});
export function cairoFixture(phase='idle',variant='changed-person',profile='reader',demo=false){const state=cairoDemoMoment(phase,variant);if(!demo){state.demoSkips=[];state.replies=state.replies.map(r=>({...r,demo:false}));}const mode=profile==='beginner'?'listen':'read',ids=[...new Set([...Object.values(CAIRO_TALK_WORDS).flat(),...CAIRO_READINGS.flatMap(r=>r.words)])],words=Object.fromEntries(ids.map(id=>[id,{taughtAt:1,primary:mode,context:'retained-earlier-fixture',modalities:{[mode]:{taughtAt:1,delayedRecallAt:99,retainedEarlierField:'exact'}}}]));return {sourceOnly:true,opening:{...cairoDemoPose(phase),profile,words},demo:{opening:cairoDemoPose(phase),profile},oasisJourney:{cairo:state,campaign:demo?{pages:[]}:cairoCampaignShapeFixture()},time:{isPaused:false}};}
export function cairoMove(root,id,demo=false){for(const[map,space]of Object.entries(CAIRO_SPACES)){const actor=[...space.people,...space.objects].find(o=>o.id===id);if(!actor)continue;const o=demo?root.demo.opening:root.opening;o.map=map;for(let y=actor.y-1;y<=actor.y+(actor.h||1);y++)for(let x=actor.x-1;x<=actor.x+(actor.w||1);x++){if(nativeSpaceBlocked(space,x,y))continue;o.position={x,y,dir:'up'};if(cairoNear(root,id,demo))return;}throw new Error('No safe Cairo approach');}throw new Error('Unknown Cairo target');}
export const cairoFire=(root,event,demo=false)=>cairoCommandAdapter(root,{...event,revision:event.revision??root.oasisJourney.cairo.revision},demo);
