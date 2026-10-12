// Definition fixtures exercise metadata only. They cannot become genuine ending parents.
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {blueprint,inputs} from './continuingLifeFiniteMediaBinding-core.mjs';
const api=await import('./continuingLifeAfterEndingFiniteBindingCore.mjs').catch(e=>{if(e.code==='ERR_MODULE_NOT_FOUND')return {};throw e;});
assert.equal(typeof api.continuingLifeAfterEndingFiniteBindingCandidate,'function','The separate 300/286 to 304/292 binding is missing');
const graph=JSON.parse(await readFile(new URL('../.local/continuingLifeAfterEndingComposition/source-graph-proof-v4.json',import.meta.url)));
const b=await blueprint(),{base:old}=await inputs();
const base={...structuredClone(old),id:'palaceEnding300',maps:Object.fromEntries(graph.baseMapIds.map((id,i)=>[id,old.maps[id]||{id,width:1,height:1,district:'source-fixture-only',portals:[],models:[]}]))};
base.atlas={...old.atlas,filename:'people-cohort-286.png',rowCount:286,rows:graph.baseCastRows,height:6864};
const atlas={...base.atlas,filename:'people-cohort-292-after-ending-life.png',rowCount:292,rows:graph.castRows,height:7008};
const asset={file:'.local/source-fixture-only/people.png',path:'assets/opening/'+atlas.filename,sha256:'a'.repeat(64),bytes:12345,width:256,height:7008,frameWidth:16,frameHeight:24,columns:16,rowCount:292,rows:graph.castRows};
const request={base,blueprint:b,atlas,atlasAsset:asset,sourceHashes:{'.local/source-fixture-only/connection.js':'b'.repeat(64)}};
const binding=await api.continuingLifeAfterEndingFiniteBindingCandidate(request);
assert.equal(binding.baseSourceCohort,old.sourceCohort);
assert.equal(binding.atlas.rowCount,292);
assert.equal(binding.pack.assets.length,100);
assert.equal(binding.pack.models.length,59);
assert.equal(Object.keys(binding.models).length,50);
const before=b.packBlueprint.assets.filter(a=>a.key!=='opening:people'),after=binding.pack.assets.filter(a=>a.key!=='opening:people');
assert.deepEqual(after,before,'Every other asset must retain its old descriptor');
assert.deepEqual(binding.pack.models,b.packBlueprint.models,'Models remain exact, including canonical m4a references');
assert.equal(binding.pack.assets.find(a=>a.key==='opening:people').height,7008);
assert(!binding.pack.assets.some(a=>a.path.includes('people-cohort-229')));
assert.deepEqual(base.maps,request.base.maps);
let cases=1;
for(const mutate of [
 r=>{r.base=structuredClone(old);},
 r=>{r.atlas.rowCount=229;},
 r=>{r.atlas.rows[285]='wrong-earlier-person';},
 r=>{[r.atlas.rows[286],r.atlas.rows[287]]=[r.atlas.rows[287],r.atlas.rows[286]];},
 r=>{r.atlasAsset.height=5496;},
 r=>{r.atlasAsset.path='assets/opening/people-cohort-229-life.png';},
 r=>{r.sourceHashes={};},
 r=>{r.sourceHashes={...r.base.sourceHashes,[Object.keys(r.base.sourceHashes)[0]]:'c'.repeat(64)};},
 r=>{r.base.models.bayt.ar='unverified model';},
 r=>{r.blueprint.packBlueprint.assets.find(a=>a.key==='opening:ground:continuingLifehome').sha256='d'.repeat(64);},
]){const r=structuredClone(request);mutate(r);await assert.rejects(api.continuingLifeAfterEndingFiniteBindingCandidate(r));cases++;}
console.log(JSON.stringify({sourceOnly:true,syntheticMetadataOnly:true,cases,oldMapsPreserved:300,assets:100,models:59,nonAtlasDescriptorsPreserved:99,actualGenuineParent:false,actualAtlasMaterialized:false,actualCompile:false,actualBrowser:false,published:false}));
