import { useEffect,useRef,useState } from 'react';
import { useDispatch,useSelector } from 'react-redux';
import { IS_DEMO } from '../../services/playMode.js';
import { WORDS } from '../../data/opening/learning.js';
import { LIBRARY_STUDY } from '../../data/oasis/libraryEntranceCurriculum.js';
import { LIBRARY_LINES,LIBRARY_VISITORS,LIBRARY_REQUEST_WORDS,JOINED_WORDS,freshLibraryEntrance,libraryVisitor,libraryChoices,libraryRequestsReady,writtenLibraryReply } from '../../data/oasis/libraryEntrance.js';
import { libraryEntranceCommand } from '../../store/slices/oasisJourneySlice.js';
import NativeWord from './NativeWord.jsx';
import DistrictTrial from './DistrictTrial.jsx';
import OpeningSpeech from './OpeningSpeech.jsx';
import DemoCheckActions from '../Demo/DemoCheckActions.jsx';
import { litWord } from '../../../experiments/five/shared/learning.js';
import styles from './OpeningWorld.module.css';
export default function LibraryEntranceMoment({moment,audio,onClose}){
 const dispatch=useDispatch(),opening=useSelector(s=>s.opening),campaign=useSelector(s=>s.oasisJourney.campaign),entry=useSelector(s=>s.oasisJourney.libraryEntrance||freshLibraryEntrance());
 const [view,setView]=useState(moment.trial?'trial':moment.activity),[word,setWord]=useState(null),[text,setText]=useState(''),[note,setNote]=useState(''),[busy,setBusy]=useState(false),[speech,setSpeech]=useState(null),[join,setJoin]=useState(null),[joinHeard,setJoinHeard]=useState(false);
 const alive=useRef(true),locked=useRef(false),visitor=libraryVisitor(moment.visitor||moment.id),ready=IS_DEMO||libraryRequestsReady(opening);
 useEffect(()=>{alive.current=true;return()=>{alive.current=false;audio.stop();};},[audio]);
 const command=(type,extra={})=>dispatch(libraryEntranceCommand({type,...extra}));
 const play=async(id,done)=>{if(locked.current)return;locked.current=true;setBusy(true);setNote('');try{await audio.play(id);if(alive.current)done?.();}catch(e){if(alive.current)setNote(e.message);}finally{locked.current=false;if(alive.current)setBusy(false);}};
 const back=<><p role="status">{note}</p><button disabled={busy} onClick={onClose}>Back to the Library</button></>;
 const study=(words)=> <div className={styles.choices}>{words.map(id=><button key={id} disabled={busy} onClick={()=>setWord(id)}>Learn {WORDS[id].en}</button>)}</div>;
 if(word)return <NativeWord id={word} map={moment.map} scope="library" audio={audio} onClose={()=>setWord(null)} />;
 if(speech)return <><h2>Practise the direction aloud, if you like</h2><p className={styles.arabic} lang="ar" dir="rtl">{LIBRARY_LINES[speech].ar}</p><OpeningSpeech id={speech} audio={audio} onDone={()=>setSpeech(null)} /></>;
 if(view==='trial')return <DistrictTrial district="libraryEntrance" audio={audio} onClose={()=>setView('library-register')} />;
 if(view==='library-word')return <NativeWord id={moment.word} map={moment.map} scope="library" audio={audio} onClose={onClose} />;
 if(view==='library-study'){const spec=LIBRARY_STUDY[moment.study||moment.map];return <><h2>{spec.title}</h2>{study(spec.words)}{back}</>;}
 if(view==='library-joining'){
  const prepared=IS_DEMO||JOINED_WORDS.every(w=>opening.words[w.id]?.taughtAt),forms={initial:'كـ',medial:'ـلـ',final:'ـة'};
  return <><h2>Familiar words, joined shapes</h2><p>A letter’s shape follows the letters it joins. Read the whole word first, then notice the highlighted part.</p>{!prepared?<><p>Learn these whole words first.</p>{study(JOINED_WORDS.map(w=>w.id))}</>:<>
   {JOINED_WORDS.map(w=><button key={w.id} disabled={busy} onClick={()=>{setJoin(w);setJoinHeard(false);setNote('');}}>Look at {WORDS[w.id].en}{entry.joins.includes(w.id)?' again':''}</button>)}
   {join&&<><p className={styles.arabic} lang="ar" dir="rtl" dangerouslySetInnerHTML={{__html:litWord(WORDS[join.id].ar,join.letter)}} /><p>{join.hint}</p><p>Its {join.form} form: <span className={styles.arabic} lang="ar" dir="rtl">{forms[join.form]}</span></p><button disabled={busy} onClick={()=>play(join.id,()=>setJoinHeard(true))}>Hear this whole word</button>
    {joinHeard&&<><p>Choose the same whole word.</p><div className={styles.choices}>{[...JOINED_WORDS].reverse().map(w=><button key={w.id} disabled={busy} onClick={()=>{if(w.id===join.id){command('join',{id:join.id,selected:w.id});setNote('This joined-word study is remembered.');}else setNote('Look at the complete word and try again.');}}><span lang="ar" dir="rtl">{WORDS[w.id].ar}</span></button>)}</div></>}
   </>}
   <p>{entry.joins.length} of 3 word shapes studied. This is supported reading practice, not an alphabet or speaking score.</p>
   <DemoCheckActions checkId="library:joining" answer="Inspect kāf at the start of book, lām inside pen and tāʾ marbūṭa at the end of letter." onContinue={()=>JOINED_WORDS.forEach(w=>command('join',{id:w.id,selected:w.id}))} onSkip={()=>JOINED_WORDS.forEach(w=>command('join',{id:w.id,selected:w.id}))} />
  </>}{back}</>;
 }
 if(visitor){
  const assigned=entry.assigned.includes(visitor.id),visited=entry.visited.includes(visitor.id),here=moment.map===visitor.map;
  const submit=(selected,mode='selected')=>{if(mode==='written')selected=writtenLibraryReply(text);if(!selected){setNote('Use a practised direction, or restore the reply models.');return;}command('answer',{id:visitor.id,selected,mode,text:mode==='written'?text:undefined,token:crypto.randomUUID(),at:Date.now()});setText('');if(selected!==visitor.answer)setNote('That room does not meet this request. Hear the visitor again or restore the models.');};
  return <><h2>{visitor.name}’s Library visit</h2>{assigned?<><p>{visited?`${visitor.name}’s arrival is remembered.`:`${visitor.name} is waiting in ${visitor.place}.`}</p>{here&&!visited&&<button onClick={()=>command('visit',{id:visitor.id})}>Remember {visitor.name}’s arrival</button>}</>:moment.map!=='librarycourt'?<p>Meet {visitor.name} in the entrance court before this visit.</p>:entry.phase==='idle'?<p>Register with Huda and start helping the visitors first.</p>:<>
   {!ready?<><p>Learn the request words before helping the visitors.</p>{study(LIBRARY_REQUEST_WORDS.filter(id=>!opening.words[id]?.taughtAt))}</>:<>
    <button disabled={busy} onClick={()=>play(visitor.request,()=>command('hear',{id:visitor.id}))}>Hear {visitor.name}’s request</button>
    {entry.supported.includes(visitor.id)&&<><p className={styles.arabic} lang="ar" dir="rtl">{LIBRARY_LINES[visitor.request].ar}</p><p>{LIBRARY_LINES[visitor.request].en}</p></>}
    {entry.heard.includes(visitor.id)&&<>
     {(IS_DEMO||entry.practised.length===3)&&<><label className={styles.replyLabel} htmlFor="library-reply">Write the practised room direction.</label><input id="library-reply" className={styles.arabicReply} lang="ar" dir="rtl" autoComplete="off" maxLength={120} value={text} disabled={busy} onChange={e=>setText(e.target.value)} /><button disabled={busy||!text.trim()} onClick={()=>submit(null,'written')}>Use my written room direction</button></>}
     <button disabled={busy} onClick={()=>command('help',{id:visitor.id})}>Show the meaning and room models</button>
     <div className={styles.choices}>{libraryChoices(visitor.id).map((id,i)=><button key={id} disabled={busy} onClick={()=>play(id,()=>command('model',{id:visitor.id,model:id}))}>Hear room direction {i+1}</button>)}</div>
     {entry.models[visitor.id]?.length===3&&<div className={styles.choices}>{libraryChoices(visitor.id).map(id=><button key={id} data-library-direction={id} disabled={busy} onClick={()=>submit(id)}><span lang="ar" dir="rtl">{LIBRARY_LINES[id].ar}</span><br />{LIBRARY_LINES[id].en}</button>)}</div>}
     <button disabled={busy} onClick={()=>{command('help',{id:visitor.id});setSpeech(visitor.answer);}}>Practise saying the room direction</button>
    </>}
   </>}
  </>}
  <DemoCheckActions checkId={`library:visitor:${visitor.id}`} answer={`Move ${visitor.name} to ${visitor.place} and remember this separate demo visit.`} onContinue={()=>command('skip',{id:visitor.id})} onSkip={()=>command('skip',{id:visitor.id})} />{back}</>;
 }
 return <><h2>Huda’s visitor register</h2><p>{entry.phase==='reported'?'Huda remembers all three visitors in their rooms. Their seats remain ready when you return.':'Help the three visitors find the room they need, then meet them there.'}</p>
  {entry.phase==='idle'&&(IS_DEMO||campaign?.arrivals.includes('ancient_library'))?<button onClick={()=>command('start')}>Help the Library visitors</button>:entry.phase==='idle'?<p>Show Huda your Oasis page and register your arrival first.</p>:null}
  <ul>{LIBRARY_VISITORS.map(v=><li key={v.id}>{v.name}: {entry.visited.includes(v.id)?'arrival remembered':entry.assigned.includes(v.id)?`waiting in ${v.place}`:'waiting in the court'}</li>)}</ul>
  {entry.phase==='ready'&&<button onClick={()=>command('report')}>Report the three arrivals to Huda</button>}
  <button onClick={()=>setView('trial')}>Try the Library entrance word trial</button><p>The joined-word board is inside the welcome reading room. The eastern lane leads to the bookstall, tea room and courier desk.</p>{back}</>;
}
