// Actual private source graph and native compiler data. No application, game build or played acceptance.
import fs from 'node:fs/promises';
import path from 'node:path';
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {palaceEndingRegistrationKernel,palaceEndingRegistrationBrowserSourceGraph} from './palaceEndingRegistration-graph.mjs';
import {PALACE_ENDING_REGISTRATION_ROOT as ROOT,PALACE_ENDING_REGISTRATION_NORMAL_DATA as NORMAL_DATA,PALACE_ENDING_REGISTRATION_PLACEMENTS as PLACEMENTS,PALACE_ENDING_REGISTRATION_BROWSER_SOURCE as BROWSER_SOURCE,palaceEndingRegistrationJSON as json,palaceEndingRegistrationBytes as bytes,palaceEndingRegistrationSHA as sha} from './palaceEndingRegistration-io.mjs';

const baseline=await json('.local/palaceEndingRegistration/composition-baseline.json'),descriptor=await json(baseline.previousData);
assert.equal(sha(await bytes(descriptor.file)),descriptor.sha256);
const parent=await import(pathToFileURL(path.join(ROOT,descriptor.file)).href);
const existing=await json(NORMAL_DATA).catch(error=>{if(error.code==='ENOENT')return null;throw error;});
if(existing)assert.equal(sha(await bytes(existing.file)),existing.sha256);
const normal=existing?{...existing,kernel:await import(pathToFileURL(path.join(ROOT,existing.file)).href)}:await palaceEndingRegistrationKernel(),k=normal.kernel;
const plain=value=>JSON.parse(JSON.stringify(value));
const counts={places:Object.keys(k.OPENING_PLACEMENTS.maps).length,cast:k.OPENING_PLACEMENTS.peopleRows.length,definitions:Object.keys(k.WORDS).length,trials:Object.keys(k.NATIVE_TRIALS).length};
assert.deepEqual(counts,{places:300,cast:286,definitions:818,trials:56});
assert.deepEqual(k.OPENING_PLACEMENTS.peopleRows.slice(0,285),parent.OPENING_PLACEMENTS.peopleRows);assert.equal(k.OPENING_PLACEMENTS.peopleRows[285],'palaceEndingSakina');
assert.deepEqual(plain(k.WORDS),plain(parent.WORDS));assert.deepEqual(plain(k.NATIVE_TRIALS),plain(parent.NATIVE_TRIALS));assert.deepEqual(plain(k.NATIVE_TRIAL_MOMENTS),plain(parent.NATIVE_TRIAL_MOMENTS));
let oldMaps=0;
for(const[id,old]of Object.entries(parent.OPENING_PLACEMENTS.maps)){
 const next=k.OPENING_PLACEMENTS.maps[id];assert(next,id);
 if(id!=='palaceScholarRoom')assert.deepEqual(plain(next),plain(old),id);
 else{
  const before=plain(old),after=plain(next),prior=before.interactions.find(row=>row.id==='palaceScholar-ending-door'),door=after.interactions.find(row=>row.id==='palaceScholar-ending-door');
  assert.equal(prior.requiresIntegration,true);assert.equal(door.requiresIntegration,false);assert.equal(door.requiresPalaceEndingSequence,true);
  delete prior.requiresIntegration;delete door.requiresIntegration;delete door.requiresPalaceEndingSequence;assert.deepEqual(after,before,'Only the exact guarded original Scholar ending doorway changes');
 }
 oldMaps++;
}
assert.equal(oldMaps,299);assert.equal(k.PALACE_ENDING_WORDS.length,13);assert.equal(new Set(k.PALACE_ENDING_WORDS).size,13);assert(k.PALACE_ENDING_WORDS.includes('tasalsul'));assert(!k.PALACE_ENDING_WORDS.includes('palaceAudienceSequence'));
for(const id of k.PALACE_ENDING_WORDS)assert(k.WORDS[id],id);
const root={opening:{profile:'reader',map:'palaceScholarRoom',facts:{royalMasterPassed:true}},oasisJourney:{...k.freshOasisJourney(),campaign:{met:[...k.PALACE_ENDING_PAGES],pages:[...k.PALACE_ENDING_PAGES],arrivals:[]}}};
assert.equal(k.palaceEndingRegistrationAvailable(root),false);assert.equal(k.coastalPlayerIntegrationGate(root,{requiresPalaceEndingSequence:true}),false);assert.equal(k.coastalPlayerIntegrationDestinationAllowed(root,'palaceEndingRoom'),false);
let chapters=0;
for(const phase of Object.keys(k.PALACE_ENDING_DEMO_MOMENTS)){
 const leaf=k.palaceEndingDemoMoment(phase),map=k.palaceEndingRegistrationProjectMap(k.OPENING_PLACEMENTS.maps.palaceEndingRoom,{palaceEnding:leaf},{demo:true}),space=k.palaceEndingRegistrationSpaces({palaceScholarRoom:{objects:[{id:'palaceScholar-ending-door',warp:{to:'palaceEndingRoom'}}]}},{palaceEnding:leaf},true).palaceEndingRoom;
 const books=map.sprites.filter(row=>row.objectId==='palaceEnding-manuscript');assert.equal(books.length,leaf.work.assembled&&!leaf.work.held?1:0);
 assert.deepEqual(map.supports,k.OPENING_PLACEMENTS.maps.palaceEndingRoom.supports);assert.deepEqual(map.blocked,k.OPENING_PLACEMENTS.maps.palaceEndingRoom.blocked);
 if(phase==='place'){const desk=space.objects.find(row=>row.id==='palaceEnding-presentation-table');assert.equal(desk.activity,'palace-ending-place');assert.equal(desk.coastalPlayerIntegrationMomentId,desk.id);}
 if(books.length){const support=map.supports.find(row=>row.id===books[0].supportId);assert(support);assert.equal(books[0].width,16);assert.equal(books[0].height,16);}
 chapters++;
}
for(const[file,h]of Object.entries(baseline.pins))assert.equal(sha(await bytes(file)),h,file);
const placements=JSON.stringify(k.OPENING_PLACEMENTS,null,2)+'\n',placementFile=PLACEMENTS;
const oldPlacement=await bytes(placementFile).catch(error=>{if(error.code==='ENOENT')return null;throw error;});if(oldPlacement)assert.equal(oldPlacement.toString(),placements);else await fs.writeFile(placementFile,placements,{flag:'wx'});
if(!existing)await fs.writeFile(NORMAL_DATA,JSON.stringify({sourceOnly:true,file:normal.file,sha256:normal.sha256,mode:'normal'},null,2)+'\n',{flag:'wx'});
const browser=await palaceEndingRegistrationBrowserSourceGraph();await fs.writeFile(BROWSER_SOURCE,JSON.stringify(browser,null,2)+'\n',{flag:'wx'});
const result={sourceOnly:true,scholarGraphPinned:true,compositionReady:true,counts,previousCounts:baseline.previousCounts,oldMapsExact:299,exactGuardedScholarDoorOnly:true,priorCastRowsExact:285,newCastRows:1,canonicalFamiliarWords:13,newDefinitions:0,newTrials:0,newPages:0,newLearningStrength:0,demoNativeProjectionChapters:chapters,originalOwnerAndScholarPinsExact:true,browserSourceFiles:browser.files,ordinaryGameCompilation:0,actualBrowser:0,actualGenuineParents:0,actualPlayerAcceptance:false,sharedWrites:0,published:false};
await fs.writeFile('.local/palaceEndingRegistration/source-proof-v4.json',JSON.stringify(result,null,2)+'\n',{flag:'wx'});console.log(JSON.stringify(result));
