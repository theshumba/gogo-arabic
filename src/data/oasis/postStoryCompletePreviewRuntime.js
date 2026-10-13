import {postStoryHomeValidate,postStoryHomePhysical,postStoryHomeBind,postStoryHomeDraw} from './postStoryHomeCompletePreviewRuntime.js';
import {damascusSceneSnapshot} from './damascusScene.js';
import {cairoSceneSnapshot} from './cairoScene.js';
import {fezSceneSnapshot} from './fezScene.js';
import {samarkandSceneSnapshot} from './samarkandScene.js';
import {granadaSceneSnapshot} from './granadaScene.js';
import {starOasisSceneSnapshot} from './starOasisScene.js';
import {mountainOfWordsSceneSnapshot} from './mountainOfWordsScene.js';
import {forestOfTalesSceneSnapshot} from './forestOfTalesScene.js';
import {desertOfSilenceSceneSnapshot} from './desertOfSilenceScene.js';
import {merchantsIslandSceneSnapshot} from './merchantsIslandScene.js';
import {fortressOfMemorySceneSnapshot} from './fortressOfMemoryScene.js';
const postStoryNativeSnapshots={damascus:damascusSceneSnapshot,cairo:cairoSceneSnapshot,fez:fezSceneSnapshot,samarkand:samarkandSceneSnapshot,granada:granadaSceneSnapshot,starOasis:starOasisSceneSnapshot,mountainOfWords:mountainOfWordsSceneSnapshot,forestOfTales:forestOfTalesSceneSnapshot,desertOfSilence:desertOfSilenceSceneSnapshot,merchantsIsland:merchantsIslandSceneSnapshot,fortressOfMemory:fortressOfMemorySceneSnapshot};

