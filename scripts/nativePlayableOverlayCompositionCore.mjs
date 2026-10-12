// Reference-only composition. Frozen source, media, plans and previous guards stay immutable.
import fs from 'node:fs/promises';import path from 'node:path';import assert from 'node:assert/strict';
export {ROOT,sha,pin,read,capacity,regular,relative,tree,HELPER,SCENE,LESSON,NORMAL,WORLD,CSS,NATIVE_SOURCE4_PREPARED,NATIVE_SOURCE4_COHORT,SOURCE4_BEFORE,SOURCE4_CONTROLS_PLAN} from './reviewInputHostIntegrationCore.mjs';
import {ROOT,sha,pin,read,capacity,NATIVE_COMPILER as OLD_COMPILER} from './reviewInputHostIntegrationCore.mjs';
import {reviewInputHostIntegrationInterval} from './reviewInputHostIntegrationRuntime.mjs';
export const NS='.local/nativePlayableOverlayComposition';
export const REFERENCES={
 review:{path:'.local/reviewInputHostIntegration/ready-source-hashes.json',sha256:'90e99ddc13670eb56cedb0efd70b7a7bb71059a52f464c79101a268d73675be2'},
 menu:{path:'.local/boatyardDemoMenuIntegration/composition1/ready-source-hashes.json',sha256:'8e1258124c8c91af1094fd5fb3f2751b69d808ddfa74fcef6e55a03e4330ecbc'},
 pack:{path:'.local/nativePackStorageContinuation/ready-source-hashes-v3.json',sha256:'14aa8293a7e7b2f9b5c297e9c7650f98d024728d1ef6c7048e75c1c58d2585dc'},
 resource:{path:'.local/boatyardResourceDrainContinuation/ready-source-hashes.json',sha256:'efd233e072805976146c47912957d936aa3ef5abb19ae7caac553a4237667e55'}
};
const compilerText=(await pin({path:OLD_COMPILER.candidate,sha256:OLD_COMPILER.loadedSHA256})).toString();
const oldCompilerDirectory="'.local/nativeRestoreIntegration/root-preparations'",newCompilerDirectory="'.local/nativePlayableOverlayComposition/root-preparations'";
assert.equal(compilerText.split(oldCompilerDirectory).length,2);
export const NATIVE_COMPILER={...OLD_COMPILER,candidate:NS+'/driver-candidates/scripts/nativeStreamingApplicationCompile.mjs',loadedSHA256:sha(compilerText.replace(oldCompilerDirectory,newCompilerDirectory)),retainedCompiler:OLD_COMPILER};
export function selectedEdition(id){assert.equal(id,'nativeControls237','Only the exact native Source4 combined edition is declared');return id;}
export function rootDirectory(id,name){selectedEdition(id);assert(/^root-native-playable-overlay-[A-Za-z0-9_-]+$/.test(name));return NS+'/root-preparations/'+name;}
export function rejectFixtures(value){for(const key of ['fixture','sourceFixture','sourceFixtureOnly','neverPlayedParent'])assert.notEqual(value?.[key],true,'Unearned source fixtures never admit an actual compiled host or whole');}
export async function frozenReferences(){
 await capacity();const pins={};
 for(const reference of Object.values(REFERENCES)){
  const ready=JSON.parse(await pin(reference));assert.equal(ready.sourceOnly,true);pins[reference.path]=reference.sha256;
  for(const [file,hash]of Object.entries({...ready.files,...ready.privateArtifactPins,...ready.protectedPins,...ready.externalEvidencePins,...ready.previousFrozenReceipts})){await pin({path:file,sha256:hash});if(pins[file])assert.equal(pins[file],hash);pins[file]=hash;}
 }
 return pins;
}
export async function interval(){const before=JSON.parse(await read(NS+'/protected-before.json'));for(const[file,hash]of Object.entries(before.pins))await pin({path:file,sha256:hash});await reviewInputHostIntegrationInterval();return before;}
export async function bootstrap(){await capacity();assert.equal(await fs.stat(path.join(ROOT,NS+'/protected-before.json')).catch(()=>null),null);const pins=await frozenReferences();const manifest={sourceOnly:true,pins,references:REFERENCES,largeSnapshotsCopied:0,productSourcesCopied:0,mediaCopied:0,actualApplication:false,actualCompile:false,actualWholeJourney:false,published:false};await fs.mkdir(path.join(ROOT,NS),{recursive:true});await fs.writeFile(path.join(ROOT,NS+'/protected-before.json'),JSON.stringify(manifest,null,2)+'\n',{flag:'wx'});return{sourceOnly:true,protectedPins:Object.keys(pins).length,referenceOnly:true,actualRootPreparation:false,actualCompile:false,published:false};}
if(process.argv[1]===new URL(import.meta.url).pathname)console.log(JSON.stringify(await bootstrap()));
