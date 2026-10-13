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
