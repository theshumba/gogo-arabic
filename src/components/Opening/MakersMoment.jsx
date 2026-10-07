import {useEffect,useRef,useState} from 'react';
import {useDispatch,useSelector} from 'react-redux';
import {IS_DEMO} from '../../services/playMode.js';
import {WORDS} from '../../data/opening/learning.js';
import {MAKERS_STUDY} from '../../data/oasis/makersCurriculum.js';
import {MAKER_JOBS,MAKER_READING,freshMakers,makerOrder,makerTurn,makerLine,writtenMakerReply,makersObjective} from '../../data/oasis/makers.js';
import {makerCommand} from '../../store/slices/oasisJourneySlice.js';
import NativeWord from './NativeWord.jsx';
import DistrictTrial from './DistrictTrial.jsx';
import OpeningSpeech from './OpeningSpeech.jsx';
import ModelledExchange from './ModelledExchange.jsx';
import DemoCheckActions from '../Demo/DemoCheckActions.jsx';
import styles from './OpeningWorld.module.css';
export default function MakersMoment({moment,audio,onClose}){
 const dispatch=useDispatch(),opening=useSelector(s=>s.opening),facts=useSelector(s=>(IS_DEMO?s.demo.opening:s.opening).facts),s=useSelector(s=>s.oasisJourney.makers||freshMakers());
 const [view,setView]=useState(moment.trial?'trial':moment.activity),[word,setWord]=useState(null),[note,setNote]=useState(''),[busy,setBusy]=useState(false),[speech,setSpeech]=useState(null),[example,setExample]=useState(null),[part,setPart]=useState(null),[material,setMaterial]=useState(null),[supplies,setSupplies]=useState(null);
 const alive=useRef(true),locked=useRef(false),command=(type,extra={})=>dispatch(makerCommand({type,...extra})),taught=ids=>IS_DEMO||ids.every(id=>opening.words[id]?.taughtAt);
 useEffect(()=>{alive.current=true;return()=>{alive.current=false;audio.stop();};},[audio]);
 const play=async(id,done)=>{if(locked.current)return;locked.current=true;setBusy(true);setNote('');try{await audio.play(id);if(alive.current)done?.();}catch(e){if(alive.current)setNote(e.message);}finally{locked.current=false;if(alive.current)setBusy(false);}};
 const back=<><p role="status">{note}</p><button disabled={busy} onClick={onClose}>Back to Craft Streets</button></>;
 const study=ids=><div className={styles.choices}>{[...new Set(ids)].map(id=><button key={id} disabled={busy} onClick={()=>setWord(id)}>Learn {WORDS[id].en}</button>)}</div>;
 const skip=(id,answer)=><div data-makers-check={id}><DemoCheckActions checkId={`makers:${id}`} answer={answer} onContinue={()=>command('skip',{id})} onSkip={()=>command('skip',{id})} /></div>;
 const picture=(asset,alt)=><img className={`${styles.observationPicture} ${styles.provisionPicture}`} src={`${import.meta.env.BASE_URL}assets/opening/makers-${asset}.png`} width="240" height="144" alt={alt} />;
 const objective=makersObjective(moment.map,s,facts);
 if(word)return <NativeWord id={word} scope="makers" map={moment.map} audio={audio} onClose={()=>setWord(null)} />;
 if(speech)return <><h2>Practise the repair request aloud, if you like</h2><p className={styles.arabic} lang="ar" dir="rtl">{makerLine(speech,WORDS).ar}</p><OpeningSpeech id={speech} audio={audio} onDone={()=>setSpeech(null)} /></>;
 if(view==='trial')return <DistrictTrial district="makers" audio={audio} onClose={()=>setView('makers-plan')} />;
 if(view==='makers-study'){const set=MAKERS_STUDY[moment.study||moment.map];return <><h2>{set.title}</h2>{study(set.words)}{back}</>;}
 if(view==='makers-work'){
  const a=MAKER_JOBS.find(a=>a.id===(moment.job||MAKER_JOBS.find(a=>a.map===moment.map)?.id)),j=s.jobs[a.id];
  const defect={pottery:'The practice jar has a cracked, broken handle.',metal:'The wooden practice box has a broken nail at its fitting.',textiles:'The practice cloth has a hole.'}[a.id];
  const extraParts=MAKER_JOBS.map(a=>a.part),extraMaterials=MAKER_JOBS.map(a=>a.material);
  return <><h2>{a.actor}’s repair bench</h2>{picture(a.id+'-'+(j.phase==='done'?'done':'broken'),j.phase==='done'?'The repaired practice piece and its supported supplies':defect)}<p>{j.phase==='done'?'The agreed repair is finished and remembered.':defect}</p>
  {s.phase==='idle'&&<p>Meet Nabil beside the repair queue first.</p>}
  {['inspecting','talking'].includes(s.phase)&&<button onClick={()=>{command('inspect',{id:a.id});setNote('The defect and supported supplies are remembered.');}}>{s.inspected.includes(a.id)?'Inspect this defect again':'Inspect and remember this defect'}</button>}
  {s.phase==='working'&&j.phase==='idle'&&(!taught([...a.words,...extraParts,...extraMaterials,'mitraqa','ibra','khayt'])?study([...a.words,...extraParts,...extraMaterials,'mitraqa','ibra','khayt'].filter(id=>!opening.words[id]?.taughtAt)):<>
   <p>The agreed request needs {WORDS[a.part].en} made from {WORDS[a.material].en}, with {a.supplies.map(id=>WORDS[id].en).join(' and ')} at the bench. Choose the matching supplies.</p>
   <fieldset><legend>Piece</legend>{extraParts.map(id=><button key={id} aria-pressed={part===id} data-makers-part={id} onClick={()=>setPart(id)}><span lang="ar" dir="rtl">{WORDS[id].ar}</span><br />{WORDS[id].en}</button>)}</fieldset>
   <fieldset><legend>Material</legend>{extraMaterials.map(id=><button key={id} aria-pressed={material===id} data-makers-material={id} onClick={()=>setMaterial(id)}><span lang="ar" dir="rtl">{WORDS[id].ar}</span><br />{WORDS[id].en}</button>)}</fieldset>
   <fieldset><legend>Bench supplies</legend>{MAKER_JOBS.map(job=><button key={job.id} aria-pressed={supplies===job.id} data-makers-supplies={job.id} onClick={()=>setSupplies(job.id)}>{job.supplies.map(id=>WORDS[id].en).join(' and ')}</button>)}</fieldset>
   <button disabled={!part||!material||!supplies} data-makers-work={a.id} onClick={()=>{const bundle=MAKER_JOBS.find(j=>j.id===supplies).supplies;command('work',{id:a.id,part,material,supplies:bundle});setNote(part===a.part&&material===a.material&&supplies===a.id?'The maker starts the agreed repair. Return to the street to let work continue.':'Those supplies do not match the agreed repair. Compare the piece, material and bench supplies again.');}}>Confirm these supplies</button>
  </>)}
  {j.phase==='working'&&<p>The maker is working with the agreed supplies. Work pauses while you read. Return to the street and explore, then visit the bench again.</p>}
  {s.phase==='reported'&&<button onClick={()=>{command('return',{id:a.id});setNote(`${a.actor} remembers the part and material you specified.`);}}>Visit this maker again</button>}
  {skip('inspect','Inspect all three defects before specifying the repair requests.')}{skip('work','Finish all three agreed story repairs once in this separate demo.')}{back}</>;
 }
 if(view==='makers-discover')return <><h2>The repair queue note</h2><p>A piece and a material answer different questions. Naming the defect begins the request; naming the part and material makes it clear enough for the maker to act.</p><button onClick={()=>{command('discover');setNote('The repair note is remembered.');}}>{s.discovery?'Read the note again':'Remember the repair note'}</button>{back}</>;
 if(view==='makers-personal')return <><h2>Rima’s material samples</h2><p>Choose a clay or cloth sample for your own small worktable. You can change it on a later visit.</p>{['tin','qumash'].map(id=><section key={id}><h3>{WORDS[id].en}</h3>{!taught([id,'madda','qita'])?study([id,'madda','qita']):<button disabled={busy} aria-pressed={s.personal===id} onClick={()=>play(id==='tin'?'mClay':'mCloth',()=>command('personal',{id}))}>Hear and choose {WORDS[id].en}</button>}</section>)}{back}</>;
 if(view==='makers-reading')return <><h2>Lutfi’s question and request cards</h2><p>Compare complete examples beside their meanings. These supported cards remain available on return.</p>{MAKER_READING.map(r=><button key={r.id} disabled={busy} onClick={()=>{setExample(r);setNote('');}}>Study {r.id}{s.readings.includes(r.id)?' again':''}</button>)}{example&&<><p>{example.hint}</p>{!taught(example.words)?study(example.words):<><div className={styles.choices}>{example.models.map((id,i)=><button key={id} disabled={busy} onClick={()=>play(id,()=>command('reading-model',{id:example.id,line:id}))}>Hear card model {i+1}</button>)}</div>{s.readingModels[example.id]?.length===2&&example.models.map(id=><button key={id} disabled={busy} data-makers-reading={id} onClick={()=>{command('reading',{id:example.id,selected:id});setNote(id===example.answer?'This supported example is remembered.':'Compare the complete example and its meaning again.');}}><span lang="ar" dir="rtl">{makerLine(id,WORDS).ar}</span><br />{makerLine(id,WORDS).en}</button>)}</>}</>}<p>{s.readings.length} of 4 supported examples studied.</p>{skip('reading','Remember the four supported question and request examples in this separate demo.')}{back}</>;
 const a=makerOrder(s),spec=makerTurn(s);
 return <><h2>Nabil’s repair queue</h2><p>{objective}</p>{picture(['ready','reported'].includes(s.phase)?'queue-done':s.confirmed.length===3?'queue-agreed':'queue-broken','Three illustrated repair cards on the supported queue bench')}
 {s.phase==='idle'&&<><p>Three practice pieces need attention: a pottery handle, a box fitting and a cloth patch. Inspect each defect, then help Nabil specify the part and material before the makers work.</p><button onClick={()=>command('start')}>Help with the repair queue</button></>}
 {s.phase==='talking'&&a&&spec&&(!taught(a.words)?<><p>Learn these words before specifying the repair.</p>{study(a.words.filter(id=>!opening.words[id]?.taughtAt))}</>:<><p>Repair {s.confirmed.length+1}: {WORDS[a.part].en} of {WORDS[a.material].en} for {a.actor}’s practice piece.</p><ModelledExchange key={a.id} state={s} spec={spec} order={a} actor="Nabil" busy={busy} play={play} command={command} lineOf={id=>makerLine(id,WORDS)} writtenReply={text=>writtenMakerReply(s,text,WORDS)} onSpeech={setSpeech} onNote={setNote} replyAttribute="data-makers-reply" /></>)}
 {s.phase==='ready'&&<button onClick={()=>command('report')}>Confirm the three finished repairs</button>}{s.phase==='reported'&&<button onClick={()=>{command('return',{id:'court'});setNote('Nabil remembers all three repair requests and finished pieces.');}}>Visit the repair queue again</button>}
 <p>{s.confirmed.length} of 3 repairs specified. {Object.values(s.jobs).filter(j=>j.phase==='done').length} finished.</p>{skip('talk','Specify all three repairs, ready to choose their supplies at the benches.')}<button onClick={()=>setView('trial')}>Try the Craft Streets word trial</button>{back}</>;
}
