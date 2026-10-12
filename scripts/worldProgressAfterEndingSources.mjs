// Narrow local source linking. This never builds, opens or plays a game.
import fs from 'node:fs/promises';
import path from 'node:path';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {fileURLToPath} from 'node:url';
import {build} from 'esbuild';
import {continuingLifeAfterEndingSurfaceRecipe} from './continuingLifeAfterEndingCompositionRecipes.mjs';

export const ROOT=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
export const OUT='.local/worldProgressAfterEnding';
export const sha=bytes=>createHash('sha256').update(bytes).digest('hex');
export const FROZEN=Object.freeze({
  native:{path:'.local/palaceEndingNativeHostComposition/ready-source-hashes.json',sha256:'10edcd801cec517ca520e11c4a233738450494199aedca117c3737f3568c9023'},
  nativeManifest:{path:'.local/palaceEndingNativeHostComposition/manifest-v5.json',sha256:'5af37b820907aedc1b8d3b6886dc081e7c6c84cf1ee4290205ae429bae44f3cb'},
  endingProposal:{path:'.local/palaceEndingRegistration/source-v4/proposal.json',sha256:'429f6549e17dca808184100c7faaa38089b0dc09f69e46549bb13aa8cd3c58c0'},
  afterEnding:{path:'.local/continuingLifeAfterEndingComposition/ready-source-hashes.json',sha256:'02a032671354c5d7e54d41b5b2bcaa620a0f6aca85784a40441de42772d95ba8'},
  root:{path:'.local/continuingLifeAfterEndingRootExecution/ready-source-hashes.json',sha256:'0dabab22b6c507a0923a6973dc61be7007137c964f6a36c505c22f560fb0d90a'},
  normal:{path:'.local/continuingLifeNormalPublicContinuation/ready-source-hashes.json',sha256:'73c3bd0af675f873aa08bf1620961c0d21029069f29bec9847651fe66c705fb1'},
  appliedSource:{path:'scripts/continuingLifeNormalPublicContinuationAppliedSource.mjs',sha256:'86b3d12257145e27b45c222a48e9abf7e1b13192025d3c0dd50d41395c2f2301'},
  recipe:{path:'scripts/continuingLifeAfterEndingCompositionRecipes.mjs',sha256:'41f1cf5665f80f04441bdd20f17ff02effa6de54a652d9aa4e06f61b39cf6941'},
});
export async function read(file){
  assert(typeof file==='string'&&!path.isAbsolute(file)&&!file.split(/[\\/]/).includes('..'));
  const absolute=path.join(ROOT,file);
  assert.equal(await fs.realpath(absolute),absolute,'No indirect private/source path');
  return fs.readFile(absolute);
}
export async function pin(reference){const bytes=await read(reference.path);assert.equal(sha(bytes),reference.sha256,reference.path);return bytes;}
export async function writeNew(file,value){
  assert(file.startsWith(OUT+'/')&&!file.split('/').includes('..'));
  const free=await fs.statfs(ROOT,{bigint:true});assert(free.bavail*free.bsize>=1610612736n);
  await fs.mkdir(path.dirname(path.join(ROOT,file)),{recursive:true});
  await fs.writeFile(path.join(ROOT,file),typeof value==='string'||Buffer.isBuffer(value)?value:JSON.stringify(value,null,2)+'\n',{flag:'wx'});
  return{path:file,sha256:sha(await read(file))};
}
export async function frozenInputs(){
  const records={};for(const[key,reference]of Object.entries(FROZEN)){
    const bytes=await pin(reference);if(reference.path.endsWith('.json'))records[key]=JSON.parse(bytes);
  }
  const pins={};for(const key of['native','afterEnding','root','normal'])for(const[file,hash]of Object.entries({...records[key].files,...records[key].privateArtifactPins,...records[key].protectedPins})){
    assert(!pins[file]||pins[file]===hash,'Frozen ancestors disagree: '+file);pins[file]=hash;
  }
  const old=JSON.parse(await read('.local/worldProgressMigration/ready-source-hashes.json'));
  for(const field of['sourceHashes','retainedSourceHashes','protectedPins'])for(const[file,hash]of Object.entries(old[field]||{})){
    assert(!pins[file]||pins[file]===hash);pins[file]=hash;
  }
  for(const reference of Object.values(FROZEN))pins[reference.path]=reference.sha256;
  for(const[file,hash]of Object.entries(records.endingProposal.ownerMixedFilePins))pins[file]=hash;
  return{records,pins,ownerPins:records.endingProposal.ownerMixedFilePins};
}
export async function baseline(){
  const input=await frozenInputs();
  for(const[file,hash]of Object.entries(input.pins))await pin({path:file,sha256:hash});
  const file=OUT+'/baseline-v1.json';
  try{return JSON.parse(await read(file));}catch(error){if(error.code!=='ENOENT')throw error;}
  const result={schemaVersion:1,sourceOnly:true,frozen:FROZEN,pins:input.pins,ownerPins:input.ownerPins,
    actualApplied:false,actualClientAcceptance:false,actualServiceAcceptance:false,actualGenuineParent:false,actualGame:false,published:false};
  await writeNew(file,result);return result;
}
export async function assertUnchanged(){const b=await baseline();for(const[file,hash]of Object.entries(b.pins))await pin({path:file,sha256:hash});return{protectedPins:Object.keys(b.pins).length,ownerPins:Object.keys(b.ownerPins).length,unchanged:true};}

