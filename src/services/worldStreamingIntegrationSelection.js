import {worldContentPacksVerifyManifest} from './worldContentPacksManifest.js';
import {worldStreamingCost} from './worldStreamingManifest.js';
// Full downloaded district remains immutable. Only its exact current required pictures enter Phaser.
export async function worldStreamingIntegrationSelection(raw,{mapId,pictures,models=[]},sourceCohort){
 const manifest=await worldContentPacksVerifyManifest(raw,raw.version);
 if(manifest.sourceCohort!==sourceCohort||!manifest.maps.includes(mapId)||!Array.isArray(pictures)||!pictures.length||models.length)throw Error('Exact picture-only native place selection is required');
 const keys=[...new Set(pictures)].sort();if(!keys.includes('opening:people')||!keys.some(key=>key==='opening:ground:'+mapId||key==='opening:ground:'+mapId+':wet'))throw Error('Actual ground and unchanged cast are required');
 const assets=keys.map(key=>{const row=manifest.assets.find(a=>a.kind==='image'&&a.key===key);if(!row)throw Error('Required picture is outside the pinned edition: '+key);return row;});
 return Object.freeze({map:mapId,version:manifest.version,sourceCohort,assets,keys,decodedBytes:assets.reduce((n,a)=>n+worldStreamingCost(a),0),encodedBytes:assets.reduce((n,a)=>n+a.bytes,0),nativePeopleAtlas:manifest.nativePeopleAtlas,modelIDs:[]});
}
export function worldStreamingIntegrationPictures(projected,extra,manifest){
 if(!Array.isArray(projected?.sprites)||!Array.isArray(projected.people)||!Array.isArray(extra))throw Error('Actual native projection and guarded source hints are required');
 const keys=new Set([...extra,'opening:people','opening:ground:'+projected.id+(projected.groundState==='wet'?':wet':''),...projected.sprites.map(p=>'opening:'+p.asset)]);
 for(const person of projected.people)for(const field of ['poseAsset','carryAsset'])if(typeof person[field]==='string')keys.add('opening:'+person[field]);
 // Current district actor cargo can change while walking. Include only families named by actual constructor hints.
 for(const key of [...keys]){
  const held=key.includes('-held-')?key.slice(0,key.indexOf('-held-'))+'-held-':key.endsWith('-crate')?key+'-':null;
  if(held)for(const asset of manifest.assets)if(asset.key?.startsWith(held))keys.add(asset.key);
  if(key.endsWith('-held'))for(const asset of manifest.assets)if(asset.key?.startsWith(key.split('-')[0]+'-')&&asset.key.endsWith('-held'))keys.add(asset.key);
 }
 for(const key of keys)if(!manifest.assets.some(a=>a.kind==='image'&&a.key===key))throw Error('Actual native picture is absent from the pinned pack: '+key);
 return [...keys].sort();
}
