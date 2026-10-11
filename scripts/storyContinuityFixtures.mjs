// Synthetic pages, word teaching, pose/clock and Audio events only. Never a played parent or browser preflight.
import {configureStore,combineReducers} from '@reduxjs/toolkit';
import opening from '../src/store/slices/openingSlice.js';
import demo from '../src/store/slices/demoSlice.js';
import quests from '../src/store/slices/questSlice.js';
import faction from '../src/store/slices/factionSlice.js';
import companions from '../src/store/slices/companionSlice.js';
import vocabulary from '../src/store/slices/vocabularySlice.js';
import worldState from '../src/store/slices/worldStateSlice.js';
import {factionMiddleware} from '../src/store/middleware/factionMiddleware.js';
import player from '../src/store/slices/playerSlice.js';
import {freshOasisJourney} from '../src/data/oasis/journey.js';
import {freshOpeningLearning} from '../src/data/opening/learning.js';
import {createDemoGuard} from '../src/store/demoGuard.js';
import {storyContinuityLifecycle} from '../src/services/storyContinuityLifecycle.js';
import {storyContinuityWithRoot} from '../src/data/oasis/storyContinuityStore.js';
import {freshStoryContinuity} from '../src/data/oasis/storyContinuityState.js';
import {storyContinuityTarget,storyContinuityContext} from '../src/data/oasis/storyContinuityCommands.js';
import {storyContinuityCompile,storyContinuityReachable} from '../src/data/oasis/storyContinuityPlaces.js';
import {palacePlayerCompileCandidate,palacePlayerSourceSpaces} from '../src/data/oasis/palacePlayerIntegrationScene.js';
import {PALACE_PLAYER_MODULES} from '../src/data/oasis/palacePlayerIntegrationRegistry.js';
import {loadSave} from '../src/store/loadSave.js';
export function storyContinuityFutureFixtureScene(){const p=palacePlayerCompileCandidate(),{spaces}=palacePlayerSourceSpaces(),modules=Object.values(PALACE_PLAYER_MODULES);return storyContinuityCompile({base:p.built,extraSpaces:spaces,extraCast:modules.flatMap(d=>d.cast),extraAssets:Object.assign({},...modules.map(d=>({...d.assets,...d.wordAssets})))});}
export function storyContinuityFixture({profile='reader',isDemo=false,scene,nativeFactionMiddleware=false}={}){const native=combineReducers({opening,demo,quests,faction,companions,player,vocabulary,worldState,time:(s={isPaused:false})=>s,oasisJourney:(s=freshOasisJourney())=>s}),store=configureStore({reducer:storyContinuityWithRoot(native,{demo:isDemo}),middleware:g=>g({serializableCheck:false,immutableCheck:false}).concat(storyContinuityLifecycle,createDemoGuard(isDemo),...(nativeFactionMiddleware?[factionMiddleware]:[]))});const o={...freshOpeningLearning(),profile},root=store.getState();store.dispatch(loadSave({...root,opening:o,demo:{...root.demo,profile,opening:isDemo?structuredClone(o):root.demo.opening},storyContinuity:freshStoryContinuity(isDemo?'demo':'normal')}));const definition=scene||storyContinuityFutureFixtureScene();let serial=0,clock=1000;
 const pose=id=>{const r=store.getState(),t=storyContinuityTarget(r,id,{demo:isDemo,scene:definition}),m=definition.candidate.maps[t.map],reachable=storyContinuityReachable(m);let p;for(const[x,y]of [[t.x,t.y+1],[t.x-1,t.y],[t.x,t.y-1],[t.x+(t.w||1),t.y]])if(reachable.has(x+','+y)&&Math.abs(x-t.x)+Math.abs(y-t.y)<=t.w){p={x,y,dir:y>t.y?'up':y<t.y?'down':x<t.x?'right':'left'};break;}if(!p)throw Error('No actual compiled source pose: '+t.id);const opening={...(isDemo?r.demo.opening:r.opening),map:t.map,position:p},next=isDemo?{...r,demo:{...r.demo,opening}}:{...r,opening};if(JSON.stringify(opening)!==JSON.stringify(isDemo?r.demo.opening:r.opening))store.dispatch(loadSave(next));return {player:{map:t.map,...p},playerTarget:null,entityTargets:[],halted:false};};
 const event=(id,type,extra={})=>{const r=store.getState(),q=r.storyContinuity.episodes[id],t=storyContinuityTarget(r,id,{demo:isDemo,scene:definition});return{episode:id,type,revision:q?.revision||0,mode:isDemo?'demo':'normal',context:storyContinuityContext(r,id,{demo:isDemo}),target:t.id,at:++clock,token:'source-fixture:'+ ++serial,...extra};};
 return{store,scene:definition,pose,event,isDemo};
}
export function storyContinuityAudioFixture(){const pending=[],calls=[];return {pending,calls,play(id){calls.push(id);return new Promise((resolve,reject)=>pending.push({resolve,reject}));},end(){pending.shift()?.resolve();},error(){pending.shift()?.reject(Error('Explicit source Audio error'));},stop(){for(const p of pending.splice(0))p.reject(Error('Explicit source Audio stop'));}};}
