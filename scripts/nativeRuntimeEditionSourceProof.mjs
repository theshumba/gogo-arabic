// Independent executable source/byte/transaction closure proof, no player, browser or network.
import fs from 'node:fs/promises';import assert from 'node:assert/strict';import path from 'node:path';import {pathToFileURL}from'node:url';import{execFileSync}from'node:child_process';
import {transform}from'esbuild';import{nativeRuntimeEditionSHA as sha}from'./nativeRuntimeEditionCompile.mjs';
import {nativeRuntimeEditionIndex}from'../src/services/nativeRuntimeEditionIndex.js';
import{worldStreamingProjectedPictures,worldStreamingSelection,WORLD_STREAMING_LIMITS}from'../src/services/worldStreamingManifest.js';
import{nativePeopleAtlasFrame}from'../src/data/oasis/nativePeopleAtlas.js';
import{worldContentPacksStableJSON as stable}from'../src/services/worldContentPacksManifest.js';
const out='.local/nativeRuntimeEdition';let comparisons=0;
function eq(a,b,label){assert.equal(a,b,label);comparisons++;}
const results=[];
for(const id of ['current231','futureBoatyard237']){
 const receipt=JSON.parse(await fs.readFile(out+'/candidates/'+id+'/nativeRuntimeEdition-candidates.json'));
 const raw=JSON.parse(await fs.readFile(receipt.catalogue.file)),e=await nativeRuntimeEditionIndex(raw);
 eq(sha(await fs.readFile(receipt.catalogue.file)),receipt.catalogue.sha256,'Catalogue bytes');
 for(const row of receipt.rows){eq(sha(await fs.readFile(row.beforeSource)),row.beforeSHA256,'Host source guard');eq(sha(await fs.readFile(row.beforeArchive)),row.beforeSHA256,'Before bytes retained');eq(sha(await fs.readFile(row.candidate)),row.afterSHA256,'Candidate bytes');
   const candidate=(await fs.readFile(row.candidate)).toString(),before=(await fs.readFile(row.beforeArchive)).toString();await transform(candidate,{loader:row.file.endsWith('.jsx')?'jsx':'js',format:'esm'});
   if(row.file.endsWith('store.js')){eq(candidate.slice(candidate.indexOf('  middleware:')),before.slice(before.indexOf('  middleware:')),'Original middleware tail exact');eq(candidate.slice(candidate.indexOf('const rootReducer ='),candidate.indexOf('export const createFreshGameState')),before.slice(before.indexOf('const rootReducer ='),before.indexOf('export const createFreshGameState')),'Original combineReducers slices exact');}
 }
 const graph=await import(pathToFileURL(path.resolve(out+'/graphs/'+id+'/src/data/opening/placements.js.mjs')).href);
 const journeyModule=await import(pathToFileURL(path.resolve(out+'/graphs/'+id+'/src/data/oasis/journey.js.mjs')).href);
 const baseJourney=journeyModule.freshOasisJourney();const fixtures=[{name:'fresh-source-fixture',facts:{},journey:baseJourney}];
 const watered=structuredClone(baseJourney);watered.groves.watered=true;watered.groves.ring='returned';fixtures.push({name:'watered-and-returned-source-fixture',facts:{errand:true,bread:true,delivered:true},journey:watered});
 for(const variant of ['warehouse-first','court-first'])for(let count=0;count<=4;count++){
   const j=structuredClone(baseJourney);j.coastalArrival.work={version:1,variant,checked:true,revised:count>=2,correctionConfirmed:count>=2,tasks:['take-one','deliver-one','take-two','deliver-two'].slice(0,count),held:count===1?'one':count===3?'two':null,reported:count===4};
   fixtures.push({name:'arrival-finite-work-'+variant+'-'+count+'-source-fixture',facts:{},journey:j});
 }
 const lifeModule=await import(pathToFileURL(path.resolve(out+'/graphs/'+id+'/src/data/oasis/life.js.mjs')).href);
 for(const phase of ['mixing','baking']){const life={...lifeModule.freshOasisLife(),town:lifeModule.townAtMinute(0)};life.town.phase=phase;life.town.channelRepaired=true;life.town.stock.bread=3;life.town.bag.bread=1;fixtures.push({name:'native-town-'+phase+'-source-fixture',facts:{},journey:structuredClone(baseJourney),life});}
 if(id==='futureBoatyard237'){
  const workModule=await import(pathToFileURL(path.resolve(out+'/graphs/'+id+'/src/data/oasis/coastalBoatyardWork.js.mjs')).href);
  for(const variant of workModule.COASTAL_BOATYARD_VARIANTS)for(let n=0;n<=7;n++){
   const j=structuredClone(baseJourney),w={...workModule.freshCoastalBoatyardWork(),variant,originalChecked:true,hullChecked:n>=4,measured:n>=4,revised:n>=4,sailChecked:n===7,reported:n===7,tasks:workModule.COASTAL_BOATYARD_WORK_STEPS.slice(0,n),held:n>=1&&n<4?'kit':n===5?'raw-patch':n===6?'stitched-patch':null};
   workModule.validateCoastalBoatyardWork(w);j.coastalBoatyard.work=w;fixtures.push({name:'boatyard-finite-work-'+variant+'-'+n+'-source-fixture',facts:{},journey:j});
  }
 }
 let mapClosures=0,maxDecoded=0,maxImages=0;const uncovered=[];
 for(const fixture of fixtures)for(const id of Object.keys(e.maps)){
   const projected=graph.getOpeningMap(id,fixture.facts,fixture.life||null,undefined,fixture.journey),manifest=e.packs[e.maps[id].district],pictures=worldStreamingProjectedPictures(projected);
   for(const key of pictures)if(!manifest.assets.some(a=>a.key===key))uncovered.push({fixture:fixture.name,map:id,key});
   if(uncovered.length)continue;
   const selection=await worldStreamingSelection(manifest,{mapId:id,pictures},e.sourceCohort);
   assert(selection.assets.length<=WORLD_STREAMING_LIMITS.residentEntries,'Do not relax cache entry bounds');assert(selection.decodedBytes<=WORLD_STREAMING_LIMITS.residentBytes);assert(selection.encodedBytes<=WORLD_STREAMING_LIMITS.encodedBytes);
   maxDecoded=Math.max(maxDecoded,selection.decodedBytes);maxImages=Math.max(maxImages,selection.assets.length);mapClosures++;
 }
 assert.deepEqual(uncovered,[],'Every actual projected picture must be present');
 const pins=JSON.parse(await fs.readFile(out+'/editions/'+e.id+'/nativeRuntimeEdition-media-pins.json'));
 for(const row of Object.values(pins)){const bytes=await fs.readFile(row.actual);eq(sha(bytes),row.sha256,'Actual media SHA');eq(bytes.length,row.bytes,'Actual media size');}
 const sourceRows=Object.entries(e.sourceHashes);
 for(const [file,hash] of sourceRows){let actual=file;
   if(file.startsWith('unapplied-host:'))actual=e.hostComposition.find(row=>row.file===file.slice(15))?.candidate;
   else if(receipt.applicationPrerequisite){const app=JSON.parse(await fs.readFile(receipt.applicationPrerequisite.file));actual=app.rows.find(row=>row.file===file)?.candidate||file;}
   assert(actual,'Exact logical source resolver');eq(sha(await fs.readFile(actual)),hash,'Exact source/cohort pin '+file);
 }
 results.push({edition:e.id,sourceCohort:e.sourceCohort,inputSourceCohort:e.inputSourceCohort,maps:Object.keys(e.maps).length,cast:e.atlas.rows.length,modelRows:Object.keys(e.models).length,fixtures:fixtures.map(f=>f.name),projectedMapClosures:mapClosures,maxDeclaredDecodedRGBABytes:maxDecoded,maxImageEntries:maxImages,actualInstalledPacks:false});
}
const current=JSON.parse(await fs.readFile('src/services/nativeRuntimeEditionCurrent.json')),future=JSON.parse(await fs.readFile('src/services/nativeRuntimeEditionFutureBoatyard.json'));
for(const row of current.atlas.rows)for(const direction of ['down','left','right','up'])for(let walkFrame=0;walkFrame<4;walkFrame++)eq(nativePeopleAtlasFrame(current.atlas.rows,{look:row,direction,walkFrame}),nativePeopleAtlasFrame(future.atlas.rows,{look:row,direction,walkFrame}),'Original 3472 frame numbers retained');
for(const [id,row]of Object.entries(current.models))eq(stable(row),stable(future.models[id]),'Existing canonical meaning/clip rows retained');
const futurePins=JSON.parse(await fs.readFile(out+'/editions/futureBoatyard237/nativeRuntimeEdition-media-pins.json'));
const atlasPath=futurePins['public/assets/opening/'+future.atlas.filename].actual;
const pixels=JSON.parse(execFileSync('python3',['-c',`from PIL import Image\nimport hashlib,json,sys\na=Image.open('public/assets/opening/people.png').convert('RGBA');b=Image.open(sys.argv[1]).convert('RGBA')\nassert a.size==(256,5208) and b.size==(256,5352)\np=b.crop((0,0,*a.size));assert a.tobytes()==p.tobytes()\nprint(json.dumps({'originalPNG_SHA256':hashlib.sha256(open('public/assets/opening/people.png','rb').read()).hexdigest(),'originalRGBA_SHA256':hashlib.sha256(a.tobytes()).hexdigest(),'futurePrefixRGBA_SHA256':hashlib.sha256(p.tobytes()).hexdigest(),'frames':3472,'decodedPrefixExact':True}))`,atlasPath],{encoding:'utf8'}));
const report={schema:1,sourceOnly:true,actualBrowser:false,actualNetwork:false,actualPlayback:false,actualBuild:false,sharedWrites:0,comparisons,editions:results,decodedAtlasPrefix:pixels,installedOfflineAcceptance:false,performanceAcceptance:false,notes:['Declared RGBA and entry bounds are source accounting, not JS heap, GPU, measured performance or human duration.','All work/history cases are named source fixtures, not normal parents or played journeys.']};
await fs.writeFile(out+'/nativeRuntimeEdition-source-proof.json',JSON.stringify(report,null,2)+'\n');console.log(JSON.stringify(report));
