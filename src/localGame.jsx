import {campaignCompleteNativeEditionBootstrapGate} from './services/campaignCompleteNativeEditionBootstrap.js';
const mode=new URLSearchParams(window.location.search).get('mode');
if(mode!=='normal'&&mode!=='demo')throw new Error('Choose how you want to play before opening the world.');
await campaignCompleteNativeEditionBootstrapGate();
const application=await import('./components/Opening/CampaignCompletePlayableApplication.jsx');
application.mountCampaignCompletePlayableApplication();
