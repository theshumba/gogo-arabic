const ORIGINS = ['http://127.0.0.1:3248', 'http://localhost:3248'];

export function campaignCompletePlayableEntryDispatcherSource() {
  return `import {campaignCompleteNativeEditionBootstrapGate} from '/src/services/campaignCompleteNativeEditionBootstrap.js';
const mode=new URLSearchParams(window.location.search).get('mode');
if(mode!=='normal'&&mode!=='demo')throw new Error('Choose how you want to play before opening the world.');
await campaignCompleteNativeEditionBootstrapGate();
const application=await import('/src/components/Opening/CampaignCompletePlayableApplication.jsx');
application.mountCampaignCompletePlayableApplication();
`;
}

export function campaignCompletePlayableApplicationSource() {
  return `import {Component} from 'react';
import {createRoot} from 'react-dom/client';
import {Provider} from 'react-redux';
import {PersistGate} from 'redux-persist/integration/react';
import {store,persistor} from '../../store/store.js';
import {IS_DEMO,PLAY_MODE} from '../../services/playMode.js';
import {initializeOwnerDemo} from '../../services/ownerDemo.js';
import {useAccessibilitySync} from '../../hooks/useAccessibilitySync.js';
import AudioUnlockOverlay from '../UI/AudioUnlockOverlay.jsx';
import CampaignCompletePlayableEntry from './CampaignCompletePlayableEntry.jsx';
import '../../styles/variables.css';
import './CampaignCompletePlayableEntry.css';
function AccessibilityBridge(){useAccessibilitySync();return null;}
class ApplicationBoundary extends Component{
  state={error:null};
  static getDerivedStateFromError(error){return {error};}
  render(){if(!this.state.error)return this.props.children;return <main className="campaign-complete-recovery" role="alert"><h1>The world could not open.</h1><p>{this.state.error.message}</p><a href={'/?mode='+PLAY_MODE}>Try again</a><a href={'/?mode='+PLAY_MODE+'&view=saves'}>Save and recovery</a><a href="/">Choose how to play</a></main>;}
}
export function mountCampaignCompletePlayableApplication(){
  const selected=new URLSearchParams(window.location.search).get('mode');
  if(selected!==PLAY_MODE)throw new Error('The selected save does not match this page.');
  createRoot(document.getElementById('root')).render(<Provider store={store}><PersistGate persistor={persistor} loading={<main className="campaign-complete-recovery" role="status">Opening your world...</main>} onBeforeLift={()=>{if(IS_DEMO)initializeOwnerDemo(store);}}><ApplicationBoundary><AccessibilityBridge/><AudioUnlockOverlay/><CampaignCompletePlayableEntry/></ApplicationBoundary></PersistGate></Provider>);
}
`;
}

export function campaignCompletePlayableShellSource() {
  return `import {Component,useState,lazy,Suspense} from 'react';
import OpeningWorld from './OpeningWorld.jsx';
import {store,persistor} from '../../store/store.js';
import {PLAY_MODE} from '../../services/playMode.js';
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
  const [panel,setPanel]=useState(initial==='saves'||initial==='offline'?initial:null);
  const [notice,setNotice]=useState('');
  const [leaving,setLeaving]=useState(false);
  const startedFromTitle=initial==='saves'||initial==='offline';
  const [worldStarted,setWorldStarted]=useState(!startedFromTitle);
  const resume=()=>{if(!worldStarted){setWorldStarted(true);const url=new URL(window.location.href);url.searchParams.delete('view');window.history.replaceState(null,'',url.href);}setPanel(null);setNotice('');};
  const chooseMode=async()=>{setLeaving(true);try{await persistor.flush();window.location.assign('/');}catch(error){setNotice(error.message||'The current save could not be written.');setLeaving(false);}};
  const backup=async()=>{try{const {campaignCompleteDownloadBackup}=await import('../../services/campaignCompleteSaveRecovery.js');await campaignCompleteDownloadBackup();setNotice('Backup downloaded.');}catch(error){setNotice(error.message||'The backup could not be downloaded.');}};
  return <>
    {worldStarted&&<WorldBoundary onRecover={()=>setPanel('saves')} onTitle={chooseMode}><OpeningWorld campaignMenuOpen={Boolean(panel)} onCampaignMenu={()=>{setNotice('');setPanel('menu');}}/></WorldBoundary>}
    {panel&&<div className="campaign-complete-menu-cover"><section className="campaign-complete-menu" role="dialog" aria-modal="true" aria-label={panel==='saves'?'Save and recovery':panel==='offline'?'Offline and install':'Game menu'}>
      {panel==='menu'&&<><h1>Menu</h1><p>{PLAY_MODE==='demo'?'Explore everything':'Your normal journey'}</p><button onClick={resume}>Back to the world</button><button onClick={()=>{setNotice('');setPanel('saves');}}>Save and recovery</button><button onClick={()=>{setNotice('');setPanel('offline');}}>Offline and install</button><button disabled={leaving} onClick={chooseMode}>Choose how to play</button></>}
      {panel==='saves'&&<Suspense fallback={<p role="status">Opening your saves...</p>}><CampaignCompleteSaveRecovery mode={PLAY_MODE} onClose={worldStarted?resume:chooseMode} onLoaded={()=>window.location.assign(resumeURL)}/></Suspense>}
      {panel==='offline'&&<Suspense fallback={<p role="status">Opening offline controls...</p>}><CampaignCompleteNativeEditionControls store={store} mode={PLAY_MODE} onClose={worldStarted?resume:chooseMode} onBackup={backup} onImport={()=>setPanel('saves')} onContinue={resume}/></Suspense>}
      {notice&&<p role="status">{notice}</p>}
    </section></div>}
  </>;
}
`;
}

