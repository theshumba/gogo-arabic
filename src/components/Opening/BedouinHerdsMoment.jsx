import {useEffect,useRef,useState} from 'react';
import {useDispatch,useSelector} from 'react-redux';
import {IS_DEMO} from '../../services/playMode.js';
import {WORDS,wordModality} from '../../data/opening/learning.js';
import {BEDOUIN_HERDS_STUDY,BEDOUIN_HERDS_DISTRICT} from '../../data/oasis/bedouinHerdsCurriculum.js';
import {BEDOUIN_HERDS_CAST} from '../../data/oasis/bedouinHerdsPlaces.js';
import {freshBedouinHerds,bedouinHerdsConversation,bedouinHerdsTurn,bedouinHerdsLine,writtenBedouinHerdsReply,bedouinHerdsObjective,bedouinHerdsReadings,HERDS_RETURNS} from '../../data/oasis/bedouinHerds.js';
import {bedouinHerdsCanWrite} from '../../data/oasis/bedouinHerdsCommands.js';
import {bedouinHerdsCommand} from '../../store/slices/oasisJourneySlice.js';
import NativeWord from './NativeWord.jsx';
import DistrictTrial from './DistrictTrial.jsx';
import ModelledExchange from './ModelledExchange.jsx';
import OpeningSpeech from './OpeningSpeech.jsx';
import DemoCheckActions from '../Demo/DemoCheckActions.jsx';
import styles from './OpeningWorld.module.css';

