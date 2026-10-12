import assert from 'node:assert/strict';
const once=(s,a,b)=>{assert.equal(s.split(a).length,2,a);return s.replace(a,b);};
const frameSpans=[
 ["import {v13ManifestMap} from './coastalPlayedV13Admission-policy.mjs';\n",''],
 ['const bytes=v13Bytes,manifests=v13ManifestMap();',"const bytes=v13Bytes,manifests={15:{file:'.local/boatyardKeyboardControlContinuation/preparation15/manifest.json',sha256:'75a26451ae4db7b91413d87dac617fab3f663b9b161c46454b6ec2445823ffb8'}};"],
 ['assert([9,10,11,12,13].includes(g?.version));','assert.equal(g?.version,15);'],
 ["assert([8,9,10,11,12,13].includes(version));if(version===8){assert.equal(result.guidedContinuation.actualTrialFrames,undefined);assert.equal(result.trial?.actualTrialFrameContinuation,undefined);return{sourceContractOnly:true,version:8};}","assert.equal(version,15);assert.equal(result.guidedContinuation.version,15);"],
 ["if(result.mode!=='normal'||![9,10,11,12,13].some(version=>manifests[version]?.file===result.guidedContinuation?.manifest))return;","assert.equal(result.mode,'normal');assert.equal(result.guidedContinuation?.version,15);assert.equal(result.guidedContinuation.manifest,manifests[15].file);assert.equal(result.guidedContinuation.manifestSHA256,manifests[15].sha256);"]
];
const names=[['v13ValidateTrialFrames','validateKeyboard15TrialFrames'],['v13ValidateTrialState','validateKeyboard15TrialState'],['v13VerifyRunBackupPointers','verifyKeyboard15RunBackupPointers']];
export function deriveKeyboard15Frames(before){let s=before;for(const[a,b]of frameSpans)s=once(s,a,b);for(const[a,b]of names)s=s.replaceAll(a,b);return s;}
export function restoreKeyboard15Frames(after){let s=after;for(const[a,b]of names.toReversed())s=s.replaceAll(b,a);for(const[a,b]of frameSpans.toReversed()){if(b===''){const at="import {COASTAL_BOATYARD_DISTRICT} from '../src/data/oasis/coastalBoatyardCurriculum.js';\n";s=once(s,at,at+a);}else s=once(s,b,a);}return s;}
const oldGuard="assert(result&&child,'The new whole15 predicate requires its real result and closed external child');records(operations);for(const r of[result,child])for(const k of['sourceOnly','sourceFixtureOnly','synthetic','fixture','neverPlayedParent'])assert.notEqual(r[k],true);";
const newGuard="assert(result&&child,'The new whole15 predicate requires its real result and closed external child');records(operations,fixture);if(fixture){for(const r of[result,child]){assert.equal(r.sourceFixtureOnly,true);assert.equal(r.neverPlayedParent,true);}}else for(const r of[result,child])for(const k of['sourceOnly','sourceFixtureOnly','synthetic','fixture','neverPlayedParent'])assert.notEqual(r[k],true);";
const wholeSpans=[
 ["import {v13ValidateAuthoredTurns,v13ValidateTrialFrames} from './coastalPlayedV13Admission-core.mjs';","import {v13ValidateAuthoredTurns} from './coastalPlayedV13Admission-core.mjs';\nimport {validateKeyboard15TrialFrames} from './boatyardKeyboardTrialFrameContinuationFrames.mjs';"],
 ['export function validateBoatyardKeyboardControlContinuationRuntime({operations,result,child}={}){','function wholeKeyboard15({operations,result,child}={},fixture=false){'],
 [oldGuard,newGuard],
 ['assert.equal(r.finalFrame.syntheticDocument,false);','assert.equal(r.finalFrame.syntheticDocument,fixture);'],
 ['v13ValidateAuthoredTurns(result);v13ValidateTrialFrames(result);','v13ValidateAuthoredTurns(result);validateKeyboard15TrialFrames(result);']
];
const tail="\nexport function validateBoatyardKeyboardTrialFrameContinuationRuntime(input){return wholeKeyboard15(input);}\nexport function validateBoatyardKeyboardTrialFrameContinuationSourceFixture(input){return {...wholeKeyboard15(input,true),sourceFixtureOnly:true,neverPlayedParent:true,actualGame:false,actualClosedWholeChild:false};}\n";
export function deriveKeyboard15Whole(before){let s=before;for(const[a,b]of wholeSpans)s=once(s,a,b);return s+tail;}
export function restoreKeyboard15Whole(after){assert(after.endsWith(tail));let s=after.slice(0,-tail.length);for(const[a,b]of wholeSpans.toReversed())s=once(s,b,a);return s;}
