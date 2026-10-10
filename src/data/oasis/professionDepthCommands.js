import {professionDepthFishingBank} from './professionDepthFishing.js';
import {professionDepthScene} from './professionDepthScene.js';
import {professionDepthUsedWordIds,professionDepthMissingTeaching} from './professionDepthTeaching.js';
import {professionDepthWorkChallenge,professionDepthWorkMatches} from './professionDepthWork.js';
import {professionDepthConversation} from './professionDepthDialogue.js';
import {PROFESSION_DEPTH_PATHS,professionDepthJob} from './professionDepthDefinitions.js';
import {freshProfessionDepth,validateProfessionDepth,professionDepthCurrent} from './professionDepthState.js';
import {professionDepthNear} from './professionDepthPhysical.js';
export function professionDepthWordReady(root,id,modality){const c=root.opening?.words?.[id],e=c?.modalities?.[modality];return Boolean(c?.taughtAt&&e?.taughtAt&&e.independent>0&&e.delayedRecallAt&&e.lastCorrect&&e.card?.reps>0&&e.card?.stability>0);}
function expectedWord(state,id){const {path:p,job:j,step}=professionDepthCurrent(state,id),d=PROFESSION_DEPTH_PATHS[id];if(p.phase==='request')return {word:d.words[0],answer:j.quantity,label:j.request};if(p.phase==='clarify')return {word:d.words[1],answer:j.clarification,label:j.clarification};if(p.phase==='offer')return {word:'thaman',answer:j.price,label:'Agree a price without changing the request.'};if(p.phase==='work')return {word:step.word,answer:step.correct||step.word,label:step.label};if(p.phase==='report')return {word:d.words[0],answer:j.effect,label:'Compare the retained correction, then acknowledge the result.'};return null;}
export function professionDepthExpected(state,id){const q=expectedWord(state,id),p=state.paths[id];if(!q)return null;const line=professionDepthConversation(id,p.index,p.phase);return {...q,model:line?.id||q.word,line};}
export function professionDepthApply(state,command,context){
 const mode=context.mode||'normal';validateProfessionDepth(state,{mode});if(command.revision!==state.revision||!PROFESSION_DEPTH_PATHS[command.path]||!Number.isFinite(context.now)||!professionDepthNear(state,command,context))return {state,accepted:false,reason:'Return to the actual stopped work position.'};
 const p0=state.paths[command.path],j=professionDepthJob(command.path,p0.index);
 if(command.type==='next'){if(p0.phase!=='complete'||p0.index>=5||p0.riding.mounted)return {state,accepted:false,reason:'This set of commissions is complete.'};const next=structuredClone(state),p=next.paths[command.path],fresh=freshProfessionDepth(mode,state.profile).paths[command.path];next.paths[command.path]={...fresh,index:p.index+1,workProofs:p.workProofs,corrections:p.corrections,receipts:p.receipts,bed:p.bed};next.revision++;return {state:next,accepted:true};}
 const expected=professionDepthExpected(state,command.path);if(!expected)return {state,accepted:false,reason:'This commission is already acknowledged.'};
 if(mode==='normal'&&(!context.root?.crafting?.professions?.[command.path]||context.root.crafting.professions[command.path].level<j.rank||professionDepthMissingTeaching(context.root,command.path,professionDepthUsedWordIds(command.path,expected,professionDepthWorkChallenge(state,command.path))).length>0||!context.modelEnded||context.modelWord!==expected.model))return {state,accepted:false,reason:'Hear the complete familiar model and practise this word in the current modality first.'};
 const skip=command.type==='demo-skip';if(skip&&mode!=='demo')return {state,accepted:false,reason:'Demo bypass is separate.'};
 const next=structuredClone(state),p=next.paths[command.path];
 if(!skip&&command.answer!==expected.answer){p.attempts=[...p.attempts,{phase:p.phase,step:p.step,answer:String(command.answer).slice(0,100)}].slice(-12);next.revision++;return {state:next,accepted:false,reason:'Compare the request and the retained sample again.'};}
 if(skip)p.demoBypasses=[...p.demoBypasses,{job:j.id,phase:p.phase,step:p.step}].slice(-6);
 if(p.phase==='request')p.phase='clarify';else if(p.phase==='clarify'){p.clarified=true;p.phase='offer';}else if(p.phase==='offer'){p.offer=j.price;p.stock=j.quantity;p.phase='work';}else if(p.phase==='work'){
  const step=j.steps[p.step],challenge=professionDepthWorkChallenge(state,command.path);if(!skip&&!professionDepthWorkMatches(challenge,command.workSolution))return {state,accepted:false,reason:'Compare the physical sample order or fitting pattern first.'};if(['fish-cast','fish-reel'].includes(step.kind)&&!professionDepthFishingBank(professionDepthScene().candidate.maps.pondedge,context.root.opening.position))return {state,accepted:false,reason:'Face the actual water from the supported dry bank.'};
  if(step.kind==='fish-cast'){if(p.fishing.phase!=='idle')return {state,accepted:false,reason:'The one cast is already in progress.'};p.fishing={phase:'cast',cue:0,catch:0};}
  if(step.kind==='fish-reel'){if(p.fishing.phase!=='bite'||p.fishing.cue!==2)return {state,accepted:false,reason:'Wait for the authored bite cue, without a real-time penalty.'};p.fishing.phase='landed';p.fishing.catch=1;}
  if(step.kind==='mount'){if(p.riding.mounted)return {state,accepted:false,reason:'Already mounted.'};p.riding.mounted=true;}
  if(step.kind==='ride-stop'){if(!p.riding.mounted||step.id!==['west','east'][p.riding.stops.length])return {state,accepted:false,reason:'Follow the mounted survey stops in order.'};p.riding.stops.push(step.id);}
  if(step.kind==='dismount'){if(!p.riding.mounted||p.riding.stops.length!==2)return {state,accepted:false,reason:'Complete both survey stops and return before dismounting.'};p.riding.mounted=false;}
  if(step.kind==='sow')p.bed='sown';if(step.kind==='water'){if(p.bed!=='sown')return {state,accepted:false,reason:'Sow this bed first.'};p.bed='watered';}if(step.kind==='grow'){if(!['watered','grown'].includes(p.bed))return {state,accepted:false,reason:'Keep the earlier bed and its water receipt.'};p.bed='grown';}
  if(step.kind==='revise')p.corrections.push({job:j.id,original:j.request,corrected:j.clarification+' '+step.correct,atRevision:state.revision+1});
  if(step.kind==='install'){if(p.stock!==j.quantity||p.corrections.length!==p.index+1||p.riding.mounted)return {state,accepted:false,reason:'Finish the retained correction before installing.'};p.stock=0;p.consumed=j.quantity;p.output=j.quantity;p.installed=p.output;p.output=0;}
  p.workProofs.push({challenge:challenge.id,solution:skip?challenge.solution:command.workSolution,atRevision:state.revision+1,demo:skip});p.step++;if(p.step===j.steps.length)p.phase='report';
 }else if(p.phase==='report'){p.receipts.push({job:j.id,sequence:p.index,effect:j.effect,quantity:j.quantity,price:j.price,mode,completedAt:context.now,atRevision:state.revision+1});p.phase='complete';}
 next.revision++;validateProfessionDepth(next,{mode});return {state:next,accepted:true};
}
export function professionDepthFishCue(state,id,revision){if(revision!==state.revision||id!=='cook')return state;const p=state.paths[id];if(p.fishing.phase!=='cast')return state;const next=structuredClone(state),f=next.paths[id].fishing;f.cue=Math.min(2,f.cue+1);if(f.cue===2)f.phase='bite';next.revision++;return next;}