import {IS_DEMO} from '../../services/playMode.js';
import {POST_STORY_DESTINATIONS,postStoryDestination} from './postStoryCompletePreviewPlaces.js';
import {postStoryLeaf,postStoryAllowed,postStoryProjectMap,freshPostStoryJourney,freshGardenOfHarmony,validateGardenOfHarmony} from './postStoryCompletePreviewState.js';
import {seaOfInkPlayerReduce,seaOfInkPlayerPhysical,seaOfInkPlayerCarry} from './seaOfInkPlayer.js';
import {validateSeaOfInkRoot} from './seaOfInkSave.js';
import {gardenOfHarmonyReduce} from './gardenOfHarmonyStore.js';
import {gardenOfHarmonyValidateRoot,gardenOfHarmonyBackup,gardenOfHarmonyReadBackup} from './gardenOfHarmonySave.js';
import {gardenOfHarmonyDemoChapter} from './gardenOfHarmonyDemo.js';
import {gardenOfHarmonyBind,gardenOfHarmonyPreload} from './gardenOfHarmonyRenderer.js';
import {createGardenOfHarmonyModel} from './gardenOfHarmonyModel.js';
import {gardenOfHarmonyPhysical} from './gardenOfHarmonyPhysical.js';
import {drawMerchantsIslandCarry} from './merchantsIslandCarry.js';
import {seaOfInkSceneSnapshot} from './seaOfInkPhysical.js';
const gardenModels=new Set();
export function postStoryModels(audio){const models=createGardenOfHarmonyModel(audio);gardenModels.add(models);const destroy=models.destroy.bind(models);models.destroy=()=>{gardenModels.delete(models);destroy();};return models;}
const modelConsumers={consume:id=>{for(const m of gardenModels){const r=m.consume(id);if(r)return r;}return null;}};
export function postStoryValidateRoot(root,{demo=false}={}){root=postStoryHomeValidate(root,{demo});validateSeaOfInkRoot(root,{demo});gardenOfHarmonyValidateRoot(root,{mode:demo?'demo':'normal'});const s=demo?root.demo?.gardenOfHarmony:root.gardenOfHarmony;if(!demo&&s?.main?.phase!=='meet'&&s?.main?.revision>0&&!postStoryAllowed(root,'gardenOfHarmony',false))throw Error('The garden requires genuine pages, Scholar and a played ending');return root;}
export function postStoryRootReducer(base,{demo=IS_DEMO}={}){return(state,action)=>{
 let next=base(state,action);const key=action.payload?.key,d=postStoryLeaf(key);
 if(action.type==='postStory/command'&&d){const e=action.payload.event,p=action.payload.physical,o=demo?next.demo.opening:next.opening;if(!postStoryAllowed(next,key,demo)||!p||p.halted||p.playerMoving||p.revision!==next.oasisJourney[key]?.revision||p.player?.map!==o?.map||p.player.x!==o.position?.x||p.player.y!==o.position?.y)return next;const canonical=d.canonical(next,e,demo,p);if(!canonical)return next;const leaf=d.validate(next.oasisJourney[key],{demo});const changed=e.type==='skip'?demo&&d.skip(leaf):d.apply(leaf,canonical);if(!changed)return next;d.validate(leaf,{demo});return {...next,oasisJourney:{...next.oasisJourney,[key]:leaf}};}
 if(action.type==='postStory/demo-chapter'&&demo&&d){try{const leaf=d.preset(action.payload.chapter,action.payload.variant||d.variants[0]);const pose=d.pose(leaf.phase,leaf.variant||d.variants[0]);d.validate(leaf,{demo:true});return {...next,oasisJourney:{...next.oasisJourney,[key]:leaf},demo:{...next.demo,opening:{...next.demo.opening,...pose}}};}catch{return next;}}
 if(action.type==='postStory/demo-reset'&&demo&&d)return {...next,oasisJourney:{...next.oasisJourney,[key]:d.fresh()},demo:{...next.demo,completedChecks:Object.fromEntries(Object.entries(next.demo.completedChecks||{}).filter(([id])=>!id.startsWith(key+':')))}};
 if(action.type==='postStory/garden-demo-chapter'&&demo)return gardenOfHarmonyDemoChapter(next,action.payload.chapter,action.payload.options||{});
 if(action.type?.startsWith('seaOfInk/'))next=seaOfInkPlayerReduce(next,action,{demo});
 if(action.type?.startsWith('gardenOfHarmony/'))next=gardenOfHarmonyReduce(next,action,{demo,models:modelConsumers});
 return next;
};}
export const postStoryCommand=(key,event,readPhysical)=>(dispatch,getState)=>{const before=getState().oasisJourney[key]?.revision;const physical=typeof readPhysical==='function'?readPhysical():null;dispatch({type:'postStory/command',payload:{key,event,physical}});return getState().oasisJourney[key]?.revision!==before;};
export const postStoryDestinationAllowed=(root,map,demo=IS_DEMO)=>{const d=postStoryDestination(map);return !d||postStoryAllowed(root,d.key,demo);};
export const postStoryTravelEntries=(root,demo=IS_DEMO)=>POST_STORY_DESTINATIONS.map(d=>({...d,available:postStoryAllowed(root,d.key,demo)}));
export function postStoryPhysical(scene,root,demo=IS_DEMO,hidden=false){
 const d=postStoryDestination(scene?.map?.id);if(!d||hidden||scene.loadFailed||!scene.walker||scene.workers)return null;
 const opening=demo?root.demo?.opening:root.opening;if(opening?.map!==scene.map.id||opening.position?.x!==scene.walker.position?.x||opening.position?.y!==scene.walker.position?.y)return null;
 if(d.key==='continuingLife')return postStoryHomePhysical(scene,root,demo,hidden);
 if(d.key==='seaOfInk')return seaOfInkPlayerPhysical(scene,root,hidden);
 if(d.key==='gardenOfHarmony')return gardenOfHarmonyPhysical(scene,[],hidden);
 if(postStoryNativeSnapshots[d.key])return postStoryNativeSnapshots[d.key](scene,root,demo,hidden);
 const people=[];for(const person of scene.map.people){const art=scene.peopleArts?.get(person.id);if(!art||art.visible===false||art.x!==person.xPx||art.y!==person.yPx)return null;people.push({id:person.id,map:scene.map.id,x:person.x,y:person.y,moving:false});}
 return {halted:false,revision:root.oasisJourney[d.key]?.revision,playerMoving:Boolean(scene.walker.motion||scene.walker.path?.length),player:{map:scene.map.id,...scene.walker.position},playerTarget:scene.walker.motion?{map:scene.map.id,...scene.walker.motion.to}:null,people,entityTargets:[]};
}
export function postStoryPreload(scene,root,key){const d=POST_STORY_DESTINATIONS.find(d=>d.key===key);if(!d)return;for(const id of Object.keys(d.assets))if(!scene.textures.exists('opening:'+id))scene.load.image('opening:'+id,root+id+'.png');for(const map of Object.keys(d.ids))if(!scene.textures.exists('opening:ground:'+map))scene.load.image('opening:ground:'+map,root+'ground-'+map+'.png');if(key==='gardenOfHarmony')gardenOfHarmonyPreload(scene,root);}
export function postStoryEnsureMedia(scene,map,root,done){const d=postStoryDestination(map);if(!d||scene.textures.exists('opening:ground:'+map)&&Object.keys(d.assets).every(id=>scene.textures.exists('opening:'+id)))return true;if(scene.postStoryLoading)return false;scene.postStoryLoading=true;scene.frozen=true;postStoryPreload(scene,root,d.key);scene.load.once('complete',()=>{scene.postStoryLoading=false;if(!scene.loadFailed)done();});scene.load.start();return false;}
export function postStoryBindScene(scene,store){if(postStoryDestination(scene.map?.id)?.key==='continuingLife')return postStoryHomeBind(scene);const garden=gardenOfHarmonyBind(scene,store,{demo:IS_DEMO});if(postStoryDestination(scene.map?.id)?.key==='seaOfInk')scene.postStoryCarry=scene.add.image(0,0,'opening:seaOfInk-held-blank-down').setOrigin(0).setVisible(false);return {garden,destroy(){garden.destroy();scene.postStoryCarry?.destroy();scene.postStoryCarry=null;}};}
export function postStoryDrawCarry(scene,root){if(postStoryDestination(scene.map?.id)?.key==='continuingLife')return postStoryHomeDraw(scene,root,IS_DEMO);const d=postStoryDestination(scene.map?.id);if(d?.key==='seaOfInk')seaOfInkPlayerCarry(scene,scene.postStoryCarry,root);else if(d?.key==='merchantsIsland')drawMerchantsIslandCarry(scene,root,IS_DEMO);else scene.postStoryCarry?.setVisible(false);}
export const postStoryBackup=(root,nativeBuild)=>gardenOfHarmonyBackup(postStoryValidateRoot(root,{demo:IS_DEMO}),nativeBuild,{mode:IS_DEMO?'demo':'normal'});
export const postStoryReadBackup=(text,nativeRead)=>postStoryValidateRoot(gardenOfHarmonyReadBackup(text,nativeRead,{mode:IS_DEMO?'demo':'normal'}),{demo:IS_DEMO});

export {freshGardenOfHarmony};
