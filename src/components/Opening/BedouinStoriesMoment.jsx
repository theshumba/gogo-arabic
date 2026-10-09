import {useEffect,useRef,useState} from 'react';
import {useDispatch,useSelector} from 'react-redux';
import {IS_DEMO} from '../../services/playMode.js';
import {WORDS,wordModality} from '../../data/opening/learning.js';
import {BEDOUIN_STORIES_STUDY,BEDOUIN_STORIES_DISTRICT} from '../../data/oasis/bedouinStoriesCurriculum.js';
import {BEDOUIN_STORIES_CAST} from '../../data/oasis/bedouinStoriesPlaces.js';
import {freshBedouinStories,bedouinStoriesConversation,bedouinStoriesTurn,bedouinStoriesLine,writtenBedouinStoriesReply,bedouinStoriesObjective,bedouinStoriesReadings,STORIES_RETURNS} from '../../data/oasis/bedouinStories.js';
import {bedouinStoriesCanWrite} from '../../data/oasis/bedouinStoriesCommands.js';
import {bedouinStoriesCommand} from '../../store/slices/oasisJourneySlice.js';
import NativeWord from './NativeWord.jsx';
import DistrictTrial from './DistrictTrial.jsx';
import ModelledExchange from './ModelledExchange.jsx';
import OpeningSpeech from './OpeningSpeech.jsx';
import DemoCheckActions from '../Demo/DemoCheckActions.jsx';
import styles from './OpeningWorld.module.css';
const names=Object.fromEntries(BEDOUIN_STORIES_CAST.map(([id,name])=>[id,name]));
export default function BedouinStoriesMoment({moment,audio,onClose}){
 const dispatch=useDispatch(),opening=useSelector(s=>s.opening),s=useSelector(s=>s.oasisJourney.campStories||freshBedouinStories());
 const facts=useSelector(s=>IS_DEMO?s.demo.opening.facts:s.opening.facts);
 const [word,setWord]=useState(null),[speech,setSpeech]=useState(null),[trial,setTrial]=useState(Boolean(moment.trial));
 const [note,setNote]=useState(''),[busy,setBusy]=useState(false),alive=useRef(true),locked=useRef(false);
 const c=bedouinStoriesConversation(s),spec=bedouinStoriesTurn(s);
 useEffect(()=>{alive.current=true;return()=>{alive.current=false;audio.stop();};},[audio]);
 const play=async(id,done)=>{
  if(locked.current)return;locked.current=true;setBusy(true);setNote('');
  try{await audio.play(id);if(alive.current)done?.();}
  catch(e){if(alive.current)setNote(e.message);}
  finally{locked.current=false;if(alive.current)setBusy(false);}
 };
 const call=(type,extra={})=>dispatch(bedouinStoriesCommand({type,...extra}));
 // Retain the actual conversation and turn while its model plays.
 const exchange=(type,extra={})=>call(type,{...extra,id:c.id,turn:s.turn,revision:s.revision,...(type==='model'?{line:extra.id}:type==='replay'?{line:spec.repeat}:{})});
 const taught=ids=>IS_DEMO||ids.every(id=>opening.words[id]?.taughtAt&&opening.words[id].modalities?.[wordModality(opening,id)]?.taughtAt);
 const study=ids=><div className={styles.choices}>{[...new Set(ids)].map(id=><button key={id} disabled={busy} onClick={()=>setWord(id)}>Learn {WORDS[id].en}</button>)}</div>;
 const needed=ids=>{const next=ids.find(id=>!taught([id]));return next&&<><p>Learn the next word, then return to this conversation.</p><button data-stories-next-word={next} disabled={busy} onClick={()=>setWord(next)}>Learn {WORDS[next].en}</button></>;};
 const skip=(id,answer)=><div data-stories-check={id}><DemoCheckActions checkId={`campStories:${id}`} answer={answer} onContinue={()=>call('skip',{id})} onSkip={()=>call('skip',{id})} /></div>;
 const back=<><p role="status">{note}</p><button disabled={busy} onClick={onClose}>Back to the story circle</button></>;
 const local=BEDOUIN_STORIES_STUDY[moment.study||moment.map],role=Object.keys(STORIES_RETURNS).find(id=>STORIES_RETURNS[id]===moment.id);
 const objective=<p>{bedouinStoriesObjective(moment.map,s,facts)}</p>;
 const cloth=s.variant&&<p data-stories-cloth>{s.variant==='stripes'?'Haniya finished blue wool with lines.':'Haniya finished red cotton with squares.'} The witnesses recall the same completed work.</p>;
 if(word)return <NativeWord key={word} id={word} scope="campStories" map={moment.map} audio={audio} onClose={()=>setWord(null)} />;
 if(speech)return <><h2>Practise this complete reply aloud, if you like</h2><p className={styles.arabic} lang="ar" dir="rtl">{bedouinStoriesLine(speech,WORDS).ar}</p><OpeningSpeech id={speech} audio={audio} onDone={()=>setSpeech(null)} /></>;
 if(trial)return <DistrictTrial district="campStories" audio={audio} onClose={()=>setTrial(false)} />;
 if(c&&c.person===moment.id)return <>
  <h2>A conversation with {names[moment.id]}</h2>{cloth}{objective}
  {!taught(BEDOUIN_STORIES_DISTRICT.words)?needed(BEDOUIN_STORIES_DISTRICT.words):<ModelledExchange key={`${c.id}:${s.revision}:${s.turn}`} state={s} spec={spec} order={c} actor={names[moment.id]} busy={busy} play={play} command={exchange} lineOf={id=>bedouinStoriesLine(id,WORDS)} writtenReply={text=>writtenBedouinStoriesReply(s,text,WORDS)} canWrite={bedouinStoriesCanWrite(opening,s,IS_DEMO)} onSpeech={setSpeech} onNote={setNote} replyAttribute="data-stories-reply" />}
  {skip(c.id,'Continue this account and clarification for the demo.')}{back}
 </>;
 const r=bedouinStoriesReadings(s).find(r=>r.object===moment.id);
 if(s.reported&&r)return <>
  <h2>The remembered {r.id} example</h2>{cloth}<p>{r.hint}</p>
  {!taught(r.words)?needed(r.words):<>
   <div className={styles.choices}>{r.models.map((line,i)=><button key={line} disabled={busy} onClick={()=>play(line,()=>call('reading-model',{id:r.id,line}))}>Hear complete model {i+1}</button>)}</div>
   {s.readingModels[r.id]?.length===2&&r.models.map(line=><button key={line} disabled={busy} data-stories-reading={line} onClick={()=>{call('reading',{id:r.id,selected:line});setNote(line===r.answer?'This complete example matches the checked account.':'Hear both complete examples and compare them again.');}}><span lang="ar" dir="rtl">{bedouinStoriesLine(line,WORDS).ar}</span><br />{bedouinStoriesLine(line,WORDS).en}</button>)}
   <p>{s.readings.length} of 4 familiar comparisons remembered.</p>
  </>}
  {moment.id==='stories-overlooked-detail-card'&&<button onClick={()=>{call('discover');setNote('The actual cloth detail is remembered.');}}>Remember this overlooked detail</button>}
  {skip('reading','Remember the four supported account comparisons.')}{study(r.words)}{back}
 </>;
 if(moment.activity==='camp-stories-study')return <><h2>The account words</h2><p>{local.why}</p>{objective}{study(local.words)}{back}</>;
 if(moment.activity==='camp-stories-rest')return <><h2>A place to rest beside the accounts</h2><button onClick={()=>{call('rest');setNote('Your rest beside the remembered work is saved.');}}>Rest on the supported bench</button>{objective}{back}</>;
 const expected={'find-storyteller':'yusrastoryteller','find-witness':'arwawitness','find-recorder':'burhanrecorder',gathering:s.work.phase==='await-comparison'?'burhanrecorder':null,recording:s.work.phase==='return-report'?'husamcirclehost':null}[s.phase];
 return <>
  <h2>{names[moment.id]||'The shared account'}</h2>{cloth}{objective}
  {s.phase==='idle'&&moment.id==='husamcirclehost'&&<button data-stories-start onClick={()=>call('start')}>Ask about the completed cloth work</button>}
  {expected===moment.id&&<button data-stories-meet={moment.id} onClick={()=>call('meet',{person:moment.id})}>Speak to {names[moment.id]}</button>}
  {s.phase==='ready-to-gather'&&moment.id==='husamcirclehost'&&<button data-stories-gather onClick={()=>call('start-accounts')}>Invite both witnesses and Burhan to the circle</button>}
  {s.phase==='recording'&&s.work.phase==='await-check'&&moment.id==='stories-shared-account-card'&&<button data-stories-inspect onClick={()=>call('inspect-record')}>Check the revised shared account</button>}
  {['gathering','recording'].includes(s.phase)&&<p>Close this view to let the witnesses and Burhan continue. Keep their doorways and working squares clear.</p>}
  {s.reported&&role&&<button data-stories-return={role} onClick={()=>{call('return',{id:role});setNote('Your help with the shared account is remembered.');}}>Visit {names[moment.id]} again</button>}
  {moment.id==='safwanpathkeeper'&&s.reported&&<p>Look at the supported detail card beside the path to remember the cloth detail.</p>}
  {moment.id==='nabilareflector'&&s.reported&&<>
   <p>Choose which detail your personal card in the record tent keeps first.</p>
   {!taught(['dhikra','qumash','tasmeem'])?needed(['dhikra','qumash','tasmeem']):[['colour','csRememberColour','colour'],['material','csRememberMaterial','material']].map(([id,line,title])=><button key={id} disabled={busy} data-stories-personal={id} aria-pressed={s.personal===id} onClick={()=>play(line,()=>call('personal',{id}))}>Hear and remember the {title}</button>)}
  </>}
  {moment.id==='stories-personal-account-card'&&<p>{s.personal==='material'?'Your yellow-tabbed card keeps the material first.':'Your blue-tabbed card keeps the colour first.'} Visit Nabila in the quiet tent to change your focus.</p>}
  {moment.id==='husamcirclehost'&&<>
   <button onClick={()=>setTrial(true)}>Try the Stories word trial</button>
   {skip('plan','Recall the completed Weavers cloth.')}{skip('gather','Bring the three account keepers to their meeting squares.')}{skip('work','Finish the corrected shared record.')}{skip('report','Remember the checked account’s report.')}
  </>}
  {moment.id==='burhanrecorder'&&<>{skip('recorder','Agree to bring the two accounts together.')}{skip('comparison','Correct the shared account without changing its owners.')}{skip('work','Finish the corrected shared record.')}</>}
  {moment.id==='yusrastoryteller'&&skip('storyteller','Remember Yusra’s own account.')}
  {moment.id==='arwawitness'&&skip('witness','Remember Arwa’s own account.')}
  {local&&study(local.words)}{back}
 </>;
}
