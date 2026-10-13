export const extensionSource=()=>`import recipe from '../data/pocket/campaignCompletePocketRecitationsNativeRecipe.json' with {type:'json'};
export const RECITATION_NATIVE_SOURCE=recipe.sourceCohort,RECITATION_NATIVE_INDEX=recipe.indexSHA256;
export function extendCampaignCompletePocketRecitations(parent){
 if(parent.sourceCohort!==recipe.parentSourceCohort)throw Error('Use the exact original full384 native parent');
 return {...parent,id:recipe.id,sourceHashes:{...parent.sourceHashes,...recipe.sourceHashAdditions},sourceCohort:recipe.sourceCohort,packs:Object.fromEntries(Object.entries(parent.packs).map(([id,p])=>[id,{...p,sourceCohort:recipe.sourceCohort,assets:[...p.assets,...recipe.assets],bytes:p.bytes+recipe.audioBytes,version:recipe.packVersions[id]}])),transportAssets:[...parent.transportAssets,...recipe.assets],pocketRecitations:recipe.recitations};
}
export function restoreCampaignCompletePocketRecitationsParent(raw){
 const parent={...raw,id:recipe.parentID,sourceCohort:recipe.parentSourceCohort,sourceHashes:Object.fromEntries(Object.entries(raw.sourceHashes).filter(([key])=>!Object.hasOwn(recipe.sourceHashAdditions,key))),packs:Object.fromEntries(Object.entries(raw.packs).map(([id,p])=>[id,{...p,sourceCohort:recipe.parentSourceCohort,assets:p.assets.slice(0,-recipe.assets.length),bytes:p.bytes-recipe.audioBytes,version:recipe.parentPackVersions[id]}])),transportAssets:raw.transportAssets.slice(0,-recipe.assets.length)};
 delete parent.pocketRecitations;return parent;
}
`;
export const bindingSource=()=>`import {worldContentPacksSHA,worldContentPacksStableJSON as stable} from './worldContentPacksManifest.js';
import * as parent from './campaignCompletePocketRecitationsParent.js';
import {RECITATION_NATIVE_SOURCE as SOURCE,RECITATION_NATIVE_INDEX as INDEX,restoreCampaignCompletePocketRecitationsParent} from './campaignCompletePocketRecitationsNativeIndex.js';
export {SOURCE,INDEX};
export async function validate(raw){if(raw?.schema!==1||raw.sourceCohort!==SOURCE||Object.keys(raw.maps||{}).length!==384||raw.atlas?.rows?.length!==388||await worldContentPacksSHA(new TextEncoder().encode(stable(raw)))!==INDEX||await worldContentPacksSHA(new TextEncoder().encode(stable(raw.sourceHashes)))!==SOURCE)throw Error('Exact full384 Pocket recitation native source required');await parent.validate(restoreCampaignCompletePocketRecitationsParent(raw));for(const pack of Object.values(raw.packs))await parent.verifyManifest(pack,pack.version);return raw;}
export const canEnter=parent.canEnter,revision=parent.revision,verifyManifest=parent.verifyManifest;
`;
export const serviceSource=()=>`import data from '../data/pocket/campaignCompletePocketRecitations.json' with {type:'json'};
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
`;
export const downloadSource=()=>`import {createCampaignCompleteNativeEdition} from './campaignCompleteNativeEditionRuntime.js';
import {SOURCE} from './campaignCompleteNativeEditionIndex.js';
import {campaignCompletePocketRecitations} from './campaignCompletePocketRecitations.js';
export async function createCampaignCompletePocketRecitationDownloads({store,mode,onStatus=()=>{},onUpdate=()=>{},onError=()=>{}}){
 const host=await createCampaignCompleteNativeEdition({store,mode,onChange:onStatus,onUpdate,onError});
 if(host.sourceCohort!==SOURCE||!host.edition.pocketRecitations){host.close();throw Error('Matching Pocket recitation native edition required');}
 const manifest=await host.manifest([]);if(!campaignCompletePocketRecitations.every(row=>manifest.assets.some(a=>a.path===row.playback.path&&a.sha256===row.playback.sha256&&a.bytes===row.playback.bytes))){host.close();throw Error('The actual saved-place pack is missing its finite recitations');}
 const controller={run:()=>host.controller.run(SOURCE,[]),retry:()=>host.controller.retry(SOURCE,[]),pause:id=>host.controller.pause(id),resume:id=>host.controller.resume(id),cancel:id=>host.controller.cancel(id),hasJob:id=>host.controller.hasJob(id),read:()=>host.controller.read()};
 return {host,manifest,controller,read:()=>controller.read(),run:()=>controller.run(),retry:()=>controller.retry(),pause:()=>controller.pause(manifest.id),resume:()=>controller.resume(manifest.id),cancel:()=>controller.cancel(manifest.id),close:()=>host.close()};
}
`;
export const downloadComponentSource=()=>`import {useEffect,useState} from 'react';
import WorldContentPacksDownload from '../Opening/WorldContentPacksDownload.jsx';
import {createCampaignCompletePocketRecitationDownloads} from '../../services/campaignCompletePocketRecitationsDownloads.js';
export default function CampaignCompletePocketRecitationDownloads({store,mode,onStatus=()=>{},onClose,onBackup,onImport}){
 const [download,setDownload]=useState(null),[snapshot,setSnapshot]=useState(null),[error,setError]=useState('');
 useEffect(()=>{let live=true,value=null,unsubscribe=()=>{};createCampaignCompletePocketRecitationDownloads({store,mode,onStatus:s=>{if(live){setSnapshot(s);onStatus(s);}},onError:e=>{if(live)setError(e.message);}}).then(async d=>{value=d;if(!live){d.close();return;}setDownload(d);setSnapshot(await d.read());const map=d.host.currentMap();unsubscribe=store.subscribe(()=>{if(live&&d.host.currentMap()!==map){d.pause();setDownload(null);setError('Your saved place changed. Reopen downloads for the current place.');}});}).catch(e=>{if(live)setError(e.message);});return()=>{live=false;unsubscribe();value?.close();};},[store,mode]);
 return <section aria-label="Pocket recitation downloads"><h2>Keep these recitations on this device</h2><p>This saves the 22 exact verse recordings with the pictures for your current saved district. It uses the existing 192 MiB limit and keeps the last complete district copy during interruptions.</p>{error&&<p role="alert">{error} Your progress and completed copies are retained.</p>}{!download&&!error&&<p>Preparing the matching native download...</p>}{download&&<WorldContentPacksDownload manifest={download.manifest} controller={download.controller} storageState={snapshot} onContinue={onClose} onBackUp={onBackup} onImport={onImport}/>}<button onClick={onClose}>Return to Pocket</button></section>;
}
`;
