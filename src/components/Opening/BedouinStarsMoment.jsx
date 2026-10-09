import {useEffect,useRef,useState} from 'react';
import {useDispatch,useSelector} from 'react-redux';
import {IS_DEMO} from '../../services/playMode.js';
import {WORDS,wordModality} from '../../data/opening/learning.js';
import {BEDOUIN_STARS_STUDY,BEDOUIN_STARS_DISTRICT} from '../../data/oasis/bedouinStarsCurriculum.js';
import {BEDOUIN_STARS_CAST} from '../../data/oasis/bedouinStarsPlaces.js';
import {freshBedouinStars,bedouinStarsConversation,bedouinStarsTurn,bedouinStarsLine,bedouinStarsObjective,bedouinStarsReadings,STARS_RETURNS} from '../../data/oasis/bedouinStars.js';
import {starsCurrentStop} from '../../data/oasis/bedouinStarsWork.js';
import {bedouinStarsCanWrite,writtenBedouinStarsReply} from '../../data/oasis/bedouinStarsCommands.js';
import {bedouinStarsCommand} from '../../store/slices/oasisJourneySlice.js';
import NativeWord from './NativeWord.jsx';
import DistrictTrial from './DistrictTrial.jsx';
import ModelledExchange from './ModelledExchange.jsx';
import OpeningSpeech from './OpeningSpeech.jsx';
import DemoCheckActions from '../Demo/DemoCheckActions.jsx';
import styles from './OpeningWorld.module.css';
const names=Object.fromEntries(BEDOUIN_STARS_CAST.map(([id,name])=>[id,name]));
export default function BedouinStarsMoment({moment,audio,onClose}){
 const dispatch=useDispatch(),opening=useSelector(s=>s.opening),s=useSelector(s=>s.oasisJourney.campStars||freshBedouinStars());
 const facts=useSelector(s=>IS_DEMO?s.demo.opening.facts:s.opening.facts);
 const [route,setRoute]=useState('outward'),[word,setWord]=useState(null),[speech,setSpeech]=useState(null),[trial,setTrial]=useState(Boolean(moment.trial));
 const [note,setNote]=useState(''),[busy,setBusy]=useState(false),alive=useRef(true),locked=useRef(false),c=bedouinStarsConversation(s),spec=bedouinStarsTurn(s);
 useEffect(()=>{alive.current=true;return()=>{alive.current=false;audio.stop();};},[audio]);
 const play=async(id,done)=>{if(locked.current)return;locked.current=true;setBusy(true);setNote('');try{await audio.play(id);if(alive.current)done?.();}catch(e){if(alive.current)setNote(e.message);}finally{locked.current=false;if(alive.current)setBusy(false);}};
 const call=(type,extra={})=>dispatch(bedouinStarsCommand({type,...extra}));
 const exchange=(type,extra={})=>call(type,{...extra,id:c.id,turn:s.turn,revision:s.revision,...(type==='model'?{line:extra.id}:type==='replay'?{line:spec.repeat}:{})});
 const taught=ids=>IS_DEMO||ids.every(id=>opening.words[id]?.taughtAt&&opening.words[id].modalities?.[wordModality(opening,id)]?.taughtAt);
 const study=ids=><div className={styles.choices}>{[...new Set(ids)].map(id=><button key={id} disabled={busy} onClick={()=>setWord(id)}>Learn {WORDS[id].en}</button>)}</div>;
 const needed=ids=>{const next=ids.find(id=>!taught([id]));return next&&<><p>Learn the next word, then return to this conversation.</p><button data-stars-next-word={next} disabled={busy} onClick={()=>setWord(next)}>Learn {WORDS[next].en}</button></>;};
 const skip=(id,answer)=><div data-stars-check={id}><DemoCheckActions checkId={`campStars:${id}`} answer={answer} onContinue={()=>call('skip',{id,route:s.route||route})} onSkip={()=>call('skip',{id,route:s.route||route})} /></div>;
 const back=<><p role="status">{note}</p><button disabled={busy} onClick={onClose}>Back to the ridge story</button></>;
 const local=BEDOUIN_STARS_STUDY[moment.study||moment.map],role=Object.keys(STARS_RETURNS).find(id=>STARS_RETURNS[id]===moment.id),objective=<p>{bedouinStarsObjective(moment.map,s,facts)}</p>;
 if(word)return <NativeWord key={word} id={word} scope="campStars" map={moment.map} audio={audio} onClose={()=>setWord(null)} />;
 if(speech)return <><h2>Practise this complete reply aloud, if you like</h2><p className={styles.arabic} lang="ar" dir="rtl">{bedouinStarsLine(speech,WORDS).ar}</p><OpeningSpeech id={speech} audio={audio} onDone={()=>setSpeech(null)} /></>;
 if(trial)return <DistrictTrial district="campStars" audio={audio} onClose={()=>setTrial(false)} />;
 if(c&&c.person===moment.id)return <><h2>A conversation with {names[moment.id]}</h2>{objective}
  {!taught(BEDOUIN_STARS_DISTRICT.words)?needed(BEDOUIN_STARS_DISTRICT.words):<ModelledExchange key={`${c.id}:${s.revision}:${s.turn}`} state={s} spec={spec} order={c} actor={names[moment.id]} busy={busy} play={play} command={exchange} lineOf={id=>bedouinStarsLine(id,WORDS)} writtenReply={text=>writtenBedouinStarsReply(s,text)} canWrite={bedouinStarsCanWrite(opening,s,IS_DEMO)} onSpeech={setSpeech} onNote={setNote} replyAttribute="data-stars-reply" />}
  {skip(c.id,'Continue this route exchange for the demo.')}{back}</>;
 const r=bedouinStarsReadings(s).find(r=>r.object===moment.id);
 if(s.reported&&r)return <><h2>The remembered {r.id} example</h2><p>{r.hint}</p>
  {!taught(r.words)?needed(r.words):<><div className={styles.choices}>{r.models.map((line,i)=><button key={line} disabled={busy} onClick={()=>play(line,()=>call('reading-model',{id:r.id,line}))}>Hear complete model {i+1}</button>)}</div>
   {s.readingModels[r.id]?.length===2&&r.models.map(line=><button key={line} disabled={busy} data-stars-reading={line} onClick={()=>{call('reading',{id:r.id,selected:line});setNote(line===r.answer?'This complete example matches the saved view and route.':'Hear both examples and compare them with the view again.');}}><span lang="ar" dir="rtl">{bedouinStarsLine(line,WORDS).ar}</span><br />{bedouinStarsLine(line,WORDS).en}</button>)}<p>{s.readings.length} of 4 familiar comparisons remembered.</p></>}
  {skip('reading','Remember the four supported ridge comparisons.')}{study(r.words)}{back}</>;
 if(moment.activity==='camp-stars-study')return <><h2>The ridge words</h2><p>{local.why}</p>{objective}{study(local.words)}{back}</>;
 if(moment.activity==='camp-stars-rest')return <><h2>A place to rest beside the ridge</h2><button onClick={()=>{call('rest');setNote('Your rest beside the route is saved.');}}>Rest on the supported bench</button>{objective}{back}</>;
 const expected={meeting:s.work.phase==='await-plan'?'mahdiguide':null,walking:s.work.phase==='await-observation'?'mahdiguide':null,observed:'lamisobserver','find-chart':'sihamchartkeeper','find-traveller':'nawfaltraveller',returning:s.work.phase==='await-report'?'nafisasurveyor':null}[s.phase];
 return <><h2>{names[moment.id]||'The ridge view'}</h2>{objective}
  {s.phase==='idle'&&moment.id==='nafisasurveyor'&&<><label>First landmark <select aria-label="First landmark" value={route} onChange={e=>setRoute(e.target.value)}><option value="outward">Hill, slope, valley</option><option value="return">Valley, slope, hill</option></select></label><button data-stars-start onClick={()=>call('start',{route})}>Agree the ridge route</button></>}
  {s.phase==='ready-guide'&&moment.id==='nafisasurveyor'&&<button data-stars-guide onClick={()=>call('start-guide')}>Invite Mahdi to the watch ground</button>}
  {expected===moment.id&&<button data-stars-meet={moment.id} onClick={()=>call('meet',{person:moment.id})}>Speak to {names[moment.id]}</button>}
  {['meeting','walking','returning'].includes(s.phase)&&<p>Close this view to let Mahdi continue. Keep his doorways and stopping squares clear.</p>}
  {s.reported&&role&&<button data-stars-return={role} onClick={()=>{call('return',{id:role});setNote('Your help with the ridge route is remembered.');}}>Visit {names[moment.id]} again</button>}
  {s.reported&&moment.id==='stars-traveller-discovery-card'&&<>{!taught(['wadi','manzhar'])?needed(['wadi','manzhar']):<button data-stars-discover onClick={()=>{call('discover');setNote('The traveller’s supported valley view is remembered.');}}>Remember this traveller’s view</button>}</>}
  {s.reported&&moment.id==='lamisobserver'&&<><p>Choose which view your personal card in the chart tent keeps.</p>{!taught(['manzhar','ufuq','qimma'])?needed(['manzhar','ufuq','qimma']):[['horizon','stHorizonView'],['peak','stPeakView']].map(([id,line])=><button key={id} disabled={busy} data-stars-personal={id} aria-pressed={s.personal===id} onClick={()=>play(line,()=>call('personal',{id}))}>Hear and remember the {id}</button>)}</>}
  {moment.id==='stars-chart-personal-card'&&<p>{s.personal==='peak'?'Your card keeps the pictured peak.':s.personal==='horizon'?'Your card keeps the distant horizon.':'Your personal card is ready for a view.'} Visit Lamis in the observation shelter to choose or change it.</p>}
  {moment.id==='nafisasurveyor'&&<><button onClick={()=>setTrial(true)}>Try the Stars word trial</button>{skip('plan','Agree the chosen ridge route.')}{skip('return','Bring Mahdi safely to the report square.')}{skip('report','Remember the checked route report.')}</>}
  {moment.id==='mahdiguide'&&<>{skip('brief','Clarify the first landmark.')}{s.work.index<3&&s.route&&skip('stop-'+starsCurrentStop(s.work),'Describe this stopping bay and continue the route.')}</>}
  {moment.id==='lamisobserver'&&skip('comparison','Compare the saved final observation.')}
  {moment.id==='sihamchartkeeper'&&skip('correction','Correct the final landmark’s direction.')}
  {moment.id==='nawfaltraveller'&&skip('relay','Relay the checked route and let Mahdi return.')}
  {local&&study(local.words)}{back}</>;
}
