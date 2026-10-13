import data from '../data/pocket/campaignCompletePocketRecitations.json' with {type:'json'};
import {SOURCE} from './campaignCompleteNativeEditionIndex.js';
import {worldContentPacksSHA,worldContentPacksURL} from './worldContentPacksManifest.js';
import {worldContentPacksReadResponseBytes} from './worldContentPacksDownload.js';
const freeze=v=>{if(v&&typeof v==='object'){Object.values(v).forEach(freeze);Object.freeze(v);}return v;};
export const campaignCompletePocketRecitations=freeze(data.rows);
export function campaignCompletePocketRecitationModel(id){const row=campaignCompletePocketRecitations.find(r=>r.id===id);if(!row)throw Error('Unknown exact local recitation');return Object.freeze({id:row.id,file:row.playback.path,ar:row.verses.map(v=>v.text).join(String.fromCharCode(10)),source:row.audioSourceURL,binding:row.binding});}
// Construction is silent. Only an explicit play call fetches exact bytes and opens an audio element.
export function createCampaignCompletePocketRecitationAudio(){
 let active=null,closed=false;
 const detach=s=>{if(s.player){s.player.onended=s.player.onerror=null;s.player.pause();}if(s.url){URL.revokeObjectURL(s.url);s.url=null;}};
 const stop=()=>{const old=active;active=null;if(old){old.abort.abort();detach(old);old.reject?.(Error('Recitation interrupted'));}};
 const visible=()=>{if(document.hidden)stop();};document.addEventListener('visibilitychange',visible);
 return {stop,play(id){if(closed)return Promise.reject(Error('Recitation player is closed'));const row=campaignCompletePocketRecitations.find(r=>r.id===id);if(!row)return Promise.reject(Error('Unknown exact local recitation'));stop();const s={abort:new AbortController(),player:null,url:null,reject:null,armed:false};active=s;
  return new Promise((resolve,reject)=>{s.reject=reject;const fail=error=>{if(active===s)active=null;detach(s);reject(error);};Promise.resolve().then(async()=>{
   const base=new URL('/',window.location.href).href,url=worldContentPacksURL(row.playback.path,base),response=await fetch(url,{method:'GET',signal:s.abort.signal,credentials:'omit',redirect:'error',cache:'no-store',headers:{'X-Native-Offline-Source':SOURCE}});
   if(!response.ok||response.redirected||response.type==='opaque'||response.url&&response.url!==url)throw Error('Verified recitation unavailable');const length=response.headers.get('content-length');if(length&&Number(length)!==row.playback.bytes)throw Error('Recitation size changed');
   const bytes=await worldContentPacksReadResponseBytes(response,row.playback.bytes,s.abort.signal);if(bytes.byteLength!==row.playback.bytes||await worldContentPacksSHA(bytes)!==row.playback.sha256)throw Error('Recitation bytes changed');if(active!==s||s.abort.signal.aborted)throw Error('Recitation interrupted');
   s.url=URL.createObjectURL(new Blob([bytes],{type:row.playback.type}));s.player=new Audio(s.url);s.player.preload='none';s.player.loop=false;
   s.player.onended=()=>{if(active!==s||!s.armed||!s.player.ended||s.player.error)return;active=null;detach(s);resolve(Object.freeze({ended:true,id:row.id,binding:row.binding,chapter:row.surah,ayah:row.verses[0].ayah,scope:row.playback.scope}));};s.player.onerror=()=>fail(Error('Recitation could not finish'));
   await s.player.play();if(active!==s||s.abort.signal.aborted)throw Error('Recitation interrupted');s.armed=true;
  }).catch(fail);});},dispose(){if(closed)return;closed=true;stop();document.removeEventListener('visibilitychange',visible);}};
}
