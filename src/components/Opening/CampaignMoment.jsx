import LibraryEntranceMoment from './LibraryEntranceMoment.jsx';
import { useEffect,useState } from 'react';
import { useDispatch,useSelector } from 'react-redux';
import { IS_DEMO } from '../../services/playMode.js';
import { CAMPAIGN_WORLDS,OASIS_MASTER_WORDS,freshCampaignJourney } from '../../data/oasis/campaignJourney.js';
import { WORDS } from '../../data/opening/learning.js';
import { campaignCommand } from '../../store/slices/oasisJourneySlice.js';
import NativeWord from './NativeWord.jsx';
import DistrictTrial from './DistrictTrial.jsx';
import DemoCheckActions from '../Demo/DemoCheckActions.jsx';
import styles from './OpeningWorld.module.css';

export default function CampaignMoment({moment,audio,onClose}){
  const dispatch=useDispatch(),opening=useSelector(s=>IS_DEMO?s.demo.opening:s.opening),normal=useSelector(s=>s.opening),campaign=useSelector(s=>s.oasisJourney.campaign||freshCampaignJourney());
  const [view,setView]=useState(moment.trial?'trial':moment.activity),[word,setWord]=useState(null);
  const owns=campaign.pages.includes('oasis_village'),arrived=campaign.arrivals.includes('ancient_library');
  useEffect(()=>{if(moment.map==='libraryborder')dispatch(campaignCommand({type:'meet',world:'oasis_village'}));},[dispatch,moment.map]);
  const back=<button onClick={onClose}>Back to the world</button>;
  if(word||view==='campaign-word')return <NativeWord id={word||moment.word} map={moment.map} audio={audio} scope="campaign" onClose={()=>word?setWord(null):onClose()} />;
  if(view==='library-register')return <LibraryEntranceMoment moment={{...moment,activity:'library-register'}} audio={audio} onClose={onClose} />;
  if(view==='trial')return <DistrictTrial district="oasisMaster" audio={audio} onClose={()=>setView('campaign-master')} />;
  if(view==='study')return <><h2>Words to prepare with Nabil</h2><p>Study the remaining words, then use the word book for independent recall. Hearing a model alone does not make a word ready.</p><div className={styles.choices}>{OASIS_MASTER_WORDS.filter(id=>IS_DEMO||!normal.words[id]?.taughtAt).map(id=><button key={id} onClick={()=>setWord(id)}>{WORDS[id].en}</button>)}</div><button onClick={()=>setView('campaign-master')}>Back to Nabil</button>{back}</>;
  if(view==='campaign-worlds')return <><h2>The eight-page journey</h2><p>{campaign.pages.length} of 8 manuscript pages collected{IS_DEMO?' in this demo':''}.</p><ol>{CAMPAIGN_WORLDS.map(world=><li key={world.id}>{world.name}: {campaign.pages.includes(world.id)?'page collected':world.id==='oasis_village'?'meet Nabil after the six district trials':world.id==='ancient_library'?'meet Ilyas in the Archives after the six Library trials':world.id==='desert_marketplace'?'Caravan Market arrival is connected; its remaining districts and scholar are being built':'native world still being built'}</li>)}</ol>{owns&&<button onClick={()=>setView('campaign-folio')}>Read the Oasis page</button>}{campaign.pages.includes('ancient_library')&&<button onClick={()=>setView('library-page')}>Read the Library page</button>}{back}</>;
  if(view==='library-page'&&campaign.pages.includes('ancient_library'))return <><h2>The second manuscript page</h2><p>Page 2 of 8: the Library records.</p><img className={styles.observationPicture} src={`${import.meta.env.BASE_URL}assets/opening/archives-folio-open.png`} width="256" height="192" alt="An original Library folio with two dated records" /><p>Two sources can agree when their dates are kept with them. This page stays in your manuscript collection.</p><button onClick={()=>setView('campaign-worlds')}>View the eight-page journey</button>{back}</>;
  if(view==='campaign-library-door')return <><h2>The Library doors</h2><p>The welcome reading room lies through this door. The eastern lane leads to the bookstall, tea room and courier desk.</p>{back}</>;
  if(view==='campaign-arrival')return <><h2>Huda’s welcome register</h2><p>{arrived?`Huda remembers your arrival.${owns?' Your Oasis page stays in your manuscript collection.':''}`:'Huda keeps a place for visitors from the Oasis. Show her the page from Nabil’s folio.'}</p>
    {!arrived&&(owns||IS_DEMO)&&<button onClick={()=>dispatch(campaignCommand({type:'arrive',world:'ancient_library'}))}>{IS_DEMO&&!owns?'Register this demo arrival':'Show the Oasis page'}</button>}
    {!arrived&&!owns&&!IS_DEMO&&<p>Return south to Nabil and collect the Oasis page first.</p>}
    <button onClick={()=>setView('library-register')}>Help Huda with the visitors</button><button onClick={()=>setView('campaign-worlds')}>View the eight-page journey</button><p>The welcome reading room is north. Follow the eastern lane for the bookstall, tea room and courier desk. The southern road returns to the Oasis.</p>
    <DemoCheckActions checkId="campaign:library-arrival" answer="Huda remembers this separate demo arrival. No earlier scholar pass or page is invented." onContinue={()=>dispatch(campaignCommand({type:'arrive',world:'ancient_library'}))} onSkip={()=>dispatch(campaignCommand({type:'arrive',world:'ancient_library'}))} />{back}</>;
  if(view==='campaign-folio')return <><h2>The first manuscript page</h2>{owns?<><p>Page 1 of 8: the Oasis routes.</p><img src={`${import.meta.env.BASE_URL}assets/opening/scholars-folio-page.png`} width="192" height="128" style={{imageRendering:'pixelated'}} alt="An original route sketch with three connected stops" /><p>A water stop, a working market and a road between standing stones. The page carries the route you learned among the Oasis’s people. Its next stop is the Ancient Library.</p><p>This page is kept in your manuscript collection.</p><button onClick={()=>setView('campaign-worlds')}>View the eight-page journey</button></>:<><p>{opening.facts.oasisMasterPassed?'Nabil has opened the folio. Take its page before following the northern road.':'The folio stays closed until Nabil’s world challenge is passed.'}</p>{opening.facts.oasisMasterPassed&&<button onClick={()=>dispatch(campaignCommand({type:'page',world:'oasis_village'}))}>Collect the Oasis page</button>}
      <DemoCheckActions checkId="campaign:oasis-page" answer="Take the Oasis page once and open the Library road in this separate demo." onContinue={()=>dispatch(campaignCommand({type:'page',world:'oasis_village'}))} onSkip={()=>dispatch(campaignCommand({type:'page',world:'oasis_village'}))} /></>}{back}</>;
  return <><h2>Nabil, Oasis master scholar</h2><p>The six district teachers each keep part of your journey. Nabil brings their words together before entrusting you with the first manuscript page.</p>
    <button onClick={()=>setView('trial')}>Try the Oasis scholar challenge</button><button onClick={()=>setView('study')}>Study the remaining Oasis words</button><button onClick={()=>setView('campaign-folio')}>{owns?'Read the Oasis page':'Look at Nabil’s folio'}</button><button onClick={()=>setView('campaign-worlds')}>View the eight-page journey</button>{back}</>;
}
