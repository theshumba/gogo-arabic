// Preserve exact frozen predecessors and existing real outcomes. No cohort or run is created.
import fs from 'node:fs/promises';import path from 'node:path';import assert from 'node:assert/strict';
import {V9_ROOT as ROOT,v9Bytes as bytes,v9SHA as sha,v9Space as space,verifyV9Frozen} from './coastalPlayedV9Admission-core.mjs';
export {ROOT,bytes,sha,space};export const NS='.local/coastalPlayedV10Admission';
export const V9_READY={file:'.local/coastalPlayedV9Admission/coastalPlayedV9Admission-ready-source-hashes.json',sha256:'3f883f2cdf6d62dab715d04e6da2ed8647e486ef6ec1ba3cf8fa69ed366b0e9f'};
export const V10_READY={file:'.local/boatyardCanvasAdmission/ready-source-hashes.json',sha256:'6564e78c510decb05a968a91c35e8de09d6577b2e3fc6e32258059abe959f2be'};
export const ENDING_READY={file:'.local/palaceEndingRegistration/palaceEndingRegistration-ready-source-hashes-v2.json',sha256:'bf9de8f3038a1fac03bdf236a9288996ce91382112f0a88cf290eb163e344e72'};
export async function v10Protected(){const p=JSON.parse(await bytes(NS+'/protected-before.json'));for(const[f,h]of Object.entries(p.pins))assert.equal(sha(await bytes(f)),h,f);return p;}
export async function v10Baseline(){await space();assert.equal(await fs.stat(path.join(ROOT,NS+'/protected-before.json')).catch(()=>null),null);await verifyV9Frozen();const pins={};
 for(const pin of [V9_READY,V10_READY,ENDING_READY]){assert.equal(sha(await bytes(pin.file)),pin.sha256);const r=JSON.parse(await bytes(pin.file));Object.assign(pins,{[pin.file]:pin.sha256},r.files,r.privateArtifactPins,r.previousFrozenReceipts||{});}
 for(const f of ['.local/coastalPlayedV9Admission/protected-before.json','.local/boatyardCanvasAdmission/protected-before.json']){pins[f]=sha(await bytes(f));Object.assign(pins,JSON.parse(await bytes(f)).pins);}
 const resources=JSON.parse(await bytes('docs/complete-game/coastalPlayedV9AdmissionResources.json'));for(const role of [resources.existingActualReaderV8,resources.existingActualPublicV6])for(const pin of role.pins){if(pins[pin.file])assert.equal(pins[pin.file],pin.sha256);pins[pin.file]=pin.sha256;}
 for(const[f,h]of Object.entries(pins))assert.equal(sha(await bytes(f)),h,f);
 const p={sourceOnly:true,sourcePreparationReady:false,pins,frozenV9:V9_READY,frozenV10Diagnostic:V10_READY,frozenEnding:ENDING_READY,actualReaderVersion:8,actualPublicVersion:6,normal10AllowedOnlyWithActualGenuineWhole:true,actualWholeParentsCreated:0,actualCohortsCreated:0,actualPlansCreated:0,sharedWrites:0,published:false};
 await fs.mkdir(path.join(ROOT,NS),{recursive:true});await fs.writeFile(path.join(ROOT,NS+'/protected-before.json'),JSON.stringify(p,null,2)+'\n',{flag:'wx'});return{sourceOnly:true,protectedPins:Object.keys(pins).length,actualCohort:false,actualPlan:false,actualBrowser:false,published:false};}
if(process.argv[1]===new URL(import.meta.url).pathname)console.log(JSON.stringify(await v10Baseline()));
