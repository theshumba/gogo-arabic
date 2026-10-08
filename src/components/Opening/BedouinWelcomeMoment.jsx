import {useEffect,useRef,useState} from 'react';
import {useDispatch,useSelector} from 'react-redux';
import {IS_DEMO} from '../../services/playMode.js';
import {WORDS,wordModality} from '../../data/opening/learning.js';
import {BEDOUIN_WELCOME_STUDY} from '../../data/oasis/bedouinWelcomeCurriculum.js';
import {freshBedouinWelcome,bedouinWelcomeConversation,bedouinWelcomeTurn,bedouinWelcomeLine,writtenBedouinWelcomeReply,bedouinWelcomeObjective,BEDOUIN_WELCOME_READING} from '../../data/oasis/bedouinWelcome.js';
import {BEDOUIN_WELCOME_STATIONS as stations} from '../../data/oasis/bedouinWelcomePlaces.js';
import {BEDOUIN_WELCOME_TALK_WORDS,bedouinWelcomeCanWrite} from '../../data/oasis/bedouinWelcomeCommands.js';
import {bedouinWelcomeCommand} from '../../store/slices/oasisJourneySlice.js';
import NativeWord from './NativeWord.jsx';
import DistrictTrial from './DistrictTrial.jsx';
import ModelledExchange from './ModelledExchange.jsx';
import OpeningSpeech from './OpeningSpeech.jsx';
import DemoCheckActions from '../Demo/DemoCheckActions.jsx';
import styles from './OpeningWorld.module.css';

