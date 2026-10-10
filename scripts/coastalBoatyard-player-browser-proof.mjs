// Resolve future real controls and exercise their strict preflight without a browser.
import fs from 'node:fs/promises';
import path from 'node:path';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {pathToFileURL} from 'node:url';
import {build} from 'esbuild';
import {firefox} from 'playwright';
import {coastalBoatyardPublicAction} from './coastalBoatyard-player-public-journey.mjs';
import {COASTAL_BOATYARD_DEMO_MOMENTS,coastalBoatyardDemoMoment} from '../src/data/oasis/coastalBoatyardDemo.js';

const root=process.cwd(),out='.local/complete-game-evidence/coastalBoatyard-player-browser-registration',sha=b=>createHash('sha256').update(b).digest('hex');
const bridgeBytes=await fs.readFile('.local/complete-game-evidence/coastalBoatyard-player-bridge-registration/bridge-proposals.json'),bridge=JSON.parse(bridgeBytes);
const browserBytes=await fs.readFile(out+'/browser-proposals.json'),browser=JSON.parse(browserBytes),overrides=new Map();
const rows=[...bridge.baseFiles,...bridge.files,...browser.files];
for(const row of rows){
 if(row.beforeSHA256===null)await assert.rejects(fs.access(row.file),{code:'ENOENT'});
 else assert.equal(sha(await fs.readFile(row.file)),row.beforeSHA256,row.file);
 const bytes=await fs.readFile(row.candidate);assert.equal(sha(bytes),row.afterSHA256,row.candidate);
 if(!row.file.endsWith('.py'))overrides.set(path.resolve(row.file),bytes.toString());
}
for(const row of bridge.generatedJsonCandidates)overrides.set(path.resolve(row.file),await fs.readFile(row.candidate,'utf8'));
const plugin={name:'guarded-unapplied-boatyard-browser',setup(api){
 api.onResolve({filter:/./},args=>{if(args.path.startsWith('.')){const file=path.resolve(path.dirname(args.importer||root+'/entry.mjs'),args.path);if(overrides.has(file))return {path:file};}});
 api.onLoad({filter:/./},args=>{const contents=overrides.get(args.path);if(contents!==undefined)return {contents,loader:args.path.endsWith('.json')?'json':args.path.endsWith('.jsx')?'jsx':'js',resolveDir:path.dirname(args.path)};});
}};
const graph=await build({entryPoints:['src/components/Opening/OpeningWorld.jsx','src/game/scenes/OpeningScene.js'],bundle:true,write:false,platform:'browser',format:'esm',packages:'external',outdir:out+'/combined-browser-graph',metafile:true,logLevel:'silent',jsx:'automatic',loader:{'.css':'empty','.png':'dataurl','.jpg':'dataurl','.svg':'dataurl','.woff2':'dataurl'},define:{'import.meta.env':'{}'},plugins:[plugin]});
const file=path.resolve(out+'/future-firefox-driver.mjs');
const driver=await build({entryPoints:['scripts/coastalBoatyardFirefoxDriver.mjs'],bundle:true,platform:'node',format:'esm',packages:'external',outfile:file,metafile:true,logLevel:'silent',define:{'import.meta.env':'{}'},plugins:[plugin]});
const module=await import(pathToFileURL(file).href),launch=firefox.launch;let launches=0;
firefox.launch=async()=>{launches++;throw Error('A missing actual parent must reject before Firefox');};
const rejected=[];
try{
 const predecessorDir=path.resolve(out+'/missing-actual-arrival-parent');await assert.rejects(fs.access(predecessorDir),{code:'ENOENT'});
 for(const profile of ['beginner','reader','letters'])for(const mode of ['normal','public']){
  const target='.local/coastalBoatyard/player/'+mode+'-'+profile+'-two-piece';await assert.rejects(fs.access(target),{code:'ENOENT'});
  await assert.rejects(module.runCoastalBoatyardFirefox({mode,profile,variant:'two-piece',predecessorDir}),/Require an actual same-profile Arrival|ENOENT|actual Arrival|actual same-profile/i);
  await assert.rejects(fs.access(target),{code:'ENOENT'});rejected.push({profile,mode,actualMissingParentRejected:true,outputCreated:false});
 }
 assert.equal(launches,0);
}finally{firefox.launch=launch;}
const text=browser.files.find(row=>row.file==='scripts/coastalBoatyardFirefoxDriver.mjs'),candidate=await fs.readFile(text.candidate,'utf8');
assert(candidate.includes("name:'Back up to a file'"));assert(!candidate.includes('Download backup file'));assert(candidate.includes('actualBindingDecodes.length,76'));
const trial=await fs.readFile(browser.files.find(row=>row.file==='scripts/coastalBoatyardNormalJourney.mjs').candidate,'utf8');assert(trial.includes('Opening word book')&&!trial.includes('Your words'));assert(trial.includes('n===7')&&trial.includes('n===11'));assert(!trial.includes('Date.now='));
const chapterActions=[];for(const variant of ['two-piece','three-piece'])for(const id of Object.keys(COASTAL_BOATYARD_DEMO_MOMENTS))chapterActions.push({id,variant,action:coastalBoatyardPublicAction(id,coastalBoatyardDemoMoment(id,variant)),sourceFixtureOnly:true});assert.equal(chapterActions.length,58);
for(const row of rows)if(row.beforeSHA256!==null)assert.equal(sha(await fs.readFile(row.file)),row.beforeSHA256,row.file);
const result={sourceOnly:true,applied:false,browserProposalSHA256:sha(browserBytes),bridgeProposalSHA256:sha(bridgeBytes),guardedFutureHarnessFiles:browser.files.length,combinedPlayerGraphInputs:Object.keys(graph.metafile.inputs).length,futureFirefoxGraphInputs:Object.keys(driver.metafile.inputs).length,missingActualParentRejections:rejected,browserLaunches:launches,actualBindingDecodes:0,plannedBindingDecodes:76,plannedRealClockOnly:true,plannedActualTrialReloadAt:7,plannedActualTrialBackupAt:11,plannedEstablishedWordBookAndBackupControls:true,plannedFourPublicCarryDirections:true,chapterActions,plannedContinuousDemoRoutes:2,plannedNativeWordDemoChecks:24,plannedDemoTrialAndScopedReset:true,sharedWrites:0,productionWrites:0,actualPlayerJourneys:0,acceptedDistricts:35,acceptedPages:5,releaseReady:false,limits:'Private source graphs, syntax, source-only chapter action classification and actual missing-parent preflight only. The player, voice bindings, physical carry, trial restores and real clock still require genuine actual played Arrival and future registered Firefox journeys. No positive parent is manufactured.'};
await fs.writeFile(out+'/browser-proof-result.json',JSON.stringify(result,null,2)+'\n');
await fs.writeFile('docs/complete-game/coastalBoatyard-player-browser-evidence.json',JSON.stringify(result,null,2)+'\n');
console.log(JSON.stringify({playerGraphInputs:result.combinedPlayerGraphInputs,harnessGraphInputs:result.futureFirefoxGraphInputs,missingActualParentRejections:rejected.length,browserLaunches:launches,actualPlayerJourneys:0}));
