import {worldContentPacksSHA,worldContentPacksStableJSON} from './worldContentPacksManifest.js';
import {WORLD_STREAMING_LIMITS,worldStreamingCost} from './worldStreamingManifest.js';
// Uses the frozen WorldStreaming loader/cache. No new renderer, save store, assets or loader stack.
export async function worldStreamingContinuationSelection(manifest,{mapId},cohort){
 const {version,...body}=manifest;
 if(manifest.schema!==1||manifest.id!=='continuation:'+mapId||manifest.sourceCohort!==cohort||await worldContentPacksSHA(new TextEncoder().encode(worldContentPacksStableJSON(body)))!==version)throw Error('Continuation source edition changed');
 if(!Array.isArray(manifest.assets)||new Set(manifest.assets.map(a=>a.key)).size!==manifest.assets.length||manifest.assets.some(a=>!a.key||!Number.isSafeInteger(a.width)||a.width<1||!Number.isSafeInteger(a.height)||a.height<1||!Number.isSafeInteger(a.bytes)||a.bytes<1||!/^[a-f0-9]{64}$/.test(a.sha256)))throw Error('Invalid finite continuation media');
 const decodedBytes=manifest.assets.reduce((n,a)=>n+worldStreamingCost(a),0),encodedBytes=manifest.assets.reduce((n,a)=>n+a.bytes,0);
 if(decodedBytes>WORLD_STREAMING_LIMITS.residentBytes||manifest.assets.length>WORLD_STREAMING_LIMITS.residentEntries||encodedBytes>WORLD_STREAMING_LIMITS.encodedBytes)throw Error('Continuation media exceeds its finite bound');
 return {map:mapId,sourceCohort:cohort,version,assets:manifest.assets,keys:manifest.assets.map(a=>a.key),decodedBytes,encodedBytes,nativePeopleAtlas:{rows:manifest.nativeRows||[]},activity:manifest.activity};
}
export function worldStreamingContinuationLetter(paths,id){
 const row=paths?.[id];
 if(typeof id!=='string'||!row||typeof row.unicode!=='string'||!Array.isArray(row.referencePath)||row.referencePath.length<2||row.referencePath.length>4096||row.referencePath.some(p=>!Number.isFinite(p.x)||!Number.isFinite(p.y)||p.x<0||p.x>1||p.y<0||p.y>1))throw Error('Exact local tracing path is unavailable');
 return row;
}
export function worldStreamingContinuationEquipment(database,equipped,catalogue){
 if(!equipped||typeof equipped!=='object'||Array.isArray(equipped))throw Error('Invalid equipment selection');
 const result=[];
 for(const [slot,id] of Object.entries(equipped)){
  if(id==null)continue;
  const item=database[id];if(!item||item.slot!==slot)throw Error('Unknown or misplaced equipment');
  // Preserve original stats/ownership. Missing equipment art is explicit, never an icon/costume alias.
  const key='equipment_'+id,asset=catalogue.find(a=>a.key===key);
  result.push({id,slot,key,asset:asset||null,visualStatus:asset?'exact-existing-binding':'art-absent',statsRemainUnchanged:true,languageEvidence:0});
 }
 return result;
}
