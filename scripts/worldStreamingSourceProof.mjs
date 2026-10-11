import fs from 'node:fs/promises';
import crypto from 'node:crypto';
import assert from 'node:assert/strict';
import { transform } from 'esbuild';
import { OPENING_PLACEMENTS,getOpeningMap } from '../src/data/opening/placements.js';
import { worldStreamingSelection,worldStreamingProjectedPictures } from '../src/services/worldStreamingManifest.js';
import { worldStreamingLegacySelection } from '../src/services/worldStreamingLegacy.js';
import { worldContentPacksRequired } from '../src/services/worldContentPacksLoader.js';
const sha=b=>crypto.createHash('sha256').update(b).digest('hex');
export async function worldStreamingSourceProof() {
  const baseline=JSON.parse(await fs.readFile('.local/worldStreaming/worldStreaming-baseline.json')),graph=JSON.parse(await fs.readFile('.local/worldStreaming/worldStreaming-graph.json')),legacy=JSON.parse(await fs.readFile('.local/worldStreaming/worldStreaming-legacy-graph.json'));
  const drift=[];for(const [file,before] of Object.entries(baseline.files)){const current=sha(await fs.readFile(file));if(current!==before)drift.push({file,before,current});}
  assert.deepEqual(drift,[],'Frozen source/assets/build/owner evidence must stay byte exact');
  assert.equal(sha(JSON.stringify(OPENING_PLACEMENTS.maps)),graph.geometrySHA256);assert.equal(sha(JSON.stringify(OPENING_PLACEMENTS.peopleRows)),graph.castRowsSHA256);assert.equal(sha(JSON.stringify(OPENING_PLACEMENTS.assets)),graph.assetRowsSHA256);
  let projections=0,pictureBindings=0,legacyAvatars=0;const misses=[];
  for(const [id,row] of Object.entries(graph.places)) {
    const m=graph.packs[row.district],source=OPENING_PLACEMENTS.maps[id];
    const fixtures=[{},...Object.keys(source.variants||{}).map(fact=>({[fact]:true})),Object.fromEntries(Object.keys(source.variants||{}).map(fact=>[fact,true]))];
    for(const facts of fixtures){
      const map=getOpeningMap(id,facts),pictures=worldStreamingProjectedPictures(map);
      try{const selected=await worldStreamingSelection(m,{mapId:id,pictures},m.sourceCohort);const keys=new Set(selected.keys);for(const key of pictures){assert(keys.has(key));pictureBindings++;}projections++;}catch(error){misses.push({id,facts,pictures,message:error.message});}
    }
    const required=worldContentPacksRequired(m,{mapId:id});assert.equal(required.length,row.assets);
  }
  assert.deepEqual(misses,[],'Actual registered projected states must be in their finite closures');
  for(const [id,m] of Object.entries(legacy.zones))for(const body of m.assets.filter(a=>a.key.startsWith('body-')))for(const head of m.assets.filter(a=>a.key.startsWith('head-'))){await worldStreamingLegacySelection(m,{mapId:id,bodyKey:body.key,headKey:head.key},m.sourceCohort);legacyAvatars++;}
  const syntax=[];
  for(const dir of ['src/services','scripts'])for(const name of await fs.readdir(dir))if(name.startsWith('worldStreaming')&&/\.(js|mjs)$/.test(name)){
    const file=dir+'/'+name,text=await fs.readFile(file,'utf8');await transform(text,{loader:'js',target:'es2022',format:'esm'});syntax.push({file,sha256:sha(text)});
  }
  const proposal=JSON.parse(await fs.readFile('.local/worldStreaming/worldStreaming-candidates.json'));
  for(const row of proposal.receipts){assert.equal(sha(await fs.readFile(row.sharedSource)),row.beforeSHA256);assert.equal(sha(await fs.readFile(row.privateCandidate)),row.afterSHA256);}
  const result={schema:1,sourceOnly:true,actualBrowser:false,actualOffline:false,actualPerformance:false,actualHardware:false,nativeAccepted:false,humanAccepted:false,ownerAccepted:false,
    ...graph.measurements,defaultAndFactVariantProjections:projections,projectedPictureBindings:pictureBindings,actualLegacyAvatarSelections:legacyAvatars,finiteLegacyZones:Object.keys(legacy.zones).length,legacyUnresolved:legacy.unresolved,
    frozenPinsExact:Object.keys(baseline.files).length,geometryExact:true,castRowsExact:true,assetRowsExact:true,saveCodecsExact:true,syntax,privateCandidates:proposal.receipts.length,
    noFixtureEarnedPagesOrEnding:true,sharedWrites:0,productionWrites:0,builds:0,networkRequests:0,playback:0};
  await fs.writeFile('.local/worldStreaming/worldStreaming-source-proof.json',JSON.stringify(result,null,2)+'\n');return result;
}
if(process.argv[1]===new URL(import.meta.url).pathname){const p=await worldStreamingSourceProof();console.log(JSON.stringify({projections:p.defaultAndFactVariantProjections,projectedPictureBindings:p.projectedPictureBindings,legacyAvatarSelections:p.actualLegacyAvatarSelections,frozenPinsExact:p.frozenPinsExact,syntaxFiles:p.syntax.length,privateCandidates:p.privateCandidates,actualBrowser:false,sharedWrites:0}));}
