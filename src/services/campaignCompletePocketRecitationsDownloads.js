import {createCampaignCompleteNativeEdition} from './campaignCompleteNativeEditionRuntime.js';
import {SOURCE} from './campaignCompleteNativeEditionIndex.js';
import {campaignCompletePocketRecitations} from './campaignCompletePocketRecitations.js';
export async function createCampaignCompletePocketRecitationDownloads({store,mode,onStatus=()=>{},onUpdate=()=>{},onError=()=>{}}){
 const host=await createCampaignCompleteNativeEdition({store,mode,onChange:onStatus,onUpdate,onError});
 if(host.sourceCohort!==SOURCE||!host.edition.pocketRecitations){host.close();throw Error('Matching Pocket recitation native edition required');}
 const manifest=await host.manifest([]);if(!campaignCompletePocketRecitations.every(row=>manifest.assets.some(a=>a.path===row.playback.path&&a.sha256===row.playback.sha256&&a.bytes===row.playback.bytes))){host.close();throw Error('The actual saved-place pack is missing its finite recitations');}
 const controller={run:()=>host.controller.run(SOURCE,[]),retry:()=>host.controller.retry(SOURCE,[]),pause:id=>host.controller.pause(id),resume:id=>host.controller.resume(id),cancel:id=>host.controller.cancel(id),hasJob:id=>host.controller.hasJob(id),read:()=>host.controller.read()};
 return {host,manifest,controller,read:()=>controller.read(),run:()=>controller.run(),retry:()=>controller.retry(),pause:()=>controller.pause(manifest.id),resume:()=>controller.resume(manifest.id),cancel:()=>controller.cancel(manifest.id),close:()=>host.close()};
}
