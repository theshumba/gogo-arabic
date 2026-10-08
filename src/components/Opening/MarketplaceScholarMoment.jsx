import {useEffect,useState} from 'react';
import {useDispatch,useSelector} from 'react-redux';
import {IS_DEMO} from '../../services/playMode.js';
import {MARKET_WORLD_WORDS} from '../../data/oasis/marketWorldCurriculum.js';
import {WORDS} from '../../data/opening/learning.js';
import {campaignCommand} from '../../store/slices/oasisJourneySlice.js';
import NativeWord from './NativeWord.jsx';
import DistrictTrial from './DistrictTrial.jsx';
import DemoCheckActions from '../Demo/DemoCheckActions.jsx';
import styles from './OpeningWorld.module.css';

export default function MarketplaceScholarMoment({moment,audio,onClose}){
 const dispatch=useDispatch(),opening=useSelector(s=>s.opening),facts=useSelector(s=>(IS_DEMO?s.demo.opening:s.opening).facts),campaign=useSelector(s=>s.oasisJourney.campaign);
 const [view,setView]=useState(moment.trial?'trial':'scholar'),[word,setWord]=useState(null);
 const owns=campaign.pages.includes('desert_marketplace');
 useEffect(()=>{if(moment.map==='contractroom')dispatch(campaignCommand({type:'meet',world:'desert_marketplace'}));},[dispatch,moment.map]);
 const back=<button onClick={onClose}>Back to the Marketplace</button>;
 if(word)return <NativeWord id={word} scope="campaign" map={moment.map} audio={audio} onClose={()=>setWord(null)} />;
 if(view==='trial')return <DistrictTrial district="marketMaster" audio={audio} onClose={()=>setView('scholar')} />;
 if(view==='study')return <><h2>Prepare the Marketplace words with Tahir</h2><p>Study the words you still need, then use the word book for independent recall. Hearing a model alone does not make a word ready.</p><div className={styles.choices}>{MARKET_WORLD_WORDS.filter(id=>IS_DEMO||!opening.words[id]?.taughtAt).map(id=><button key={id} onClick={()=>setWord(id)}>Learn {WORDS[id].en}</button>)}</div><button onClick={()=>setView('scholar')}>Back to Tahir</button>{back}</>;
 return <><h2>Tahir, Marketplace master scholar</h2><p>The six Marketplace teachers bring together requests, supplies, repairs, payments, meetings and delivery agreements. Tahir keeps the third manuscript page beside the Council records.</p><button onClick={()=>setView('trial')}>Try the Marketplace scholar challenge</button><button onClick={()=>setView('study')}>Study the remaining Marketplace words</button>
 {owns?<><h3>The third manuscript page</h3><img className={styles.observationPicture} src={`${import.meta.env.BASE_URL}assets/opening/market-scholar-folio-open.png`} width="256" height="192" alt="An original Marketplace folio keeps both delivery agreements beside their confirmations" /><p>Page 3 of 8: the Marketplace agreements. An offer must fit the goods available and the terms both people accepted. This page stays in your manuscript collection.</p></>:<><p>{facts.marketMasterPassed?'The folio is open. Tahir offers you its page.':'The folio opens after the Marketplace scholar challenge.'}</p>{facts.marketMasterPassed&&<button onClick={()=>dispatch(campaignCommand({type:'page',world:'desert_marketplace'}))}>Collect the Marketplace page</button>}<DemoCheckActions checkId="campaign:market-page" answer="Collect the third page in this separate demo without inventing the six district passes or word evidence." onContinue={()=>dispatch(campaignCommand({type:'page',world:'desert_marketplace'}))} onSkip={()=>dispatch(campaignCommand({type:'page',world:'desert_marketplace'}))} /></>}{back}</>;
}
