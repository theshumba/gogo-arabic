import {useEffect,useRef,useState} from 'react';
import {useDispatch,useSelector} from 'react-redux';
import {IS_DEMO} from '../../services/playMode.js';
import {WORDS,wordModality} from '../../data/opening/learning.js';
import {NATIVE_TRIALS} from '../../data/oasis/districtTrials.js';
import {MOUNTAIN_SCHOLAR_WORDS,MOUNTAIN_SCHOLAR_WORLD} from '../../data/oasis/mountainScholarCurriculum.js';
import {MOUNTAIN_SCHOLAR_PERSON} from '../../data/oasis/mountainScholarPlaces.js';
import {freshMountainScholar,MOUNTAIN_SCHOLAR_RECAPS,MOUNTAIN_SCHOLAR_PAGE,mountainScholarPrerequisites} from '../../data/oasis/mountainScholar.js';
import {mountainScholarReadiness} from '../../data/oasis/mountainScholarReadiness.js';
import {mountainScholarCommand,startMountainScholarTrial} from '../../data/oasis/mountainScholarActions.js';
import NativeWord from './NativeWord.jsx';
import DistrictTrial from './DistrictTrial.jsx';
import DemoCheckActions from '../Demo/DemoCheckActions.jsx';
import styles from './OpeningWorld.module.css';

