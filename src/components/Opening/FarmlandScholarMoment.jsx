import {useEffect,useState} from 'react';
import {useDispatch,useSelector} from 'react-redux';
import {IS_DEMO} from '../../services/playMode.js';
import {FARMLAND_WORLD_WORDS} from '../../data/oasis/farmlandWorldCurriculum.js';
import {WORDS} from '../../data/opening/learning.js';
import {campaignCommand} from '../../store/slices/oasisJourneySlice.js';
import NativeWord from './NativeWord.jsx';
import DistrictTrial from './DistrictTrial.jsx';
import DemoCheckActions from '../Demo/DemoCheckActions.jsx';
import styles from './OpeningWorld.module.css';

export default function FarmlandScholarMoment({moment,audio,onClose}){
 const dispatch=useDispatch(),opening=useSelector(s=>s.opening),facts=useSelector(s=>(IS_DEMO?s.demo.opening:s.opening).facts),campaign=useSelector(s=>s.oasisJourney.campaign);
 const [view,setView]=useState(moment.trial?'trial':'scholar'),[word,setWord]=useState(null);
 const owns=campaign.pages.includes('farmland');
 useEffect(()=>{dispatch(campaignCommand({type:'meet',world:'farmland'}));},[dispatch]);
 const back=<button onClick={onClose}>Back to Farmland</button>;
 if(word)return <NativeWord id={word} scope="campaign" map={moment.map} audio={audio} onClose={()=>setWord(null)} />;
 if(view==='trial')return <DistrictTrial district="farmlandMaster" audio={audio} onClose={()=>setView('scholar')} />;
 if(view==='study')return <><h2>Prepare the Farmland words with Akram</h2><p>Study the words you still need, then use the word book for independent recall. Hearing a model alone does not make a word ready.</p><div className={styles.choices}>{FARMLAND_WORLD_WORDS.filter(id=>IS_DEMO||!opening.words[id]?.taughtAt).map(id=><button key={id} onClick={()=>setWord(id)}>Learn {WORDS[id].en}</button>)}</div><button onClick={()=>setView('scholar')}>Back to Akram</button>{back}</>;
 return <><h2>Akram, Farmland master scholar</h2><p>The six Farmland teachers bring together daily work, water routes, sorting, animal care, workshop orders and the shared harvest. Akram keeps the fourth manuscript page on his seed-library desk.</p><button onClick={()=>setView('trial')}>Try the Farmland scholar challenge</button><button onClick={()=>setView('study')}>Study the remaining Farmland words</button>
 {owns?<><h3>The fourth manuscript page</h3><img className={styles.observationPicture} src={`${import.meta.env.BASE_URL}assets/opening/farm-harvest-folio-page.png`} width="256" height="192" alt="An original Farmland folio rests on the seed-library desk" /><p>Page 4 of 8: the shared work. A plan names the order, each person’s task and where the goods go. Keep what is reserved separate from what is shared. This page stays in your manuscript collection.</p><p>Return to the Farmland people and their work whenever you like.</p></>:<><p>{facts.farmlandMasterPassed?'The folio is open. Akram offers you its page.':'The folio opens after the Farmland scholar challenge.'}</p>{facts.farmlandMasterPassed&&<button onClick={()=>dispatch(campaignCommand({type:'page',world:'farmland'}))}>Collect the Farmland page</button>}<DemoCheckActions checkId="campaign:farmland-page" answer="Collect the fourth page in this separate demo without inventing the six district passes or word evidence." onContinue={()=>dispatch(campaignCommand({type:'page',world:'farmland'}))} onSkip={()=>dispatch(campaignCommand({type:'page',world:'farmland'}))} /></>}{back}</>;
}
