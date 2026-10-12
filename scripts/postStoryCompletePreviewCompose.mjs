import fs from 'node:fs/promises';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';

export const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
export const OUT = '.local/postStoryCompletePreview';
export const BASE = '.local/palaceEndingRegistration/source-v4/proposal.json';
export const BASE_SHA = '429f6549e17dca808184100c7faaa38089b0dc09f69e46549bb13aa8cd3c58c0';
export const DESTINATIONS = [
  ['baghdad','BAGHDAD','Baghdad'],['cordoba','CORDOBA','Córdoba'],['timbuktu','TIMBUKTU','Timbuktu'],
  ['damascus','DAMASCUS','Damascus'],['cairo','CAIRO','Cairo'],['fez','FEZ','Fez'],
  ['samarkand','SAMARKAND','Samarkand'],['granada','GRANADA','Granada'],
  ['starOasis','STAR_OASIS','Star Oasis'],['mountainOfWords','MOUNTAIN_OF_WORDS','Mountain of Words'],
  ['seaOfInk','SEA_OF_INK','Sea of Ink'],['forestOfTales','FOREST_OF_TALES','Forest of Tales'],
  ['desertOfSilence','DESERT_OF_SILENCE','Desert of Silence'],['merchantsIsland','MERCHANTS_ISLAND',"Merchants' Island"],
  ['fortressOfMemory','FORTRESS_OF_MEMORY','Fortress of Secrets'],['gardenOfHarmony','GARDEN_OF_HARMONY','Garden of Remembered Stories'],
];
export const sha = bytes => crypto.createHash('sha256').update(bytes).digest('hex');
export const read = file => fs.readFile(path.resolve(ROOT,file));
export const json = async file => JSON.parse(await read(file));
export async function write(file,value) { await fs.mkdir(path.dirname(path.resolve(ROOT,file)),{recursive:true}); await fs.writeFile(path.resolve(ROOT,file),value); }
const jsJSON = v => JSON.stringify(v);
const upperFirst = n => n[0].toUpperCase()+n.slice(1);
const stable = n => ({fortressOfMemory:'fortress_of_secrets',gardenOfHarmony:'garden_of_spirits',starOasis:'star_oasis',mountainOfWords:'mountain_of_words',seaOfInk:'sea_of_ink',forestOfTales:'forest_of_tales',desertOfSilence:'desert_of_silence',merchantsIsland:'merchants_island'}[n] || n);

