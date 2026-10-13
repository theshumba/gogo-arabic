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
