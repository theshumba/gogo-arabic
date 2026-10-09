import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import path from 'node:path';
import {createHash} from 'node:crypto';
import {execFileSync} from 'node:child_process';
import {normalEvidenceDir,normalCheckpointPath} from './normal-evidence-paths.mjs';
import {preFarmlandFixtureWordIds} from './pre-farmland-normal-fixture.mjs';

// Run manually only after observing the owned browser job's terminal exit.
// This records a new replay, without replacing the lost historical raw saves.
const stages=[
 ['farm-village','farmVillagePassed','farm-village-production-journey'],
 ['canal-junction','canalPassed','canal-production-journey'],
 ['orchard','orchardPassed','orchard-production-journey'],
 ['animal-care','animalCarePassed','animal-care-production-journey'],
 ['farm-workshops','farmWorkshopsPassed','farm-workshops-production-journey'],
 ['harvest','harvestPassed','harvest-production-journey'],
 ['farmland-scholar','farmlandMasterPassed','farmland-scholar-evidence'],
 ['bedouin-welcome','campWelcomePassed','bedouin-welcome-normal-journey'],
 ['bedouin-herds','campHerdsPassed','bedouin-herds-normal-journey'],
 ['bedouin-weavers','campWeaversPassed','bedouin-weavers-normal-journey'],
 ['bedouin-stories','campStoriesPassed','bedouin-stories-normal-journey'],
];
const [district,profile,handle]=process.argv.slice(2),index=stages.findIndex(s=>s[0]===district);
assert(index>=0&&/^\d+$/.test(handle||''),'Supply the district, profile and observed owned job handle.');
const out=normalEvidenceDir(district,profile),[slug,fact,helper]=stages[index];
assert.equal((await fs.readFile(path.join(out,'exit-code.txt'),'utf8')).trim(),'0');
const resultBytes=await fs.readFile(path.join(out,'result.json')),result=JSON.parse(resultBytes);
assert.equal(result.browser,'Firefox');assert.equal(result.profile,profile);assert.deepEqual(result.errors,[]);
const statePath=normalCheckpointPath(district,profile,district==='farmland-scholar'?'page-state.json':'trial-state.json');
const stateBytes=await fs.readFile(statePath),state=JSON.parse(stateBytes);
assert.equal(state.opening.profile,profile);assert.equal(state.opening.facts[fact],true);
const hash=b=>createHash('sha256').update(b).digest('hex');
const proofPath='docs/complete-game/normal-checkpoint-replay-evidence.json';
let proof;
try{proof=JSON.parse(await fs.readFile(proofPath,'utf8'));}catch(e){if(e.code!=='ENOENT')throw e;proof={
 schema:1,reason:'Historical /tmp learner saves and raw outputs disappeared between sessions. Committed historical proofs remain unchanged. These are newly replayed disposable continuations, not recovered original save bytes.',
 storage:'.local/complete-game-evidence/',startingCampaignAndLetters:'Explicit earlier campaign/page/letter fixtures remain inherited, without played earlier-world or human learning claims.',
 startingWordFixture:{count:preFarmlandFixtureWordIds.length,sha256:hash(JSON.stringify(preFarmlandFixtureWordIds)),scope:'Only pre-Farmland banks; later district definitions are not pre-taught.'},
 controlledModelEndsAndRecallClock:true,humanReview:'pending',releaseReady:false,stages:[]};}
const prior=index?proof.stages.find(s=>s.district===stages[index-1][0]&&s.profile===profile):null;
assert(!index||prior,'Record the actual completed same-profile predecessor first.');
if(prior){const actualPrior=await fs.readFile(path.resolve(prior.checkpoint.path));assert.equal(hash(actualPrior),prior.checkpoint.sha256);}
const sourcePaths=[`scripts/verify-${slug==='canal-junction'?'canal':slug}.mjs`,`scripts/${helper}.mjs`,'scripts/opening-browser-helpers.mjs','scripts/normal-evidence-paths.mjs','scripts/pre-farmland-normal-fixture.mjs'];
const sourceHashes={};for(const file of sourcePaths)sourceHashes[file]=hash(await fs.readFile(file));
const entry={district,profile,recordedAt:new Date().toISOString(),terminal:{ownedHandle:Number(handle),exitCode:0},sourceRevision:execFileSync('git',['rev-parse','HEAD'],{encoding:'utf8'}).trim(),sourceHashes,
 predecessor:prior?{district:prior.district,checkpointSha256:prior.checkpoint.sha256}:null,
 checkpoint:{path:path.relative(process.cwd(),statePath),bytes:stateBytes.length,sha256:hash(stateBytes)},resultSha256:hash(resultBytes),result};
entry.taughtRecordCount=Object.values(state.opening.words).filter(w=>w.taughtAt).length;
entry.retainedOutputHashes={};
for(const file of [path.basename(statePath),'result.json','exit-code.txt','terminal.log']){
 try{const bytes=await fs.readFile(path.join(out,file));entry.retainedOutputHashes[file]={bytes:bytes.length,sha256:hash(bytes)};}catch(e){if(e.code!=='ENOENT'||file!=='terminal.log')throw e;}
}
if(prior){
 const earlier=JSON.parse(await fs.readFile(path.resolve(prior.checkpoint.path)));
 const ownLeaf={'canal-junction':'water',orchard:'orchard','animal-care':'animalCare','farm-workshops':'farmWorkshops',harvest:'harvest','farmland-scholar':'campaign','bedouin-welcome':'campWelcome','bedouin-herds':'campHerds','bedouin-weavers':'campWeavers','bedouin-stories':'campStories'}[district];
 entry.earlierJourneyLeavesPreserved=[];
 for(const[k,v]of Object.entries(earlier.oasisJourney))if(k!==ownLeaf){assert.deepEqual(state.oasisJourney[k],v,k);entry.earlierJourneyLeavesPreserved.push(k);}
 assert.deepEqual(state.opening.letters,earlier.opening.letters);
 assert.deepEqual(state.opening.trialHistory.slice(0,earlier.opening.trialHistory.length),earlier.opening.trialHistory);
 entry.earlierLettersAndTrialHistoryPreserved=true;
}
const existing=proof.stages.findIndex(s=>s.district===district&&s.profile===profile);
assert(existing<0,'Keep earlier replay evidence; do not silently replace a completed run.');
proof.stages.push(entry);await fs.writeFile(proofPath,JSON.stringify(proof,null,2)+'\n');
console.log(JSON.stringify({district,profile,ownedHandle:Number(handle),checkpointSha256:entry.checkpoint.sha256,completedReplayStages:proof.stages.length}));
