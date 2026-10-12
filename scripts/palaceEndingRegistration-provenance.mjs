// Exact separately executed bridges, including the frozen normal-only guarded pointer.
import assert from 'node:assert/strict';
import {palaceEndingRegistrationJSON as json,palaceEndingRegistrationBytes as bytes,palaceEndingRegistrationSHA as sha} from './palaceEndingRegistration-io.mjs';
export async function palaceEndingRegistrationExecutableProvenance(){
 const record=await json('.local/palaceEndingRegistration/executable-inputs.json');
 for(const[file,h]of Object.entries(record.pins))assert.equal(sha(await bytes(file)),h,file);
 return{publicReviewBridge:record.publicReviewBridge,guardedNormalCanvasBridge:record.guardedNormalCanvasBridge,actualChildLoadedSourceHashes:record.pins,declaredDirectModuleImports:true,creditedLearning:false,originalEndingDriverExecuted:false};
}
