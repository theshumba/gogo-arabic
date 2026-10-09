import fs from 'node:fs/promises';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {readCompletedNormalCheckpoint} from './normal-evidence-paths.mjs';
import {freshBedouinStars,applyBedouinStarsEvent,bedouinStarsConversation} from '../src/data/oasis/bedouinStars.js';
import {buildBackup,readBackup} from '../src/services/saveManager.js';
const sha=b=>createHash('sha256').update(b).digest('hex'),profiles=[];
for(const profile of ['reader','letters','beginner']){
 const bytes=await readCompletedNormalCheckpoint('bedouin-stories',profile),prior=JSON.parse(bytes),loaded=readBackup(buildBackup(prior)).data;
 assert.equal(prior.oasisJourney.campStars,undefined);assert.deepEqual(loaded.oasisJourney.campStars,freshBedouinStars());assert.deepEqual(loaded.opening,prior.opening);
 for(const[k,v]of Object.entries(prior.oasisJourney))assert.deepEqual(loaded.oasisJourney[k],v,k);
 const s=loaded.oasisJourney.campStars;applyBedouinStarsEvent(s,{type:'start',route:'return'});const c=bedouinStarsConversation(s),ctx={map:c.map,person:c.person,id:c.id,turn:0,revision:1};
 applyBedouinStarsEvent(s,{type:'hear',...ctx});for(const line of c.turns[0].choices)applyBedouinStarsEvent(s,{type:'model',line,...ctx});applyBedouinStarsEvent(s,{type:'answer',...ctx,selected:c.turns[0].choices[1],mode:'selected',token:'source-import-wrong-route-'+profile,at:1});
 const partial=readBackup(buildBackup(loaded)).data;assert.deepEqual(partial,loaded);assert.equal(partial.oasisJourney.campStars.attempts[0].correct,false);
 const broken=structuredClone(partial);broken.oasisJourney.campStars.work.guide={map:'ridgeroute',x:64,y:24,dir:'right'};assert.throws(()=>readBackup(buildBackup(broken)),/invalid/);assert.deepEqual(partial,loaded);
 profiles.push({profile,actualPredecessorSha256:sha(bytes),earlierLeavesExact:true,openingWordsLettersFactsTrialsExact:true,absentLeafOnlyAdded:true,sourcePartialWrongReplyRoundTrip:true,brokenWorkRejectedBeforeReplacement:true});
}
const paths=['scripts/verify-bedouin-stars-save.mjs','src/data/oasis/journey.js','src/data/oasis/bedouinStars.js','src/data/oasis/bedouinStarsWork.js','src/data/oasis/bedouinStarsLines.js'],sourceHashes={};for(const p of paths)sourceHashes[p]=sha(await fs.readFile(p));
const proof={sourceSaveOnly:true,profiles,sourceHashes,fixtures:'The new partial exchange supplies heard/model-ended/answer events as explicit source fixtures, without claiming audio playback, taught words or normal browser progress.',registeredPlacesAdded:0,registeredWordsAdded:0,normalBrowserJourneys:0,publicBrowserJourneys:0,releaseReady:false};
await fs.writeFile('.local/complete-game-evidence/bedouin-stars-save-result.json',JSON.stringify(proof,null,2)+'\n');console.log(JSON.stringify({profiles:profiles.map(p=>p.profile),earlierLeavesExact:true,partialRoundTrips:3,brokenBackupsRejected:3}));
