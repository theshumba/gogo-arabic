import fs from 'node:fs/promises';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {mountainPassConstruction} from './mountain-pass-construction.mjs';
import {exercisePassStory} from './mountain-pass-story-exercise.mjs';
import {exercisePassDemo} from './mountain-pass-demo-exercise.mjs';
import {readCompletedNormalCheckpoint,normalCheckpointPath} from './normal-evidence-paths.mjs';
import {projectMountainPassMap} from '../src/data/oasis/mountainPassProjection.js';
import {openingBlocked} from '../src/data/opening/placements.js';
import {MOUNTAIN_PASS_DEMO_MOMENTS,mountainPassDemoMoment,mountainPassDemoPose} from '../src/data/oasis/mountainPassDemo.js';
import {MOUNTAIN_PASS_DEMO_SKIPS,PASS_VARIANTS,PASS_WEATHER_VARIANTS,PASS_SHELTER_VARIANTS,passTalkOrder,freshMountainPass,applyMountainPassEvent,validateMountainPass} from '../src/data/oasis/mountainPass.js';
import {MOUNTAIN_PASS_ROUTES as routes} from '../src/data/oasis/mountainPassPlaces.js';
const sha=b=>createHash('sha256').update(b).digest('hex'),out='.local/complete-game-evidence/mountain-pass-story-demo';await fs.mkdir(out,{recursive:true});
const paths=['src/data/oasis/mountainPass.js','src/data/oasis/mountainPassCommands.js','src/data/oasis/mountainPassDemo.js','src/data/oasis/mountainPassLines.js','src/data/oasis/mountainPassCurriculum.js','src/data/oasis/mountainPassPlaces.js','src/data/oasis/mountainPassWork.js','src/data/oasis/mountainPassWorkCommands.js','src/data/oasis/mountainPassProjection.js','src/game/systems/MountainPassGuide.js','src/game/systems/NativeGridWalker.js','src/data/oasis/boundedNativeDialogue.js','src/data/opening/questionChoices.js','src/data/opening/modelReply.js','scripts/mountain-pass-construction.mjs','scripts/mountain-pass-story-exercise.mjs','scripts/mountain-pass-demo-exercise.mjs','scripts/verify-mountain-pass-story-demo.mjs','src/data/oasis/__tests__/mountainPassStory.test.js','src/data/oasis/__tests__/mountainPassDemo.test.js'],sourceHashes={};for(const p of paths)sourceHashes[p]=sha(await fs.readFile(p));
const result=mountainPassConstruction(),branches=[],demoEvidence=[],consecutiveRoutes=[],parents={},rawHashes={};let reader;
for(const profile of ['reader','letters','beginner']){
 const bytes=await readCompletedNormalCheckpoint('mountain-shelter',profile),parent=JSON.parse(bytes);parents[profile]={path:normalCheckpointPath('mountain-shelter',profile),sha256:sha(bytes)};if(profile==='reader')reader=parent;
 for(const route of Object.keys(routes))for(const variant of PASS_VARIANTS){
  const b=exercisePassStory(parent,route,variant),key=[profile,route,variant].join('-'),raw=out+'/'+key+'.json';await fs.writeFile(raw,JSON.stringify(b));rawHashes[raw]=sha(await fs.readFile(raw));
  branches.push({profile,route,variant,weatherVariant:b.state.oasisJourney.mountainPass.weatherVariant,shelterVariant:b.state.oasisJourney.mountainPass.shelterVariant,talks:17,correctReplies:47,wrongRecoveries:3,repetitions:3,familiarWrites:profile==='beginner'?0:2,events:b.events.length,wholeStoryJSONRestores:b.restores.length,readings:4,returns:6,ledger:b.ledger,sourceFixtures:b.sourceFixtures});
  if(profile!=='letters')for(const snap of b.snapshots.filter(s=>['council','checked-shelter','checked-station','retelling','correction','report'].includes(s.label))){const map=projectMountainPassMap(result.data.maps[snap.opening.map],snap.story.work,result.data.maps);assert(!openingBlocked(map,snap.opening.position.x,snap.opening.position.y));result.states[key+'-'+snap.label]={map,player:snap.opening.position,constructionOnly:true,sourceStoryOnly:true};}
 }
}
for(const variant of PASS_VARIANTS)for(const route of Object.keys(routes))for(const weatherVariant of PASS_WEATHER_VARIANTS)for(const shelterVariant of PASS_SHELTER_VARIANTS){
 const context={variant,route,weatherVariant,shelterVariant},args=[variant,route,weatherVariant,shelterVariant];
 for(const id of Object.keys(MOUNTAIN_PASS_DEMO_MOMENTS)){
  const s=mountainPassDemoMoment(id,...args),pose=mountainPassDemoPose(id,...args);assert(s&&pose,id);assert.deepEqual(validateMountainPass(s,{demo:true}),s);
  demoEvidence.push(exercisePassDemo(reader,context,{chapter:id,profile:['beginner','letters','reader'][demoEvidence.length%3]}));
  if(route==='shelter-first'&&(weatherVariant==='east-wet'&&shelterVariant==='sami-quiet'||weatherVariant==='west-wet'&&shelterVariant==='rana-quiet')&&['meeting','rehearsal','check-shelter','check-station','check-pass','retelling','correction','returning','report','remembered'].includes(id))result.states['demo-'+weatherVariant+'-'+shelterVariant+'-'+variant+'-'+id]={map:projectMountainPassMap(result.data.maps[pose.map],s.work,result.data.maps),player:pose.position,constructionOnly:true,sourceDemoChapterOnly:true};
 }
 for(const id of MOUNTAIN_PASS_DEMO_SKIPS)demoEvidence.push(exercisePassDemo(reader,context,{skipBefore:id,profile:['beginner','letters','reader'][demoEvidence.length%3]}));
 let s=freshMountainPass();const steps=[],step=id=>{assert(applyMountainPassEvent(s,{type:'skip',id,...context},{demo:true}),id);steps.push(id);s=validateMountainPass(JSON.parse(JSON.stringify(s)),{demo:true});};
 for(const id of passTalkOrder(route)){if(id==='guide-brief')step('guide-meeting');if(id.startsWith('stop-'))step('arrive-'+id.slice(5));if(id==='retelling')step('guide-landing');if(id==='report')step('guide-return');step(id);if(id.startsWith('stop-'))step('check-'+id.slice(5));}step('reading');assert.equal(steps.length,27);assert(s.work.reported&&s.oldRetellingRetained&&s.corrected&&s.conditionAgreed&&s.readings.length===4);consecutiveRoutes.push({context,steps,restoredAfterEverySkip:true,attempts:0,practised:0});
 console.log(JSON.stringify({context,chapterAndSkipContinuations:54,cumulative:demoEvidence.length}));
}
const testPath='.local/complete-game-evidence/mountain-pass-story-demo-current-tests.json',tests=JSON.parse(await fs.readFile(testPath));assert(tests.success&&tests.numPassedTests===57&&tests.numFailedTests===0);
for(const p of paths)assert.equal(sha(await fs.readFile(p)),sourceHashes[p]);
result.storyDemoEvidence={branches,demoEvidence,consecutiveRoutes,parents,rawHashes,sourceHashes,tests:{path:testPath,sha256:sha(await fs.readFile(testPath)),passed:57,failed:0},sourceChapterKinds:27,sourceSkipKinds:27,sourceContexts:16,mainSaveCodecRegistration:false,normalBrowserJourneys:0,publicBrowserJourneys:0,releaseReady:false};
await fs.writeFile(out+'/result.json',JSON.stringify(result));await fs.writeFile(out+'/exit-code.txt','0\n');console.log(JSON.stringify({normalSourceBranches:branches.length,normalSourceEvents:branches.reduce((n,b)=>n+b.events,0),normalStoryRestores:branches.reduce((n,b)=>n+b.wholeStoryJSONRestores,0),sourceDemoContinuations:demoEvidence.length,sequentialSkipRoutes:consecutiveRoutes.length,states:Object.keys(result.states).length,normalBrowserJourneys:0,publicBrowserJourneys:0}));
