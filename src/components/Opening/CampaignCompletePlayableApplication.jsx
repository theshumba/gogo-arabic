import CampaignCompleteControllerMenu from './CampaignCompleteControllerMenu.jsx';
import {Component} from 'react';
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
  const pocketActive=selected==='normal'&&new URLSearchParams(window.location.search).get('view')==='pocket';
  if(selected!==PLAY_MODE)throw new Error('The selected save does not match this page.');
  createRoot(document.getElementById('root')).render(<Provider store={store}><PersistGate persistor={persistor} loading={<main className="campaign-complete-recovery" role="status">Opening your world...</main>} onBeforeLift={()=>{if(IS_DEMO)initializeOwnerDemo(store);}}><CampaignCompleteControllerMenu id="application-audio" priority={100} rootSelector={'[aria-label="Tap to enable audio"]'} activeFromDOM takeoverBootstrap/><CampaignCompleteControllerMenu id="application-recovery" priority={40} rootSelector={'.campaign-complete-recovery[role="alert"]'} activeFromDOM/><ApplicationBoundary><AccessibilityBridge/>{!pocketActive&&<AudioUnlockOverlay/>}<CampaignCompletePlayableEntry/></ApplicationBoundary></PersistGate></Provider>);
}
