import fs from 'node:fs/promises';
import path from 'node:path';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {fileURLToPath} from 'node:url';
export const ROOT=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..'),OUT='.local/continuingLifeNativePublicJourney';
export const sha=b=>createHash('sha256').update(b).digest('hex'),read=f=>fs.readFile(path.resolve(ROOT,f));
export const ANCESTORS={
 life:{path:'.local/continuingLifeNativeHostComposition/ready-source-hashes.json',sha256:'193dc79a43a8309a39c6f73396eed5c0bd41035dba84331f072ed5a14f7f0182'},
 binding:{path:'.local/continuingLifeFiniteMediaBinding/ready-source-hashes.json',sha256:'d201bbd2dc8af391280f9eb699a4aa9fd4bc73e303645f47de9cfef19dd818a5'},
 artifact:{path:'.local/continuingLifeFiniteMediaProof/ready-source-hashes.json',sha256:'6f777752aba06a4e3c459b7fbec7c34743bc54f37c5dc095df2f567371ae0122'},
 memory:{path:'.local/nativeCompileMemoryContinuation/ready-source-hashes.json',sha256:'dd546ef35867dfa047e08546e4cda4de13ccbe0618da7a4bff4462cb000c0927'},
 directory:{path:'.local/continuingLifeNativeCompileDirectory/ready-source-hashes.json',sha256:'c600277b92427481b9cf57c4bc1e17e60f8fa0f3ef93bd8fd24028a2ec5e47ed'},
 virtual:{path:'.local/continuingLifeNativeCompileVirtual/ready-source-hashes.json',sha256:'5d00dd17a07eab425922826db2d512f90b7e9cec29949ed048185ad27f013dc2'},
 pack:{path:'.local/nativePackStorageContinuation/ready-source-hashes-v3.json',sha256:'14aa8293a7e7b2f9b5c297e9c7650f98d024728d1ef6c7048e75c1c58d2585dc'},
 historicalPlan:{path:'.local/nativeDownloadControls/root-plans/reader-download-controls-20261012T063010Z/reader-download-controls-authorized-plan.json',sha256:'2fa5093f42edb8491e6ac41a350fed1bad79aca68e7997bb286e3dd6064f3b9c'}
};
export async function capacity(){const s=await fs.statfs(ROOT,{bigint:true}),free=s.bavail*s.bsize;assert(free>=1610612736n,'Keep 1.5 GiB reserve');return Number(free);}
export async function pin(r){assert(r&&typeof r.path==='string'&&!path.isAbsolute(r.path)&&!r.path.split('/').includes('..')&&/^[a-f0-9]{64}$/.test(r.sha256));const f=path.resolve(ROOT,r.path),s=await fs.lstat(f);assert(s.isFile()&&!s.isSymbolicLink());assert.equal(await fs.realpath(f),f);const b=await read(r.path);assert.equal(sha(b),r.sha256,r.path);return b;}
export async function ref(f){return {path:f,sha256:sha(await read(f))};}
export async function writeNew(f,v){assert(f.startsWith(OUT+'/')||f.startsWith('docs/complete-game/continuingLifeNativePublicJourney'));await capacity();await fs.mkdir(path.dirname(path.resolve(ROOT,f)),{recursive:true});await fs.writeFile(path.resolve(ROOT,f),typeof v==='string'?v:JSON.stringify(v,null,2)+'\n',{flag:'wx'});return ref(f);}
export async function ancestors(){const out={};for(const [k,r]of Object.entries(ANCESTORS))out[k]=JSON.parse(await pin(r));return out;}
export async function manifest(){const m=JSON.parse(await read(OUT+'/manifest.json'));assert.equal(m.schemaVersion,1);assert.deepEqual(m.ancestors,ANCESTORS);for(const r of [...m.helperPins,...m.overrides.flatMap(r=>[r.canonical,r.before,r.loaded])])await pin(r);for(const [f,h]of Object.entries(m.protectedPins))await pin({path:f,sha256:h});const d=JSON.parse(await pin(m.declaration));validateDeclaration(d);return {m,d};}
export function outputPath(output){const p=path.resolve(ROOT,output);assert(p.startsWith(path.join(ROOT,OUT,'runs')+path.sep)&&p!==path.join(ROOT,OUT,'runs'),'Use only a fresh Life public journey child output');return p;}
export function validateCompiledShape(c){assert.equal(c.schemaVersion,1);assert.equal(c.actualPrivateCompiled,true);for(const[k,v]of Object.entries({rendererInputCount:33,originalRendererInputCount:16,expandedMapCount:241,expandedAtlasRows:229,physicalMediaFiles:4126,originalFiniteMediaFiles:4035,newMaterializedFiles:91,canonicalReferences:9,assetClosure:100,packModels:59}))assert.equal(c[k],v,k);assert.equal(c.actualInstalled,false);assert.equal(c.actualWholeJourney,false);assert.equal(c.actualPlayerAcceptance,false);assert(c.runtime?.path&&c.nativeIndex?.path&&c.compileTerminals?.length===2&&c.actualRendererInputPins&&c.actualWorkerInputPins);return true;}
export function validateDeclaration(d){assert.equal(d.schemaVersion,1);assert.equal(d.sourceOnly,true);assert.equal(d.normalLifeParent,null);assert.equal(d.normalLifeActionsAuthorized,false);assert.equal(d.normalEightPagesAndPlayedEndingRequired,true);assert.equal(d.afterEnding304And292Supported,false);assert.equal(d.maps.length,4);assert.equal(new Set(d.maps.map(m=>m.id)).size,4);const targets=d.maps.flatMap(m=>m.targets.map(t=>({...t,map:m.id})));assert.equal(targets.length,127);assert.equal(new Set(targets.map(t=>t.map+':'+t.id)).size,127);assert(targets.every(t=>t.momentID&&t.activity.startsWith('continuingLife-')));assert.equal(d.dynamicPictures.length,36);assert.equal(new Set(d.dynamicPictures.map(a=>a.path)).size,36);assert.equal(d.assets.length,100);assert.equal(new Set(d.assets.map(a=>a.path)).size,100);assert.equal(d.models.length,59);assert.equal(new Set(d.models.map(a=>a.id)).size,59);assert.equal(d.models.filter(a=>a.id.startsWith('cl')).length,50);for(const m of d.models)assert(d.assets.some(a=>a.path===m.path&&a.sha256===m.sha256&&a.bytes===m.bytes));for(const m of d.maps){assert.equal(m.models.length,59);assert.deepEqual([...m.models].sort(),d.models.map(r=>r.id).sort());assert.deepEqual(m.dynamicPictureKeys,[...d.dynamicPictures.map(a=>a.key)].sort());}return targets;}
export function expectedFailure(row,config){
 if(row.startedPhase==='controlled-cold-offline-destination')return true; // Original frozen native cold-failure rule.
 const phase=row.startedPhase||row.phase,u=new URL(row.url),base=new URL(config.baseURL);if(u.origin!==base.origin||!u.pathname.startsWith(base.pathname)||u.search||u.hash)return false;
 const logical=u.pathname.slice(base.pathname.length);
 if(phase==='life-unknown-request')return logical==='assets/opening/continuingLife-unregistered-probe.png'&&row.type==='response'&&row.status===503;
 return ['life-cold-offline-destination','life-download-interruption'].includes(phase)&&config.lifeAssetPaths.includes(logical)&&(row.type==='failed'||row.type==='response'&&row.status===503);
}