export function campaignCompletePlayableEntryCSS() {
  return `html,body{margin:0;width:100%;height:100%;background:var(--surface-wood-deep);color:var(--ink-primary);font-family:var(--font-ui);}
body{overflow:hidden;}*{box-sizing:border-box;}#root{width:100%;height:100dvh;position:relative;}button,a{touch-action:manipulation;}button:focus-visible,a:focus-visible{outline:var(--focus-ring);outline-offset:var(--focus-ring-offset);}
.campaign-complete-title{height:100dvh;min-height:100dvh;padding:clamp(20px,6vw,64px);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:20px;background:var(--surface-parchment-light);overflow:auto;}
.campaign-complete-title h1{font-family:var(--font-pixeloid);font-size:clamp(28px,5vw,44px);margin:0;}.campaign-complete-title>p{margin:0;max-width:48ch;text-align:center;line-height:1.6;}
.campaign-complete-choices{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:20px;width:min(760px,100%);}.campaign-complete-choice{background:var(--surface-parchment);border:3px solid var(--border-gold);box-shadow:var(--shadow-pixel-panel);padding:24px;display:flex;flex-direction:column;align-items:flex-start;gap:16px;}.campaign-complete-choice h2{margin:0;font-size:22px;}.campaign-complete-choice p{margin:0;line-height:1.7;flex:1;}.campaign-complete-choice a{font-size:14px;color:var(--ink-muted);padding:8px 0;}
.campaign-complete-title button,.campaign-complete-menu button,.campaign-complete-recovery button{font:inherit;min-height:var(--touch-target-comfortable);padding:10px 16px;background:var(--surface-parchment-light);color:var(--ink-primary);border:2px solid var(--border-gold-dark);box-shadow:var(--shadow-pixel-button);cursor:pointer;}.campaign-complete-choice>button{width:100%;}.campaign-complete-title button:disabled,.campaign-complete-menu button:disabled{cursor:wait;opacity:.6;}
.campaign-complete-menu-trigger{position:absolute;top:max(12px,env(safe-area-inset-top));left:12px;z-index:var(--z-hud);min-height:var(--touch-target-min);font:inherit;}
.campaign-complete-menu-cover{position:fixed;inset:0;z-index:var(--z-overlay);padding:max(16px,env(safe-area-inset-top)) 16px max(16px,env(safe-area-inset-bottom));display:grid;place-items:center;background:var(--color-overlay);overflow:auto;}.campaign-complete-menu{width:min(760px,100%);max-height:calc(100dvh - 40px);overflow:auto;background:var(--surface-parchment);color:var(--ink-primary);border:3px solid var(--border-gold);box-shadow:var(--shadow-pixel-panel);padding:24px;line-height:1.6;}.campaign-complete-menu>button{display:block;width:100%;margin:12px 0;}.campaign-complete-menu h1{margin-top:0;font-size:24px;}
.campaign-complete-recovery{min-height:100dvh;padding:32px;background:var(--surface-parchment-light);color:var(--ink-primary);line-height:1.7;}.campaign-complete-recovery a{display:block;color:var(--ink-primary);padding:12px 0;}.campaign-complete-recovery button{margin:12px 12px 0 0;}
canvas{image-rendering:pixelated;display:block;touch-action:none;}@media(max-width:640px){.campaign-complete-title{justify-content:flex-start;}.campaign-complete-choices{grid-template-columns:1fr;}.campaign-complete-menu{padding:16px;}}
`;
}