export async function sourceKernel(schema,{product=true,admitted=null,bindingModule=null,target='source'}={}){
  assert(['nativeEnding300','afterEndingLife304'].includes(schema));
  assert(['source','client','backend'].includes(target));
  const{records,pins}=await frozenInputs(),overrides=new Map(),origins=new Map();
  for(const row of records.endingProposal.files){if(!row.file.endsWith('.py')){
    const reference={path:row.candidate,sha256:row.afterSHA256};overrides.set(path.join(ROOT,row.file),(await pin(reference)).toString());origins.set(row.file,reference);
  }}
  for(const row of records.nativeManifest.nativeRows){if(!row.file.endsWith('.py')){
    overrides.set(path.join(ROOT,row.file),(await pin(row.candidate)).toString());origins.set(row.file,row.candidate);
  }}
  if(schema==='afterEndingLife304'){
    const logical='src/services/saveManager.js',before=overrides.get(path.join(ROOT,logical));
    const recipe=continuingLifeAfterEndingSurfaceRecipe('saveManager',before);
    overrides.set(path.join(ROOT,logical),recipe.source);
    assert.equal(sha(recipe.source),'a02b57ac6757f7cb35c64d0e33915c70d3c6907fee1d24ef67cd5b99f908d735');
    origins.set(logical,{...origins.get(logical),derivedSHA256:sha(recipe.source),recipe:FROZEN.recipe,sourceFixtureOnly:true});
  }
  if(admitted!==null){
    const api=await import('./worldProgressAfterEndingRootBind.mjs');assert(api.isWorldProgressAfterEndingActualAdmission(admitted),'Fixture/caller metadata cannot supply an actual admission');
    assert.equal(admitted.request.schema,schema);assert(bindingModule);
    for(const row of admitted.rows){overrides.set(path.join(ROOT,row.file),(await pin(row)).toString());origins.set(row.file,{path:row.path,sha256:row.sha256});}
    const logical='src/services/worldProgressAfterEndingBinding.js';overrides.set(path.join(ROOT,logical),(await pin(bindingModule)).toString());origins.set(logical,bindingModule);
  }else assert.equal(bindingModule,null,'An applied binding requires genuine admission');
  const productPath='src/services/worldProgressAfterEndingPolicy.js';
  let exists=false;try{await fs.access(path.join(ROOT,productPath));exists=true;}catch(error){if(error.code!=='ENOENT')throw error;}
  const publicModules=['src/services/worldProgressAfterEndingPolicy.js','src/services/worldProgressAfterEndingSave.js',...(target!=='backend'?['src/services/worldProgressAfterEndingClient.js']:[]),...(target!=='client'?['src/services/worldProgressAfterEndingBackend.js']:[])];
  const productExports=[];if(product&&exists)for(const file of publicModules){try{await fs.access(path.join(ROOT,file));productExports.push(`export * from './${file}';`);}catch(error){if(error.code!=='ENOENT')throw error;}}
  const entry=`export * from './src/data/oasis/journey.js';
export {buildBackup,readBackup} from './src/services/saveManager.js';
export {PALACE_ENDING_PAGES,freshPalaceEnding,applyPalaceEndingEvent,palaceEndingConversation,palaceEndingContract} from './src/data/oasis/palaceEnding.js';
export {freshContinuingLife,applyContinuingLife,validateContinuingLife,continuingLifeAvailable} from './src/data/oasis/continuingLife.js';
export {NATIVE_TRIALS} from './src/data/oasis/districtTrials.js';
${productExports.join('\n')}`;
  const loadedPins={},plugin={name:'exact-ending-save-source-fixture',setup(api){
    const retained='world-progress-retained-original';
    // Retained V1/V2 validation gets its complete original import tree, not the300 overlay.
    api.onResolve({filter:/worldProgressMigration(?:Codec|Policy)\.js$/},a=>a.namespace!==retained?{path:path.resolve(path.dirname(a.importer||path.join(ROOT,'entry.mjs')),a.path),namespace:retained}:undefined);
    api.onResolve({filter:/^\./,namespace:retained},a=>({path:path.resolve(path.dirname(a.importer),a.path),namespace:retained}));
    api.onLoad({filter:/./,namespace:retained},async a=>{
      const logical=path.relative(ROOT,a.path),bytes=await fs.readFile(a.path);if(pins[logical])assert.equal(sha(bytes),pins[logical],logical);
      loadedPins['retained:'+logical]={physical:logical,sha256:sha(bytes),retainedOriginal:true};
      return{contents:bytes.toString(),resolveDir:path.dirname(a.path),loader:a.path.endsWith('.json')?'json':'js'};
    });
    api.onResolve({filter:/^\./},a=>{const file=path.resolve(path.dirname(a.importer||path.join(ROOT,'entry.mjs')),a.path);if(overrides.has(file))return{path:file};});
    api.onLoad({filter:/./},async a=>{
      if(!a.path.startsWith(ROOT+'/')||a.path.includes('/node_modules/'))return;
      const logical=path.relative(ROOT,a.path),origin=origins.get(logical);
      const bytes=overrides.has(a.path)?Buffer.from(overrides.get(a.path)):await fs.readFile(a.path);
      const expected=origin?.derivedSHA256||origin?.sha256||pins[logical];
      if(!logical.startsWith('src/services/worldProgressAfterEnding')&&expected)assert.equal(sha(bytes),expected,logical);
      loadedPins[logical]={physical:origin?.path||logical,sha256:sha(bytes),...(origin?.sourceFixtureOnly?{sourceFixtureOnly:true,derivedFrom:origin}: {})};
      return{contents:bytes.toString(),resolveDir:path.dirname(a.path),loader:a.path.endsWith('.json')?'json':a.path.endsWith('.jsx')?'jsx':'js'};
    });
  }};
  const output=await build({stdin:{contents:entry,resolveDir:ROOT},bundle:true,minify:true,platform:target==='client'?'browser':'node',format:'esm',write:false,logLevel:'silent',define:{'import.meta.env':'{}'},plugins:[plugin]});
  assert.equal(output.outputFiles.length,1);const bytes=output.outputFiles[0].contents;assert(bytes.length<8*1024*1024,'Bounded schema/protocol source graph exceeds8MiB: '+bytes.length);
  const kernel=await import('data:text/javascript;base64,'+Buffer.from(bytes).toString('base64'));
  if(product&&!exists){
    const old=await import('../src/services/worldProgressMigrationPolicy.js');
    const codec=await import('../src/services/worldProgressMigrationCodec.js');
    kernelFallback.set(kernel,{createWorldProgressAfterEndingPolicy:()=>({...old.worldProgressMigrationPolicy,prepare:raw=>codec.worldProgressMigrationMigrate(raw,{confirmed:true})})});
  }
  return{kernel,...kernelFallback.get(kernel),bundle:bytes,sourceOnly:admitted===null,sourceFixtureOnly:admitted===null,actualApplied:admitted!==null,actualClientAcceptance:false,
    actualServiceAcceptance:false,actualGenuineParent:false,schema,bytes:bytes.length,sha256:sha(bytes),loadedPins};
}
const kernelFallback=new WeakMap();
