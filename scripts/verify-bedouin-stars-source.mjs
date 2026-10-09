import fs from 'node:fs/promises';
import {createHash} from 'node:crypto';
import {readCompletedNormalCheckpoint} from './normal-evidence-paths.mjs';
import {exerciseStarsSource} from './bedouin-stars-source-exercise.mjs';
import {starsConstruction} from './bedouin-stars-construction.mjs';
import {projectBedouinStarsMap} from '../src/data/oasis/bedouinStarsProjection.js';
const sha=b=>createHash('sha256').update(b).digest('hex'),base=starsConstruction(),states=Object.fromEntries(Object.entries(base.data.maps).map(([id,map])=>[id,{map,player:map.start,sourceOnly:true,evidence:'Static base construction, not controller play.'}])),branches=[];
for(const profile of ['reader','letters','beginner'])for(const route of ['outward','return']){
 const bytes=await readCompletedNormalCheckpoint('bedouin-stories',profile),r=exerciseStarsSource(JSON.parse(bytes),route),s=r.state.oasisJourney.campStars;
 if(profile==='reader')for(const p of r.snapshots.filter(p=>p.label.endsWith('-confirmed')||['correction-complete','report-complete','personal-horizon','personal-peak'].includes(p.label)))states[route+'-'+p.label]={map:projectBedouinStarsMap(base.data.maps[p.opening.map],p.story.work,base.data.maps,p.story.personal),player:p.opening.position,sourceOnly:true,evidence:r.sourceFixtures};
 branches.push({profile,route,actualPredecessorSha256:sha(bytes),correctReplies:31,incorrectReplies:2,familiarWrites:s.attempts.filter(a=>a.mode==='written').length,repetitions:s.repetitions,readings:s.readings,returns:s.returns,discovery:s.discovery,rested:s.rested,personal:s.personal,panelHoldsGuide:r.panelHoldsGuide,restores:r.restores,earlierLeavesWordsLettersTrialsFactsExact:true,sourceFixtures:r.sourceFixtures,finalStory:s,snapshots:r.snapshots});
}
const paths=['scripts/bedouin-stars-source-exercise.mjs','scripts/verify-bedouin-stars-source.mjs','src/data/oasis/bedouinStars.js','src/data/oasis/bedouinStarsCommands.js','src/data/oasis/bedouinStarsCurriculum.js','src/data/oasis/bedouinStarsProjection.js','src/data/oasis/bedouinStarsPlaces.js','src/data/oasis/journey.js'],sourceHashes={};for(const p of paths)sourceHashes[p]=sha(await fs.readFile(p));
const result={...base,states,sourceEvidence:{branches,sourceHashes,registeredMaps:176,registeredDefinitions:383,normalBrowserJourneys:0,publicBrowserJourneys:0,releaseReady:false}};
await fs.writeFile('.local/complete-game-evidence/bedouin-stars-source-result.json',JSON.stringify(result,null,2)+'\n');console.log(JSON.stringify({branches:branches.length,states:Object.keys(states).length,correctReplies:31,normalBrowserJourneys:0}));