export function campaignCompletePlayableEntryBootstrapSource(origins = ORIGINS) {
  return `(() => {
  const root=document.getElementById('root');
  const origins=${JSON.stringify(origins)};
  function fail(error){root.replaceChildren();const section=document.createElement('main');section.className='campaign-complete-recovery';section.setAttribute('role','alert');const heading=document.createElement('h1');heading.textContent='The world could not open.';const text=document.createElement('p');text.textContent=error?.message||String(error);const retry=document.createElement('a');retry.href=window.location.pathname+window.location.search;retry.textContent='Try again';const title=document.createElement('a');title.href='/';title.textContent='Choose how to play';section.append(heading,text,retry,title);root.append(section);}
  function choose(mode,view){const url=new URL('/',window.location.origin);url.searchParams.set('mode',mode);if(view)url.searchParams.set('view',view);window.location.assign(url.href);}
  function title(){root.replaceChildren();const main=document.createElement('main');main.className='campaign-complete-title';const heading=document.createElement('h1');heading.textContent='Gogo Arabic';const subtitle=document.createElement('p');subtitle.textContent='Follow the story, or explore the whole world.';const choices=document.createElement('div');choices.className='campaign-complete-choices';for(const mode of ['normal','demo']){const card=document.createElement('section');card.className='campaign-complete-choice';const label=mode==='normal'?'Play normally':'Explore everything';const h=document.createElement('h2');h.textContent=label;const p=document.createElement('p');p.textContent=mode==='normal'?'Continue your own journey, with story and learning progress.':'Visit every built place and try any activity. Your normal save stays separate.';const play=document.createElement('button');play.type='button';play.textContent=label;play.addEventListener('click',()=>choose(mode));const saves=document.createElement('a');saves.href='/?mode='+mode+'&view=saves';saves.textContent='Save and recovery';saves.setAttribute('aria-label',mode==='normal'?'Normal save and recovery':'Exploration save and recovery');card.append(h,p,play,saves);choices.append(card);}main.append(heading,subtitle,choices);root.append(main);}
  try{
    if(!origins.includes(window.location.origin))throw Error('Open the separate complete game address.');
    const url=new URL(window.location.href);const mode=url.searchParams.get('mode');
    if(mode!=='normal'&&mode!=='demo'){title();return;}
    try{window.sessionStorage.setItem('gogo-play-mode',mode);}catch{}
    const moduleURL=document.getElementById('campaign-complete-bootstrap')?.dataset.entry;
    if(!moduleURL||!/^\\/assets\\/[A-Za-z0-9._/-]+\\.js$/.test(moduleURL)||moduleURL.includes('..'))throw Error('The complete game module is missing.');
    root.textContent='Opening your world...';root.setAttribute('role','status');
    import(moduleURL).then(()=>root.removeAttribute('role')).catch(fail);
  }catch(error){fail(error);}
})();
`;
}

export function campaignCompletePlayableEntryHTMLSource({moduleURL,cssURL=null,variablesCSS,fontFaceCSS='',webManifestURL='/manifest.webmanifest'}) {
  for(const value of [moduleURL,cssURL,webManifestURL].filter(Boolean)){
    if(!/^\/[A-Za-z0-9._/-]+$/.test(value)||value.includes('..'))throw Error('Only private same-origin edition paths are allowed.');
  }
  return `<!DOCTYPE html>
<html lang="en" dir="ltr"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><title>Gogo Arabic</title><link rel="manifest" href="${webManifestURL}"><style>${variablesCSS}\n${fontFaceCSS}\n${campaignCompletePlayableEntryCSS()}</style>${cssURL?'<link rel="stylesheet" href="'+cssURL+'">':''}</head><body><div id="root">Opening Gogo Arabic...</div><script id="campaign-complete-bootstrap" src="/bootstrap.js" data-entry="${moduleURL}"></script></body></html>
`;
}

export const CAMPAIGN_COMPLETE_PLAYABLE_ORIGINS=ORIGINS;
