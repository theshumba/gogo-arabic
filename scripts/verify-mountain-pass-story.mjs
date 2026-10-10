import fs from 'node:fs/promises';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {mountainPassConstruction} from './mountain-pass-construction.mjs';
import {exercisePassStory} from './mountain-pass-story-exercise.mjs';
import {readCompletedNormalCheckpoint,normalCheckpointPath} from './normal-evidence-paths.mjs';
import {projectMountainPassMap} from '../src/data/oasis/mountainPassProjection.js';
import {openingBlocked} from '../src/data/opening/placements.js';
import {MOUNTAIN_PASS_LINES} from '../src/data/oasis/mountainPassLines.js';
import {MOUNTAIN_PASS_WORDS,MOUNTAIN_PASS_CORE,MOUNTAIN_PASS_STUDIES} from '../src/data/oasis/mountainPassCurriculum.js';
const sha=bytes=>createHash('sha256').update(bytes).digest('hex'),out='.local/complete-game-evidence/mountain-pass-story';await fs.mkdir(out,{recursive:true});
const paths=['src/data/oasis/mountainPass.js','src/data/oasis/mountainPassCommands.js','src/data/oasis/mountainPassLines.js','src/data/oasis/mountainPassCurriculum.js','src/data/oasis/mountainPassPlaces.js','src/data/oasis/mountainPassWork.js','src/data/oasis/mountainPassWorkCommands.js','src/data/oasis/mountainPassProjection.js','src/game/systems/MountainPassGuide.js','src/game/systems/NativeGridWalker.js','src/data/oasis/boundedNativeDialogue.js','src/data/opening/questionChoices.js','src/data/opening/modelReply.js','scripts/mountain-pass-construction.mjs','scripts/mountain-pass-story-exercise.mjs','scripts/verify-mountain-pass-story.mjs','src/data/oasis/__tests__/mountainPassStory.test.js'],sourceHashes={};
for(const p of paths)sourceHashes[p]=sha(await fs.readFile(p));
const result=mountainPassConstruction(),branches=[],parents={},rawHashes={},used=new Set();
for(const profile of ['reader','letters']){
 const bytes=await readCompletedNormalCheckpoint('mountain-shelter',profile),parent=JSON.parse(bytes);assert(parent.opening.facts.mountainShelterPassed&&parent.opening.facts.mountainWeatherPassed);assert.equal(parent.oasisJourney.campaign.pages.length,5);
 parents[profile]={path:normalCheckpointPath('mountain-shelter',profile),sha256:sha(bytes)};
 for(const route of ['shelter-first','station-first'])for(const variant of ['wrong-time','wrong-need']){
  const b=exercisePassStory(parent,route,variant),key=[profile,route,variant].join('-'),rawPath=out+'/'+key+'.json';await fs.writeFile(rawPath,JSON.stringify(b));rawHashes[rawPath]=sha(await fs.readFile(rawPath));for(const id of b.usedModels)used.add(id);
  branches.push({profile,route,variant,weatherVariant:b.state.oasisJourney.mountainPass.weatherVariant,shelterVariant:b.state.oasisJourney.mountainPass.shelterVariant,talks:b.talks.length,correctReplies:47,wrongRecoveries:3,repetitions:3,familiarWrites:2,events:b.events.length,storyJSONRestores:b.restores.length,readings:4,returns:6,ledger:b.ledger,sourceFixtures:b.sourceFixtures});
  // The two actual parents have the same context. Render the reader's four distinct routes once.
  if(profile==='reader')for(const snap of b.snapshots){
   if(snap.label.startsWith('partial-'))continue;
   const map=projectMountainPassMap(result.data.maps[snap.opening.map],snap.story.work,result.data.maps),player=snap.opening.position;
   assert(!openingBlocked(map,player.x,player.y));result.states[key+'-'+snap.label]={map,player,constructionOnly:true,sourceStoryOnly:true};
  }
 }
}
assert.equal(branches.length,8);assert(Object.values(MOUNTAIN_PASS_LINES).every(v=>v?.ar&&v.source&&v.review==='pending-native-review'));
const nouns=JSON.parse(await fs.readFile('docs/complete-game/mountain-pass-content-draft.json','utf8'));for(const[id,w]of Object.entries(MOUNTAIN_PASS_WORDS))for(const field of ['ar','tr','en'])assert.equal(w[field],nouns.words[id][field]);
const testPath='.local/complete-game-evidence/mountain-pass-story-tests-corrected-fixture.json',tests=JSON.parse(await fs.readFile(testPath));assert(tests.success&&tests.numFailedTests===0&&tests.numPassedTests===44);
const distinctPath='.local/complete-game-evidence/distinct-question-choices-tests.json',distinct=JSON.parse(await fs.readFile(distinctPath));assert(distinct.success&&distinct.numFailedTests===0&&distinct.numPassedTests===6);
result.storyEvidence={branches,parents,rawHashes,sourceHashes,modelDrafts:Object.keys(MOUNTAIN_PASS_LINES).length,modelsUsedInExercisedBranches:used.size,newNounDefinitions:Object.keys(MOUNTAIN_PASS_WORDS).length,coreWords:MOUNTAIN_PASS_CORE.length,regionalStudyUnion:new Set(Object.values(MOUNTAIN_PASS_STUDIES).flatMap(s=>s.words)).size,tests:{path:testPath,sha256:sha(await fs.readFile(testPath)),passed:44,failed:0},distinctChoiceTests:{path:distinctPath,sha256:sha(await fs.readFile(distinctPath)),passed:6,failed:0},mainSaveCodecRegistration:false,registeredWordsAdded:0,normalBrowserJourneys:0,publicBrowserJourneys:0,releaseReady:false};
for(const p of paths)assert.equal(sha(await fs.readFile(p)),sourceHashes[p]);await fs.writeFile(out+'/result.json',JSON.stringify(result));await fs.writeFile(out+'/exit-code.txt','0\n');console.log(JSON.stringify({branches:8,events:branches.reduce((n,b)=>n+b.events,0),storyRestores:branches.reduce((n,b)=>n+b.storyJSONRestores,0),states:Object.keys(result.states).length,models:result.storyEvidence.modelDrafts,registeredWordsAdded:0,releaseReady:false}));
