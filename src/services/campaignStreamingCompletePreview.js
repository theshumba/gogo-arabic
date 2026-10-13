
import manifest from './campaignStreamingCompletePreviewMedia.json' with {type:'json'};
import {createWorldStreamingCache} from './worldStreamingCache.js';
import {createWorldStreamingPhaserLoader} from './worldStreamingPhaserLoader.js';
import {createWorldStreamingGate} from './worldStreamingGate.js';
import {createWorldStreamingBytes} from './worldStreamingBytes.js';
import {createWorldStreamingIntegrationURLs} from './worldStreamingIntegrationURLs.js';
import {worldStreamingNativeScene} from './worldStreamingNative.js';
import {worldStreamingOpeningCommit,worldStreamingOpeningRollback} from './worldStreamingOpening.js';
import {WORLD_STREAMING_LIMITS,worldStreamingCost} from './worldStreamingManifest.js';

export const campaignStreamingManifest=manifest;
const assets=new Map(manifest.assets.map(a=>[a.key,a]));
export function campaignStreamingPeoplePages(map){
 const rows=new Set([0]);
 for(const p of map.people||[]){const row=manifest.nativePeopleAtlas.rows.indexOf(p.look);if(row<0||Math.floor(p.frame/16)!==row)throw Error('Native cast order changed');rows.add(row);}
 return [...new Set([...rows].map(row=>manifest.nativePeopleAtlas.pages.findIndex(p=>row>=p.startRow&&row<p.startRow+p.rowCount)))].sort((a,b)=>a-b);
}
export function campaignStreamingPictures(map,hints=[]){
 if(!manifest.maps.includes(map?.id)||!Array.isArray(hints))throw Error('Actual registered place and source hints are required');
 const keys=new Set(['opening:ground:'+map.id+(map.groundState==='wet'?':wet':''),...map.sprites.map(p=>'opening:'+p.asset),...hints.filter(k=>k!=='opening:people')]);
 for(const p of map.people)for(const field of ['poseAsset','carryAsset'])if(typeof p[field]==='string')keys.add('opening:'+p[field]);
 if([...keys].some(k=>k.startsWith('opening:focusJourneys-')&&k!=='opening:focusJourneys-carry'))for(const a of manifest.assets)if(a.key.startsWith('opening:focusJourneys-'))keys.add(a.key);
 for(const k of [...keys]){const family=k.includes('-held-')?k.slice(0,k.indexOf('-held-'))+'-held-':k.endsWith('-crate')?k+'-':k.endsWith('-')?k:null;if(family)for(const a of manifest.assets)if(a.key.startsWith(family))keys.add(a.key);if(k.endsWith('-'))keys.delete(k);}
 for(const page of campaignStreamingPeoplePages(map))keys.add(manifest.nativePeopleAtlas.pages[page].key);
 for(const key of keys)if(!assets.has(key))throw Error('Required authored picture is absent: '+key);
 return [...keys].sort();
}
export async function campaignStreamingSelection(m,{mapId,pictures,models=[]},cohort){
 if(m!==manifest||m.sourceCohort!==cohort||!m.maps.includes(mapId)||!Array.isArray(pictures)||models.length)throw Error('Exact current-place source selection is required');
 const keys=[...new Set(pictures)].sort(),ground='opening:ground:'+mapId;
 if(!keys.some(k=>k===ground||k===ground+':wet')||keys.some(k=>k.startsWith('opening:ground:')&&k!==ground&&k!==ground+':wet')||keys.includes('opening:people'))throw Error('Only the target ground and bounded cast pages can load');
 const chosen=keys.map(k=>{const a=assets.get(k);if(!a)throw Error('Unknown source picture');return a;});
 const pagedBytes=chosen.filter(a=>a.peoplePage!==undefined).reduce((n,a)=>n+worldStreamingCost(a),0),decodedBytes=chosen.reduce((n,a)=>n+worldStreamingCost(a),0);
 if(decodedBytes+pagedBytes>WORLD_STREAMING_LIMITS.residentBytes)throw Error('Place and multi-source cast exceed the decoded media bound');
 return {map:mapId,version:m.version,sourceCohort:cohort,assets:chosen,keys:[...keys,'opening:people'],decodedBytes,aliasDecodedBytes:pagedBytes,encodedBytes:chosen.reduce((n,a)=>n+a.bytes,0),nativePeopleAtlas:m.nativePeopleAtlas,modelIDs:[]};
}
export function campaignStreamingUsePeoplePages(scene,map){
 const pages=campaignStreamingPeoplePages(map),signature=manifest.sourceCohort+':'+pages.join(','),prior=scene.textures.exists('opening:people')&&scene.textures.get('opening:people');
 if(prior?.customData?.campaignPageSignature===signature)return prior;
 if(prior)scene.textures.remove('opening:people');
 const images=[],data=[];
 for(const index of pages){const p=manifest.nativePeopleAtlas.pages[index],texture=scene.textures.get(p.key);if(!scene.textures.exists(p.key)||texture.source[0].width!==256||texture.source[0].height!==p.rowCount*24||texture.source[0].height>4096)throw Error('Required native cast page did not load');images.push(texture.getSourceImage());const frames=[];for(let row=p.startRow;row<p.startRow+p.rowCount;row++)for(let column=0;column<16;column++)frames.push({filename:String(row*16+column),frame:{x:column*16,y:(row-p.startRow)*24,w:16,h:24},rotated:false,trimmed:false});data.push({frames});}
 const texture=scene.textures.addAtlasJSONArray('opening:people',images,data);if(!texture)throw Error('Native paged atlas could not be installed');texture.customData.campaignPageSignature=signature;texture.customData.campaignPages=pages;return texture;
}
export function campaignStreamingValidateScene(scene,receipt){
 worldStreamingNativeScene(scene,receipt);
 const texture=scene.textures.get('opening:people'),pages=campaignStreamingPeoplePages(scene.map);
 if(texture.key!=='opening:people'||JSON.stringify(texture.customData.campaignPages)!==JSON.stringify(pages)||texture.source.some(s=>s.width!==256||s.height>4096))throw Error('Native paged cast differs from the prepared place');
 for(const p of scene.map.people){if(p.poseAsset)continue;const f=texture.frames[String(p.frame)],page=manifest.nativePeopleAtlas.pages.find(a=>Math.floor(p.frame/16)>=a.startRow&&Math.floor(p.frame/16)<a.startRow+a.rowCount);if(!f||f.cutWidth!==16||f.cutHeight!==24||f.cutX!==p.frame%16*16||f.cutY!==(Math.floor(p.frame/16)-page.startRow)*24)throw Error('Global native role/frame lookup changed');}
 return {nativeSceneReady:true};
}
export function createCampaignStreamingCompletePreview(scene,host){
 const urls=createWorldStreamingIntegrationURLs(),cache=createWorldStreamingCache({textures:scene.textures}),readBytes=host.readBytes||createWorldStreamingBytes({baseURL:new URL(import.meta.env.BASE_URL,globalThis.location.href).href,sourceCohort:manifest.sourceCohort}),loader=createWorldStreamingPhaserLoader({scene,cache,readBytes,sourceCohort:manifest.sourceCohort,select:campaignStreamingSelection,objectURLs:urls});
 let disposed=false;const observations=[];
 const gate=createWorldStreamingGate({loader,cache,selectManifest:()=>manifest,canEnter:host.canEnter,context:host.context,beforeDraw:host.beforeDraw,describe:(_scene,id)=>({pictures:campaignStreamingPictures(host.project(id),scene.campaignStreamingPictureHints(id))}),draw:(s,id,position)=>s.enterPrepared(id,position),validate:campaignStreamingValidateScene,commit:(s,outcome)=>worldStreamingOpeningCommit(s,outcome,host.emitReady),rollback:worldStreamingOpeningRollback,onStatus(status){if(observations.length===64)observations.shift();observations.push({...status,media:cache.inspect(),urls:urls.inspect()});if(['ready','failed','recovery-failed'].includes(status.phase))scene.placeTransition?.reveal();if(status.phase==='failed'||status.phase==='recovery-failed')host.onFailure?.(status.message);scene.events?.emit('campaign-streaming-status',status);}});
 return {gate,loader,cache,urls,cancel:()=>gate.cancel(),requiresPictures:(map)=>campaignStreamingPictures(map,scene.campaignStreamingPictureHints(map.id)).some(k=>!cache.assertBinding(assets.get(k)))||JSON.stringify(scene.textures.get('opening:people')?.customData?.campaignPages)!==JSON.stringify(campaignStreamingPeoplePages(map)),inspect:()=>({disposed,current:gate.current()?.receipt||null,cache:cache.inspect(),urls:urls.inspect(),observations:observations.slice()}),async destroy(){if(disposed)return;disposed=true;await gate.cancel();scene.postStoryBinding?.destroy();scene.postStoryBinding=null;for(const d of scene.displays||[])d.destroy();scene.displays=[];if(scene.textures.exists('opening:people'))scene.textures.remove('opening:people');await gate.destroy();urls.close();}};
}