const names={sahmhost:'Sahm',raniaguest:'Rania',muniraguest:'Munira',nahlacustodian:'Nahla',qudamamaker:'Qudama',firyalscribe:'Firyal',suhayrwelcome:'Suhayr'};
const roles={sahmhost:'host',raniaguest:'guest',muniraguest:'guest',nahlacustodian:'custodian',qudamamaker:'maker',firyalscribe:'scribe'};
export default function BedouinWelcomeMoment({moment,audio,onClose}){
 const dispatch=useDispatch(),opening=useSelector(s=>s.opening),facts=useSelector(s=>(IS_DEMO?s.demo.opening:s.opening).facts),s=useSelector(s=>s.oasisJourney.campWelcome||freshBedouinWelcome());
 const [word,setWord]=useState(null),[speech,setSpeech]=useState(null),[trial,setTrial]=useState(Boolean(moment.trial)),[note,setNote]=useState(''),[busy,setBusy]=useState(false);
 const alive=useRef(true),locked=useRef(false),c=bedouinWelcomeConversation(s),spec=bedouinWelcomeTurn(s);
 useEffect(()=>{alive.current=true;return()=>{alive.current=false;audio.stop();};},[audio]);
 const play=async(id,done)=>{if(locked.current)return;locked.current=true;setBusy(true);setNote('');try{await audio.play(id);if(alive.current)done?.();}catch(e){if(alive.current)setNote(e.message);}finally{locked.current=false;if(alive.current)setBusy(false);}};
 const call=(type,extra={})=>dispatch(bedouinWelcomeCommand({type,...extra}));
 // ModelledExchange's generic callbacks become the exact captured conversation/turn context.
 const exchange=(type,extra={})=>{
  const context={id:c.id,turn:s.turn,person:c.person,map:c.map};
  call(type,{...extra,...context,...(type==='model'?{line:extra.id}:type==='replay'?{line:spec.repeat}:{})});
 };
 const taught=ids=>IS_DEMO||ids.every(id=>opening.words[id]?.taughtAt&&opening.words[id].modalities?.[wordModality(opening,id)]?.taughtAt);
 const study=ids=><div className={styles.choices}>{[...new Set(ids)].map(id=><button key={id} disabled={busy} onClick={()=>setWord(id)}>Learn {WORDS[id].en}</button>)}</div>;
 const needed=ids=>{const next=ids.find(id=>!taught([id]));return next&&<><p>Learn the next word, then return to this conversation.</p><button data-camp-next-word={next} disabled={busy} onClick={()=>setWord(next)}>Learn {WORDS[next].en}</button></>;};
 const skip=(id,answer)=><div data-camp-check={id}><DemoCheckActions checkId={`campWelcome:${id}`} answer={answer} onContinue={()=>call('skip',{id})} onSkip={()=>call('skip',{id})} /></div>;
 const back=<><p role="status">{note}</p><button disabled={busy} onClick={onClose}>Back to the Camp</button></>;
 const local=BEDOUIN_WELCOME_STUDY[moment.study||moment.map],isPerson=Object.hasOwn(names,moment.id),role=roles[moment.id];
 const objective=<p>{bedouinWelcomeObjective(moment.map,s,facts)}</p>;
 if(word)return <NativeWord key={word} id={word} scope="campWelcome" map={moment.map} audio={audio} onClose={()=>setWord(null)} />;
 if(speech)return <><h2>Practise this complete reply aloud, if you like</h2><p className={styles.arabic} lang="ar" dir="rtl">{bedouinWelcomeLine(speech,WORDS).ar}</p><OpeningSpeech id={speech} audio={audio} onDone={()=>setSpeech(null)} /></>;
 if(trial)return <DistrictTrial district="campWelcome" audio={audio} onClose={()=>setTrial(false)} />;
 if(c&&c.person===moment.id)return <><h2>A conversation with {names[moment.id]}</h2>{objective}{!taught(BEDOUIN_WELCOME_TALK_WORDS)?needed(BEDOUIN_WELCOME_TALK_WORDS):<ModelledExchange key={`${c.id}:${s.turn}`} state={s} spec={spec} order={c} actor={names[moment.id]} busy={busy} play={play} command={exchange} lineOf={id=>bedouinWelcomeLine(id,WORDS)} writtenReply={text=>writtenBedouinWelcomeReply(s,text,WORDS)} canWrite={bedouinWelcomeCanWrite(opening,s,IS_DEMO)} onSpeech={setSpeech} onNote={setNote} replyAttribute="data-camp-reply" />}{skip(c.id,'Continue this description and agreement for the demo.')}{back}</>;
 const r=BEDOUIN_WELCOME_READING.find(r=>r.id===moment.reading||r.id==='introduction'&&moment.id==='camp-guest-introduction-card');
 if(r)return <><h2>{r.id==='scarves'?'The two green scarves':r.id==='availability'?'Kind and busy':r.id==='agreement'?'The gathering place is ready':'Introducing yourself'}</h2><p>{r.hint}</p>{!s.reported?<>{objective}<p>Report the invited reader’s arrival before comparing this familiar example.</p></>:!taught(r.words)?needed(r.words):<><div className={styles.choices}>{r.models.map((line,i)=><button key={line} disabled={busy} onClick={()=>play(line,()=>call('reading-model',{id:r.id,line}))}>Hear complete model {i+1}</button>)}</div>{s.readingModels[r.id]?.length===2&&r.models.map(line=><button key={line} disabled={busy} data-camp-reading={line} onClick={()=>{call('reading',{id:r.id,selected:line});setNote(line===r.answer?'This complete example matches the description.':'Hear and compare both complete examples again.');}}><span lang="ar" dir="rtl">{bedouinWelcomeLine(line,WORDS).ar}</span><br />{bedouinWelcomeLine(line,WORDS).en}</button>)}<p>{s.readings.length} of 4 familiar comparisons remembered.</p></>}{skip('reading','Remember the four supported welcome comparisons.')}{study(r.words)}{back}</>;
 if(moment.activity==='camp-welcome-study')return <><h2>{local.title}</h2>{objective}{study(local.words)}{back}</>;
 if(moment.activity==='camp-welcome-personal')return <><h2>Your introduction can change</h2><p>Keep one familiar description. Being tired or ready can change when you return.</p>{!taught(['zaair','musafir','mutab','mustaid'])?needed(['zaair','musafir','mutab','mustaid']):[['visitor','cwVisitor'],['traveller','cwTraveller'],['tired','cwTired'],['ready','cwPersonalReady']].map(([id,line])=><button key={id} disabled={busy} aria-pressed={s.personal===id} onClick={()=>play(line,()=>call('personal',{id}))}>Hear and choose {id}</button>)}{back}</>;
 if(moment.activity==='camp-welcome-rest')return <><h2>A quiet place to rest</h2><p>{moment.look||'Rest after the road, then meet the people in their tents.'}</p>{moment.map==='welcomecircle'&&<button disabled={busy} onClick={()=>{call('rest');setNote('Your rest after the road is remembered.');}}>Rest after the road</button>}{objective}{back}</>;
 if(moment.activity==='camp-welcome-discovery')return <><h2>Ask, rather than guess</h2><p>Two scarves can share a colour, and two people can wear blue while doing different work. Ask which person is meant, and ask for the description again.</p>{s.reported&&<button onClick={()=>{call('discover');setNote('The gathering note is remembered.');}}>Remember the gathering note</button>}{objective}{back}</>;
 const expected={'find-guest':stations[s.variant]?.person,'find-helper':'nahlacustodian','find-maker':'qudamamaker'}[s.phase];
 return <><h2>{isPerson?names[moment.id]:moment.activity==='camp-welcome-shade'?'The gathering shade':'The Camp welcome'}</h2>{objective}
  {s.phase==='idle'&&moment.id==='sahmhost'&&<button data-camp-start onClick={()=>call('start',{variant:Math.random()<.5?'rania':'munira'})}>Ask about the visiting reader</button>}
  {expected===moment.id&&<button data-camp-meet={moment.id} onClick={()=>call('meet',{person:moment.id})}>Speak to {names[moment.id]}</button>}
  {s.phase==='find-guest'&&role==='guest'&&expected!==moment.id&&<p>This reader’s scarf has the other length. Return to the description and find the reader it matches.</p>}
  {s.phase==='seated'&&moment.id==='firyalscribe'&&<button data-camp-report onClick={()=>call('report')}>Report that the invited reader has arrived</button>}
  {['maker-walking','shade-work','guest-walking'].includes(s.phase)&&<p>Close this view to let people continue. Keep their passing aisle and the invited reader’s mat clear.</p>}
  {moment.activity==='camp-welcome-shade'&&<p>{s.shadeProgress} of 2 work stages complete.</p>}
  {s.reported&&role&&<button data-camp-return={role} onClick={()=>{call('return',{id:role});setNote('Your welcome is remembered.');}}>Visit {names[moment.id]} again</button>}
  {moment.id==='sahmhost'&&<><button onClick={()=>setTrial(true)}>Try the Camp welcome word trial</button>{skip('host','Remember the visitor’s description.')}{skip('work','Secure the shade and bring the one invited reader to her mat.')}{skip('report','Report the invited reader’s arrival to the scribe.')}</>}
  {moment.id==='firyalscribe'&&skip('report','Report the invited reader’s arrival to the scribe.')}
  {local&&study(local.words)}{back}</>;
}
