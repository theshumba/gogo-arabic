import fs from 'node:fs/promises';
import path from 'node:path';
import assert from 'node:assert/strict';
import {pin,ref,physical,stable} from './campaignCompletePreviewCore.mjs';

const parents={
  server:{path:'scripts/campaignCompletePocketStoryProductServe.mjs',sha256:'c6d8b89c5e32ec9f4759d97eb1f6ef49e99f3a6996c8e414011221df5b3a2679'},
  finalizer:{path:'scripts/campaignCompletePlayableProductNextFinalize.mjs',sha256:'e3b1073c7b50b53d7db5060479ac15706c859d7f9431ff7324d8f1612e60ca88'},
  launcher:{path:'scripts/campaignCompletePocketProductLauncher.mjs',sha256:'a553637f63052502f82c9d457c62ce6c1c902ad4f4a3d3feb0272be27e4b53d0'},
  promoter:{path:'scripts/campaignCompleteLatestLauncherPromote.mjs',sha256:'1173f6ca47f51dc10e6f9ce2a3cbb4a507fd663f2acdc29c0787f45047f65ff8'},
};
const currentManifest={path:'.local/campaignCompletePlayableProduct/launch-next/20261013T011127789-85039/launcher-manifest.json',sha256:'512ad20e58eb0724c8b1654ae8bd77a437dc14acb6d6ee9f85c197feb58b2ff3'};
const currentPromotion={path:'.local/campaignCompletePlayableProduct/launcher-promotions/20261013T011224887Z-85091/promotion-receipt.json',sha256:'5f72fa5692f66b3d7789173d9b7400fb0218a37895e0332599546d527a2be37a'};
await pin(currentManifest);await pin(currentPromotion);
const one=(source,before,after)=>{assert.equal(source.split(before).length,2,'Expected one source edit: '+before);return source.replace(before,after);};
const write=async(file,source)=>{await fs.mkdir(path.dirname(physical(file)),{recursive:true});await fs.writeFile(physical(file),source,{flag:'wx'});return ref(file);};
const outputs={};
let server=(await pin(parents.server)).toString().replaceAll('3250','3252');
server=one(server,"const RECITATION_NATIVE='.local/campaignCompletePocketRecitations/builds/';","const RECITATION_NATIVE='.local/campaignCompletePocketRecitations/builds/';\nconst NEXT_NATIVE='.local/campaignCompleteNextNative/builds/';");
server=one(server,'row.path.startsWith(NATIVE)||row.path.startsWith(RECITATION_NATIVE)','row.path.startsWith(NATIVE)||row.path.startsWith(RECITATION_NATIVE)||row.path.startsWith(NEXT_NATIVE)');
server=one(server,'product.nativeArtifacts.path.startsWith(NATIVE)||product.nativeArtifacts.path.startsWith(RECITATION_NATIVE)','product.nativeArtifacts.path.startsWith(NATIVE)||product.nativeArtifacts.path.startsWith(RECITATION_NATIVE)||product.nativeArtifacts.path.startsWith(NEXT_NATIVE)');
outputs.server=await write('scripts/campaignCompleteNextProductServe.mjs',server);
outputs.finalizer=await write('scripts/campaignCompleteNextProductFinalize.mjs',(await pin(parents.finalizer)).toString().replaceAll('3250','3252'));
let launcher=(await pin(parents.launcher)).toString().replaceAll('3250','3252').replaceAll('campaignCompletePocketStoryProductServe.mjs','campaignCompleteNextProductServe.mjs').replaceAll('campaignCompletePocketProductLauncher.mjs','campaignCompleteNextProductLauncher.mjs');
outputs.launcher=await write('scripts/campaignCompleteNextProductLauncher.mjs',launcher);
let promoter=(await pin(parents.promoter)).toString().replaceAll('3250','3252');
const previous="const oldRef={path:'.local/campaignCompletePlayableProduct/launch/20261012T235838473-75229/launcher-manifest.json',sha256:'3ececa9e7a0b48c9b0f36538ed11d5a36e1a4aa8785d20ee556c388b0c3db6bf'};";
promoter=one(promoter,previous,'const oldRef='+JSON.stringify(currentManifest)+';\nconst oldPromotionRef='+JSON.stringify(currentPromotion)+';\nconst oldPromotion=JSON.parse(await pin(oldPromotionRef));');
promoter=one(promoter,'assert.equal(old.launcher.path,target);','assert.equal(oldPromotion.launcher.path,target);assert.equal(oldPromotion.launcher.sha256,old.launcher.sha256);assert.deepEqual(oldPromotion.nextManifest,oldRef);');
promoter=one(promoter,'previousManifest:oldRef,nextManifest:manifestRef','previousManifest:oldRef,previousPromotion:oldPromotionRef,nextManifest:manifestRef');
outputs.promoter=await write('scripts/campaignCompleteNextProductPromote.mjs',promoter);
const receipt=await write('.local/campaignCompleteNextProduct/tools-v1/receipt.json',stable({schemaVersion:1,kind:'explicit-local-product-tool-successors',constructor:await ref('scripts/campaignCompleteNextProductToolsPrepare.mjs'),actualChildPID:process.pid,atUTC:new Date().toISOString(),parents,currentManifest,currentPromotion,outputs,origin:'http://127.0.0.1:3252',nativeArtifactPrefix:'.local/campaignCompleteNextNative/builds/',previousSourceUnchanged:true,serverStarted:false,desktopChanged:false,browserOpened:false,testsRun:false,published:false}));
console.log(JSON.stringify({receipt,outputs,published:false}));
