import CampaignCompleteControllerMenu from './CampaignCompleteControllerMenu.jsx';
import {Component,useState,lazy,Suspense} from 'react';
import OpeningWorld from './OpeningWorld.jsx';
import {store,persistor} from '../../store/store.js';
import {PLAY_MODE} from '../../services/playMode.js';
const CampaignCompletePocket=lazy(()=>import('../Pocket/CampaignCompletePocket.jsx'));
const CampaignCompleteSaveRecovery=lazy(()=>import('../SaveLoad/CampaignCompleteSaveRecovery.jsx'));
const CampaignCompleteNativeEditionControls=lazy(()=>import('../../services/CampaignCompleteNativeEditionControls.jsx'));
const resumeURL='/?mode='+PLAY_MODE;
class WorldBoundary extends Component{
  state={error:null};
  static getDerivedStateFromError(error){return {error};}
  render(){return this.state.error?<section className="campaign-complete-recovery" role="alert"><h1>The world could not open.</h1><p>{this.state.error.message}</p><button onClick={()=>window.location.assign(resumeURL)}>Try again</button><button onClick={this.props.onRecover}>Save and recovery</button><button onClick={this.props.onTitle}>Choose how to play</button></section>:this.props.children;}
}
export default function CampaignCompletePlayableEntry(){
  const initial=new URLSearchParams(window.location.search).get('view');
  const pocketActive=initial==='pocket'&&PLAY_MODE==='normal';
  const [panel,setPanel]=useState(initial==='saves'||initial==='offline'?initial:null);
  const [notice,setNotice]=useState('');
  const [leaving,setLeaving]=useState(false);
  const startedFromTitle=pocketActive||initial==='saves'||initial==='offline';
  const [worldStarted,setWorldStarted]=useState(!startedFromTitle);
  const resume=()=>{if(!worldStarted){setWorldStarted(true);const url=new URL(window.location.href);url.searchParams.delete('view');window.history.replaceState(null,'',url.href);}setPanel(null);setNotice('');};
  const navigate=async(view)=>{setLeaving(true);try{await persistor.flush();window.location.assign('/?mode=normal'+(view?'&view='+view:''));}catch(error){setNotice(error.message||'The current save could not be written.');setLeaving(false);}};
  const chooseMode=async()=>{setLeaving(true);try{await persistor.flush();window.location.assign('/');}catch(error){setNotice(error.message||'The current save could not be written.');setLeaving(false);}};
  const backup=async()=>{try{const {campaignCompleteDownloadBackup}=await import('../../services/campaignCompleteSaveRecovery.js');await campaignCompleteDownloadBackup();setNotice('Backup downloaded.');}catch(error){setNotice(error.message||'The backup could not be downloaded.');}};
  return <>
    <CampaignCompleteControllerMenu id="campaign-shell" priority={90} rootSelector=".campaign-complete-menu" active={Boolean(panel)} boundaryKey={panel} onCancel={panel==='saves'?null:worldStarted?resume:chooseMode} cancelSelector={panel==='saves'?'[data-cancel-load="true"],[aria-label="Close menu"]':null}/>
    {pocketActive&&<div className="campaign-complete-pocket-root"><CampaignCompleteControllerMenu id="campaign-pocket" priority={90} rootSelector=".campaign-complete-pocket-root" active onCancel={()=>navigate(null)}/><WorldBoundary onRecover={()=>navigate('saves')} onTitle={chooseMode}><Suspense fallback={<main className="campaign-complete-recovery" role="status">Opening Pocket...</main>}><CampaignCompletePocket store={store} persistor={persistor} onWorld={()=>navigate(null)} onSaves={()=>navigate('saves')} cloudConfiguration={null}/></Suspense></WorldBoundary>{notice&&<p role="status">{notice}</p>}</div>}
    {worldStarted&&<WorldBoundary onRecover={()=>setPanel('saves')} onTitle={chooseMode}><OpeningWorld campaignMenuOpen={Boolean(panel)} onCampaignMenu={()=>{setNotice('');setPanel('menu');}}/></WorldBoundary>}
    {panel&&<div className="campaign-complete-menu-cover"><section className="campaign-complete-menu" role="dialog" aria-modal="true" aria-label={panel==='saves'?'Save and recovery':panel==='offline'?'Offline and install':'Game menu'}>
      {panel==='menu'&&<><h1>Menu</h1><p>{PLAY_MODE==='demo'?'Explore everything':'Your normal journey'}</p><button onClick={resume}>Back to the world</button><button onClick={()=>{setNotice('');setPanel('saves');}}>Save and recovery</button><button onClick={()=>{setNotice('');setPanel('offline');}}>Offline and install</button>{PLAY_MODE==='normal'&&<button disabled={leaving} onClick={()=>navigate('pocket')}>Gogo Pocket</button>}<button disabled={leaving} onClick={chooseMode}>Choose how to play</button></>}
      {panel==='saves'&&<Suspense fallback={<p role="status">Opening your saves...</p>}><CampaignCompleteSaveRecovery mode={PLAY_MODE} onClose={worldStarted?resume:chooseMode} onLoaded={()=>window.location.assign(resumeURL)}/></Suspense>}
      {panel==='offline'&&<Suspense fallback={<p role="status">Opening offline controls...</p>}><CampaignCompleteNativeEditionControls store={store} mode={PLAY_MODE} onClose={worldStarted?resume:chooseMode} onBackup={backup} onImport={()=>setPanel('saves')} onContinue={resume}/></Suspense>}
      {notice&&<p role="status">{notice}</p>}
    </section></div>}
  </>;
}
