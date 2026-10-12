// Explicit final-ending variant. The old237/241 binder and its null defaults stay exact.
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import path from 'node:path';
import {pathToFileURL} from 'node:url';
import {ROOT,pin,validateClosure} from './continuingLifeFiniteMediaBinding-core.mjs';
import {worldContentPacksStableJSON as stable} from '../src/services/worldContentPacksManifest.js';
import {CONTINUING_LIFE_CAST,CONTINUING_LIFE_IDS} from '../src/data/oasis/continuingLifePlaces.js';
const digest=v=>createHash('sha256').update(stable(v)).digest('hex');
export async function continuingLifeAfterEndingFiniteBindingCandidate({base,blueprint,atlas,atlasAsset,sourceHashes}){
 validateClosure(blueprint);
 assert.equal(base?.id,'palaceEnding300');assert.equal(Object.keys(base.maps??{}).length,300);
 assert.equal(base.atlas?.rowCount,286);assert.equal(base.atlas.rows.length,286);assert.equal(new Set(base.atlas.rows).size,286);
 assert.equal(base.sourceCohort,digest(base.sourceHashes));
 assert.equal(atlas?.filename,'people-cohort-292-after-ending-life.png');assert.notEqual(atlas.filename,base.atlas.filename);
 assert.equal(atlas.rowCount,292);assert.equal(atlas.rows.length,292);assert.deepEqual(atlas.rows.slice(0,286),base.atlas.rows);
 assert.deepEqual(atlas.rows.slice(286),CONTINUING_LIFE_CAST.map(r=>r[0]));
 for(const[k,v]of Object.entries({width:256,height:7008,columns:16,frameWidth:16,frameHeight:24}))assert.equal(atlas[k],v);
 for(const k of ['legacyRowCount','legacyPNG_SHA256'])assert.equal(atlas[k],base.atlas[k]);
 assert.equal(atlasAsset.path,'assets/opening/'+atlas.filename);assert.equal(atlasAsset.rowCount,292);assert.deepEqual(atlasAsset.rows,atlas.rows);
 for(const[k,v]of Object.entries({width:256,height:7008,columns:16,frameWidth:16,frameHeight:24}))assert.equal(atlasAsset[k],v);
 assert(/^[a-f0-9]{64}$/.test(atlasAsset.sha256));assert(Number.isSafeInteger(atlasAsset.bytes)&&atlasAsset.bytes>0);
 assert(sourceHashes&&Object.keys(sourceHashes).length>0);
 for(const[f,h]of Object.entries(sourceHashes)){assert(typeof f==='string'&&!f.startsWith('/')&&!f.split('/').includes('..')&&/^[a-f0-9]{64}$/.test(h));if(Object.hasOwn(base.sourceHashes,f))assert.equal(h,base.sourceHashes[f],'Earlier source pins cannot be replaced');}
 for(const r of blueprint.packBlueprint.models.filter(r=>!Object.hasOwn(blueprint.models,r.id)))assert.deepEqual(base.models[r.id],r,'Canonical models must retain their genuine ending rows');
 for(const id of Object.keys(blueprint.models))assert(!Object.hasOwn(base.models,id),'Life cannot replace an earlier model');
 const sourceCohort=digest({...base.sourceHashes,...sourceHashes});
 const oldPeople=blueprint.packBlueprint.assets.find(a=>a.key==='opening:people');assert(oldPeople);
 const {earlierPrefixPixelSHA256:unused,...people}=oldPeople;
 const newPeople={...people,path:atlasAsset.path,sha256:atlasAsset.sha256,bytes:atlasAsset.bytes,width:256,height:7008,frameWidth:16,frameHeight:24};
 if(atlasAsset.originalPrefixPixelSHA256!==undefined){assert(/^[a-f0-9]{64}$/.test(atlasAsset.originalPrefixPixelSHA256));newPeople.earlierPrefixPixelSHA256=atlasAsset.originalPrefixPixelSHA256;}
 const assets=blueprint.packBlueprint.assets.map(a=>a.key==='opening:people'?newPeople:structuredClone(a));
 const {version:oldVersion,...oldBody}=blueprint.packBlueprint;
 const body={...oldBody,sourceCohort,assets,nativePeopleAtlas:structuredClone(atlas),bytes:assets.reduce((n,a)=>n+a.bytes,0)};
 const pack={...body,version:digest(body)};
 assert.equal(blueprint.finitePathAPI.sha256,'c8606d503b5894734ade4de62bba10950ca5b3288067af8b2ede6fc9c70e5874');
 await pin(blueprint.finitePathAPI);
 const finite=await import(pathToFileURL(path.resolve(ROOT,blueprint.finitePathAPI.path)).href);
 await finite.worldContentPacksVerifyManifest(pack,pack.version);
 assert.equal(pack.assets.length,100);assert.equal(pack.models.length,59);assert.deepEqual(pack.maps,Object.keys(CONTINUING_LIFE_IDS));
 return {schema:1,places:4,baseSourceCohort:base.sourceCohort,connected:true,nativeAssetsReady:true,saveSchemaReady:true,sourceHashes:structuredClone(sourceHashes),atlas:structuredClone(atlas),models:structuredClone(blueprint.models),pack};
}
