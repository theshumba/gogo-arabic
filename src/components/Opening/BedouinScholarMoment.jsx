import {useEffect,useState} from 'react';
import {useDispatch,useSelector} from 'react-redux';
import {IS_DEMO} from '../../services/playMode.js';
import {BEDOUIN_WORLD_WORDS} from '../../data/oasis/bedouinWorldCurriculum.js';
import {WORDS} from '../../data/opening/learning.js';
import {campaignCommand} from '../../store/slices/oasisJourneySlice.js';
import NativeWord from './NativeWord.jsx';
import DistrictTrial from './DistrictTrial.jsx';
import DemoCheckActions from '../Demo/DemoCheckActions.jsx';
import styles from './OpeningWorld.module.css';

export default function BedouinScholarMoment({moment,audio,onClose}){
 const dispatch=useDispatch(),opening=useSelector(s=>s.opening),facts=useSelector(s=>(IS_DEMO?s.demo.opening:s.opening).facts),campaign=useSelector(s=>s.oasisJourney.campaign);
 const [view,setView]=useState(moment.trial?'trial':'scholar'),[word,setWord]=useState(null);
 const owns=campaign.pages.includes('bedouin_camp');
 useEffect(()=>{dispatch(campaignCommand({type:'meet',world:'bedouin_camp'}));},[dispatch]);
 const back=<button onClick={onClose}>Back to Camp</button>;
 if(word)return <NativeWord id={word} scope="campaign" map={moment.map} audio={audio} onClose={()=>setWord(null)} />;
 if(view==='trial')return <DistrictTrial district="campMaster" audio={audio} onClose={()=>setView('scholar')} />;
 if(view==='study')return <><h2>Prepare the Camp words with Sufyan</h2><p>Study the words you still need, then use the word book for independent recall. Hearing a model alone does not make a word ready.</p><div className={styles.choices}>{BEDOUIN_WORLD_WORDS.filter(id=>IS_DEMO||!opening.words[id]?.taughtAt).map(id=><button key={id} onClick={()=>setWord(id)}>Learn {WORDS[id].en}</button>)}</div><button onClick={()=>setView('scholar')}>Back to Sufyan</button>{back}</>;
 return <><h2>Sufyan, Camp master scholar</h2><p>The six Camp teachers bring together welcoming a guest, guiding herds, making cloth, checking accounts, comparing a route and agreeing a changed plan. Sufyan keeps the fifth manuscript page on his council-tent desk.</p><button onClick={()=>setView('trial')}>Try the Camp scholar challenge</button><button onClick={()=>setView('study')}>Study the remaining Camp words</button>
 {owns?<><h3>The fifth manuscript page</h3><img className={styles.observationPicture} src={`${import.meta.env.BASE_URL}assets/opening/camp-departure-folio-page.png`} width="256" height="192" alt="An original Camp folio rests on the council-tent desk" /><p>Page 5 of 8: the shared account. Keep who did the work, what changed and what is promised together. A new plan should preserve the earlier account while making its changed time clear. This page stays in your manuscript collection.</p><p>Return to the Camp people and their work whenever you like.</p></>:<><p>{facts.campMasterPassed?'The folio is open. Sufyan offers you its page.':'The folio opens after the Camp scholar challenge.'}</p>{facts.campMasterPassed&&<button onClick={()=>dispatch(campaignCommand({type:'page',world:'bedouin_camp'}))}>Collect the Camp page</button>}<DemoCheckActions checkId="campaign:bedouin-page" answer="Collect the fifth page in this separate demo without inventing the six district passes or word evidence." onContinue={()=>dispatch(campaignCommand({type:'page',world:'bedouin_camp'}))} onSkip={()=>dispatch(campaignCommand({type:'page',world:'bedouin_camp'}))} /></>}{back}</>;
}