export default function MountainScholarMoment({moment,audio,onClose}){
 const dispatch=useDispatch(),normal=useSelector(s=>s.opening),demo=useSelector(s=>s.demo),journey=useSelector(s=>s.oasisJourney),root={opening:normal,oasisJourney:journey},opening=IS_DEMO?{...normal,...demo.opening,profile:demo.profile}:normal;
 const campaign=journey.campaign||{pages:[]},s=journey.mountainScholar||freshMountainScholar(),owns=campaign.pages.includes(MOUNTAIN_SCHOLAR_WORLD),r=MOUNTAIN_SCHOLAR_RECAPS.find(r=>r.object===moment.id);
 const [view,setView]=useState(moment.trial?'trial':'scholar'),[word,setWord]=useState(null),[busy,setBusy]=useState(false),[note,setNote]=useState('');
 const alive=useRef(true),locked=useRef(false),eligible=mountainScholarPrerequisites(root,IS_DEMO);
 useEffect(()=>{if(!r)dispatch(mountainScholarCommand({type:'meet'}));},[dispatch,r]);
 useEffect(()=>{alive.current=true;return()=>{alive.current=false;audio.stop();};},[audio]);
 const call=(type,extra={})=>dispatch(mountainScholarCommand({type,...extra}));
 const studyLabel=id=>`Learn ${WORDS[id].en}${id==='miad'?', a time set for the meeting':id==='jadwal'?', several stops and times':''}`;
 const play=async()=>{if(locked.current)return;locked.current=true;setBusy(true);setNote('');try{await audio.play(r.line);if(alive.current)call('recap-model',{id:r.id,line:r.line});}catch(e){if(alive.current)setNote(e.message);}finally{locked.current=false;if(alive.current)setBusy(false);}};
 const back=<><p role="status">{note}</p><button disabled={busy} onClick={onClose}>Back to Mountain</button></>;
 if(word)return <NativeWord key={word} id={word} scope="campaign" map={moment.map} audio={audio} onClose={()=>setWord(null)} />;
 if(view==='trial'&&NATIVE_TRIALS.mountainMaster)return <DistrictTrial district="mountainMaster" eligible={mountainScholarReadiness(root).ready} startTrialAction={startMountainScholarTrial} audio={audio} onClose={()=>setView('scholar')} />;
 if(view==='trial')return <><h2>Adila’s Mountain scholar challenge</h2><p>Adila’s challenge is not available here yet.</p><button onClick={()=>setView('scholar')}>Return to Adila</button>{back}</>;
 if(r){
  const taught=IS_DEMO||r.words.every(id=>opening.words[id]?.taughtAt&&opening.words[id].modalities?.[wordModality(opening,id)]?.taughtAt);
  return <><h2>{r.title}</h2><p>{r.account}</p><p>This regional account is optional. Remembering it does not change word strength or spoken assessment.</p>
   {taught?<><button disabled={busy||!eligible||!s.met} onClick={play}>Hear the familiar complete model</button>{s.models.includes(r.id)&&<><p className={styles.arabic} lang="ar" dir="rtl">{r.model.ar}</p><p>{r.model.en}</p><button disabled={busy||s.readings.includes(r.id)} onClick={()=>call('recap',{id:r.id})}>{s.readings.includes(r.id)?'This account is remembered':'Remember this account'}</button></>}</>:<><p>Prepare the familiar words, then return to this account.</p>{r.words.filter(id=>!opening.words[id]?.modalities?.[wordModality(opening,id)]?.taughtAt).map(id=><button key={id} data-mountain-scholar-study-word={id} onClick={()=>setWord(id)}>{studyLabel(id)}</button>)}</>}
   <DemoCheckActions checkId={`mountainScholar:recap:${r.id}`} answer={r.account} onContinue={()=>{call('recap-model',{id:r.id,line:r.line});call('recap',{id:r.id});}} onSkip={()=>{call('recap-model',{id:r.id,line:r.line});call('recap',{id:r.id});}} />{back}</>;
 }
 if(view==='study'){
  const missing=MOUNTAIN_SCHOLAR_WORDS.filter(id=>!normal.words[id]?.taughtAt||!normal.words[id]?.modalities?.[wordModality(normal,id)]?.taughtAt);
  return <><h2>Prepare the Mountain words with Adila</h2><p>Study the words you still need, then use the word book for independent recall. Hearing a model alone does not make a word ready.</p><div className={styles.choices}>{(IS_DEMO?MOUNTAIN_SCHOLAR_WORDS:missing).map(id=><button key={id} data-mountain-scholar-study-word={id} onClick={()=>setWord(id)}>{studyLabel(id)}</button>)}</div>{!missing.length&&!IS_DEMO&&<p>All regional words are taught. Continue independent recall in the word book.</p>}<button onClick={()=>setView('scholar')}>Back to Adila</button>{back}</>;
 }
 return <><h2>Adila, Mountain master scholar</h2><p>The six Mountain districts kept each person’s needs, actual work, old account, correction and future promise connected. Adila keeps the sixth manuscript page on her supported desk.</p>
  {!eligible&&<p>Pass all six Mountain district trials and keep all five earlier manuscript pages before this challenge.</p>}
  <button disabled={!eligible} onClick={()=>setView('trial')}>Try the Mountain scholar challenge</button><button onClick={()=>setView('study')}>Study the remaining Mountain words</button>
  {owns?<><h3>{MOUNTAIN_SCHOLAR_PAGE.title}</h3><img className={styles.observationPicture} src={`${import.meta.env.BASE_URL}assets/opening/mountain-scholar-folio-open.png`} width="256" height="192" alt="An original Mountain folio keeps six checked accounts on Adila’s supported desk" /><p>{MOUNTAIN_SCHOLAR_PAGE.heading}</p><p>{MOUNTAIN_SCHOLAR_PAGE.text}</p><p>Return to the six Mountain districts and their optional accounts whenever you like.</p></>:<><p>{opening.facts.mountainMasterPassed?'Adila offers the checked plan from her folio.':'The sixth page stays in the folio until the Mountain scholar challenge is passed.'}</p>{eligible&&opening.facts.mountainMasterPassed&&<button onClick={()=>call('page')}>Collect the Mountain page</button>}<DemoCheckActions checkId="campaign:mountain-page" answer="Collect the sixth page in this separate demo without inventing normal district passes or word evidence." onContinue={()=>call('page')} onSkip={()=>call('page')} /></>}
  {s.met&&moment.id===MOUNTAIN_SCHOLAR_PERSON&&<button onClick={()=>call('return')}>{s.returned?'Adila remembers your return':'Visit Adila again'}</button>}{back}</>;
}
