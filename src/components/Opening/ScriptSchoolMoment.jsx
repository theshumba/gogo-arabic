import {useEffect,useRef,useState} from 'react';
import {useDispatch,useSelector} from 'react-redux';
import {IS_DEMO} from '../../services/playMode.js';
import {WORDS} from '../../data/opening/learning.js';
import {SCRIPT_STUDY} from '../../data/oasis/scriptSchoolCurriculum.js';
import {SCRIPT_REQUESTS,SCRIPT_AGREEMENT,SCRIPT_PRACTICE,freshScriptSchool,scriptRequest,scriptTurn,scriptLine,writtenScriptReply,scriptObjective} from '../../data/oasis/scriptSchool.js';
import {scriptCommand} from '../../store/slices/oasisJourneySlice.js';
import NativeWord from './NativeWord.jsx';
import DistrictTrial from './DistrictTrial.jsx';
import OpeningSpeech from './OpeningSpeech.jsx';
import DemoCheckActions from '../Demo/DemoCheckActions.jsx';
import styles from './OpeningWorld.module.css';
export default function ScriptSchoolMoment({moment,audio,onClose}){
 const dispatch=useDispatch(),opening=useSelector(s=>s.opening),s=useSelector(s=>s.oasisJourney.scriptSchool||freshScriptSchool());
 const [view,setView]=useState(moment.trial?'trial':moment.activity),[word,setWord]=useState(null),[note,setNote]=useState(''),[busy,setBusy]=useState(false),[text,setText]=useState(''),[speech,setSpeech]=useState(null),[example,setExample]=useState(null);
 const alive=useRef(true),locked=useRef(false),command=(type,extra={})=>dispatch(scriptCommand({type,...extra})),taught=ids=>IS_DEMO||ids.every(id=>opening.words[id]?.taughtAt);
 useEffect(()=>{alive.current=true;return()=>{alive.current=false;audio.stop();};},[audio]);
 const play=async(id,done)=>{if(locked.current)return;locked.current=true;setBusy(true);setNote('');try{await audio.play(id);if(alive.current)done?.();}catch(e){if(alive.current)setNote(e.message);}finally{locked.current=false;if(alive.current)setBusy(false);}};
 const back=<><p role="status">{note}</p><button disabled={busy} onClick={onClose}>Back to Script School</button></>;
 const study=ids=><div className={styles.choices}>{[...new Set(ids)].map(id=><button key={id} disabled={busy} onClick={()=>setWord(id)}>Learn {WORDS[id].en}</button>)}</div>;
 const skip=(id,answer)=><DemoCheckActions checkId={`script:${id}`} answer={answer} onContinue={()=>command('skip',{id})} onSkip={()=>command('skip',{id})} />;
 if(word)return <NativeWord id={word} scope="script" map={moment.map} audio={audio} onClose={()=>setWord(null)} />;
 if(speech)return <><h2>Practise the description aloud, if you like</h2><p className={styles.arabic} lang="ar" dir="rtl">{scriptLine(speech,WORDS).ar}</p><OpeningSpeech id={speech} audio={audio} onDone={()=>setSpeech(null)} /></>;
 if(view==='trial')return <DistrictTrial district="script" audio={audio} onClose={()=>setView('script-master')} />;
 if(view==='script-study'){const set=SCRIPT_STUDY[moment.study||moment.map];return <><h2>{set.title}</h2>{study(set.words)}{back}</>;}
 if(view==='script-practice')return <><h2>Tasnim’s practice card</h2><p>Choose a phrase for the home desk. Hear its complete model before placing the card. You can change it on any return.</p>{SCRIPT_PRACTICE.map(p=><section key={p.id}><h3>{scriptLine(p.line,WORDS).en}</h3>{!taught(p.words)?study(p.words):<button disabled={busy} onClick={()=>play(p.line,()=>command('practice',{id:p.id}))}>Hear and choose {p.id}</button>}</section>)}{s.practice&&<p className={styles.arabic} lang="ar" dir="rtl">{scriptLine(SCRIPT_PRACTICE.find(p=>p.id===s.practice).line,WORDS).ar}</p>}{back}</>;
 if(view==='script-agreement')return <><h2>Yusra’s matching endings</h2><p>These descriptions follow their nouns. Book is masculine; card is feminine. In these examples the feminine adjective adds ta marbuta. Other adjective patterns, including some colours, work differently.</p>{SCRIPT_AGREEMENT.map(p=><button key={p.id} disabled={busy} onClick={()=>{setExample(p);setNote('');}}>Study {p.id.replaceAll('-',' ')}{s.agreement.includes(p.id)?' again':''}</button>)}{example&&<><p>{example.cue}</p>{!taught(example.words)?study(example.words):<><div className={styles.choices}>{example.choices.map(id=><button key={id} disabled={busy} onClick={()=>play(id,()=>command('agreement-model',{id:example.id,line:id}))}><span lang="ar" dir="rtl">{scriptLine(id,WORDS).ar}</span><br />Hear: {scriptLine(id,WORDS).en}</button>)}</div>{s.agreementModels[example.id]?.length===2&&example.choices.map(id=><button key={id} disabled={busy} data-script-agreement={id} onClick={()=>{command('agreement',{id:example.id,selected:id});setNote(id===example.answer?'This supported example is remembered.':'Compare the noun and the ending of its adjective.');}}><span lang="ar" dir="rtl">{scriptLine(id,WORDS).ar}</span></button>)}</>}</>}<p>{s.agreement.length} of 4 supported examples studied.</p>{skip('agreement','Remember the four supported agreement examples in this demo.')}{back}</>;
 if(view==='script-assemble'){
  const words=SCRIPT_REQUESTS.flatMap(r=>r.words);
  return <><h2>Najwa’s note workshop</h2><p>Each note pairs a noun with its description. Hear the whole phrase, then choose the matching adjective ending. These short labels are phrases, not full sentences.</p>{s.phase==='assembling'?(!taught(words)?study(words.filter(id=>!opening.words[id]?.taughtAt)):SCRIPT_REQUESTS.filter(r=>!s.assembled.includes(r.id)).map(r=><section key={r.id}><h3>{r.name}’s {r.id} note</h3><p>{scriptLine(r.answer,WORDS).en}</p><button disabled={busy} onClick={()=>play(r.answer,()=>command('assembly-model',{id:r.id}))}>Hear the {r.id} note</button>{s.assemblyModels.includes(r.id)&&<><p className={styles.arabic} lang="ar" dir="rtl">{r.noun}</p>{r.adjectives.map((ar,i)=><button key={ar} disabled={busy} data-script-ending={`${r.id}:${i}`} onClick={()=>{command('assemble',{id:r.id,ending:i});setNote(i===r.ending?'The matching ending is on the note.':'The noun and its adjective need matching gender here. Hear the whole phrase again.');}}><span lang="ar" dir="rtl">{ar}</span></button>)}</>}</section>)):<p>{scriptObjective(moment.map,s)}</p>}<p>{s.assembled.length} of 4 notes assembled.</p>{skip('assemble','Prepare all four notes, ready for the class and garden.')}{back}</>;
 }
 if(view==='script-place'){
  const site=moment.site,name=site==='class'?'Salim':'Wafa';
  return <><h2>{site==='class'?'The classroom desks':'The garden lesson places'}</h2>{s.installed.includes(site)?<><p>{site==='class'?'The long pen and new notebook are set out with their notes.':'The small card is ready and the board is wiped clean. Both notes stay beside their objects.'}</p>{SCRIPT_REQUESTS.filter(r=>r.site===site).map(r=><button key={r.id} disabled={busy} onClick={()=>play(r.answer)}><span lang="ar" dir="rtl">{scriptLine(r.answer,WORDS).ar}</span><br />Hear the {r.id} note</button>)}<button disabled={busy} onClick={()=>{command('return',{site});setNote(`${name} remembers your return to these notes.`);}}>Read the notes with {name} again</button></>:s.phase==='ready'?<><p>{site==='class'?'Set out the long pen and new notebook and attach their notes.':'Prepare the small card, wipe the board clean and attach both notes.'}</p><button onClick={()=>command('install',{site})}>Prepare these lesson places</button></>:<p>{scriptObjective(moment.map,s)}</p>}{back}</>;
 }
 if(view==='script-talk'){
  const r=scriptRequest(s),spec=scriptTurn(s),here=r?.learner===moment.learner,words=r?[...r.words,'wasf','shukran']:[];
  const submit=async(selected,mode='selected')=>{
   if(mode==='written')selected=writtenScriptReply(s,text,WORDS);
   if(!selected){setNote('Use a familiar complete description, or restore the models.');return;}
   const answer=()=>{command('answer',{id:r.id,turn:s.turn,selected,mode,text:mode==='written'?text:undefined,token:crypto.randomUUID(),at:Date.now()});setText('');if(selected!==spec.answer)setNote('Hear the request again and compare the descriptions.');};
   if(spec.repeat&&selected===spec.answer)await play(spec.repeat,()=>{command('replay');answer();});else answer();
  };
  return <><h2>{moment.learner==='salim'?'Salim’s classroom notes':'Wafa’s garden notes'}</h2>{s.phase==='talking'&&here?(!taught(words)?<><p>Learn the words for this description first.</p>{study(words.filter(id=>!opening.words[id]?.taughtAt))}</>:<><p>{spec.cue}</p><button disabled={busy} onClick={()=>play(spec.prompt,()=>command('hear',{id:r.id,turn:s.turn}))}>Hear the learner</button>{s.supported&&<><p className={styles.arabic} lang="ar" dir="rtl">{scriptLine(spec.prompt,WORDS).ar}</p><p>{scriptLine(spec.prompt,WORDS).en}</p></>}{s.heard&&<>
   {(IS_DEMO||spec.choices.every(id=>s.practised.includes(id)))&&<><label htmlFor="script-reply" className={styles.replyLabel}>Write the reply you have practised.</label><input id="script-reply" className={styles.arabicReply} lang="ar" dir="rtl" autoComplete="off" maxLength={120} disabled={busy} value={text} onChange={e=>setText(e.target.value)} /><button disabled={busy||!text.trim()} onClick={()=>submit(null,'written')}>Use my written reply</button></>}
   <button disabled={busy} onClick={()=>command('help')}>Show the meaning and reply models</button><div className={styles.choices}>{spec.choices.map((id,i)=><button key={id} disabled={busy} onClick={()=>play(id,()=>command('model',{id}))}>Hear reply model {i+1}</button>)}</div>
   {s.models.length===spec.choices.length&&<div className={styles.choices}>{spec.choices.map(id=><button key={id} disabled={busy} data-script-reply={id} onClick={()=>submit(id)}><span lang="ar" dir="rtl">{scriptLine(id,WORDS).ar}</span><br />{scriptLine(id,WORDS).en}</button>)}</div>}
   <button disabled={busy} onClick={()=>{command('help');setSpeech(spec.answer);}}>Practise saying this description</button>
   </>}</>):<p>{scriptObjective(moment.map,s)}</p>}<p>{s.confirmed.length} of 4 descriptions confirmed.</p>{skip('talk','Remember the four requested descriptions, ready for Najwa’s workshop.')}{back}</>;
 }
 return <><h2>Tasnim’s lesson board</h2><p>{scriptObjective(moment.map,s)}</p>{s.phase==='idle'&&<button onClick={()=>command('start')}>Help Salim and Wafa prepare their notes</button>}<button onClick={()=>setView('trial')}>Try the Script School word trial</button>{back}</>;
}
