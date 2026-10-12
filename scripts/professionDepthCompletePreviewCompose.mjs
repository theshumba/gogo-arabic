import fs from 'node:fs/promises';
import path from 'node:path';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {fileURLToPath} from 'node:url';
import {PROFESSION_DEPTH_COMPLETE_TEMPLATES} from './professionDepthCompletePreviewTemplates.mjs';

export const ROOT=path.resolve(import.meta.dirname,'..');
export const OUT='.local/professionDepthCompletePreview';
export const BASE={path:'.local/palaceEndingRegistration/source-v4/proposal.json',sha256:'429f6549e17dca808184100c7faaa38089b0dc09f69e46549bb13aa8cd3c58c0'};
export const sha=bytes=>createHash('sha256').update(bytes).digest('hex');
export const read=file=>fs.readFile(path.join(ROOT,file));
export const ref=async file=>({path:file,sha256:sha(await read(file))});
export function relative(file){assert(typeof file==='string'&&!path.isAbsolute(file)&&!file.includes('\\')&&!file.split('/').includes('..'));return file;}
export async function pin(row){
  relative(row.path);assert(/^[a-f0-9]{64}$/.test(row.sha256));const actual=path.join(ROOT,row.path),stat=await fs.lstat(actual);
  assert(stat.isFile()&&!stat.isSymbolicLink());assert.equal(await fs.realpath(actual),actual);const bytes=await read(row.path);assert.equal(sha(bytes),row.sha256,row.path);return bytes;
}
export async function capacity(extra=32*1024*1024){const disk=await fs.statfs(ROOT,{bigint:true}),free=Number(disk.bavail*disk.bsize);assert(free>=1610612736+extra,'Keep the 1.5 GiB shared reserve');return free;}
export async function writeNew(file,value){assert(relative(file).startsWith(OUT+'/'));await capacity();await fs.mkdir(path.dirname(path.join(ROOT,file)),{recursive:true});await fs.writeFile(path.join(ROOT,file),typeof value==='string'||value instanceof Uint8Array?value:JSON.stringify(value,null,2)+'\n',{flag:'wx'});return ref(file);}
export function once(text,before,after){assert.equal(text.split(before).length,2,'Single profession connection: '+before.slice(0,110));return text.replace(before,after);}

export async function context(parentPin,layerPin){
  const parent=JSON.parse(await pin(parentPin)),base=JSON.parse(await pin(BASE));
  assert.equal(parent.baseProposalSHA256,BASE.sha256);assert.equal(parent.totalMaps,384);assert.equal(parent.totalCastRows,388);
  assert.equal(parent.actualPlayed,false);assert.equal(parent.ownerAcceptance,false);
  if(layerPin){const intake=JSON.parse(await pin(layerPin));assert.equal(intake.baseProposalSHA256,BASE.sha256);assert(intake.files.length<100);assert.equal(parent.focusStations,15);assert.equal(parent.focusActivities,30);assert.equal(parent.focusPaths,5);
    const rows=new Map(parent.files.map(row=>[row.file,row]));for(const row of intake.files)assert.equal(rows.get(row.file)?.afterSHA256,row.afterSHA256,'Selected full Focus graph must contain its exact sparse layer');}
  const source=new Map([...base.files,...parent.files].map(row=>[row.file,row]));
  const origins=new Map();
  async function resolve(file){relative(file);if(origins.has(file))return origins.get(file);const row=source.get(file);let result;
    if(row)result={path:row.candidate,sha256:row.afterSHA256};else{try{result=await ref(file);}catch(error){if(error.code!=='ENOENT')throw error;return null;}}
    await pin(result);origins.set(file,result);return result;
  }
  return {parent,parentPin,layerPin,base,source,origins,resolve};
}

