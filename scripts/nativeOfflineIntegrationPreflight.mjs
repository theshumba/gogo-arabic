import fs from 'node:fs/promises';
import path from 'node:path';
import assert from 'node:assert/strict';
import {readBackup} from '../src/services/saveManager.js';
import {coastalBoatyardStoryReady} from '../src/data/oasis/coastalBoatyardReadiness.js';
import {worldContentPacksStableJSON} from '../src/services/worldContentPacksManifest.js';
import { worldRuntimeEvidenceParent, worldRuntimeEvidencePinned, worldRuntimeEvidenceLocalURL, worldRuntimeEvidenceRoot as ROOT, worldRuntimeEvidenceSHA as sha } from './worldRuntimeEvidencePreflight.mjs';
export async function nativeOfflineIntegrationPreflight(config) {
  // Genuine public export and played state can differ only in the actually observed physical location.
  const parent = await worldRuntimeEvidenceParent(config);
  const url = worldRuntimeEvidenceLocalURL(config.baseURL); assert(url.pathname.endsWith('/') && !url.search && !url.hash);
  assert.equal(config.firefoxExecutablePin.path,config.firefoxExecutable); await worldRuntimeEvidencePinned(config.firefoxExecutablePin);
  const cohort = JSON.parse(await worldRuntimeEvidencePinned(config.cohort));
  assert.equal(cohort.schema,1);assert.equal(cohort.actualPrivateCompiled,true);assert.equal(cohort.actualInstalled,false,'Preparation receipt never claims prior installation');
  assert(['current231','futureBoatyard237'].includes(cohort.edition));
  if(cohort.edition==='futureBoatyard237') {
    const pins=config.actualFutureApplication;assert(pins?.application&&pins.state&&pins.result&&pins.backup&&pins.exit&&pins.terminal,'Future registration and genuinely played Boatyard receipts remain pending');
    const application=JSON.parse(await worldRuntimeEvidencePinned(pins.application)),state=JSON.parse(await worldRuntimeEvidencePinned(pins.state)),result=JSON.parse(await worldRuntimeEvidencePinned(pins.result)),terminal=JSON.parse(await worldRuntimeEvidencePinned(pins.terminal));
    assert.equal(application.actualApplied,true);assert.equal(application.sourceCohort,cohort.sourceCohort);assert.equal(application.maps,237);assert.equal(application.cast,223);assert.equal((await worldRuntimeEvidencePinned(pins.exit)).toString().trim(),'0');assert.equal(terminal.actualObservedToolExitCode,0);assert.equal(terminal.resultSHA256,pins.result.sha256);
    assert.equal(result.browser,'Firefox');assert.equal(result.mode,'normal');assert.equal(result.profile,config.profile);assert.equal(result.district,'coastalBoatyard');assert.equal(result.predecessorFixture,false);assert.equal(result.journey.actualPublicStory,true);assert.equal(result.trial.actualTrialPassed,true);assert.deepEqual(result.errors,[]);assert.deepEqual(result.failed,[]);assert(result.actualGeneratedAudioEnds?.length&&result.actualGeneratedAudioEnds.every(row=>row.ended&&row.muted&&row.volume===0));
    const backup=readBackup((await worldRuntimeEvidencePinned(pins.backup)).toString()).data;assert.deepEqual(backup.opening,state.opening);assert.deepEqual(backup.oasisJourney,state.oasisJourney);assert.equal(state.opening.profile,config.profile);assert.equal(state.opening.facts.coastalBoatyardPassed,true);assert(coastalBoatyardStoryReady(state.oasisJourney.coastalBoatyard));assert(state.opening.trialHistory.some(row=>row.district==='coastalBoatyard'&&row.status==='passed'));assert.deepEqual(state.oasisJourney.campaign.pages,parent.state.oasisJourney.campaign.pages);
  }
  const site=path.resolve(ROOT,cohort.copyRoot);assert(site.startsWith(path.join(ROOT,'.local/nativeOfflineIntegration/')),'Only immutable private compiled host');
  for(const row of cohort.files){const file=path.resolve(site,row.file);assert(file.startsWith(site+path.sep));assert.equal(sha(await fs.readFile(file)),row.sha256,'Changed private site bytes: '+row.file);}
  const index=JSON.parse(await worldRuntimeEvidencePinned({path:cohort.nativeIndex,sha256:cohort.nativeIndexSHA256}));assert.equal(index.sourceCohort,cohort.sourceCohort);
  await worldRuntimeEvidencePinned({path:cohort.worker.file,sha256:cohort.worker.sha256});const shell=JSON.parse(await fs.readFile(path.join(ROOT,cohort.shellManifest),'utf8'));assert.equal(shell.version,cohort.shellVersion);assert.equal(sha(worldContentPacksStableJSON(shell.files)),cohort.shellVersion);assert.equal(shell.files.length,cohort.shellFiles);assert.equal(shell.bytes,cohort.shellBytes);
  for(const step of config.route){assert(index.maps[step.from]?.portals.some(target=>target.id===step.id&&target.warp.to===step.to),'Use exact authored physical portals');}
  assert(config.route.length>1&&config.route.some(step=>step.to==='backlanes'),'Actual earlier-world round trip required');
  assert.equal(config.route[0].from,parent.backupState.opening.map);assert.equal(config.route.at(-1).to,parent.backupState.opening.map);
  for(const pin of config.helperPins)await worldRuntimeEvidencePinned(pin);
  assert(config.helperPins.some(pin=>pin.path==='scripts/silent-firefox.mjs'));assert(config.helperPins.some(pin=>pin.path==='scripts/coastalArrival-browser-navigation.mjs'));
  const output=path.resolve(ROOT,config.output);assert(output.startsWith(path.join(ROOT,'.local/nativeOfflineIntegration/runs/')));await assert.rejects(fs.access(output),'Retain every earlier actual attempt');
  const capacity=await fs.statfs(ROOT);assert(Number(capacity.bavail)*Number(capacity.bsize)>=1.5*1024**3,'Retain root evidence reserve before any actual browser');
  return {parent,url,cohort,index,output};
}
