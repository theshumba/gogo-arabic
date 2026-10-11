// Exact frozen genuine chain, decoded by its pinned old current231 save contract.
// Root's concurrent registration adds a fresh leaf in the new schema, never rewrites these real parent bytes.
import fs from 'node:fs/promises';import path from 'node:path';import assert from 'node:assert/strict';
import {readBackup} from '../.local/nativeOfflineIntegration/preparation12/current231/source/src/services/saveManager.js';
import {validateCoastalArrivalScholarPredecessor} from './coastalArrival-browser-evidence.mjs';
import {worldRuntimeEvidencePinned,worldRuntimeEvidenceRoot} from './worldRuntimeEvidencePreflight.mjs';
export async function worldStreamingIntegrationReadBackup(edition,bytes){
  assert(['current231','futureBoatyard237'].includes(edition));
  const decoder=edition==='current231'?{readBackup}:await import('../.local/nativeOfflineIntegration/preparation12/futureBoatyard237/source/src/services/saveManager.js');
  return decoder.readBackup(bytes.toString());
}
export async function worldStreamingIntegrationCurrentParent(config) {
  assert(['beginner', 'reader', 'letters'].includes(config.profile));
  const collector = JSON.parse(await worldRuntimeEvidencePinned(config.parent.collector));
  const terminals = JSON.parse(await worldRuntimeEvidencePinned(config.parent.terminals));
  const row = collector.normalProfiles.find(r => r.profile === config.profile), terminal = terminals.normal.find(r => r.profile === config.profile);
  assert(row && terminal && row.observedToolExitCode === 0 && terminal.actualObservedToolExitCode === 0, 'Require actual completed tool terminals, not an inferred output');
  assert.equal(row.observedToolSessionId, terminal.sessionId); assert.equal(row.actualResultSHA256, terminal.resultSHA256);
  const statePath = Object.keys(collector.rawHashes).find(p => p.endsWith(`/gogo-mountain-scholar-${config.profile}/page-state.json`)); assert(statePath, 'Require a retained actual page state');
  const stateBytes = await worldRuntimeEvidencePinned({ path: statePath, sha256: row.actualPageStateSHA256 });
  const dir = path.dirname(statePath), resultBytes = await worldRuntimeEvidencePinned({ path: `${dir}/result.json`, sha256: row.actualResultSHA256 });
  assert.equal((await fs.readFile(path.resolve(worldRuntimeEvidenceRoot, dir, 'exit-code.txt'), 'utf8')).trim(), '0');
  const result = JSON.parse(resultBytes), state = validateCoastalArrivalScholarPredecessor(JSON.parse(stateBytes), result, config.profile);
  const passBytes = await worldRuntimeEvidencePinned({ path: result.actualPassCheckpoint, sha256: result.actualPassCheckpointSHA256 });
  const passDir = path.dirname(result.actualPassCheckpoint), passResult = JSON.parse(await worldRuntimeEvidencePinned({ path: `${passDir}/result.json`, sha256: result.actualPassResultSHA256 }));
  assert.equal((await fs.readFile(path.resolve(worldRuntimeEvidenceRoot, passDir, 'exit-code.txt'), 'utf8')).trim(), '0'); assert.equal(passResult.profile, config.profile); assert.equal(passResult.browser, 'Firefox'); assert.equal(passResult.onePassNoSixthPage, true); assert.deepEqual(passResult.errors, []); assert.equal(JSON.parse(passBytes).opening.profile, config.profile);
  const backup = row.backups.find(b => b.path.endsWith('/actual-earned-sixth-page-public-backup.json') && b.actualPublicExportAndImport === true); assert(backup, 'Require the actual exported six-page backup');
  const backupBytes = await worldRuntimeEvidencePinned({ path: backup.path, sha256: backup.sha256 });
  const decoded = readBackup(backupBytes.toString()); assert.equal(decoded.mode || 'normal', 'normal'); const evidence = ({ map, position, ...learning }) => learning; assert.deepEqual(evidence(decoded.data.opening), evidence(state.opening), 'Real exported folio backup retains exact learning despite the later physical return'); assert.deepEqual(decoded.data.oasisJourney, state.oasisJourney);
  return { profile: config.profile, state, backupState: decoded.data, actualLocations: { completedPageState: { map: state.opening.map, position: state.opening.position }, exportedBackup: { map: decoded.data.opening.map, position: decoded.data.opening.position }, declaration: 'Genuine folio backup precedes the completed earlier-world return. Only observed physical location differs; neither record is rewritten.' }, backup: path.resolve(worldRuntimeEvidenceRoot, backup.path), pins: { state: row.actualPageStateSHA256, result: row.actualResultSHA256, pass: result.actualPassCheckpointSHA256, passResult: result.actualPassResultSHA256, backup: backup.sha256, collector: config.parent.collector.sha256, terminals: config.parent.terminals.sha256 }, inheritedFixtures: { modelEndedCallbacks: Boolean(result.explicitModelEndedCallbacks), recallClock: result.explicitRecallClock || null, humanLearning: 'pending' } };
}