const names=Object.fromEntries(BEDOUIN_HERDS_CAST.map(([id,name])=>[id,name]));
export default function BedouinHerdsMoment({moment,audio,onClose}){
 const dispatch=useDispatch(),opening=useSelector(s=>s.opening),facts=useSelector(s=>(IS_DEMO?s.demo.opening:s.opening).facts),s=useSelector(s=>s.oasisJourney.campHerds||freshBedouinHerds());
 const [word,setWord]=useState(null),[speech,setSpeech]=useState(null),[trial,setTrial]=useState(Boolean(moment.trial)),[note,setNote]=useState(''),[busy,setBusy]=useState(false);
 const alive=useRef(true),locked=useRef(false),c=bedouinHerdsConversation(s),spec=bedouinHerdsTurn(s);
 useEffect(()=>{alive.current=true;return()=>{alive.current=false;audio.stop();};},[audio]);
 const play=async(id,done)=>{if(locked.current)return;locked.current=true;setBusy(true);setNote('');try{await audio.play(id);if(alive.current)done?.();}catch(e){if(alive.current)setNote(e.message);}finally{locked.current=false;if(alive.current)setBusy(false);}};
 const call=(type,extra={})=>dispatch(bedouinHerdsCommand({type,...extra}));
 const exchange=(type,extra={})=>call(type,{...extra,id:c.id,turn:s.turn,...(type==='model'?{line:extra.id}:type==='replay'?{line:spec.repeat}:{})});
 const taught=ids=>IS_DEMO||ids.every(id=>opening.words[id]?.taughtAt&&opening.words[id].modalities?.[wordModality(opening,id)]?.taughtAt);
 const study=ids=><div className={styles.choices}>{[...new Set(ids)].map(id=><button key={id} disabled={busy} onClick={()=>setWord(id)}>Learn {WORDS[id].en}</button>)}</div>;
 const needed=ids=>{const next=ids.find(id=>!taught([id]));return next&&<><p>Learn the next word, then return to this conversation.</p><button data-herds-next-word={next} disabled={busy} onClick={()=>setWord(next)}>Learn {WORDS[next].en}</button></>;};
 const skip=(id,answer)=><div data-herds-check={id}><DemoCheckActions checkId={`campHerds:${id}`} answer={answer} onContinue={()=>call('skip',{id})} onSkip={()=>call('skip',{id})} /></div>;
 const back=<><p role="status">{note}</p><button disabled={busy} onClick={onClose}>Back to the herd route</button></>;
 const local=BEDOUIN_HERDS_STUDY[moment.study||moment.map],role=Object.keys(HERDS_RETURNS).find(id=>HERDS_RETURNS[id]===moment.id);
 const objective=<p>{bedouinHerdsObjective(moment.map,s,facts)}</p>;
 if(word)return <NativeWord key={word} id={word} scope="campHerds" map={moment.map} audio={audio} onClose={()=>setWord(null)} />;
 if(speech)return <><h2>Practise this complete reply aloud, if you like</h2><p className={styles.arabic} lang="ar" dir="rtl">{bedouinHerdsLine(speech,WORDS).ar}</p><OpeningSpeech id={speech} audio={audio} onDone={()=>setSpeech(null)} /></>;
 if(trial)return <DistrictTrial district="campHerds" audio={audio} onClose={()=>setTrial(false)} />;
 if(c&&c.person===moment.id)return <><h2>A conversation with {names[moment.id]}</h2>{objective}{!taught(BEDOUIN_HERDS_DISTRICT.words)?needed(BEDOUIN_HERDS_DISTRICT.words):<ModelledExchange key={`${c.id}:${s.turn}`} state={s} spec={spec} order={c} actor={names[moment.id]} busy={busy} play={play} command={exchange} lineOf={id=>bedouinHerdsLine(id,WORDS)} writtenReply={text=>writtenBedouinHerdsReply(s,text,WORDS)} canWrite={bedouinHerdsCanWrite(opening,s,IS_DEMO)} onSpeech={setSpeech} onNote={setNote} replyAttribute="data-herds-reply" />}{skip(c.id,'Continue this description and agreement for the demo.')}{back}</>;
 const readingId=moment.id==='herds-request-record'?'comparison':moment.id==='herds-keeper-confirm'?'shapes':moment.herdMember&&moment.map==='grazingroute'&&moment.group!==s.variant?'position':moment.herdMember&&moment.map==='waterstop'&&moment.group===s.variant?'water':null;
 const r=bedouinHerdsReadings(s).find(r=>r.id===readingId);
 if(s.reported&&r)return <><h2>{r.id==='shapes'?'The two green marks':r.id==='position'?'The group still at home':r.id==='comparison'?'Similar colour, different shape':'The group at the water'}</h2><p>{r.hint}</p>{!taught(r.words)?needed(r.words):<><div className={styles.choices}>{r.models.map((line,i)=><button key={line} disabled={busy} onClick={()=>play(line,()=>call('reading-model',{id:r.id,line}))}>Hear complete model {i+1}</button>)}</div>{s.readingModels[r.id]?.length===2&&r.models.map(line=><button key={line} disabled={busy} data-herds-reading={line} onClick={()=>{call('reading',{id:r.id,selected:line});setNote(line===r.answer?'This complete example matches the group’s description.':'Hear both complete examples and compare them again.');}}><span lang="ar" dir="rtl">{bedouinHerdsLine(line,WORDS).ar}</span><br />{bedouinHerdsLine(line,WORDS).en}</button>)}<p>{s.readings.length} of 4 familiar comparisons remembered.</p></>}{skip('reading','Remember the four supported herd comparisons.')}{study(r.words)}{back}</>;
 if(moment.activity==='camp-herds-study')return <><h2>The herd words</h2><p>{local.why}</p>{objective}{study(local.words)}{back}</>;
 if(moment.activity==='camp-herds-rest')return <><h2>A shaded place to rest</h2><button onClick={()=>{call('rest');setNote('Your rest in the tent is remembered.');}}>Rest in the tent</button>{objective}{back}</>;
 if(moment.activity==='camp-herds-discover')return <><h2>A mark needs a description</h2><p>The same green colour can belong to different groups. Compare the shape and ask where the group is standing.</p>{s.reported&&<button onClick={()=>{call('discover');setNote('The keeper’s note is remembered.');}}>Remember the keeper’s note</button>}{objective}{back}</>;
 const expected={'find-scribe':'burhanroutescribe','find-supply':'anisfeedkeeper','find-herder':'sahlaherder','find-report':'suadwaterkeeper'}[s.phase];
 return <><h2>{names[moment.id]||'The marked herd route'}</h2>{objective}
  {s.phase==='idle'&&moment.id==='rafiherdkeeper'&&<button data-herds-start onClick={()=>call('start',{variant:Math.random()<.5?'tree':'rock'})}>Ask which group needs the water stop</button>}
  {expected===moment.id&&<button data-herds-meet={moment.id} onClick={()=>call('meet',{person:moment.id})}>Speak to {names[moment.id]}</button>}
  {s.phase==='inspect-herd'&&moment.herdMember&&moment.map==='waterstop'&&moment.group===s.variant&&<button data-herds-inspect={moment.id} onClick={()=>call('inspect',{member:moment.id})}>Inspect the arrived group</button>}
  {['fetch-feed','feed-return','escort','water-work'].includes(s.phase)&&<p>Close this view to let Sahla continue. Keep her doorway and the camel lanes clear.</p>}
  {s.reported&&role&&<button data-herds-return={role} onClick={()=>{call('return',{id:role});setNote('Your help with the described group is remembered.');}}>Visit {names[moment.id]} again</button>}
  {moment.id==='madihahost'&&<><p>Keep a familiar reply for your return.</p>{!taught(['atbau','raai','zill'])?needed(['atbau','raai','zill']):[['follow','chFollowHerder','following the herder'],['shade','chNeedShade','needing shade']].map(([id,line,title])=><button key={id} disabled={busy} aria-pressed={s.personal===id} onClick={()=>play(line,()=>call('personal',{id}))}>Hear and choose {title}</button>)}</>}
  {moment.id==='rafiherdkeeper'&&<><button onClick={()=>setTrial(true)}>Try the Herds word trial</button>{skip('gate','Remember the chosen group’s description.')}{skip('work','Bring the one described group to its marked water bay.')}{skip('report','Remember the arrived group’s report.')}</>}
  {moment.id==='sahlaherder'&&skip('work','Bring the one described group to its marked water bay.')}
  {moment.id==='suadwaterkeeper'&&skip('report','Remember the arrived group’s report.')}
  {local&&study(local.words)}{back}</>;
}