export async function compose() {
  const capacity=await fs.statfs(ROOT);if(Number(capacity.bavail)*Number(capacity.bsize)<104857600+33554432)throw Error('Insufficient bounded metadata space, no source freeze written');
  const baseBytes=await read(BASE); if(sha(baseBytes)!==BASE_SHA)throw Error('Exact ordinary campaign proposal changed');
  const base=JSON.parse(baseBytes), resolved=new Map(base.files.map(r=>[r.file,r]));
  for(const r of base.files)if(sha(await read(r.candidate))!==r.afterSHA256)throw Error('Frozen predecessor source differs '+r.file);
  const candidates=new Map(), pins=new Map();
  async function source(file){const prior=resolved.get(file),bytes=await read(prior?.candidate||file);pins.set(file,{file,candidate:prior?.candidate||file,sha256:sha(bytes)});return bytes.toString();}
  function replace(text,needle,replacement){if(!text.includes(needle))throw Error('Absent exact source anchor '+needle.slice(0,100));return text.replace(needle,replacement);}
  const put=(file,text)=>candidates.set(file,text.endsWith('\n')?text:text+'\n');
  const ordinary=DESTINATIONS.filter(([n])=>!['seaOfInk','gardenOfHarmony'].includes(n));
  const imports=[],rows=[];
  for(const[n,U,label]of DESTINATIONS){
    imports.push(`import * as ${n}Places from './${n}Places.js';`);
    if(n==='gardenOfHarmony'){imports.push("import {GARDEN_OF_HARMONY_ART} from './gardenOfHarmonyArt.js';");rows.push(`{key:'${n}',id:'${stable(n)}',label:${jsJSON(label)},ids:${n}Places.${U}_IDS,cast:${n}Places.${U}_CAST,spaces:${n}Places.${U}_SPACES,assets:GARDEN_OF_HARMONY_ART,arrival:${n}Places.${U}_ARRIVAL}`);}
    else{imports.push(`import {${n}PlacementInputs} from './${n}Integration.js';`);let extra='';if(!['baghdad','cordoba','timbuktu','seaOfInk','merchantsIsland','fortressOfMemory'].includes(n)){imports.push(`import {${U}_WORD_ART} from './${n}Teaching.js';`);extra=`assets:{...${n}PlacementInputs().assets,...${U}_WORD_ART},`;}if(n==='seaOfInk'){imports.push("import {SEA_OF_INK_WORD_ART} from './seaOfInkCurriculum.js';");extra=`assets:{...${n}PlacementInputs().assets,...SEA_OF_INK_WORD_ART},`;}if(n==='merchantsIsland'){imports.push("import {MERCHANTS_ISLAND_HELD_ART} from './merchantsIslandCarry.js';");extra=`assets:{...${n}PlacementInputs().assets,...MERCHANTS_ISLAND_HELD_ART},`;}rows.push(`{key:'${n}',id:'${stable(n)}',label:${jsJSON(label)},...${n}PlacementInputs(),${extra}arrival:${n}Places.${U}_ARRIVAL}`);}
  }
  put('src/data/oasis/postStoryCompletePreviewPlaces.js',imports.join('\n')+`
import {seaOfInkConnectedSpaces} from './seaOfInkIntegration.js';
export const POST_STORY_DESTINATIONS=[${rows.join(',\n')}];
export const postStoryDestination=map=>POST_STORY_DESTINATIONS.find(d=>Object.hasOwn(d.ids,map))||null;
export const POST_STORY_ASSETS=Object.assign({},...POST_STORY_DESTINATIONS.map(d=>d.assets));
export function postStoryPlacementInputs(actualEndingSpaces){
 if(!actualEndingSpaces?.palaceEndingRoom)throw Error('The ordinary registered ending space is required');
 const spaces=Object.assign({},...POST_STORY_DESTINATIONS.map(d=>d.spaces));
 const sea=seaOfInkConnectedSpaces(actualEndingSpaces);
 Object.assign(spaces,Object.fromEntries(Object.entries(sea).filter(([id])=>id==='palaceEndingRoom'||seaOfInkPlaces.SEA_OF_INK_IDS[id])));
 return {spaces,ids:Object.assign({},...POST_STORY_DESTINATIONS.map(d=>d.ids)),cast:POST_STORY_DESTINATIONS.flatMap(d=>d.cast),assets:POST_STORY_ASSETS};
}
`);
  const stateImports=[],descriptors=[];
  for(const[n,U]of ordinary){stateImports.push(`import * as ${n}State from './${n}.js';\nimport * as ${n}Demo from './${n}Demo.js';\nimport {${n}PlacementInputs} from './${n}Integration.js';\nimport {project${upperFirst(n)}Map} from './${n}Projection.js';\nimport {${n}Available} from './${n}.js';`);
    const player= n==='baghdad'?`canonicalBaghdadCommand`: `canonical${upperFirst(n)}PlayerCommand`;
    stateImports.push(`import {${player}} from './${n}${n==='baghdad'?'Commands':'PlayerCommands'}.js';`);
    const canonical=n==='baghdad'?`(root,e,demo,p)=>e.type==='skip'?baghdadDemo.canonicalBaghdadDemoSkip(root,e,demo):canonicalBaghdadCommand(root,e,demo)` : player;
    descriptors.push(`{key:'${n}',fresh:${n}State.fresh${upperFirst(n)},validate:${n}State.validate${upperFirst(n)},apply:${n}State.apply${upperFirst(n)}Event,available:${n}Available,canonical:${canonical},skip:${n}Demo.skip${upperFirst(n)}Step,preset:${n}Demo.${n}DemoMoment,pose:${n}Demo.${n}DemoPose,phases:${n}State.${U}_PHASES,variants:${n}State.${U}_VARIANTS,project:project${upperFirst(n)}Map}`);
  }
  put('src/data/oasis/postStoryCompletePreviewState.js',stateImports.join('\n')+`
import {freshSeaOfInk,validateSeaOfInk,seaOfInkAvailable} from './seaOfInk.js';
import {projectSeaOfInkMap} from './seaOfInkProjection.js';
import {freshGardenOfHarmony,validateGardenOfHarmony} from './gardenOfHarmonyState.js';
import {gardenOfHarmonyAvailable} from './gardenOfHarmonyPreflight.js';
export const POST_STORY_LEAVES=[${descriptors.join(',\n')}];
export const postStoryLeaf=key=>POST_STORY_LEAVES.find(d=>d.key===key)||null;
export const freshPostStoryJourney=()=>({...Object.fromEntries(POST_STORY_LEAVES.map(d=>[d.key,d.fresh()])),seaOfInk:freshSeaOfInk()});
export const validatePostStoryJourney=(journey,{demo=false}={})=>({...Object.fromEntries(POST_STORY_LEAVES.map(d=>[d.key,d.validate(journey[d.key],{demo})])),seaOfInk:validateSeaOfInk(journey.seaOfInk,{demo})});
export function postStoryAllowed(root,key,demo=false){if(key==='seaOfInk')return seaOfInkAvailable(root,demo);if(key==='gardenOfHarmony')return gardenOfHarmonyAvailable(root,{demo});return postStoryLeaf(key)?.available(root,demo)===true;}
export function postStoryProjectMap(map,journey){const d=POST_STORY_LEAVES.find(d=>Object.hasOwn(d.key==='baghdad'?${'baghdadPlacementInputs()'}:({${ordinary.map(([n])=>`${n}:${n}PlacementInputs`).join(',')}}[d.key])(),map?.id));return d?d.project(map,journey[d.key]):map;}
export {freshGardenOfHarmony,validateGardenOfHarmony,projectSeaOfInkMap};
`);
  // Correct explicit map lookup, without importing the composed placement singleton back into its builder.
  candidates.set('src/data/oasis/postStoryCompletePreviewState.js',candidates.get('src/data/oasis/postStoryCompletePreviewState.js').replace(/export function postStoryProjectMap[^\n]+/,
    `export function postStoryProjectMap(map,journey){const inputs={${ordinary.map(([n])=>`${n}:${n}PlacementInputs`).join(',')}};const d=POST_STORY_LEAVES.find(d=>Object.hasOwn(inputs[d.key]().ids,map?.id));return d?d.project(map,journey[d.key]):map;}`));

  put('src/data/oasis/postStoryCompletePreviewRuntime.js',`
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
export function postStoryValidateRoot(root,{demo=false}={}){validateSeaOfInkRoot(root,{demo});gardenOfHarmonyValidateRoot(root,{mode:demo?'demo':'normal'});const s=demo?root.demo?.gardenOfHarmony:root.gardenOfHarmony;if(!demo&&s?.main?.phase!=='meet'&&s?.main?.revision>0&&!postStoryAllowed(root,'gardenOfHarmony',false))throw Error('The garden requires genuine pages, Scholar and a played ending');return root;}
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
 if(d.key==='seaOfInk')return seaOfInkPlayerPhysical(scene,root,hidden);
 if(d.key==='gardenOfHarmony')return gardenOfHarmonyPhysical(scene,[],hidden);
 const people=[];for(const person of scene.map.people){const art=scene.peopleArts?.get(person.id);if(!art||art.visible===false||art.x!==person.xPx||art.y!==person.yPx)return null;people.push({id:person.id,map:scene.map.id,x:person.x,y:person.y,moving:false});}
 return {halted:false,revision:root.oasisJourney[d.key]?.revision,playerMoving:Boolean(scene.walker.motion||scene.walker.path?.length),player:{map:scene.map.id,...scene.walker.position},playerTarget:scene.walker.motion?{map:scene.map.id,...scene.walker.motion.to}:null,people,entityTargets:[]};
}
export function postStoryPreload(scene,root,key){const d=POST_STORY_DESTINATIONS.find(d=>d.key===key);if(!d)return;for(const id of Object.keys(d.assets))if(!scene.textures.exists('opening:'+id))scene.load.image('opening:'+id,root+id+'.png');for(const map of Object.keys(d.ids))if(!scene.textures.exists('opening:ground:'+map))scene.load.image('opening:ground:'+map,root+'ground-'+map+'.png');if(key==='gardenOfHarmony')gardenOfHarmonyPreload(scene,root);}
export function postStoryEnsureMedia(scene,map,root,done){const d=postStoryDestination(map);if(!d||scene.textures.exists('opening:ground:'+map)&&Object.keys(d.assets).every(id=>scene.textures.exists('opening:'+id)))return true;if(scene.postStoryLoading)return false;scene.postStoryLoading=true;scene.frozen=true;postStoryPreload(scene,root,d.key);scene.load.once('complete',()=>{scene.postStoryLoading=false;if(!scene.loadFailed)done();});scene.load.start();return false;}
export function postStoryBindScene(scene,store){const garden=gardenOfHarmonyBind(scene,store,{demo:IS_DEMO});if(postStoryDestination(scene.map?.id)?.key==='seaOfInk')scene.postStoryCarry=scene.add.image(0,0,'opening:seaOfInk-held-blank-down').setOrigin(0).setVisible(false);return {garden,destroy(){garden.destroy();scene.postStoryCarry?.destroy();scene.postStoryCarry=null;}};}
export function postStoryDrawCarry(scene,root){const d=postStoryDestination(scene.map?.id);if(d?.key==='seaOfInk')seaOfInkPlayerCarry(scene,scene.postStoryCarry,root);else if(d?.key==='merchantsIsland')drawMerchantsIslandCarry(scene,root,IS_DEMO);else scene.postStoryCarry?.setVisible(false);}
export const postStoryBackup=(root,nativeBuild)=>gardenOfHarmonyBackup(postStoryValidateRoot(root,{demo:IS_DEMO}),nativeBuild,{mode:IS_DEMO?'demo':'normal'});
export const postStoryReadBackup=(text,nativeRead)=>postStoryValidateRoot(gardenOfHarmonyReadBackup(text,nativeRead,{mode:IS_DEMO?'demo':'normal'}),{demo:IS_DEMO});
`);
  let journey=await source('src/data/oasis/journey.js');
  journey=`import {freshPostStoryJourney,validatePostStoryJourney} from './postStoryCompletePreviewState.js';\n`+journey;
  journey=replace(journey,'export const freshOasisJourney = () => ({ version: 1,','export const freshOasisJourney = () => ({ version: 1, ...freshPostStoryJourney(),');
  journey=replace(journey,'return { version: 1, ...Object.fromEntries(COASTAL_PLAYER_INTEGRATION_DISTRICTS.map','return { version: 1, ...validatePostStoryJourney(value,{demo}), ...Object.fromEntries(COASTAL_PLAYER_INTEGRATION_DISTRICTS.map');
  put('src/data/oasis/journey.js',journey);
  let seaIntegration=await source('src/data/oasis/seaOfInkIntegration.js');
  seaIntegration=replace(seaIntegration,"import { PALACE_PLAYER_MODULES } from './palacePlayerIntegrationRegistry.js';\n",'');
  const seaStart=seaIntegration.indexOf('export function seaOfInkValidateJourney('),seaEnd=seaIntegration.indexOf('export const seaOfInkRestoreRoot');
  if(seaStart<0||seaEnd<0)throw Error('Exact Sea journey adapter anchors absent');
  seaIntegration=seaIntegration.slice(0,seaStart)+"export function seaOfInkValidateJourney(value,{demo=false}={}){return validateOasisJourney(value,{demo});}\n"+seaIntegration.slice(seaEnd);
  put('src/data/oasis/seaOfInkIntegration.js',seaIntegration);
  let placements=await source('src/data/opening/placements.js');
  placements="import {postStoryPlacementInputs,POST_STORY_ASSETS,postStoryDestination} from '../oasis/postStoryCompletePreviewPlaces.js';\nimport {postStoryProjectMap,projectSeaOfInkMap} from '../oasis/postStoryCompletePreviewState.js';\n"+placements;
  placements=replace(placements,'export const OPENING_PLACEMENTS = buildOpeningPlacements();',`export const OPENING_PLACEMENTS = buildOpeningPlacements(postStoryPlacementInputs(coastalPlayerIntegrationSpaces({}, {includeEnding:true,registered:["coastalTravel","coastalIslets","coastalDeliveries","coastalVoyage","coastalScholar","palaceArrival","palaceChancery","palaceGallery","palaceGardens","palaceCouncil","palaceAudience","palaceScholar"]})));`);
  const getAnchor='export function getOpeningMap(id, facts = {}, life = null, village = freshVillageLife(), journey = freshOasisJourney()) {';
  placements=replace(placements,getAnchor,getAnchor+"\n  const post=postStoryDestination(id);if(post){const map=OPENING_PLACEMENTS.maps[id];return post.key==='seaOfInk'?projectSeaOfInkMap(map,journey.seaOfInk):post.key==='gardenOfHarmony'?structuredClone(map):postStoryProjectMap(map,journey);}");
  put('src/data/opening/placements.js',placements);
  for(const[n]of ordinary){const file=`src/data/oasis/${n}Actions.js`;
    put(file,`import {IS_DEMO} from '../../services/playMode.js';\nimport {postStoryCommand} from './postStoryCompletePreviewRuntime.js';\nexport const ${n}Command=(event,readPhysical)=>postStoryCommand('${n}',event,readPhysical);\nexport const resetDemo${upperFirst(n)}=()=>dispatch=>{if(!IS_DEMO)return false;dispatch({type:'postStory/demo-reset',payload:{key:'${n}'}});return true;};\nexport const setDemo${upperFirst(n)}Moment=payload=>dispatch=>{if(!IS_DEMO)return false;dispatch({type:'postStory/demo-chapter',payload:{key:'${n}',chapter:payload?.id,variant:payload?.variant}});return true;};`);
  }
  let baghdadConnected=await source('src/components/Opening/BaghdadConnectedMoment.jsx');baghdadConnected=replace(baghdadConnected,'{ moment, audio, onClose }','{ moment, audio, readPhysical, onClose }');baghdadConnected=replace(baghdadConnected,'baghdadCommand(event)','baghdadCommand(event,readPhysical)');put('src/components/Opening/BaghdadConnectedMoment.jsx',baghdadConnected);

  let store=await source('src/store/store.js');store="import {postStoryRootReducer,freshGardenOfHarmony} from '../data/oasis/postStoryCompletePreviewRuntime.js';\n"+store;
  store=replace(store,"    'oasisJourney',","    'oasisJourney',\n    ...(!IS_DEMO ? ['gardenOfHarmony'] : []),");
  store=replace(store,'const rootReducer = combineReducers({','const baseRootReducer = combineReducers({\n  gardenOfHarmony:(state=freshGardenOfHarmony())=>state,');
  store=replace(store,'export const createFreshGameState = () => rootReducer','const rootReducer = postStoryRootReducer(baseRootReducer);\n\nexport const createFreshGameState = () => rootReducer');
  put('src/store/store.js',store);
  candidates.set('src/data/oasis/postStoryCompletePreviewRuntime.js',candidates.get('src/data/oasis/postStoryCompletePreviewRuntime.js')+'\nexport {freshGardenOfHarmony};\n');
  let demoSlice=await source('src/store/slices/demoSlice.js');demoSlice="import {freshGardenOfHarmony} from '../../data/oasis/gardenOfHarmonyState.js';\n"+demoSlice;
  const init=/initialState:\s*\{/;if(!init.test(demoSlice))throw Error('Demo root initialization needs explicit anchor');demoSlice=demoSlice.replace(init,"initialState: { gardenOfHarmony:freshGardenOfHarmony('demo'),");put('src/store/slices/demoSlice.js',demoSlice);

  let scene=await source('src/game/scenes/OpeningScene.js');scene="import {postStoryDestinationAllowed,postStoryPhysical,postStoryPreload,postStoryEnsureMedia,postStoryBindScene,postStoryDrawCarry} from '../../data/oasis/postStoryCompletePreviewRuntime.js';\nimport {postStoryDestination,POST_STORY_ASSETS} from '../../data/oasis/postStoryCompletePreviewPlaces.js';\n"+scene;
  scene=replace(scene,'    for (const id of Object.keys(OPENING_PLACEMENTS.assets)) {','    for (const id of Object.keys(OPENING_PLACEMENTS.assets)) {\n      if(POST_STORY_ASSETS[id])continue;');
  scene=replace(scene,'    for (const id of Object.keys(OPENING_PLACEMENTS.maps)) this.load.image','    for (const id of Object.keys(OPENING_PLACEMENTS.maps).filter(id=>!postStoryDestination(id))) this.load.image');
  scene=replace(scene,'  enter(id, position) {',`  enter(id, position) {\n    if(!postStoryDestinationAllowed(store.getState(),id,IS_DEMO)){this.frozen=true;EventBus.emit(EVENTS.OPENING_INTERACT,{map:this.map?.id,id:'post-story-entry',gateMessage:'Complete the genuine eight-page manuscript story and its played ending before visiting this destination.'});return false;}\n    if(!postStoryEnsureMedia(this,id,assetRoot,()=>this.enter(id,position)))return false;\n    this.postStoryBinding?.destroy();this.postStoryBinding=null;`);
  scene=replace(scene,'    this.drawMapObjects(map);','    this.drawMapObjects(map);');
  scene=replace(scene,"    this.playerArt = this.add.image(point.x * 16", "    this.postStoryBinding=postStoryDestination(id)?postStoryBindScene(this,store):null;\n    this.playerArt = this.add.image(point.x * 16");
  scene=replace(scene,'  drawPlayer() {','  drawPlayer() {\n    postStoryDrawCarry(this,store.getState());');
  scene=replace(scene,'    this.commandHandler = ({ command, map, position }) => {',"    this.commandHandler = ({ command, map, position }) => {\n      if(this.postStoryLoading&&!this.map&&['close','freeze','talk','run','walk'].includes(command))return;");
  scene=replace(scene,'    if (!this.walker || this.loadFailed) return;','    if (!this.walker || this.loadFailed || this.postStoryLoading) return;');
  scene=replace(scene,'  shutdown() {','  shutdown() {\n    this.postStoryBinding?.destroy();this.postStoryBinding=null;');
  scene=replace(scene,'  portal(target) {',"  portal(target) {\n    if(target.warp&&!postStoryDestinationAllowed(store.getState(),target.warp.to,IS_DEMO)){this.frozen=true;EventBus.emit(EVENTS.OPENING_INTERACT,{...target,map:this.map.id,gateMessage:'The genuine eight pages, Scholar and played ending are required for this visit.'});return false;}");
  put('src/game/scenes/OpeningScene.js',scene);

  const momentImports=ordinary.map(([n])=>`import ${upperFirst(n)}ConnectedMoment from './${upperFirst(n)}ConnectedMoment.jsx';`).join('\n');
  put('src/components/Opening/PostStoryCompletePreviewMoment.jsx',momentImports+`
import {useEffect,useMemo} from 'react';
import {IS_DEMO} from '../../services/playMode.js';
import {postStoryDestination} from '../../data/oasis/postStoryCompletePreviewPlaces.js';
import {postStoryPhysical,postStoryModels} from '../../data/oasis/postStoryCompletePreviewRuntime.js';
import SeaOfInkNativeConnectedMoment from './SeaOfInkNativeConnectedMoment.jsx';
import GardenOfHarmonyPlayerMoment from './GardenOfHarmonyPlayerMoment.jsx';
import postAudio from '../../data/opening/postStoryCompletePreviewAudio.json' with {type:'json'};
import {store} from '../../store/store.js';
const components={${ordinary.map(([n])=>`${n}:${upperFirst(n)}ConnectedMoment`).join(',')}};
export default function PostStoryCompletePreviewMoment({moment,audio,scene,onClose}){const d=postStoryDestination(moment.map),models=useMemo(()=>postStoryModels(audio),[audio]);useEffect(()=>()=>models.destroy(),[models]);if(!d)return null;const physical=()=>postStoryPhysical(scene(),store.getState(),IS_DEMO,globalThis.document?.hidden);if(d.key==='seaOfInk')return <SeaOfInkNativeConnectedMoment moment={moment} audio={audio} registeredAudio={audio.registeredModels()} readPhysical={physical} onClose={onClose}/>;if(d.key==='gardenOfHarmony')return <GardenOfHarmonyPlayerMoment moment={moment} demo={IS_DEMO} audio={audio} models={models} physical={physical} clock={()=>Date.now()} onClose={onClose}/>;const Component=components[d.key];return <Component moment={moment} audio={audio} readPhysical={physical} onClose={onClose}/>;}
`);
  put('src/components/Opening/PostStoryCompletePreviewTravel.jsx',`
import {useState} from 'react';import {useDispatch,useSelector,shallowEqual} from 'react-redux';
import {IS_DEMO} from '../../services/playMode.js';
import {postStoryTravelEntries} from '../../data/oasis/postStoryCompletePreviewRuntime.js';
import {postStoryLeaf} from '../../data/oasis/postStoryCompletePreviewState.js';
import {SEA_OF_INK_DEMO_CHAPTERS} from '../../data/oasis/seaOfInkDemo.js';
import {GARDEN_OF_HARMONY_PHASES} from '../../data/oasis/gardenOfHarmonyState.js';
import {EventBus} from '../../utils/eventBus.js';import {EVENTS} from '../../utils/eventBusTypes.js';
export default function PostStoryCompletePreviewTravel({onClose}){const dispatch=useDispatch(),root=useSelector(s=>({opening:s.opening,demo:s.demo,oasisJourney:s.oasisJourney,gardenOfHarmony:s.gardenOfHarmony,time:s.time}),shallowEqual),entries=postStoryTravelEntries(root,IS_DEMO),[selected,setSelected]=useState(entries[0].key),[chapter,setChapter]=useState('idle'),[variant,setVariant]=useState(''),d=entries.find(d=>d.key===selected),leaf=postStoryLeaf(selected),phases=leaf?.phases||(selected==='seaOfInk'?SEA_OF_INK_DEMO_CHAPTERS:GARDEN_OF_HARMONY_PHASES),variants=leaf?.variants||(selected==='seaOfInk'?['workshop-first','islet-first']:[]);const travel=map=>{onClose();EventBus.emit(EVENTS.OPENING_COMMAND,{command:'travel',map});};
return <fieldset><legend>After the manuscript ending</legend><select aria-label="Post-story destination" value={selected} onChange={e=>{const key=e.target.value;setSelected(key);setChapter(key==='gardenOfHarmony'?'meet':'idle');setVariant('');}}>{entries.map(d=><option key={d.id} value={d.key}>{d.label}</option>)}</select>{!d.available&&<p>Complete the eight-page manuscript story and its ending before visiting. Sea of Ink and the garden retain the Scholar and played-ending checks.</p>}<p>{d.spaces[Object.keys(d.ids)[0]]?.name}</p>{Object.entries(d.ids).map(([map])=><button key={map} disabled={!d.available} onClick={()=>travel(map)}>{d.spaces[map].name}</button>)}<button onClick={()=>travel('palaceEndingRoom')}>Return to the manuscript room</button>{IS_DEMO&&<><label>Story moment <select value={chapter} onChange={e=>setChapter(e.target.value)}>{phases.map(p=><option key={p}>{p}</option>)}</select></label>{variants.length>0&&<select value={variant||variants[0]} onChange={e=>setVariant(e.target.value)}>{variants.map(v=><option key={v}>{v}</option>)}</select>}<button onClick={()=>{dispatch({type:selected==='seaOfInk'?'seaOfInk/demo-chapter':selected==='gardenOfHarmony'?'postStory/garden-demo-chapter':'postStory/demo-chapter',payload:{demo:true,key:selected,chapter,variant:variant||variants[0]}});onClose();EventBus.emit(EVENTS.OPENING_COMMAND,{command:'travel',map:root.demo.opening.map});}}>Enter this demo story moment</button><button onClick={()=>{dispatch({type:selected==='seaOfInk'?'seaOfInk/demo-reset':selected==='gardenOfHarmony'?'gardenOfHarmony/reset':'postStory/demo-reset',payload:{demo:true,key:selected}});travel(d.arrival.map);}}>Reset this demo destination</button></>}</fieldset>;}
`);
  // Read the store after a chapter action, so the actual preset pose is used once.
  candidates.set('src/components/Opening/PostStoryCompletePreviewTravel.jsx',candidates.get('src/components/Opening/PostStoryCompletePreviewTravel.jsx').replace("import {IS_DEMO}","import {store} from '../../store/store.js';\nimport {IS_DEMO}").replace('map:root.demo.opening.map','map:store.getState().demo.opening.map,position:store.getState().demo.opening.position'));
  let world=await source('src/components/Opening/OpeningWorld.jsx');world="import PostStoryCompletePreviewMoment from './PostStoryCompletePreviewMoment.jsx';\nimport PostStoryCompletePreviewTravel from './PostStoryCompletePreviewTravel.jsx';\nimport {postStoryDestination} from '../../data/oasis/postStoryCompletePreviewPlaces.js';\n"+world;
  world=replace(world,"if (moment?.activity) body = moment.activity.startsWith('palace-ending')", "if (moment?.activity) body = postStoryDestination(moment.map) ? <PostStoryCompletePreviewMoment key={moment.id+':'+moment.map} moment={moment} audio={audio.current} scene={()=>game.current?.scene.getScene('OpeningScene')} onClose={close}/> : moment.activity.startsWith('palace-ending')");
  world=replace(world,'    {tools && !IS_DEMO && <section',"    {tools && <PostStoryCompletePreviewTravel onClose={()=>{close();setTools(false);}}/>}\n    {tools && !IS_DEMO && <section");
  put('src/components/Opening/OpeningWorld.jsx',world);
  let seaNative=await source('src/components/Opening/SeaOfInkNativeConnectedMoment.jsx');seaNative=replace(seaNative,"import { useSelector, useDispatch } from 'react-redux';","import { useSelector, useDispatch, shallowEqual } from 'react-redux';");seaNative=replace(seaNative,'snapshot = useSelector((s) => s);','snapshot = useSelector((s) => ({opening:s.opening,demo:s.demo,oasisJourney:s.oasisJourney,time:s.time}),shallowEqual);');put('src/components/Opening/SeaOfInkNativeConnectedMoment.jsx',seaNative);

  // Generated manifest rows retain complete Arabic strings and exact existing audio reuse IDs.
  const audioRows={},bindings={},media=[],mediaPins=[],artInventory=[];
  const baseAudioFile=resolved.get('src/services/openingAudio.js')?.candidate||'src/services/openingAudio.js';
  const baseAudio=await fs.readFile(path.resolve(ROOT,baseAudioFile),'utf8');
  const modelImports=[...baseAudio.matchAll(/from ['"]([^'"]+\.json)['"]/g)].map(m=>path.posix.normalize(path.posix.join('src/services',m[1])));
  const earlier={};for(const f of modelImports){const bytes=await read(resolved.get(f)?.candidate||f);pins.set(f,{file:f,candidate:resolved.get(f)?.candidate||f,sha256:sha(bytes)});Object.assign(earlier,JSON.parse(bytes));}
  for(const[n]of DESTINATIONS){const audioRoot=(['baghdad','cordoba'].includes(n)?`.local/complete-game-evidence/${n}`:`.local/${n}`)+'/audio';const manifestFile=audioRoot+'/manifest.json',manifest=await json(manifestFile);mediaPins.push({file:manifestFile,sha256:sha(await read(manifestFile))});
    bindings[n]={};for(const[id,c]of Object.entries(manifest.clips)){const file=c.file.startsWith('.local/')?c.file:audioRoot+'/'+c.file;const bytes=await read(file);if(sha(bytes)!==c.sha256)throw Error('Private model bytes changed '+id);const destination='assets/opening/post-story-audio/'+n+'/'+path.basename(file);media.push({destination,candidate:file,sha256:c.sha256});audioRows[n+':'+id]={...c,file:'post-story-audio/'+n+'/'+path.basename(file),destination};bindings[n][id]={row:n+':'+id,ar:c.ar};}
    for(const[id,b]of Object.entries(manifest.bindings||{})){if(!b.existing)continue;const row=earlier[b.canonicalId];if(!row||row.ar!==b.ar)throw Error('Missing exact existing canonical audio '+n+':'+id+' -> '+b.canonicalId);bindings[n][id]={existing:b.canonicalId,ar:b.ar};}
    const artRoot=n==='seaOfInk'?'.local/seaOfInk/study/assets':n==='gardenOfHarmony'?'.local/gardenOfHarmony/art/assets':(['baghdad','cordoba'].includes(n)?`.local/complete-game-evidence/${n}/art`:`.local/${n}/art`);
    const files=await fs.readdir(path.resolve(ROOT,artRoot));for(const name of files.filter(x=>x.endsWith('.png')&&!x.startsWith('people')&&!x.startsWith('ground-'))){const file=artRoot+'/'+name,bytes=await read(file);media.push({destination:'assets/opening/'+name,candidate:file,sha256:sha(bytes)});artInventory.push({destination:n,file,sha256:sha(bytes)});}
    if(['seaOfInk','gardenOfHarmony'].includes(n))for(const name of files.filter(x=>x.startsWith('ground-')&&x.endsWith('.png'))){const file=artRoot+'/'+name;media.push({destination:'assets/opening/'+name,candidate:file,sha256:sha(await read(file))});}
  }
  put('src/data/opening/postStoryCompletePreviewAudio.json',jsJSON({nativeHumanRecording:false,qualifiedReview:false,releaseReady:false,rows:audioRows,bindings}));
  let openingAudio=await source('src/services/openingAudio.js');openingAudio="import postStoryAudio from '../data/opening/postStoryCompletePreviewAudio.json' with {type:'json'};\n"+openingAudio;
  openingAudio=replace(openingAudio,'export function createOpeningAudio() {','export function createOpeningAudio() {\n  let destination=null;');
  openingAudio=replace(openingAudio,'    stop,','    stop,\n    setDestination(key){destination=key;},\n    registeredModels(){return {...manifest,...Object.fromEntries(Object.entries(postStoryAudio.bindings[destination]||{}).map(([id,b])=>[id,b.existing?manifest[b.existing]:postStoryAudio.rows[b.row]]))};},');
  openingAudio=replace(openingAudio,'      if (!manifest[id]) return Promise.reject',"      const binding=postStoryAudio.bindings[destination]?.[id];const row=binding?(binding.existing?manifest[binding.existing]:postStoryAudio.rows[binding.row]):manifest[id];\n      if (!row) return Promise.reject");
  openingAudio=replace(openingAudio,'assets/opening/audio/${manifest[id].file}','assets/opening/${row.destination?row.file:\'audio/\'+row.file}');
  put('src/services/openingAudio.js',openingAudio);
  let lesson=await source('src/components/Opening/OpeningLesson.jsx');lesson="import {POST_STORY_WORDS} from '../../data/oasis/postStoryCompletePreviewWords.js';\n"+lesson;lesson=replace(lesson,'${scopedDefinition?.icon||`word-${id}`}','${scopedDefinition?.icon||(POST_STORY_WORDS[id]?.icon)||`word-${id}`}');put('src/components/Opening/OpeningLesson.jsx',lesson);
  candidates.set('src/components/Opening/PostStoryCompletePreviewMoment.jsx',candidates.get('src/components/Opening/PostStoryCompletePreviewMoment.jsx').replace('if(!d)return null;const physical','if(!d)return null;audio.setDestination(d.key);const physical'));
  candidates.set('src/components/Opening/OpeningWorld.jsx',candidates.get('src/components/Opening/OpeningWorld.jsx').replace('const interacted = (target) => { setMoment(target);','const interacted = (target) => { audio.current.setDestination(postStoryDestination(target.map)?.key||null); setMoment(target);'));
  let saveManager=await source('src/services/saveManager.js');saveManager="import {postStoryValidateRoot,postStoryBackup,postStoryReadBackup} from '../data/oasis/postStoryCompletePreviewRuntime.js';\nimport {freshGardenOfHarmony} from '../data/oasis/gardenOfHarmonyState.js';\n"+saveManager;
  saveManager=replace(saveManager,'export function buildBackup(state) {\n  return JSON.stringify({ format: BACKUP_FORMAT, ...buildSaveData(state) });','export function buildBackup(state) {\n  return postStoryBackup(state,root=>JSON.stringify({ format: BACKUP_FORMAT, ...buildSaveData(root) }));');
  saveManager=replace(saveManager,'  if (state.oasisLife !== undefined) validateOasisLife(state.oasisLife);',`  if (state.oasisJourney !== undefined) {state=PLAY_MODE==='demo'?{...state,demo:{...state.demo,gardenOfHarmony:state.demo?.gardenOfHarmony||freshGardenOfHarmony('demo')}}:{...state,gardenOfHarmony:state.gardenOfHarmony||freshGardenOfHarmony()};postStoryValidateRoot(state,{demo:PLAY_MODE==='demo'});}\n  if (state.oasisLife !== undefined) validateOasisLife(state.oasisLife);`);
  put('src/services/saveManager.js',saveManager);

  // Optional vocabulary is separate from all existing district word sets and their trial budgets.
  const wordImports=[],wordExpressions=[];
  for(const[n,U]of DESTINATIONS.filter(([n])=>n!=='gardenOfHarmony')){wordImports.push(`import {${U}_WORDS} from './${n}Curriculum.js';`);let expr=`${U}_WORDS`;if(!['baghdad','cordoba','timbuktu','seaOfInk','merchantsIsland','fortressOfMemory'].includes(n)){wordImports.push(`import {${n}TeachingDefinition} from './${n}Teaching.js';`);expr=`Object.fromEntries(Object.entries(${U}_WORDS).map(([id,w])=>[id,${n}TeachingDefinition(id,w)]))`;}if(n==='seaOfInk'){wordImports.push("import {seaOfInkDefinitions} from './seaOfInkCurriculum.js';");expr='seaOfInkDefinitions()';}wordExpressions.push(expr);}
  put('src/data/oasis/postStoryCompletePreviewWords.js',wordImports.join('\n')+'\nconst words=Object.assign({},'+wordExpressions.join(',')+');\nconst contexts={tarjama:["catalogue-description","A second description explains the same original teaching slip in the book-making commission."],matn:["baghdad-source-volume","The main text stays beside the separate marginal note in the copyist’s original volume."],hashiya:["baghdad-three-leaves","The missing marginal note is separate from the main text on the three teaching pages."],nasikh:["baghdad-writing-tools","Iman works beside supported writing tools as the commission’s copyist."],sadaa:["cordoba-warp","These supported threads are the warp before a panel is woven."],nasij:["cordoba-blank-panels","The workshop panels show the resulting woven cloth."],mighzal:["cordoba-spindle","The spindle at the winding station prepares thread for the loom."],makkuk:["cordoba-shuttle","The shuttle belongs beside the supported loom in the same commission."],riwaya:["timbuktu-folio-open","The original attributed account stays open beside its later retelling."],munaqasha:["timbuktu-three-seats","Three named seats support the study-circle discussion."],muqarana:["timbuktu-paired-note","The paired notes preserve the earlier account and the corrected comparison."],waqfa:["timbuktu-three-seats","The speakers agree on a short pause before the next turn." ]};\nexport const POST_STORY_WORDS=Object.fromEntries(Object.entries(words).map(([id,w])=>[id,contexts[id]?{...w,icon:contexts[id][0],teachingContext:contexts[id][1]}:w]));\n');
  let curriculum=await source('src/data/oasis/roadCurriculum.js');curriculum="import {POST_STORY_WORDS} from './postStoryCompletePreviewWords.js';\n"+curriculum;
  curriculum=replace(curriculum,'export const NATIVE_WORDS = {','export const NATIVE_WORDS = { ...POST_STORY_WORDS,');
  put('src/data/oasis/roadCurriculum.js',curriculum);

  // Freeze every reused post-story module into owned bytes. Shared predecessor rows not changed above stay pinned.
  const queue=[...candidates.keys()],seen=new Set();
  for(let i=0;i<queue.length;i++){const file=queue[i];if(seen.has(file))continue;seen.add(file);let text=candidates.get(file);if(text===undefined){if(!file.startsWith('src/')){await source(file);continue;}text=await source(file);put(file,text);}
    for(const m of text.matchAll(/(?:from\s*|import\s*\(|import\s*)['"]([^'"]+)['"]/g)){const spec=m[1];if(!spec.startsWith('.'))continue;let child=path.posix.normalize(path.posix.join(path.posix.dirname(file),spec));if(/\.(js|jsx|json)$/.test(child)&&!seen.has(child)&&!resolved.has(child))queue.push(child);}
  }
  const frozenSourceBytes=[...candidates.values()].reduce((sum,text)=>sum+Buffer.byteLength(text),0),freezeCapacity=await fs.statfs(ROOT);if(Number(freezeCapacity.bavail)*Number(freezeCapacity.bsize)<104857600+frozenSourceBytes+4194304)throw Error('Insufficient bounded metadata space, no source freeze written');
  const files=[];for(const[file,text]of candidates){const candidate=OUT+'/source/'+file;const before=resolved.get(file)?.afterSHA256||(await fs.readFile(path.resolve(ROOT,file)).then(sha).catch(()=>null));await write(candidate,text);files.push({file,candidate,beforeSHA256:before,afterSHA256:sha(Buffer.from(text))});}
  const overlay={schemaVersion:1,label:'All sixteen private post-story destinations, source construction only',baseProposalSHA256:BASE_SHA,originalStoreSHA256:pins.get('src/store/store.js').sha256,storeChangeReason:'Explicitly coordinated separate root garden state and real cross-slice Sea/Garden reducer integration. Existing persistence mode, middleware and evidence guard regions remain exact.',files,media,sourceOnly:true,actualApplication:false,actualBuild:false,browserPlayed:false,qualifiedReview:false,nativeHumanRecording:false,rightsAcceptance:false,ownerAcceptance:false};
  await write(OUT+'/source-overlay.json',JSON.stringify(overlay,null,2)+'\n');
  const inventory={sourceOnly:true,sourceFiles:files.length,baseRows:82,destinations:DESTINATIONS.map(([key,U,label])=>({key,id:stable(key),label,maps:5,castRoles:6,castPlaceholder:!['seaOfInk','gardenOfHarmony'].includes(key),distinctFinishedCharacterAcceptance:false,artRoot:key==='seaOfInk'?'.local/seaOfInk/study/assets':key==='gardenOfHarmony'?'.local/gardenOfHarmony/art/assets':(['baghdad','cordoba'].includes(key)?`.local/complete-game-evidence/${key}/art`:`.local/${key}/art`),groundBuilder:key==='seaOfInk'||key==='gardenOfHarmony'?null:`scripts/${key}-native-study.py`,sourceFixture:key==='seaOfInk'?'.local/seaOfInk/study/placements.json':key==='gardenOfHarmony'?'.local/gardenOfHarmony/art/placements.json':(['baghdad','cordoba'].includes(key)?`.local/complete-game-evidence/${key}/source.json`:`.local/${key}/source.json`)})),castPlaceholderRoles:84,existingOriginalCastRoles:12,audioFiles:media.filter(r=>r.candidate.endsWith('.wav')).length,artReferences:artInventory.length,pins:[...pins.values()],mediaPins,ownerMixedFilePins:base.ownerMixedFilePins,acceptance:{application:false,build:false,browser:false,played:false,qualified:false,nativeHuman:false,rights:false,owner:false}};
  await write(OUT+'/source-inventory.json',JSON.stringify(inventory,null,2)+'\n');
  await write(OUT+'/source-receipt.json',JSON.stringify({baseProposalSHA256:BASE_SHA,overlaySHA256:sha(await read(OUT+'/source-overlay.json')),inventorySHA256:sha(await read(OUT+'/source-inventory.json')),files:files.length,audioFiles:inventory.audioFiles,sourceOnly:true,actualApplication:false,actualBuild:false,actualBrowser:false,actualPlayed:false,earlierObservedToolFailures:['Proof parser duplicate base identifier, exit1, corrected in bounded proof script','Proof import requested postStoryAllowed from wrong module, exit1, corrected','Sea preparation registry appended already-registered Palace words, exit1, actual journey codec adapter now used','Baghdad initial adapter did not route demo skip through its existing canonical skip function, exit1, corrected'],retainedFailureEvidence:'Actual tool outputs in this worker conversation; no separate earlier raw log files claimed'},null,2)+'\n');
  return {overlay:OUT+'/source-overlay.json',files:files.length,audioFiles:inventory.audioFiles};
}
if(process.argv[1]&&path.resolve(process.argv[1])===fileURLToPath(import.meta.url))console.log(JSON.stringify(await compose()));
