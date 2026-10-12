// Runtime source candidates for the ordinary private successor. Existing leaf
// definitions/reducers/media stay immutable and are referenced, never regenerated.
export const PROFESSION_DEPTH_COMPLETE_TEMPLATES = {
'src/data/oasis/professionDepthCompletePreviewState.js': String.raw`
import {freshProfessionDepth,validateProfessionDepth} from './professionDepthState.js';
import {professionDepthSharedCandidate,professionDepthPlayerRoot} from './professionDepthIntegration.js';
import {PROFESSION_DEPTH_PATHS} from './professionDepthDefinitions.js';
import {professionDepthCompletePreviewModels,professionDepthCompletePreviewModelContext} from './professionDepthCompletePreviewModels.js';

const profile = value => ['beginner','letters','reader'].includes(value) ? value : 'beginner';
function applyToPlayer(root,action,options){
  if(!options.demo)return professionDepthSharedCandidate(root,action,options);
  // The existing demo opening deliberately has no learner-word record. The
  // frozen leaf's modality lookup needs an empty read view, which is never saved.
  const opening=root.demo.opening,view={...root,demo:{...root.demo,opening:{...opening,words:opening.words||{}}}};
  const result=professionDepthSharedCandidate(view,action,options);
  return result===view?root:{...root,demo:{...root.demo,professionDepth:result.demo.professionDepth}};
}
export const professionDepthCompletePreviewPassiveReducer = (state = freshProfessionDepth('normal'), action) => state;
export function professionDepthCompletePreviewSeed(root) {
  if (!root || typeof root !== 'object') return root;
  const normal = root.professionDepth || freshProfessionDepth('normal',profile(root.opening?.profile));
  const demo = root.demo ? root.demo.professionDepth || freshProfessionDepth('demo',profile(root.demo.opening?.profile || root.demo.profile)) : null;
  const normalProfile = profile(root.opening?.profile), demoProfile = profile(root.demo?.opening?.profile || root.demo?.profile);
  const alignedNormal = normal.revision === 0 && normal.profile !== normalProfile ? freshProfessionDepth('normal',normalProfile) : normal;
  const alignedDemo = demo && demo.revision === 0 && demo.profile !== demoProfile ? freshProfessionDepth('demo',demoProfile) : demo;
  if (root.professionDepth === alignedNormal && (!root.demo || root.demo.professionDepth === alignedDemo)) return root;
  return {...root,professionDepth:alignedNormal,...(root.demo ? {demo:{...root.demo,professionDepth:alignedDemo}} : {})};
}
export function professionDepthCompletePreviewValidate(root,{demo=false}={}) {
  if (!root || typeof root !== 'object' || Array.isArray(root)) throw Error('Invalid profession record');
  const next = professionDepthCompletePreviewSeed(root);
  const normal = validateProfessionDepth(next.professionDepth,{mode:'normal'});
  const demonstration = next.demo?.professionDepth ? validateProfessionDepth(next.demo.professionDepth,{mode:'demo'}) : null;
  if (normal.paths.builder.riding.mounted && next.opening?.map !== 'northroad') throw Error('Dismount before travelling');
  if (demonstration?.paths.builder.riding.mounted && next.demo.opening?.map !== 'northroad') throw Error('Dismount before travelling');
  return {...next,professionDepth:normal,...(next.demo ? {demo:{...next.demo,professionDepth:demonstration}} : {})};
}
export function professionDepthCompletePreviewStoreView(store,{demo=false}={}) {
  let last,view;
  return {subscribe:store.subscribe.bind(store),dispatch:store.dispatch.bind(store),getState(){
    const root=store.getState(); if(root!==last){last=root;view=professionDepthPlayerRoot(root,{demo});}
    return view;
  }};
}
export function professionDepthCompletePreviewRestore(root,text,readBackup,{demo=false}={}) {
  if(typeof text!=='string'||typeof readBackup!=='function')return root;
  try {
    const parsed=readBackup(text);
    if((parsed.mode||'normal')!==(demo?'demo':'normal'))return root;
    const saved=professionDepthCompletePreviewValidate(parsed.data,{demo}),next={...root};
    for(const[key,value]of Object.entries(saved)){
      if(key==='_persist'||!Object.hasOwn(root,key))continue;
      const liveMeta=root[key]?._persist;next[key]=liveMeta?{...value,_persist:liveMeta}:value;
    }
    professionDepthCompletePreviewModels(demo?'demo':'normal')?.stop();return next;
  } catch { return root; }
}
export function withProfessionDepthCompletePreview(parent,{demo=false,readBackup}={}) {
  return function professionDepthCompletePreviewRootReducer(state,action) {
    const next=professionDepthCompletePreviewSeed(parent(state,action)),mode=demo?'demo':'normal';
    if(next.time?.isPaused&&!state?.time?.isPaused)professionDepthCompletePreviewModels(mode)?.stop();
    if(!action?.type?.startsWith('professionDepth/'))return next;
    const payload=action.payload;
    if(!payload||typeof payload!=='object'||Array.isArray(payload)||payload.mode&&payload.mode!==mode)return next;
    if(action.type==='professionDepth/restore')return professionDepthCompletePreviewRestore(next,payload.text,readBackup,{demo});
    if(action.type==='professionDepth/reset')return applyToPlayer(next,action,{demo});
    if(!['professionDepth/command','professionDepth/enrol','professionDepth/fish-cue'].includes(action.type))return next;
    if(next.time?.isPaused)return next;
    const command=payload.command, player=professionDepthPlayerRoot(next,{demo});
    if(!player||!command||typeof command!=='object'||!Object.hasOwn(PROFESSION_DEPTH_PATHS,command.path)||!Number.isSafeInteger(command.revision))return next;
    if(action.type==='professionDepth/command'&&!['answer','demo-skip','next'].includes(command.type))return next;
    if(action.type!=='professionDepth/fish-cue'&&!Number.isFinite(payload.at))return next;
    // Redux forbids getState while reducing. Pass the actual reducer snapshot to
    // the transient controller instead of asking its screen getter here.
    const controller=professionDepthCompletePreviewModels(mode),context=professionDepthCompletePreviewModelContext(player);
    const models=controller?{consume:id=>controller.consume(id,context)}:null;
    try {return applyToPlayer(next,action,{demo,models});} catch {return next;}
  };
}
`,
'src/data/oasis/professionDepthCompletePreviewModels.js': String.raw`
import {createProfessionDepthModel} from './professionDepthModel.js';
const controllers={normal:null,demo:null};
export function professionDepthCompletePreviewBindModel(mode,controller) {
  if(!Object.hasOwn(controllers,mode)||!controller||typeof controller.consume!=='function')throw Error('Invalid profession model connection');
  controllers[mode]?.stop();controllers[mode]=controller;
  return ()=>{if(controllers[mode]===controller)controllers[mode]=null;controller.destroy();};
}
export const professionDepthCompletePreviewModels=mode=>Object.hasOwn(controllers,mode)?controllers[mode]:null;
export function professionDepthCompletePreviewModelContext(player){
  return JSON.stringify([player?.professionDepth?.mode,player?.professionDepth?.profile,player?.professionDepth?.revision,player?.opening?.map,player?.opening?.position,player?.opening?.profile,Boolean(player?.time?.isPaused),Boolean(globalThis.document?.hidden)]);
}
export function createProfessionDepthCompletePreviewModel(audio,current,onChange=()=>{}){
  if(typeof current!=='function')throw Error('Actual profession context required');
  const native=createProfessionDepthModel(audio,(_receipt,error)=>{if(error)onChange(null,error);});let ready=null,live=true,generation=0;
  return {async hear(id){const ticket=++generation;ready=null;onChange(null);const before=current(),receipt=await native.hear(id);
    if(!live||ticket!==generation)return null;
    if(!receipt||current()!==before){native.stop();onChange(null);return null;}
    ready={id,context:before};onChange(receipt);return receipt;
  },consume(id,context=current()){if(!ready||ready.id!==id||ready.context!==context)return null;const receipt=native.consume(id);ready=null;onChange(null);return receipt;},
  stop(){generation++;ready=null;native.stop();onChange(null);},destroy(){live=false;generation++;ready=null;native.destroy();},current(){return ready&&ready.context===current()?native.current():null;}};
}
`,
'src/data/oasis/professionDepthCompletePreviewAudio.js': String.raw`
import manifest from '../opening/professionDepthCompletePreviewAudioModels.json' with {type:'json'};
import {professionDepthAudioBindings} from './professionDepthAudio.js';
export const PROFESSION_DEPTH_COMPLETE_BINDINGS=professionDepthAudioBindings(manifest);
export const professionDepthCompletePreviewBinding=id=>Object.hasOwn(PROFESSION_DEPTH_COMPLETE_BINDINGS,id)?PROFESSION_DEPTH_COMPLETE_BINDINGS[id]:null;
let professionAudioOwner=null;
// At most one clip exists. It loads on an explicit Hear action and settles only
// on the real ended/error callback. No microphone, autoplay or bulk sound preload.
export function createProfessionDepthCompletePreviewAudio(nativeAudio,{AudioClass=globalThis.Audio,baseURL=import.meta.env?.BASE_URL||'/'}={}) {
  let current=null;
  const stop=()=>{const playing=current;current=null;if(professionAudioOwner===service)professionAudioOwner=null;if(playing){playing.audio.pause();playing.finish(Error('Playback stopped'));}};
  const service={stop,play(id){
    professionAudioOwner?.stop();stop();nativeAudio?.stop?.();const binding=professionDepthCompletePreviewBinding(id);
    if(!binding||typeof AudioClass!=='function')return Promise.reject(Error('This model voice is not available'));
    return new Promise((resolve,reject)=>{
      const audio=new AudioClass(baseURL+'assets/opening/audio/'+binding.file);audio.preload='none';let settled=false;
      const playing={audio,finish(error){if(settled)return;settled=true;audio.onended=null;audio.onerror=null;if(current===playing)current=null;if(professionAudioOwner===service)professionAudioOwner=null;error?reject(error):resolve();}};
      current=playing;professionAudioOwner=service;audio.onended=()=>playing.finish();audio.onerror=()=>playing.finish(Error('The model voice could not play'));
      try{Promise.resolve(audio.play()).catch(()=>playing.finish(Error('The model voice could not play')));}catch{playing.finish(Error('The model voice could not play'));}
    });
  },active(){return current?.audio||null;}};return service;
}
`,
'src/data/oasis/professionDepthCompletePreviewRuntime.js': String.raw`
import {OPENING_PLACEMENTS} from '../opening/placements.js';
import {professionDepthScene,professionDepthProject,professionDepthMoment,professionDepthTarget} from './professionDepthScene.js';
import {professionDepthPlayerRoot} from './professionDepthIntegration.js';
import {professionDepthSnapshot} from './professionDepthPhysical.js';
import {professionDepthBindRigs,professionDepthDestroyRigs,professionDepthDrawRide} from './professionDepthRenderer.js';
import {PROFESSION_DEPTH_ART} from './professionDepthArt.js';
import {PROFESSION_DEPTH_FISHING_ART,professionDepthDrawFishing} from './professionDepthFishing.js';
import {PROFESSION_DEPTH_MOUNT_DEFINITION,professionDepthRideMoveAllowed,professionDepthMountedWarpAllowed} from './professionDepthRiding.js';
import {PROFESSION_DEPTH_PATHS} from './professionDepthDefinitions.js';

export const PROFESSION_DEPTH_COMPLETE_PREVIEW_ART=Object.freeze([
  ...Object.entries({...PROFESSION_DEPTH_ART,...PROFESSION_DEPTH_FISHING_ART}).map(([asset,definition])=>Object.freeze({asset,key:'opening:'+asset,file:asset+'.png',width:definition.w,height:definition.h,frames:1,frameWidth:definition.w,frameHeight:definition.h})),
  Object.freeze({asset:'professionDepth-amal-horse',key:'opening:professionDepth-amal-horse',file:'professionDepth-amal-horse.png',width:128,height:160,frames:16,frameWidth:32,frameHeight:40})
]);
export function professionDepthCompletePreviewPlayer(root,{demo=false}={}){return professionDepthPlayerRoot(root,{demo});}
export function professionDepthCompletePreviewMoment(moment,state){
  if(!moment||!state||!Object.hasOwn(professionDepthScene().candidate.maps,moment.map))return null;
  const result=professionDepthMoment(moment,state);
  return result&&Object.hasOwn(PROFESSION_DEPTH_PATHS,result.professionDepthPath)?result:null;
}
export function professionDepthCompletePreviewMap(map,state){
  if(!map||!state||!Object.hasOwn(OPENING_PLACEMENTS.maps,map.id))return null;
  const compiled=professionDepthScene().candidate.maps[map.id],prior=OPENING_PLACEMENTS.maps[map.id],next={...map};
  for(const field of ['sprites','supports','collision','interactions']){
    const owned=row=>(row.objectId||row.id)?.startsWith('professionDepth-');
    const additions=compiled[field].slice(prior[field].length).filter(owned);
    next[field]=[...map[field].filter(row=>!owned(row)),...additions];
  }
  return professionDepthProject(next,state);
}
export function professionDepthCompletePreviewPreload(scene,assetRoot){
  for(const row of PROFESSION_DEPTH_COMPLETE_PREVIEW_ART){
    if(row.frames>1)scene.load.spritesheet(row.key,assetRoot+row.file,{frameWidth:row.frameWidth,frameHeight:row.frameHeight});
    else scene.load.image(row.key,assetRoot+row.file);
  }
}
export function professionDepthCompletePreviewRigAssets(mapId,state){
  if(!Object.hasOwn(OPENING_PLACEMENTS.maps,mapId))return null;
  if(!['northroad','pondedge'].includes(mapId))return [];
  // The unchanged two-rig binder creates both invisible Images. The fish is a
  // held alternate only after the one physical catch has been acknowledged.
  return ['professionDepth-amal-horse','professionDepth-rod',...(mapId==='pondedge'&&state?.paths.cook.fishing.phase==='landed'?['professionDepth-fish']:[])];
}
export function professionDepthCompletePreviewPhysical(scene,root){
  if(!scene?.map||!scene.walker||scene.walker.motion||scene.walker.path?.length||scene.loadFailed||scene.worldStreamingBusy||scene.worldStreamingDisposed||root?.time?.isPaused||globalThis.document?.hidden)return null;
  const providers=[];
  // Actual worker walker reservations, including the Farm Joinery workers.
  for(const key of ['animalWorkers','workshopWorkers','harvestWorkers','campWorkers','herdsWorkers','weaversWorkers','storiesWorkers','starsGuide','passGuide','shelterWorkers','weatherWorkers','hearthWorkers','healerWorkers','arrivalTraveller','departureCompanion']){
    const worker=scene[key];if(!(worker?.walkers instanceof Map))continue;
    providers.push({physical(){const entityTargets=[];for(const[id,walker]of worker.walkers){
      const map=worker.maps?.get(id)||worker.snapshot?.(id)?.map||scene.map.id;
      if(map===scene.map.id&&walker.motion?.to)entityTargets.push({id,map,...walker.motion.to});
    }return {entityTargets};}});
  }
  return professionDepthSnapshot(scene,providers);
}
export function professionDepthCompletePreviewWarpAllowed(scene,id,root,{demo=false}={}){
  if(!Object.hasOwn(OPENING_PLACEMENTS.maps,id))return false;
  const player=professionDepthCompletePreviewPlayer(root,{demo});
  if(!player)return false;
  return professionDepthMountedWarpAllowed(player.professionDepth)||!scene.map&&id==='northroad';
}
export function professionDepthCompletePreviewBind(scene,getRoot,{demo=false}={}){
  if(typeof getRoot!=='function'||!scene.walker)throw Error('Actual profession scene connection required');
  if(['northroad','pondedge'].includes(scene.map.id))professionDepthBindRigs(scene);
  const walker=scene.walker,blocked=walker.blocked,step=walker.step;
  const state=()=>professionDepthCompletePreviewPlayer(getRoot(),{demo}).professionDepth;
  const reservations=()=>professionDepthCompletePreviewPhysical(scene,getRoot())?.entityTargets||[];
  // BFS checks a conservative three-square mounted footprint; each actual
  // movement still uses the frozen from/to guard, so jumps/warps cannot bypass it.
  walker.blocked=(x,y)=>blocked(x,y)||state().paths.builder.riding.mounted&&
    !professionDepthRideMoveAllowed(state(),scene.map,{x:x-1,y},{x,y},reservations());
  walker.step=function(direction,running){
    if(this.motion||!['up','down','left','right'].includes(direction))return false;
    const to=this.destination(this.position,direction);
    if(!professionDepthRideMoveAllowed(state(),scene.map,this.position,to,reservations())){this.path=[];this.bumpMs=1000*32/60;return false;}
    return step.call(this,direction,running);
  };
  scene.professionDepthCompletePreviewRestoreWalker=()=>{walker.blocked=blocked;walker.step=step;};
}
export function professionDepthCompletePreviewDraw(scene,root,{demo=false}={}){
  if(!scene.professionDepthRigs)return false;
  const player=professionDepthCompletePreviewPlayer(root,{demo});if(!player)return false;
  const mounted=professionDepthDrawRide(scene,scene.professionDepthRigs.ride,player.professionDepth,PROFESSION_DEPTH_MOUNT_DEFINITION);
  scene.playerArt.setVisible(!mounted);professionDepthDrawFishing(scene,scene.professionDepthRigs.fishing,player.professionDepth);
  if(mounted)for(const key of ['breadArt','waterArt','harvestArt','honeyArt','farmProduceArt','orchardArt','workshopArt'])scene[key]?.setVisible(false);
  return true;
}
export function professionDepthCompletePreviewDestroy(scene){
  scene.professionDepthCompletePreviewRestoreWalker?.();delete scene.professionDepthCompletePreviewRestoreWalker;
  professionDepthDestroyRigs(scene);
}
export function professionDepthCompletePreviewGuide(scene,path,state){
  if(!Object.hasOwn(PROFESSION_DEPTH_PATHS,path)||!state?.paths?.[path])return null;
  const target=professionDepthTarget(state,path);
  if(scene.map?.id!==target.map)return {map:target.map,name:professionDepthScene().candidate.maps[target.map].name};
  scene.tap(target.x,target.y);return {map:target.map,name:scene.map.name};
}
`,
'src/components/Opening/ProfessionDepthCompletePreviewMoment.jsx': String.raw`
import {useState,useEffect,useMemo} from 'react';
import {Provider,useSelector,useDispatch,useStore} from 'react-redux';
import {PROFESSION_DEPTH_PATHS,PROFESSION_DEPTH_WORDS} from '../../data/oasis/professionDepthDefinitions.js';
import {professionDepthExpected} from '../../data/oasis/professionDepthCommands.js';
import {professionDepthWorkChallenge} from '../../data/oasis/professionDepthWork.js';
import {professionDepthScene,professionDepthTarget} from '../../data/oasis/professionDepthScene.js';
import {professionDepthDemoAction} from '../../data/oasis/professionDepthDemo.js';
import {professionDepthCompletePreviewStoreView} from '../../data/oasis/professionDepthCompletePreviewState.js';
import {professionDepthCompletePreviewBindModel,createProfessionDepthCompletePreviewModel,professionDepthCompletePreviewModelContext} from '../../data/oasis/professionDepthCompletePreviewModels.js';
import {createProfessionDepthCompletePreviewAudio} from '../../data/oasis/professionDepthCompletePreviewAudio.js';

const label=value=>PROFESSION_DEPTH_WORDS[value]?.ar||String(value);
const roles={plan:'request table',work:'work table',result:'finished work',fish:'dry fishing bank',mount:'horse stand',west:'western survey stop',east:'eastern survey stop'};
const workLabels={calligrapher:'Compare the copy with its original and change the marked position.',cook:'Match the shown portion order.',blacksmith:'Match the two fittings to their slots.',herbalist:'Keep the two labelled portions separate.',weaver:'Match the four crossings in the sample.',builder:'Match the supports and span shown in the sample.'};
const plain=value=>value.replace(/authored /g,'').replace(/bounded /g,'').replace(/canonical /g,'');
export default function ProfessionDepthCompletePreviewMoment({store,demo=false,moment,...props}){
  const view=useMemo(()=>professionDepthCompletePreviewStoreView(store,{demo}),[store,demo]);
  if(!Object.hasOwn(PROFESSION_DEPTH_PATHS,moment?.professionDepthPath))return null;
  return <Provider store={view}><ProfessionDepthCompletePreviewScreen pathId={moment.professionDepthPath} {...props}/></Provider>;
}
export function ProfessionDepthCompletePreviewScreen({pathId,audio,physical,onClose,onGuide,clock=Date.now}){
  const state=useSelector(root=>root.professionDepth),learned=useSelector(root=>Boolean(root.crafting?.professions?.[pathId])),paused=useSelector(root=>Boolean(root.time?.isPaused)),currentMap=useSelector(root=>root.opening?.map),dispatch=useDispatch(),store=useStore();
  const [heard,setHeard]=useState(null),[failure,setFailure]=useState(''),[revealed,setRevealed]=useState(false),[workSolution,setWorkSolution]=useState(null);
  const modelsAudio=useMemo(()=>createProfessionDepthCompletePreviewAudio(audio),[audio]);
  const models=useMemo(()=>createProfessionDepthCompletePreviewModel(modelsAudio,()=>professionDepthCompletePreviewModelContext(store.getState()),(receipt,error)=>{setHeard(receipt);if(error)setFailure('The model did not finish. Hear it again.');}),[modelsAudio,store]);
  const mode=state.mode;
  useEffect(()=>professionDepthCompletePreviewBindModel(mode,models),[mode,models]);
  useEffect(()=>{models.stop();setHeard(null);setRevealed(false);setWorkSolution(null);},[pathId,state.revision,models]);
  useEffect(()=>{const stopHidden=()=>{if(document.hidden)models.stop();};document.addEventListener('visibilitychange',stopHidden);return()=>document.removeEventListener('visibilitychange',stopHidden);},[models]);
  const path=PROFESSION_DEPTH_PATHS[pathId],p=state.paths[pathId];
  if(!path||!p)return null;
  const q=professionDepthExpected(state,pathId),challenge=professionDepthWorkChallenge(state,pathId),target=professionDepthTarget(state,pathId),demo=mode==='demo';
  const place=professionDepthScene().candidate.maps[target.map].name;
  const send=(type,command)=>{
    setFailure('');const before=store.getState().professionDepth;
    dispatch({type,payload:{mode,command:{...command,workSolution,path:pathId,revision:state.revision,target:target.id},physical:physical?.()||null,at:clock()}});
    const after=store.getState().professionDepth;
    if(after===before)setFailure(demo?'Compare the shown sample and stand beside the next work before continuing.':'Stand beside the next work, finish its model and keep the required lesson and rank before continuing.');
    else if(after.paths[pathId].attempts.length>before.paths[pathId].attempts.length)setFailure('Compare the request with the sample and try again.');
  };
  const hear=async()=>{setFailure('');await models.hear(q.model);};
  const answers=q?Array.from(new Set([q.answer,typeof q.answer==='number'?q.answer+1:path.words.find(word=>word!==q.answer&&word!==q.word)||'Keep the earlier request'])).sort((a,b)=>state.revision%2?String(a).localeCompare(String(b)):String(b).localeCompare(String(a))):[];
  const returnToWorld=()=>{models.stop();onClose?.();};
  return <section aria-label={path.name+' commission'}>
    <h2>{path.name}</h2><p>{q?plain(q.label):'Your finished work and its correction remain here.'}</p>
    <p>Next: {place}, {roles[target.role]}.</p>
    <button disabled={paused} onClick={()=>{models.stop();onGuide?.(pathId,state);}}>{currentMap===target.map?'Walk to the next work':'Return to the world to reach '+place}</button>
    {q?.line&&<p lang={state.profile==='reader'||heard||demo?'ar':'en'} dir={state.profile==='reader'||heard||demo?'rtl':undefined}>{state.profile==='reader'||heard||demo?q.line.ar:plain(q.line.en)}</p>}
    {failure&&<p role="alert">{failure}</p>}
    {challenge&&<fieldset><legend>{workLabels[pathId]}</legend><p>Sample: {challenge.samples.map(label).join(' · ')}</p><p>{plain(challenge.action)}</p>
      {[challenge.solution,challenge.alternative].map((solution,index)=><button key={index} aria-pressed={JSON.stringify(workSolution)===JSON.stringify(solution)} onClick={()=>setWorkSolution(solution)}>{solution.map(label).join(' · ')}</button>)}
    </fieldset>}
    {q&&<><button disabled={paused} onClick={hear}>Hear the complete {PROFESSION_DEPTH_WORDS[q.word].en} model</button>
      <p lang="ar" dir="rtl">{state.profile==='reader'||heard||demo?PROFESSION_DEPTH_WORDS[q.word].ar:'Hear the word before reading it.'}</p>
      {answers.map(answer=><button key={String(answer)} disabled={!demo&&(!learned||!heard||challenge&&!workSolution)} onClick={()=>send('professionDepth/command',{type:'answer',answer})}>{label(answer)}</button>)}
      {p.fishing.phase==='cast'&&<button onClick={()=>send('professionDepth/fish-cue',{})}>Observe the next fishing cue</button>}
      {demo&&<><button onClick={()=>setRevealed(true)}>Reveal answer</button>{revealed&&<p>{label(q.answer)}</p>}
        <button onClick={()=>send('professionDepth/command',professionDepthDemoAction(state,pathId,'continue'))}>Continue for demo</button>
        <button onClick={()=>send('professionDepth/command',professionDepthDemoAction(state,pathId,'skip'))}>Skip this check for demo</button>
      </>}
    </>}
    {!demo&&!learned&&p.phase==='request'&&<button disabled={!heard} onClick={()=>send('professionDepth/enrol',{answer:q.answer})}>Start this apprenticeship</button>}
    {p.phase==='complete'&&p.index<5&&<button onClick={()=>send('professionDepth/command',{type:'next'})}>{p.index<2?'Take the next commission':'Take another return commission'}</button>}
    <p>{p.receipts.length} finished commissions retained.</p>
    {p.corrections.at(-1)&&<p>Original: {p.corrections.at(-1).original}<br/>Correction: {p.corrections.at(-1).corrected}</p>}
    <button onClick={returnToWorld}>Return to the world</button>
  </section>;
}
`,
};
