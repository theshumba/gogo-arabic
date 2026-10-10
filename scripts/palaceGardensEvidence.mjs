// Source-only branch receipts. Every predecessor, pose, teaching/model/clock fixture is invented.
import fs from 'node:fs';
import {createHash} from 'node:crypto';
import {runPalaceGardensSource} from './palaceGardensSourceExercise.mjs';
const sha=b=>createHash('sha256').update(b).digest('hex'),rows=[];
for(const profile of ['beginner','reader','letters'])for(const variant of ['east-work','west-work'])for(const careOrder of ['west-first','east-first']){const r=runPalaceGardensSource({profile,variant,careOrder});rows.push({profile,variant,careOrder,...Object.fromEntries(Object.entries(r).filter(([k])=>k!=='state'))});}
const allow=JSON.parse(fs.readFileSync('docs/complete-game/palaceGardensOwnedFiles.json'));
const sourceHashes=Object.fromEntries(allow.files.map(p=>[p,sha(fs.readFileSync(p))]));
const result={sourceFixturesOnly:true,branches:rows,sourceHashes,actualNormalBrowserJourneys:0,actualPublicBrowserJourneys:0,actualPerfectTrials:0,ownerReview:'pending',qualifiedNativeReview:'pending',releaseReady:false};
fs.mkdirSync('.local/palaceGardens',{recursive:true});fs.writeFileSync('.local/palaceGardens/source-evidence.json',JSON.stringify(result,null,2)+'\n');console.log(JSON.stringify({branches:rows.length,eventsEach:rows[0].events,restoresEach:rows[0].restores,sourceOnly:true,ownedFiles:allow.files.length}));
