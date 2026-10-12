// Only actual applied NativeHost16/RootExecution13 sources can produce product modules.
import fs from 'node:fs/promises';
import path from 'node:path';
import assert from 'node:assert/strict';
import {fileURLToPath} from 'node:url';
import {ROOT,OUT,FROZEN,read,pin,sha,baseline,sourceKernel,writeNew} from './worldProgressAfterEndingSources.mjs';
import {worldProgressAfterEndingSchema} from '../src/services/worldProgressAfterEndingSchemas.js';
import {cloudSnapshotContinuationStable as stable} from '../src/services/cloudSnapshotContinuationPolicy.js';
import {runtimeGuard} from './palaceEndingNativeHostCompositionRoot.mjs';
import {sourceApplicationAdmission} from './continuingLifeAfterEndingRootExecutionCore.mjs';
import {continuingLifeNormalAppliedProcess} from './continuingLifeNormalPublicContinuationAppliedSource.mjs';
import {continuingLifeAfterEndingSurfaceRecipe} from './continuingLifeAfterEndingCompositionRecipes.mjs';

const admissions=new WeakSet();
const freeze=value=>{if(value&&typeof value==='object'){Object.values(value).forEach(freeze);Object.freeze(value);}return value;};
function genuine(value){for(const key of['fixture','sourceOnly','sourceFixture','sourceFixtureOnly','synthetic','predecessorFixture','demoOnly'])if(value?.[key]===true)throw Error('A genuine actual source application is required; fixture admission is forbidden');}
function shape(request){
  const registered=worldProgressAfterEndingSchema(request?.schema);genuine(request);
  const keys=['schemaVersion','schema','name','application',request.schema==='nativeEnding300'?'runtime':'sourceManifest'];
  if(Object.keys(request||{}).sort().join('|')!==keys.sort().join('|'))throw Error('The exact source binding request fields are required');
  assert.equal(request.schemaVersion,1);assert(/^[A-Za-z0-9_-]{1,64}$/.test(request.name));
  return registered;
}
function rowsMap(rows){const map=new Map();for(const row of rows){assert(typeof row.file==='string'&&row.file.startsWith('src/')&&!row.file.split('/').includes('..'));map.set(row.file,{file:row.file,path:row.path,sha256:row.sha256});}return map;}

