// Execute the candidate store interfaces in private graphs and explicit source fixtures.
// These fixtures are never saved as actual player evidence or accepted predecessors.
import fs from 'node:fs/promises';
import path from 'node:path';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {pathToFileURL} from 'node:url';
import {build} from 'esbuild';
import {coastalBoatyardSourceFixture,runCoastalBoatyardSource} from './coastalBoatyardSourceExercise.mjs';
import {coastalBoatyardSourceApproach,COASTAL_BOATYARD_DEMO_MOMENTS} from '../src/data/oasis/coastalBoatyardDemo.js';
import {coastalBoatyardPhysicalSnapshot} from '../src/data/oasis/coastalBoatyardPlayerBridge.js';
import {coastalBoatyardReadiness} from '../src/data/oasis/coastalBoatyardReadiness.js';
import {COASTAL_BOATYARD_TRIAL} from '../src/data/oasis/coastalBoatyardReadiness.js';
import {NativeGridWalker} from '../src/game/systems/NativeGridWalker.js';

const root=process.cwd(),out='.local/complete-game-evidence/coastalBoatyard-player-bridge-registration';
const sha=bytes=>createHash('sha256').update(bytes).digest('hex');
const receiptBytes=await fs.readFile(out+'/bridge-proposals.json'),receipt=JSON.parse(receiptBytes),overrides=new Map();
for(const row of [...receipt.baseFiles,...receipt.files]){
 if(row.beforeSHA256===null)await assert.rejects(fs.access(row.file),{code:'ENOENT'});
 else assert.equal(sha(await fs.readFile(row.file)),row.beforeSHA256,row.file);
 const bytes=await fs.readFile(row.candidate);assert.equal(sha(bytes),row.afterSHA256,row.candidate);
 if(!row.file.endsWith('.py'))overrides.set(path.resolve(row.file),bytes.toString());
}
for(const row of receipt.generatedJsonCandidates)overrides.set(path.resolve(row.file),await fs.readFile(row.candidate,'utf8'));
const plugin={name:'guarded-private-boatyard-bridge',setup(api){
 api.onResolve({filter:/./},args=>{if(args.path.startsWith('.')){const file=path.resolve(path.dirname(args.importer||root+'/entry.mjs'),args.path);if(overrides.has(file))return {path:file};}});
 api.onLoad({filter:/./},args=>{const text=overrides.get(args.path);if(text!==undefined)return {contents:text,loader:args.path.endsWith('.json')?'json':args.path.endsWith('.jsx')?'jsx':'js',resolveDir:path.dirname(args.path)};});
}};
const browser=await build({entryPoints:['src/components/Opening/OpeningWorld.jsx','src/game/scenes/OpeningScene.js'],bundle:true,platform:'browser',format:'esm',packages:'external',outdir:out+'/browser-graph',logLevel:'silent',metafile:true,jsx:'automatic',loader:{'.css':'empty','.png':'dataurl','.jpg':'dataurl','.svg':'dataurl','.woff2':'dataurl'},define:{'import.meta.env':'{}'},plugins:[plugin]});
await fs.writeFile(out+'/browser-graph-metafile.json',JSON.stringify(browser.metafile,null,2)+'\n');
const entry=`export {default as openingReducer,rememberCoastalBoatyard,answerOpeningWord,answerOpeningTrial} from './src/store/slices/openingSlice.js';
export {default as journeyReducer,coastalBoatyardCommand,startCoastalBoatyardTrial,resetDemoCoastalBoatyard,setDemoCoastalBoatyardMoment} from './src/store/slices/oasisJourneySlice.js';
export {default as demoReducer,resetDemoCoastalBoatyardChecks,setDemoOpeningFact,completeDemoCheck} from './src/store/slices/demoSlice.js';
export {PLAY_MODE} from './src/services/playMode.js';`;
async function kernel(mode){
 const file=path.resolve(out+'/kernel-'+mode+'.mjs');
 await build({stdin:{contents:entry,resolveDir:root,sourcefile:'coastalBoatyard-private-bridge-kernel'},bundle:true,platform:'node',format:'esm',packages:'external',outfile:file,logLevel:'silent',define:{'import.meta.env':'{}'},plugins:[plugin]});
 const previousWindow=globalThis.window;
 globalThis.window={location:{search:'?mode='+mode},sessionStorage:{setItem(){},getItem(){return mode;}}};
 try{const module=await import(pathToFileURL(file).href);assert.equal(module.PLAY_MODE,mode);return module;}
 finally{globalThis.window=previousWindow;}
}
const normal=await kernel('normal'),demo=await kernel('demo');
function store(module,fixture){
 let current={...structuredClone(fixture),opening:{...module.openingReducer(undefined,{type:'initial'}),...structuredClone(fixture.opening)},demo:{...module.demoReducer(undefined,{type:'initial'}),...structuredClone(fixture.demo||{})}};
 const getState=()=>current;
 const dispatch=action=>{if(typeof action==='function')return action(dispatch,getState);const next={...current,opening:module.openingReducer(current.opening,action),oasisJourney:module.journeyReducer(current.oasisJourney,action),demo:module.demoReducer(current.demo,action)};current=next;return action;};
 return {dispatch,getState};
}
const physical=s=>coastalBoatyardPhysicalSnapshot({map:{id:s.opening.map},walker:new NativeGridWalker(s.opening.position,()=>false)});
const branches=[];
for(const profile of ['beginner','reader','letters'])for(const variant of ['two-piece','three-piece']){
 const initial=coastalBoatyardSourceFixture(profile),s=store(normal,initial),before=structuredClone(s.getState());
 for(const pose of [null,{...physical(before),player:{...physical(before).player,x:1}},{...physical(before),playerTarget:{...physical(before).player,y:before.opening.position.y+1}},{...physical(before),entityTargets:[{map:before.opening.map,...before.opening.position}]}]){
  assert.equal(s.dispatch(normal.coastalBoatyardCommand({type:'start',variant},pose)),false);assert.deepEqual(s.getState(),before);
 }
 assert.equal(s.dispatch(normal.coastalBoatyardCommand({type:'start',variant},physical(s.getState()))),true);
 assert.equal(s.getState().oasisJourney.coastalBoatyard.phase,'welcome-talk');assert.deepEqual(s.getState().opening,before.opening);
 for(const action of [normal.setDemoCoastalBoatyardMoment({id:'reported',variant}),normal.resetDemoCoastalBoatyard(),normal.setDemoOpeningFact('coastalBoatyardPassed')]){const prior=structuredClone(s.getState());s.dispatch(action);assert.deepEqual(s.getState(),prior);}
 const source=runCoastalBoatyardSource({profile,variant}).state;
 source.opening.facts.delivered=true;
 Object.assign(source.opening,coastalBoatyardSourceApproach({map:'coastalBoatyardLaunch',person:'coastalBoatyardMarwan'}));
 source.oasisJourney.coastalBoatyard.returns=source.oasisJourney.coastalBoatyard.returns.filter(id=>id!=='mentor');
 const earned=store(normal,source),savedOpening=structuredClone(earned.getState().opening),savedPages=structuredClone(earned.getState().oasisJourney.campaign.pages);
 assert.equal(earned.dispatch(normal.coastalBoatyardCommand({type:'return',id:'mentor'},physical(earned.getState()))),true);
 assert.equal(earned.getState().opening.facts.coastalBoatyardReady,true);assert.equal(earned.getState().opening.facts.coastalBoatyardPassed,undefined);
 const at=Date.now(),payload={district:'coastalBoatyard',words:[...COASTAL_BOATYARD_TRIAL.words],token:'explicit-source-trial-'+profile+'-'+variant,calm:true,at};
 assert.equal(earned.dispatch(normal.startCoastalBoatyardTrial(payload,physical(earned.getState()))),false,'Taught-only source cards do not establish readiness');
 for(const id of payload.words)earned.dispatch(normal.answerOpeningWord({id,modality:profile==='beginner'?'listen':'read',correct:true,assisted:false,at,token:'explicit-source-recall-'+id,kind:'practice',context:earned.getState().opening.map}));
 assert.equal(coastalBoatyardReadiness(earned.getState(),at).ready,true);
 const recalled=structuredClone(earned.getState());
 for(const invalid of [{...payload,words:payload.words.slice(1)},{...payload,words:[payload.words[0],...payload.words.slice(1,-1),payload.words[0]]},{...payload,token:''},{...payload,calm:undefined}]){assert.equal(earned.dispatch(normal.startCoastalBoatyardTrial(invalid,physical(earned.getState()))),false);assert.deepEqual(earned.getState(),recalled);}
 assert.equal(earned.dispatch(normal.startCoastalBoatyardTrial(payload,physical(earned.getState()))),true);assert.equal(earned.getState().opening.trial.status,'active');
 for(const id of payload.words)earned.dispatch(normal.answerOpeningTrial({id,correct:true,assisted:false,at:at+1000,token:'explicit-source-trial-answer-'+id}));
 assert.equal(earned.getState().opening.trial.status,'passed');assert.equal(earned.getState().opening.facts.coastalBoatyardPassed,true);
 assert.deepEqual(earned.getState().oasisJourney.campaign.pages,savedPages);
 for(const key of ['letters','exchanges','requests'])assert.deepEqual(earned.getState().opening[key],savedOpening[key]);
 assert.equal(earned.getState().opening.trialHistory.at(-1).district,'coastalBoatyard');
 branches.push({profile,variant,explicitSourceFixture:true,staleAndReservedPhysicalRejected:4,normalDemoMutationsRejected:3,taughtOnlyRejected:true,invalidTrialPayloadsRejected:4,realCandidateReducerPerfectTrialAnswers:20,passedFactOnlyFromPerfectTrial:true,pagesPreserved:true});
}
let demoPresets=0;
for(const variant of ['two-piece','three-piece'])for(const id of Object.keys(COASTAL_BOATYARD_DEMO_MOMENTS)){
 const s=store(demo,coastalBoatyardSourceFixture('beginner',true)),before=structuredClone(s.getState());
 s.dispatch(demo.setDemoCoastalBoatyardMoment({id,variant}));assert(s.getState().oasisJourney.coastalBoatyard.demoSkips.length);assert.deepEqual(s.getState().opening,before.opening);assert.deepEqual(s.getState().oasisJourney.campaign,before.oasisJourney.campaign);
 s.dispatch(demo.setDemoOpeningFact('coastalBoatyardPassed'));assert.equal(s.getState().demo.opening.facts.coastalBoatyardPassed,true);assert.equal(s.getState().opening.facts.coastalBoatyardPassed,undefined);
 s.dispatch(demo.completeDemoCheck('coastalBoatyard:test'));s.dispatch(demo.completeDemoCheck('coastalArrival:retained'));
 s.dispatch(demo.resetDemoCoastalBoatyardChecks());assert.equal(s.getState().demo.completedChecks['coastalBoatyard:test'],undefined);assert(s.getState().demo.completedChecks['coastalArrival:retained']);assert.equal(s.getState().demo.opening.facts.coastalBoatyardPassed,undefined);
 s.dispatch(demo.resetDemoCoastalBoatyard());assert.equal(s.getState().oasisJourney.coastalBoatyard.phase,'idle');assert.deepEqual(s.getState().opening,before.opening);demoPresets++;
}
assert.equal(demoPresets,58);
for(const row of [...receipt.baseFiles,...receipt.files])if(row.beforeSHA256!==null)assert.equal(sha(await fs.readFile(row.file)),row.beforeSHA256,row.file);
const result={sourceOnly:true,privateCandidateExecution:true,applied:false,sharedWrites:0,productionWrites:0,bridgeProposalSHA256:sha(receiptBytes),browserGraphs:['OpeningWorld','OpeningScene'],browserGraphInputs:Object.keys(browser.metafile.inputs).length,branches,demoPresets,syntheticFixtureEndingsNotActualParents:true,actualArrivalParents:0,actualBoatyardJourneys:0,acceptedDistricts:35,acceptedPages:5,releaseReady:false,limits:'Actual candidate Redux reducers and thunks in isolated Node module graphs, using explicit source-only story/recall/trial fixtures. Full component and scene imports resolve in a private browser graph. No player journey, real elapsed recall, actual ending, spoken competence, reviewed Arabic, owner art or native voice is inferred.'};
await fs.writeFile(out+'/bridge-proof-result.json',JSON.stringify(result,null,2)+'\n');
await fs.writeFile('docs/complete-game/coastalBoatyard-player-bridge-evidence.json',JSON.stringify(result,null,2)+'\n');
console.log(JSON.stringify({browserGraphInputs:result.browserGraphInputs,sourceBranches:branches.length,demoPresets,sharedWrites:0,actualPlayerJourneys:0}));
