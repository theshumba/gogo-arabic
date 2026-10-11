import fs from 'node:fs/promises';
import path from 'node:path';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readBackup } from '../src/services/saveManager.js';
import { validateCoastalArrivalScholarPredecessor } from './coastalArrival-browser-evidence.mjs';
export const worldRuntimeEvidenceSHA = bytes => createHash('sha256').update(bytes).digest('hex');
export const worldRuntimeEvidenceRoot = path.resolve(new URL('../', import.meta.url).pathname);
export async function worldRuntimeEvidencePinned(pin) {
  assert(pin && /^[a-f0-9]{64}$/.test(pin.sha256), 'Require an exact retained SHA256');
  const bytes = await fs.readFile(path.resolve(worldRuntimeEvidenceRoot, pin.path));
  assert.equal(worldRuntimeEvidenceSHA(bytes), pin.sha256, 'Changed retained bytes: ' + pin.path); return bytes;
}
export function worldRuntimeEvidenceLocalURL(value) {
  const url = new URL(value); assert(['http:', 'https:'].includes(url.protocol) && ['localhost', '127.0.0.1', '[::1]'].includes(url.hostname) && !url.username && !url.password, 'Only an explicitly owned local host'); return url;
}
export async function worldRuntimeEvidenceParent(config) {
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
export async function worldRuntimeEvidencePreflight(config) {
  // Entire genuine chain resolves before any directory, server, browser or host request.
  const parent = await worldRuntimeEvidenceParent(config);
  assert(config.firefoxExecutablePin?.path === config.firefoxExecutable, 'Require exact installed Firefox executable bytes'); await worldRuntimeEvidencePinned(config.firefoxExecutablePin);
  assert(['baseline', 'streamed'].includes(config.variant)); const url = worldRuntimeEvidenceLocalURL(config.baseURL);
  const cohort = JSON.parse(await worldRuntimeEvidencePinned(config.cohort));
  assert.equal(cohort.variant, config.variant); assert.equal(cohort.schema, 1); assert.equal(cohort.evidenceProbeInstalled, true, 'The actual copied host must include the observer adapters');
  const copyRoot = path.resolve(worldRuntimeEvidenceRoot, cohort.copyRoot || '');
  assert(copyRoot.startsWith(path.join(worldRuntimeEvidenceRoot, '.local/worldRuntimeEvidence/cohorts/')), 'Preserve a separate immutable copied cohort');
  assert(cohort.files?.length && cohort.hostAdapters?.length === 2 && cohort.requestedAssets?.length, 'Require actual served source, host and media pins');
  const seen = new Set();
  for (const pin of [...cohort.files, ...cohort.hostAdapters, ...cohort.requestedAssets]) {
    const disk = path.resolve(copyRoot, pin.file || ''); assert(disk.startsWith(copyRoot + path.sep), 'No escaped cohort path'); assert(/^[a-f0-9]{64}$/.test(pin.sha256));
    assert.equal(worldRuntimeEvidenceSHA(await fs.readFile(disk)), pin.sha256, 'Changed copied source/media cohort: ' + pin.file);
    if (pin.requestPath) { assert(pin.requestPath.startsWith('/') && !pin.requestPath.includes('..') && !seen.has(pin.requestPath), 'Unique canonical served paths'); seen.add(pin.requestPath); }
  }
  if (config.variant === 'streamed') { const installed = cohort.installedStreaming; assert(installed?.configured === true && installed.actualCopiedSourceApplication === true && installed.bindings?.length > 0, 'Unapplied streaming options/access/model bindings cannot launch a streamed measurement'); for (const pin of installed.bindings) await worldRuntimeEvidencePinned(pin); }
  assert(cohort.requestedAssets.some(p => p.requestPath === config.faultPath && p.requestPath.endsWith('.png')), 'Fault must target an actual pinned PNG');
  for (const pin of config.helperPins || []) await worldRuntimeEvidencePinned(pin);
  assert(config.helperPins?.some(p => p.path === 'scripts/silent-firefox.mjs'), 'Pin actual silence helper');
  assert(config.helperPins.some(p => p.path === 'scripts/coastalArrival-browser-navigation.mjs'), 'Pin actual restore helper');
  if (config.offline) {
    const host = JSON.parse(await worldRuntimeEvidencePinned(config.offline.hostReceipt));
    assert.equal(host.actualInstalled, true); assert.equal(host.accountFree, true); assert.equal(host.sourceCohortSHA256, config.cohort.sha256); assert(host.worker && host.shell && host.activePack, 'Unapplied content-pack hosts cannot enter offline runs');
    for (const pin of [host.worker, ...host.shell, ...host.activePack.files]) await worldRuntimeEvidencePinned(pin);
  }
  const output = path.resolve(worldRuntimeEvidenceRoot, config.output || ''); assert(output.startsWith(path.join(worldRuntimeEvidenceRoot, '.local/worldRuntimeEvidence/runs/'))); await assert.rejects(fs.access(output), 'Use a fresh evidence directory, preserve every previous attempt');
  return { parent, cohort, url, output };
}
