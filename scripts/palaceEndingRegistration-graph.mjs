// Bounded private source modules only. Never an ordinary game build or a real played parent.
import fs from 'node:fs/promises';
import path from 'node:path';
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {build} from 'esbuild';
import {PALACE_ENDING_REGISTRATION_ROOT as ROOT,PALACE_ENDING_REGISTRATION_PROPOSAL as PROPOSAL,palaceEndingRegistrationBytes as bytes,palaceEndingRegistrationJSON as json,palaceEndingRegistrationSHA as sha,palaceEndingRegistrationSpace as space} from './palaceEndingRegistration-io.mjs';

export async function palaceEndingRegistrationGraph(){
 const receipt=await json(PROPOSAL),baseline=await json('.local/palaceEndingRegistration/composition-baseline.json');
 assert.equal(receipt.sourceOnly,true);assert.equal(receipt.applied,false);assert.equal(receipt.scholarGraphPinned,true);
 for(const[f,h]of Object.entries(baseline.pins))assert.equal(sha(await bytes(f)),h,f);
 for(const row of receipt.baseInputs)assert.equal(sha(await bytes(row.file)),row.sha256,row.file);
 const overrides=new Map();for(const row of receipt.files){const b=await bytes(row.candidate);assert.equal(sha(b),row.afterSHA256,row.candidate);if(!row.file.endsWith('.py'))overrides.set(path.join(ROOT,row.file),b.toString());}
 const plugin={name:'exact-final-manuscript-source-only',setup(api){
  api.onResolve({filter:/./},a=>{if(a.path.startsWith('.')){const f=path.resolve(path.dirname(a.importer||ROOT+'/entry.mjs'),a.path);if(overrides.has(f))return{path:f};}});
  api.onLoad({filter:/./},a=>overrides.has(a.path)?{contents:overrides.get(a.path),resolveDir:path.dirname(a.path),loader:a.path.endsWith('.json')?'json':a.path.endsWith('.jsx')?'jsx':'js'}:undefined);
 }};
 return{receipt,plugin};
}
let serial=0;
export async function palaceEndingRegistrationKernel(mode='normal'){
 assert(['normal','demo'].includes(mode));await space(8388608);const{plugin}=await palaceEndingRegistrationGraph();
 const file='.local/palaceEndingRegistration/fixtures/kernel-'+mode+'-'+process.pid+'-'+(++serial)+'.mjs';
 const entry=String.raw`export{OPENING_PLACEMENTS,getOpeningMap,openingBlocked,buildOpeningPlacements}from'./src/data/opening/placements.js';
export{WORDS,wordModality}from'./src/data/opening/learning.js';
export{NATIVE_TRIALS,NATIVE_TRIAL_MOMENTS}from'./src/data/oasis/districtTrials.js';
export{freshOasisJourney,validateOasisJourney}from'./src/data/oasis/journey.js';
export{default as journeyReducer,palaceEndingRegistrationCommand,setDemoPalaceEndingRegistrationMoment,resetDemoPalaceEndingRegistration}from'./src/store/slices/oasisJourneySlice.js';
export{default as openingReducer}from'./src/store/slices/openingSlice.js';
export{default as demoReducer,resetDemoPalaceEndingRegistrationChecks}from'./src/store/slices/demoSlice.js';
export{buildBackup,readBackup}from'./src/services/saveManager.js';
export{PALACE_ENDING_WORDS,PALACE_ENDING_PAGES,PALACE_ENDING_PHASES,freshPalaceEnding,validatePalaceEnding,palaceEndingConversation,palaceEndingTurn,palaceEndingLine,palaceEndingContract}from'./src/data/oasis/palaceEnding.js';
export{PALACE_ENDING_SPACES,PALACE_ENDING_MAP,PALACE_ENDING_PERSON,PALACE_ENDING_ASSEMBLY,PALACE_ENDING_BOOK,PALACE_ENDING_DESK,PALACE_ENDING_CAST,PALACE_ENDING_IDS,PALACE_ENDING_ART}from'./src/data/oasis/palaceEndingPlaces.js';
export{palaceEndingPrerequisites,canonicalPalaceEndingCommand}from'./src/data/oasis/palaceEndingCommands.js';
export{palaceEndingCommandResult,withPalaceEndingLeaf}from'./src/data/oasis/palaceEndingSave.js';
export{palaceEndingDemoMoment,PALACE_ENDING_DEMO_MOMENTS}from'./src/data/oasis/palaceEndingDemo.js';
export{palaceEndingRegistrationAvailable,palaceEndingRegistrationRetainsEarlier,palaceEndingRegistrationCommandAction,palaceEndingRegistrationSpaces,palaceEndingRegistrationMomentAllowed,palaceEndingRegistrationMomentTarget,palaceEndingRegistrationAudioBinding,palaceEndingRegistrationContinueRoute,palaceEndingRegistrationDemoPose,palaceEndingRegistrationProjectMap}from'./src/data/oasis/PalaceEndingRegistrationBridge.js';
export{palaceEndingDrawCarry}from'./src/data/oasis/palaceEndingSceneBridge.js';
export{palaceEndingPlayerCarry,projectPalaceEndingSpace,projectPalaceEndingMap}from'./src/data/oasis/palaceEndingProjection.js';
export{palaceEndingAudioSources,palaceEndingAudioBinding}from'./src/data/oasis/palaceEndingAudio.js';
export{palaceScholarPassed,palaceScholarPrerequisites}from'./src/data/oasis/palaceScholarReadiness.js';
export{freshPalaceScholar,validatePalaceScholar}from'./src/data/oasis/palaceScholar.js';
export{PALACE_SCHOLAR_WORDS,PALACE_SCHOLAR_PREVIOUS_PAGES}from'./src/data/oasis/palaceScholarCurriculum.js';
export{PALACE_SCHOLAR_DEMO_MOMENTS}from'./src/data/oasis/palaceScholarDemo.js';
export{coastalPlayerIntegrationSpaces,coastalPlayerIntegrationMomentTarget}from'./src/data/oasis/coastalPlayerIntegrationSpaces.js';
export{coastalPlayerIntegrationPhysicalCurrent}from'./src/data/oasis/coastalPlayerIntegrationActions.js';
export{coastalPlayerIntegrationGate,coastalPlayerIntegrationDestinationAllowed,coastalPlayerIntegrationDrawCarry}from'./src/data/oasis/coastalPlayerIntegrationScene.js';
export{default as PalaceEndingMoment}from'./src/components/Opening/PalaceEndingMoment.jsx';
export{default as PalaceEndingConnectedMoment}from'./src/components/Opening/PalaceEndingRegistrationConnectedMoment.jsx';
export{default as manifests}from'./src/data/opening/coastalPlayerIntegrationAudioBindings.json';
export{default as audioModels}from'./src/data/opening/coastalPlayerIntegrationAudioModels.json';`;
 const r=await build({stdin:{contents:entry,resolveDir:ROOT},bundle:true,platform:'node',format:'esm',packages:'external',write:false,outfile:path.join(ROOT,file),logLevel:'silent',jsx:'automatic',loader:{'.css':'empty'},define:{'import.meta.env':'{}'},plugins:[plugin]});
 await space(r.outputFiles[0].contents.length);await fs.mkdir(path.dirname(path.join(ROOT,file)),{recursive:true});await fs.writeFile(path.join(ROOT,file),r.outputFiles[0].contents,{flag:'wx'});
 const prior=global.window;global.window={location:{search:'?mode='+mode},sessionStorage:{setItem(){},getItem(){return mode;}}};
 try{return{kernel:await import(pathToFileURL(path.join(ROOT,file)).href),file,sha256:sha(r.outputFiles[0].contents),sourceOnly:true,mode};}finally{if(prior===undefined)delete global.window;else global.window=prior;}
}
export async function palaceEndingRegistrationBrowserSourceGraph(){
 const{plugin}=await palaceEndingRegistrationGraph();await space(8388608);
 const out=path.join(ROOT,'.local/palaceEndingRegistration/source-browser-'+process.pid);
 const r=await build({absWorkingDir:ROOT,entryPoints:['src/components/Opening/OpeningWorld.jsx','src/game/scenes/OpeningScene.js'],bundle:true,platform:'browser',format:'esm',packages:'external',write:false,outdir:out,metafile:true,logLevel:'silent',jsx:'automatic',loader:{'.css':'empty','.png':'dataurl','.jpg':'dataurl','.svg':'dataurl','.woff2':'dataurl'},define:{'import.meta.env':'{}'},plugins:[plugin]});
 await space(r.outputFiles.reduce((sum,row)=>sum+row.contents.length,0));await fs.mkdir(out,{recursive:true});
 for(const row of r.outputFiles){await fs.mkdir(path.dirname(row.path),{recursive:true});await fs.writeFile(row.path,row.contents,{flag:'wx'});}
 await fs.writeFile(out+'/metafile.json',JSON.stringify(r.metafile,null,2)+'\n',{flag:'wx'});
 return{sourceOnly:true,ordinaryGameCompilation:false,actualBrowser:0,files:r.outputFiles.map(row=>({file:path.relative(ROOT,row.path),sha256:sha(row.contents)})),metafile:path.relative(ROOT,out+'/metafile.json')};
}