export async function admitWorldProgressAfterEndingActualSource(request){
  const registered=shape(request);await baseline();
  const process=await continuingLifeNormalAppliedProcess(request.application);let rows,sourceManifest,baseSourceRoot;
  if(request.schema==='nativeEnding300'){
    const native=await runtimeGuard(request.runtime,request.application.tool),v=native.v;
    genuine(v);assert.equal(v.actualPrivateSourceApplied,true);assert.equal(v.actualParentValidated,true);
    assert.equal(request.application.driver.path,'scripts/palaceEndingNativeHostCompositionRoot.mjs');
    const nativeReady=JSON.parse(await pin(FROZEN.native));assert.equal(request.application.driver.sha256,nativeReady.files[request.application.driver.path]);
    const raw=JSON.parse((await read(process.rawLog)).toString().trim());assert.deepEqual(raw.runtime,request.runtime);assert.equal(raw.actualPrivateSourceApplied,true);
    rows=rowsMap(v.sourceRows.filter(row=>row.file.startsWith('src/')));sourceManifest=v.applied;baseSourceRoot=v.baseSourceRoot;
    assert.equal(native.index.id,'palaceEnding300');assert.equal(Object.keys(native.index.maps).length,300);assert.equal(native.index.atlas.rowCount,286);
  }else{
    const after=await sourceApplicationAdmission(request.sourceManifest,request.application);genuine(after.manifest);
    assert.equal(after.manifest.actualApplied,true);assert.equal(after.manifest.actualConnectedSaveSchema,true);
    assert.equal(after.manifest.edition,'continuingLifeAfterEnding304');
    rows=rowsMap([...after.cohort.sourceRows,...after.manifest.sourceRows].filter(row=>row.file.startsWith('src/')));
    sourceManifest=request.sourceManifest;baseSourceRoot=after.cohort.baseSourceRoot;
  }
  for(const[key,reference]of Object.entries(registered.sources)){
    await pin(reference);if(!reference.file)continue;
    const actual=rows.get(reference.file);
    if(reference.file==='src/services/saveManager.js'&&request.schema==='afterEndingLife304'){
      assert(actual,'Actual304 public backup codec missing');const recipe=continuingLifeAfterEndingSurfaceRecipe('saveManager',(await pin(reference)).toString());
      assert.equal(sha(recipe.source),reference.afterSHA256,'Exact304 public backup source pin changed');assert.equal(actual.sha256,reference.afterSHA256);
      assert.equal((await pin(actual)).toString(),recipe.source,'Actual304 must use the exact applied public codec recipe');
    }else if(actual){assert.equal(actual.sha256,reference.sha256,key);await pin(actual);}
    else{
      // Unchanged authored Life modules are inherited or copied by the existing exact admission.
      assert(reference.path.startsWith('src/'),'Required actual ending validator is missing: '+key);
      const physical=baseSourceRoot+'/'+reference.file;assert.equal(sha(await read(physical)),reference.sha256,key);
      rows.set(reference.file,{file:reference.file,path:physical,sha256:reference.sha256});
    }
  }
  const binding={schemaVersion:1,schema:request.schema,registrySHA256:sha(stable(registered)),sources:registered.sources,
    sourceManifest,application:request.application,actualSourceApplicationObserved:true};
  const admitted=freeze({request,registered,binding,rows:[...rows.values()],baseSourceRoot,applicationChildPID:process.actualChildPID});
  admissions.add(admitted);return admitted;
}
export function isWorldProgressAfterEndingActualAdmission(value){return admissions.has(value);}

export async function prepareWorldProgressAfterEndingBinding(request){
  const admitted=await admitWorldProgressAfterEndingActualSource(request),directory=OUT+'/root-preparations/'+request.name;
  await assert.rejects(fs.access(path.join(ROOT,directory)),{code:'ENOENT'});
  const bindingModule=await writeNew(directory+'/applied-binding.js','export const worldProgressAfterEndingAppliedBinding='+JSON.stringify(admitted.binding)+';\n');
  const modules={};for(const target of['client','backend']){
    const source=await sourceKernel(request.schema,{admitted,bindingModule,target});
    modules[target]=await writeNew(directory+'/'+target+'-integration.mjs',Buffer.from(source.bundle));
    await writeNew(directory+'/'+target+'-loaded-source-pins.json',{schema:request.schema,sourceOnly:false,loadedPins:source.loadedPins,bytes:source.bytes,sha256:source.sha256,
      actualSourceApplicationObserved:true,actualClientAcceptance:false,actualServiceAcceptance:false,actualGame:false,published:false});
  }
  const receipt=await writeNew(directory+'/binding-receipt.json',{schemaVersion:1,schema:request.schema,registrySHA256:admitted.binding.registrySHA256,
    sourceManifest:admitted.binding.sourceManifest,application:request.application,bindingModule,modules,actualSourceApplicationObserved:true,
    actualSourceApplicationChildPID:admitted.applicationChildPID,actualClientAcceptance:false,actualServiceAcceptance:false,actualCompiledGame:false,
    actualGame:false,actualPlayerAcceptance:false,published:false});
  return{receipt,bindingModule,modules,actualSourceApplicationObserved:true,actualClientAcceptance:false,actualServiceAcceptance:false,actualGame:false,published:false};
}
if(process.argv[1]===fileURLToPath(import.meta.url)){
  assert.equal(process.env.WORLD_PROGRESS_AFTER_ENDING_ROOT_BIND,'1');assert.equal(process.argv.length,4);
  const request=JSON.parse(await pin({path:process.argv[2],sha256:process.argv[3]}));console.log(JSON.stringify(await prepareWorldProgressAfterEndingBinding(request)));
}
