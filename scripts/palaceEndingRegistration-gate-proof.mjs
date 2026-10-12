// Negative admission cases only. No real Scholar result or positive ending parent exists here.
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import {palaceEndingRegistrationPreflight} from './palaceEndingRegistration-preflight.mjs';
import {validatePalaceEndingRegistrationScholarParent} from './palaceEndingRegistration-parent.mjs';
import {palaceEndingRegistrationRejectFixture as rejectFixture,palaceEndingRegistrationPrivateFile as privateFile} from './palaceEndingRegistration-io.mjs';

let rejected=0;
for(const profile of ['reader','letters','beginner'])for(const phase of ['before-application','before-browser']){
 await assert.rejects(()=>palaceEndingRegistrationPreflight({profile,phase}),/genuine whole eighth-Scholar cohort/);rejected++;
}
for(const key of ['sourceFixtureOnly','sourceOnly','sourceFixture','fixture','predecessorFixture','demoOnly']){
 assert.throws(()=>rejectFixture({[key]:true}),/Source\/demo fixtures/);rejected++;
 await assert.rejects(()=>validatePalaceEndingRegistrationScholarParent({}, {[key]:true},'reader',Buffer.from('{}'),Buffer.from('{}')),/Source\/demo fixtures/);rejected++;
}
for(const file of ['../outside.json','.local/palaceEndingRegistration/../outside.json','.local\\..\\outside.json']){
 await assert.rejects(()=>privateFile(file),/exact local private evidence path/);rejected++;
}
const r={sourceOnly:true,independentPreparation:true,scholarGraphPinned:false,compositionReady:false,negativeCases:rejected,normalProfiles:3,realScholarParents:0,actualBrowser:0,actualPlayback:0,actualApplication:false,actualEnding:false,normalLearningEvidenceCreated:false,published:false};
await fs.writeFile('.local/palaceEndingRegistration/missing-parent-proof.json',JSON.stringify(r,null,2)+'\n',{flag:'wx'});
console.log(JSON.stringify(r));
