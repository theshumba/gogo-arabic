// Genuine retained data, no browser, earned-state generation or snapshot writes.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import path from 'node:path';
import {planPlayedCoastalCohort} from './playedCoastalCohortV2.mjs';
const ROOT=path.resolve(import.meta.dirname,'..');
const RUN=path.join(ROOT,'.local/complete-game-evidence/coastal-arrival-delivery-reruns/reader-after-disk-recovery-20261011T225509Z');
const config=JSON.parse(await fs.readFile(path.join(RUN,'prospective-played-cohort-config.json')));

test('real whole Arrival cohort admits the original six-page receipts without inventing result.mode',async()=>{
  const plan=await planPlayedCoastalCohort(config);
  assert.deepEqual(Object.keys(plan.normal),['reader','letters','beginner']);
  assert.equal(plan.inherited.size,6);
  assert.equal(await fs.stat(plan.output).catch(()=>null),null);
});

test('actual failed whole terminals still reject before any snapshot output',async()=>{
  await assert.rejects(planPlayedCoastalCohort({...config,actualTerminals:'.local/complete-game-evidence/coastal-arrival-delivery-reruns/stable-restore-handoff-reruns/actual-four-whole-terminals.json'}));
  assert.equal(await fs.stat(config.output).catch(()=>null),null);
});

async function damagedParent(label,change){
  const base=await fs.mkdtemp(path.join(RUN,'parent-schema-negative-'+label+'-'));
  const original=path.resolve(ROOT,config.normalEvidence.reader);
  const copied=path.join(base,path.basename(original));await fs.mkdir(copied);
  for(const file of ['exit-code.txt','result.json','final-state.json','actual-coastal-arrival-backup.json'])await fs.copyFile(path.join(original,file),path.join(copied,file));
  for(const district of ['mountain-scholar','mountain-pass']){
    const name='gogo-'+district+'-reader',source=path.join(path.dirname(original),name),destination=path.join(base,name);await fs.mkdir(destination);
    const names=district==='mountain-scholar'?['exit-code.txt','result.json','page-state.json','actual-earned-sixth-page-public-backup.json']:['exit-code.txt','result.json','trial-state.json','normal-before-demo.json'];
    for(const name of names)await fs.copyFile(path.join(source,name),path.join(destination,name));
  }
  await change(base);
  return {...config,normalEvidence:{...config.normalEvidence,reader:copied},output:path.join(base,'must-not-create-snapshot')};
}

test('a demo-tagged scholar backup cannot become a normal inherited parent',async()=>{
  const changed=await damagedParent('scholar-demo',async base=>{
    const file=path.join(base,'gogo-mountain-scholar-reader/actual-earned-sixth-page-public-backup.json'),backup=JSON.parse(await fs.readFile(file));backup.mode='demo';await fs.writeFile(file,JSON.stringify(backup));
  });
  await assert.rejects(planPlayedCoastalCohort(changed));
  assert.equal(await fs.stat(changed.output).catch(()=>null),null);
});

test('a different-profile scholar backup cannot become the actual reader parent',async()=>{
  const changed=await damagedParent('scholar-profile',async base=>{
    const file=path.join(base,'gogo-mountain-scholar-reader/actual-earned-sixth-page-public-backup.json'),backup=JSON.parse(await fs.readFile(file)),decoded=JSON.parse(Buffer.from(backup.data,'base64'));decoded.opening.profile='letters';backup.data=Buffer.from(JSON.stringify(decoded)).toString('base64');await fs.writeFile(file,JSON.stringify(backup));
  });
  await assert.rejects(planPlayedCoastalCohort(changed));
  assert.equal(await fs.stat(changed.output).catch(()=>null),null);
});

test('an unrelated pass journey in normal persistence cannot become the inherited passed state',async()=>{
  const changed=await damagedParent('pass-journey',async base=>{
    const file=path.join(base,'gogo-mountain-pass-reader/normal-before-demo.json'),normal=JSON.parse(await fs.readFile(file)),persist=JSON.parse(normal.local['persist:gogo-arabic']),journey=JSON.parse(persist.oasisJourney);journey.campaign.pages=[];persist.oasisJourney=JSON.stringify(journey);normal.local['persist:gogo-arabic']=JSON.stringify(persist);await fs.writeFile(file,JSON.stringify(normal));
  });
  await assert.rejects(planPlayedCoastalCohort(changed));
  assert.equal(await fs.stat(changed.output).catch(()=>null),null);
});