// A selected sealed parent is mandatory. This writes an ordinary sparse source
// layer only. The root owns the compiler, media materialization and browser.
export async function composeProfession(parentPin,name,{focusLayerPin}={}){
  assert(/^[a-zA-Z0-9_-]{1,64}$/.test(name));const freeBefore=await capacity(),ctx=await context(parentPin,focusLayerPin),directory=OUT+'/'+name;
  await assert.rejects(fs.access(path.join(ROOT,directory)),{code:'ENOENT'});
  const texts=new Map(Object.entries(PROFESSION_DEPTH_COMPLETE_TEMPLATES).map(([file,text])=>[file,text.trimStart()]));
  const get=async file=>{const origin=await ctx.resolve(file);assert(origin,'Missing selected source '+file);return (await pin(origin)).toString();};
  const put=(file,text)=>texts.set(file,text.endsWith('\n')?text:text+'\n');

  let store=await get('src/store/store.js');
  store="import {withProfessionDepthCompletePreview,professionDepthCompletePreviewPassiveReducer} from '../data/oasis/professionDepthCompletePreviewState.js';\nimport {readBackup as professionDepthReadBackup} from '../services/saveManager.js';\n"+store;
  store=once(store,'const baseRootReducer = combineReducers({','const baseRootReducer = combineReducers({\n  professionDepth: professionDepthCompletePreviewPassiveReducer,');
  store=once(store,"    'oasisJourney',","    'oasisJourney',\n    ...(!IS_DEMO?['professionDepth']:[]),");
  const reducer=store.match(/^const rootReducer = (.+);$/m);assert(reducer,'The selected actual root reducer is required');
  store=once(store,reducer[0],'const rootReducer = withProfessionDepthCompletePreview('+reducer[1]+',{demo:IS_DEMO,readBackup:professionDepthReadBackup});');put('src/store/store.js',store);

  let save=await get('src/services/saveManager.js');save="import {professionDepthCompletePreviewValidate} from '../data/oasis/professionDepthCompletePreviewState.js';\n"+save;
  save=once(save,'function buildSaveData(state) {',"function buildSaveData(state) {\n  state=professionDepthCompletePreviewValidate(state,{demo:PLAY_MODE==='demo'});");
  save=once(save,'  return { ...saveData, data: state, version };',"  state=professionDepthCompletePreviewValidate(state,{demo:PLAY_MODE==='demo'});\n  return { ...saveData, data: state, version };");put('src/services/saveManager.js',save);
  let load=await get('src/store/loadSave.js');load="import {professionDepthCompletePreviewValidate} from '../data/oasis/professionDepthCompletePreviewState.js';\nimport {professionDepthCompletePreviewModels} from '../data/oasis/professionDepthCompletePreviewModels.js';\n"+load;
  load=once(load,'  const next = { ...state };',"  action={...action,payload:professionDepthCompletePreviewValidate({...state,...action.payload},{demo:IS_DEMO})};\n  professionDepthCompletePreviewModels(IS_DEMO?'demo':'normal')?.stop();\n  const next = { ...state };");put('src/store/loadSave.js',load);

  let world=await get('src/components/Opening/OpeningWorld.jsx');
  world="import ProfessionDepthCompletePreviewMoment from './ProfessionDepthCompletePreviewMoment.jsx';\nimport {professionDepthCompletePreviewPhysical} from '../../data/oasis/professionDepthCompletePreviewRuntime.js';\n"+world;
  world=once(world,'if (moment?.activity) body =',"if (moment?.activity) body = moment.activity==='profession-depth' ? <ProfessionDepthCompletePreviewMoment key={moment.professionDepthPath+':'+moment.map} store={store} demo={IS_DEMO} moment={moment} audio={audio.current} physical={()=>professionDepthCompletePreviewPhysical(game.current?.scene.getScene('OpeningScene'),store.getState())} onClose={close} onGuide={path=>{close();EventBus.emit(EVENTS.OPENING_COMMAND,{command:'profession-depth-guide',path});}}/> :");
  put('src/components/Opening/OpeningWorld.jsx',world);

  let scene=await get('src/game/scenes/OpeningScene.js');
  scene="import {professionDepthCompletePreviewMap,professionDepthCompletePreviewPlayer,professionDepthCompletePreviewPreload,professionDepthCompletePreviewBind,professionDepthCompletePreviewDraw,professionDepthCompletePreviewDestroy,professionDepthCompletePreviewGuide,professionDepthCompletePreviewWarpAllowed} from '../../data/oasis/professionDepthCompletePreviewRuntime.js';\n"+scene;
  scene=once(scene,'  preload() {','  preload() {\n    professionDepthCompletePreviewPreload(this,assetRoot);');
  scene=once(scene,'this.commandHandler = ({ command, map, position }) => {','this.commandHandler = ({ command, map, position, path }) => {\n      if(command===\'profession-depth-guide\'){this.frozen=false;this.lastInteraction=null;professionDepthCompletePreviewGuide(this,path,professionDepthCompletePreviewPlayer(store.getState(),{demo:IS_DEMO}).professionDepth);return;}');
  scene=once(scene,'  enter(id, position) {',"  enter(id, position) {\n    if(!professionDepthCompletePreviewWarpAllowed(this,id,store.getState(),{demo:IS_DEMO})){this.frozen=true;EventBus.emit(EVENTS.OPENING_INTERACT,{map:this.map?.id,id:'profession-ride-travel',gateMessage:'Return to the horse stand and dismount before travelling.'});return false;}");
  // Preserve the selected parent's actual map and updated-map expressions. Focus
  // wraps these bindings too; replacing its projection would erase live changes.
  for(const binding of ['map','updated']){
    const definition=scene.match(new RegExp('^    const '+binding+' = (.+);$','m'));assert(definition,'Actual '+binding+' projection binding required');
    const replacement='    const professionDepthParent'+binding+' = '+definition[1]+';\n    const '+binding+' = professionDepthCompletePreviewMap(professionDepthParent'+binding+',professionDepthCompletePreviewPlayer(store.getState(),{demo:IS_DEMO}).professionDepth);';
    scene=once(scene,definition[0],replacement);
  }
  scene=once(scene,'    for (const display of this.displays) display.destroy();','    professionDepthCompletePreviewDestroy(this);\n    for (const display of this.displays) display.destroy();');
  scene=once(scene,'    this.fitCamera(); this.drawPlayer();','    professionDepthCompletePreviewBind(this,()=>store.getState(),{demo:IS_DEMO});\n    this.fitCamera(); this.drawPlayer();');
  scene=once(scene,'    const stamp = JSON.stringify([','    const stamp = JSON.stringify([professionDepthCompletePreviewPlayer(store.getState(),{demo:IS_DEMO}).professionDepth.revision,');
  scene=once(scene,'    this.map.sprites = updated.sprites;','    this.map.supports = updated.supports;\n    this.map.sprites = updated.sprites;');
  scene=once(scene,'    camera.centerOn(focus.x,focus.y);','    camera.centerOn(focus.x,focus.y);\n    professionDepthCompletePreviewDraw(this,store.getState(),{demo:IS_DEMO});');
  scene=once(scene,'  portal(target) {',"  portal(target) {\n    if(target.warp&&!professionDepthCompletePreviewWarpAllowed(this,target.warp.to,store.getState(),{demo:IS_DEMO})){this.frozen=true;EventBus.emit(EVENTS.OPENING_INTERACT,{...target,map:this.map.id,gateMessage:'Return to the horse stand and dismount before travelling.'});return false;}");
  scene=once(scene,'  shutdown() {','  shutdown() {\n    professionDepthCompletePreviewDestroy(this);');put('src/game/scenes/OpeningScene.js',scene);

  const evidencePin=await ref('.local/professionDepth/source-evidence.json'),evidence=JSON.parse(await pin(evidencePin));
  const frozenPins=Object.entries(evidence.ownedHashes).map(([path,sha256])=>({path,sha256}));for(const row of frozenPins)await pin(row);
  const audioPin=await ref('.local/professionDepth/audio-plan.json'),audio=JSON.parse(await pin(audioPin));assert.equal(Object.keys(audio.bindings).length,168);
  const audioManifest={},media=new Map(),parentMedia=new Map(ctx.parent.media.map(row=>[row.destination,row]));
  const atlas=parentMedia.get('assets/opening/people-cohort-388.png');assert.equal(atlas?.sha256,'6056fb60f7d8e2e56129da89e4a8a624464610c81c304be4070f762c8872685c');await pin({path:atlas.candidate,sha256:atlas.sha256});
  async function addMedia(destination,candidate,expected,origin){relative(destination);const input={path:candidate,sha256:expected};const bytes=await pin(input),old=parentMedia.get(destination);if(old){assert.equal(old.sha256,expected,'Existing media remains exact '+destination);return;}
    const row={destination,candidate,sha256:expected,bytes:bytes.length,origin};if(media.has(destination))assert.equal(media.get(destination).sha256,expected);else media.set(destination,row);
  }
  for(const[id,binding]of Object.entries(audio.bindings)){
    audioManifest[id]={ar:binding.ar,file:binding.file,review:'pending-native-review',nativeHumanRecording:false};
    await addMedia('assets/opening/audio/'+binding.file,binding.privateSourceFile,binding.SHA256,id.startsWith('professionDepth:')?'unchanged-profession-development-model':'unchanged-familiar-profession-model');
  }
  put('src/data/opening/professionDepthCompletePreviewAudioModels.json',JSON.stringify(audioManifest,null,2));
  const artPin=await ref('.local/professionDepth/art/evidence.json'),art=JSON.parse(await pin(artPin)),mountPin=await ref('.local/professionDepth/art/mounted-evidence.json'),mount=JSON.parse(await pin(mountPin)),artContracts=[];
  async function artContract(id,expected,width,height,frames=1,frameWidth=width,frameHeight=height){
    const candidate='.local/professionDepth/art/'+id+'.png',bytes=await pin({path:candidate,sha256:expected});assert.equal(bytes.subarray(1,4).toString(),'PNG');assert.equal(bytes.readUInt32BE(16),width);assert.equal(bytes.readUInt32BE(20),height);
    artContracts.push({asset:id,key:'opening:'+id,file:id+'.png',candidate,sha256:expected,width,height,frames,frameWidth,frameHeight});
  }
  for(const[id,row]of Object.entries(art.newAssets).filter(([id])=>id.startsWith('professionDepth-'))){await artContract(id,row.SHA256,10,7);await addMedia('assets/opening/'+id+'.png','.local/professionDepth/art/'+id+'.png',row.SHA256,'unchanged-authored-profession-world-prop');}
  await artContract('professionDepth-rod',mount.rod.SHA256,20,20);await artContract('professionDepth-amal-horse',mount.sheetSHA256,128,160,16,32,40);assert.equal(artContracts.length,9);
  await addMedia('assets/opening/professionDepth-rod.png','.local/professionDepth/art/professionDepth-rod.png',mount.rod.SHA256,'unchanged-authored-native-held-rod');
  await addMedia('assets/opening/professionDepth-amal-horse.png','.local/professionDepth/art/professionDepth-amal-horse.png',mount.sheetSHA256,'unchanged-authored-original-cast-horse-compound');

  const files=[],changes=[];
  for(const[file,text]of texts){const origin=await ctx.resolve(file),candidate=directory+'/source/'+file,result=await writeNew(candidate,text);const row={file,candidate,beforeSHA256:origin?.sha256||null,afterSHA256:result.sha256};files.push(row);changes.push({...row,parentInput:origin,kind:origin?'actual-source-connection':'new-private-source'});}
  // Imported frozen leaf modules are exact references. No earlier source or media
  // tree is copied. The root compiler resolves all logical imports ordinarily.
  const queue=[...texts.keys()],seen=new Set();
  for(let i=0;i<queue.length;i++){const file=queue[i];if(seen.has(file))continue;seen.add(file);const text=texts.has(file)?texts.get(file):await get(file);
    for(const match of text.matchAll(/(?:from\s*|import\s*\(|import\s*)['"]([^'"]+)['"]/g)){
      const spec=match[1];if(!spec.startsWith('.'))continue;const logical=path.posix.normalize(path.posix.join(path.posix.dirname(file),spec));
      if(!/\.(js|jsx|json)$/.test(logical)||!logical.startsWith('src/')||texts.has(logical)||seen.has(logical))continue;
      if(ctx.source.has(logical))continue;
      const origin=await ctx.resolve(logical);assert(origin,'Missing actual authored closure '+logical);
      if(/\/professionDepth[^/]*\.(js|jsx)$/.test(logical)){
        if(!files.some(row=>row.file===logical))files.push({file:logical,candidate:origin.path,beforeSHA256:origin.sha256,afterSHA256:origin.sha256});
        queue.push(logical);
      }
    }
  }
  const metadata={schemaVersion:1,label:focusLayerPin?'Six existing profession paths connected after the selected home and Focus source':'Home-only profession source preparation, Focus composition pending',stage:focusLayerPin?'after-sealed-focus':'home-only-preparation',baseProposalSHA256:BASE.sha256,parent:parentPin,focusLayer:focusLayerPin||null,files,media:[...media.values()],artContracts,mapProjection:{file:'src/data/oasis/professionDepthCompletePreviewRuntime.js',exportName:'professionDepthCompletePreviewMap',playerExportName:'professionDepthCompletePreviewPlayer',artExportName:'PROFESSION_DEPTH_COMPLETE_PREVIEW_ART',rigAssetsExportName:'professionDepthCompletePreviewRigAssets'},totalMaps:384,totalCastRows:388,addedMaps:0,addedCastRows:0,professionPaths:6,finiteCommissions:18,boundedReturnCommissions:18,supportedStations:22,supportedActivities:44,familiarModels:24,developmentModels:144,newMediaBytes:0,sourceOnly:true,mediaMaterializedPrivately:false,actualApplication:false,actualBuild:false,actualBrowser:false,actualPlayed:false,actualPlayerAcceptance:false,actualNativeParent:false,nativeHumanRecording:false,nativeHumanAcceptance:false,qualifiedAcceptance:false,rightsAcceptance:false,ownerAcceptance:false,fullReleaseAcceptance:false,actualInstalled:false,published:false};
  metadata.newMediaBytes=metadata.media.reduce((sum,row)=>sum+row.bytes,0);
  const layer=await writeNew(directory+'/layer-overlay.json',metadata);
  const fullFiles=new Map(ctx.parent.files.map(row=>[row.file,row]));
  for(const row of files){const old=fullFiles.get(row.file);fullFiles.set(row.file,{...row,beforeSHA256:old?.beforeSHA256??row.beforeSHA256});}
  const fullMedia=new Map(ctx.parent.media.map(row=>[row.destination,row]));for(const row of media.values())fullMedia.set(row.destination,row);
  const full={...ctx.parent,...metadata,label:focusLayerPin?'Ordinary private 384-map home, Focus and profession source':'Home-only profession preparation, Focus pending',files:[...fullFiles.values()],media:[...fullMedia.values()],professionSourceParent:parentPin,professionSparseLayer:layer,sourceAndMediaReferenceRowsOnly:true,physicalWholeSourceCopies:0,physicalMediaCopies:0};
  const overlay=await writeNew(directory+'/overlay.json',full);
  const inputs=await writeNew(directory+'/input-pins.json',{schemaVersion:1,parent:parentPin,focusLayer:focusLayerPin||null,base:BASE,evidence:evidencePin,audioPlan:audioPin,art:artPin,mount:mountPin,frozenPins,parentInputs:[...ctx.origins.values()],changes,unchangedSourceReferences:files.filter(row=>row.beforeSHA256===row.afterSHA256),parentAtlas:parentMedia.get('assets/opening/people-cohort-388.png'),freeBytesBefore:freeBefore,freeBytesAfter:await capacity(),copiedMediaFiles:0,copiedMediaBytes:0,sourceFixturesEarned:false,actualParentPlayerAcceptance:false});
  return {overlay,layer,inputs,directory,sourceRows:files.length,newOrConnectedSourceRows:texts.size,referencedMedia:media.size,newMediaBytes:metadata.newMediaBytes,totalMaps:384,totalCastRows:388,actualBuild:false};
}
if(process.argv[1]===fileURLToPath(import.meta.url)){
  assert([5,7].includes(process.argv.length));const opts=process.argv.length===7?{focusLayerPin:{path:process.argv[5],sha256:process.argv[6]}}:{};
  console.log(JSON.stringify(await composeProfession({path:process.argv[2],sha256:process.argv[3]},process.argv[4],opts)));
}
