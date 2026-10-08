import {useEffect,useRef,useState} from 'react';
import {useDispatch,useSelector} from 'react-redux';
import {IS_DEMO} from '../../services/playMode.js';
import {WORDS} from '../../data/opening/learning.js';
import {ANIMAL_CARE_STUDY} from '../../data/oasis/animalCareCurriculum.js';
import {ANIMAL_CARE_CASES,ANIMAL_CARE_READING,ANIMAL_CARE_TALK_WORDS,freshAnimalCare,animalCareCase,animalCareTurn,animalCareLine,writtenAnimalCareReply,animalCareObjective,animalCareSupply} from '../../data/oasis/animalCare.js';
import {animalCareKeeperAt} from '../../data/oasis/animalCareWork.js';
import {animalCareCommand} from '../../store/slices/oasisJourneySlice.js';
import NativeWord from './NativeWord.jsx';
import DistrictTrial from './DistrictTrial.jsx';
import OpeningSpeech from './OpeningSpeech.jsx';
import ModelledExchange from './ModelledExchange.jsx';
import DemoCheckActions from '../Demo/DemoCheckActions.jsx';
import styles from './OpeningWorld.module.css';

export default function AnimalCareMoment({moment,audio,onClose}){
 const dispatch=useDispatch(),opening=useSelector(s=>s.opening),facts=useSelector(s=>(IS_DEMO?s.demo.opening:s.opening).facts),s=useSelector(s=>s.oasisJourney.animalCare||freshAnimalCare());
 const [view,setView]=useState(moment.trial?'trial':moment.activity),[word,setWord]=useState(null),[note,setNote]=useState(''),[busy,setBusy]=useState(false),[speech,setSpeech]=useState(null),[example,setExample]=useState(null);
 const alive=useRef(true),locked=useRef(false),command=(type,extra={})=>dispatch(animalCareCommand({type,...extra})),taught=ids=>IS_DEMO||ids.every(id=>opening.words[id]?.taughtAt);
 useEffect(()=>{alive.current=true;return()=>{alive.current=false;audio.stop();};},[audio]);
 const play=async(id,done)=>{if(locked.current)return;locked.current=true;setBusy(true);setNote('');try{await audio.play(id);if(alive.current)done?.();}catch(e){if(alive.current)setNote(e.message);}finally{locked.current=false;if(alive.current)setBusy(false);}};
 const back=<><p role="status">{note}</p><button disabled={busy} onClick={onClose}>Back to Animal care</button></>;
 const study=ids=><div className={styles.choices}>{[...new Set(ids)].map(id=><button key={id} disabled={busy} onClick={()=>setWord(id)}>Learn {WORDS[id].en}</button>)}</div>;
 const missing=ids=>study(ids.filter(id=>!opening.words[id]?.taughtAt));
 const skip=(id,answer)=><div data-animal-care-check={id}><DemoCheckActions checkId={`animalCare:${id}`} answer={answer} onContinue={()=>command('skip',{id})} onSkip={()=>command('skip',{id})} /></div>;
 const picture=(asset,alt,w=80,h=48,frames=1)=><div style={{width:w*3,maxWidth:'100%',overflow:'hidden'}}><img className={`${styles.observationPicture} ${styles.provisionPicture}`} style={{width:w*3*frames,height:h*3,maxWidth:frames>1?'none':undefined}} src={`${import.meta.env.BASE_URL}assets/opening/animal-care-${asset}.png`} width={w*3*frames} height={h*3} alt={alt} /></div>;
 const c=animalCareCase(s),spec=animalCareTurn(s),objective=<p>{animalCareObjective(moment.map,s,facts)}</p>,local=ANIMAL_CARE_STUDY[moment.study||moment.map];
 const inspect=()=>s.phase==='observing'&&moment.inspection&&<button data-animal-care-inspect={moment.inspection} aria-pressed={s.inspected.includes(moment.inspection)} onClick={()=>command('inspect',{id:moment.inspection})}>Observe this {moment.inspection.replaceAll('-',' ')}</button>;
 const revisit=id=>s.reports.length>0&&<button data-animal-care-return={id} onClick={()=>{command('return',{id});setNote('Your checked responses are remembered.');}}>Visit this work again</button>;
 if(word)return <NativeWord id={word} scope="animalCare" map={moment.map} audio={audio} onClose={()=>setWord(null)} />;
 if(speech)return <><h2>Practise reporting the observation aloud, if you like</h2><p className={styles.arabic} lang="ar" dir="rtl">{animalCareLine(speech,WORDS).ar}</p><OpeningSpeech id={speech} audio={audio} onDone={()=>setSpeech(null)} /></>;
 if(view==='trial')return <DistrictTrial district="animalCare" audio={audio} onClose={()=>setView('animal-care-plan')} />;
 if(view==='animal-care-study')return <><h2>{local.title}</h2>{study(local.words)}{back}</>;
 if(view==='animal-care-plan')return <><h2>Yahya’s two keeper responses</h2>{objective}{picture(s.reported?'plan-done':s.reports.includes('water')?'plan-water':'plan-open','The supported board remembers the trough and gate checks')}
  {s.phase==='idle'&&<><p>Look at the pasture trough and stable gate, then ask the keepers to respond. Check the changed place before reporting back.</p><button onClick={()=>command('start')}>Help observe the trough and gate</button></>}
  {s.phase==='observing'&&<p>{s.inspected.length} of 6 observations remembered. Visit the trough, pasture sign, water store, stable gate, cow pen and repair bench.</p>}
  {s.phase==='talking'&&(!taught(ANIMAL_CARE_TALK_WORDS)?<><p>Learn these words before reporting the condition, location and needed response.</p>{missing(ANIMAL_CARE_TALK_WORDS)}</>:<ModelledExchange key={`${c.id}:${s.turn}`} state={s} spec={spec} order={c} actor="Yahya" busy={busy} play={play} command={command} lineOf={id=>animalCareLine(id,WORDS)} writtenReply={text=>writtenAnimalCareReply(s,text,WORDS)} onSpeech={setSpeech} onNote={setNote} replyAttribute="data-animal-care-reply" />)}
  {s.phase==='returning'&&<button data-animal-care-report={c.id} onClick={()=>command('report',{id:c.id})}>Report the checked {c.id==='water'?'trough':'gate'} to Yahya</button>}{revisit('keeper')}
  {study(local.words)}{skip('observe','Observe all six supported places.')}{skip('water-plan','Agree on the keeper’s water response.')}{skip('water','Collect one jar, fill the trough, check and report it.')}{skip('gate-plan','Agree on the keeper’s gate response.')}{skip('work','Complete both keeper responses, checks and reports.')}
  <button onClick={()=>setView('trial')}>Try the Animal care word trial</button>{back}</>;
 const job=ANIMAL_CARE_CASES.find(c=>c.id===moment.case);
 const source=view==='animal-care-source'||view==='animal-care-worker'&&moment.map===job?.source;
 if(source){
  const id=job.id,at=animalCareKeeperAt(s,id,'source'),stock=animalCareSupply(s,id),water=id==='water';
  return <><h2>{water?'Ayman’s water store':'Ruqayya’s repair bench'}</h2>{picture(water?'water-store-'+stock:'tool-bench-'+stock,`${stock} ${water?'stored jars':'repair kits'} remain on this work surface`)}
   <p>{stock} {water?'stored jars':'repair kits'} remain. The keeper collects one matching supply after you agree on the response.</p>{inspect()}{objective}
   {s.phase==='dispatch'&&c?.id===id&&(!at?<p>Close this view and leave the doorway clear while the keeper walks to the work surface.</p>:!taught(ANIMAL_CARE_TALK_WORDS)?missing(ANIMAL_CARE_TALK_WORDS):['water-jar','repair-kit'].map(supply=><button key={supply} disabled={busy} data-animal-care-collect={supply} onClick={()=>play(water?'acKeeperWater':'acKeeperRepair',()=>{command('collect',{id,supply});setNote(supply===job.supply?'The keeper carries the supply to the reported place. Follow through the yard.':'This response needs the matching supply. Stored stock is unchanged.');})}>Ask the keeper to collect the {supply==='water-jar'?'water jar':'repair kit'}</button>))}
   {moment.map==='animalfeedstore'&&revisit('store')}{study(local.words)}{back}</>;
 }
 if(view==='animal-care-condition'||view==='animal-care-worker'){
  const id=job.id,water=id==='water',done=s.worked.includes(id),at=animalCareKeeperAt(s,id,'site');
  return <><h2>{water?'The pasture trough':'The stable gate'}</h2>{picture(water?'trough-'+(done?'full':'low'):'gate-'+(done?'repaired':'broken'),water?'Water remains inside the trough rim':'The gate remains closed inside the intact fence',water?80:64,48,water?3:1)}{inspect()}{objective}
   {s.phase==='working'&&c?.id===id&&(!at?<p>Close this view and leave the path clear while the keeper carries the supply here.</p>:!taught(ANIMAL_CARE_TALK_WORDS)?missing(ANIMAL_CARE_TALK_WORDS):<button disabled={busy} data-animal-care-work={id} onClick={()=>play(job.work,()=>command('work',{id,supply:job.supply}))}>Ask the keeper to {water?'fill the trough':'repair the gate'}</button>)}
   {s.phase==='checking'&&c?.id===id&&(view!=='animal-care-condition'?<p>Look at the actual {water?'trough':'gate'} to check the result.</p>:!taught(['ulahiz','maa','hawd','bab','muslah'])?missing(['ulahiz','maa','hawd','bab','muslah']):[job.observation,job.result].map(condition=><button key={condition} disabled={busy} data-animal-care-verify={condition} onClick={()=>play(condition,()=>{command('verify',{id,condition});setNote(condition===job.result?'The changed condition is checked. Report it to Yahya in the yard.':'Look at the changed place again before reporting.');})}>Hear and check: {animalCareLine(condition,WORDS).en}</button>))}
   {revisit(water?'pasture':'stable')}{study(local.words)}{back}</>;
 }
 if(view==='animal-care-observe')return <><h2>{moment.inspection==='cow-pen'?'The cow’s fenced space':'The pasture sign'}</h2><p>{moment.inspection==='cow-pen'?'The cow remains behind the intact fence while the gate latch is repaired.':'The sign names the pasture, a place where the sheep stay.'}</p>{inspect()}{objective}{study(local.words)}{back}</>;
 if(view==='animal-care-personal')return <><h2>Lubna’s care and repair card</h2><p>Keep a care or repair card on the home table. You can change it when you return.</p>{!taught(['riaya','islah'])?missing(['riaya','islah']):['care','repair'].map(id=><button key={id} disabled={busy} aria-pressed={s.personal===id} onClick={()=>play(id==='care'?'acCardCare':'acCardRepair',()=>command('personal',{id}))}>Hear and choose {id}</button>)}{study(local.words)}{back}</>;
 if(view==='animal-care-discover')return <><h2>The pasture’s word-family note</h2><p>A herder is a person; a pasture is a place. The complete care, tending and repair examples show related words. An unfamiliar word still needs its own meaning.</p><button onClick={()=>{command('discover');setNote('The complete-word note is remembered.');}}>{s.discovery?'Read the pasture note again':'Remember the pasture note'}</button>{revisit('pasture')}{study(local.words)}{objective}{back}</>;
 if(view==='animal-care-return')return <><h2>{moment.map==='animalstable'?'Dawud’s stable':'Ayman’s stored supplies'}</h2>{objective}{revisit(moment.returnId)}{study(local.words)}{back}</>;
 return <><h2>Lubna’s complete word-family examples</h2><p>Compare complete person, place, care, action and result examples. Shared roots connect these familiar forms; they do not supply every unfamiliar meaning.</p>
  {!s.reported&&<p>Check and report both keeper responses before studying these four comparisons.</p>}
  {ANIMAL_CARE_READING.map(r=><button key={r.id} disabled={busy||!s.reported} onClick={()=>{setExample(r);setNote('');}}>Study {r.id}{s.readings.includes(r.id)?' again':''}</button>)}
  {example&&<><p>{example.hint}</p>{!taught(example.words)?missing(example.words):<><div className={styles.choices}>{example.models.map((id,i)=><button key={id} disabled={busy} onClick={()=>play(id,()=>command('reading-model',{id:example.id,line:id}))}>Hear complete model {i+1}</button>)}</div>{s.readingModels[example.id]?.length===2&&example.models.map(id=><button key={id} disabled={busy} data-animal-care-reading={id} onClick={()=>{command('reading',{id:example.id,selected:id});setNote(id===example.answer?'This complete example matches the familiar word family.':'Compare the complete person, place, action or result example again.');}}><span lang="ar" dir="rtl">{animalCareLine(id,WORDS).ar}</span><br />{animalCareLine(id,WORDS).en}</button>)}</>}</>}
  <p>{s.readings.length} of 4 supported comparisons studied.</p>{study(local.words)}{skip('reading','Remember all four supported word-family comparisons.')}{back}</>;
}
