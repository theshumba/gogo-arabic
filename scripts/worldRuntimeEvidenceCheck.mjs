import fs from 'node:fs/promises';
import path from 'node:path';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { worldRuntimeEvidenceRoot, worldRuntimeEvidenceSHA, worldRuntimeEvidenceParent } from './worldRuntimeEvidencePreflight.mjs';
import { worldRuntimeEvidencePlan } from './worldRuntimeEvidencePlan.mjs';
const dir = path.join(worldRuntimeEvidenceRoot, '.local/worldRuntimeEvidence');
const checkpoint = JSON.parse(await fs.readFile(path.join(worldRuntimeEvidenceRoot, 'docs/complete-game/pausedSourceCheckpoint.json')));
const before = {}, after = {};
const cloud = JSON.parse(await fs.readFile(path.join(worldRuntimeEvidenceRoot, 'docs/complete-game/cloudContinuityOwnedFiles.json')));
const guards = { ...checkpoint.protectedOwnerFiles, ...cloud.sha256, 'docs/complete-game/cloudContinuityOwnedFiles.json': '6776fe812ac61210135c1b63a13d51710b78404d4d895f2a43629eb904c12caa' };
const privateCloud = JSON.parse(await fs.readFile(path.join(worldRuntimeEvidenceRoot, '.local/cloudContinuity/frozen-private-artifacts.json')));
for (const [file, row] of Object.entries(privateCloud.artifacts)) guards[file] = row.sha256;
const hosts = JSON.parse(await fs.readFile(path.join(dir, 'candidates/worldRuntimeEvidence-host-candidates.json')));
for (const row of hosts.guards) { guards[row.sharedSource] = row.originalSharedSHA256; guards[row.beforePath] = row.beforeSHA256; guards[row.candidate] = row.afterSHA256; }
for (const [file, hash] of Object.entries(guards)) { before[file] = worldRuntimeEvidenceSHA(await fs.readFile(path.join(worldRuntimeEvidenceRoot, file))); assert.equal(before[file], hash, 'Protected or frozen delta remains an actual failure: ' + file); }
const commands = [];
const run = async (args, name, expected = 0) => {
  const r = spawnSync(process.execPath, args, { cwd: worldRuntimeEvidenceRoot, encoding: 'utf8', maxBuffer: 16 * 1024 * 1024 }); const terminal = path.join(dir, name + '.txt'); await fs.writeFile(terminal, (r.stdout || '') + (r.stderr || ''));
  commands.push({ executable: process.execPath, args, actualExitCode: r.status, expectedExitCode: expected, terminal: path.relative(worldRuntimeEvidenceRoot, terminal), terminalSHA256: worldRuntimeEvidenceSHA(await fs.readFile(terminal)) }); assert.equal(r.status, expected, 'Actual scoped command failed; retained at ' + terminal);
};
await run(['--test', 'scripts/worldRuntimeEvidence.test.mjs'], 'worldRuntimeEvidence-resumed-tests');
const sources = (await fs.readdir(path.join(worldRuntimeEvidenceRoot, 'scripts'))).filter(f => /^worldRuntimeEvidence.*\.mjs$/.test(f));
for (const source of sources) await run(['--check', 'scripts/' + source], 'worldRuntimeEvidence-syntax-' + source);
await run(['--check', 'src/services/worldRuntimeEvidenceProbe.js'], 'worldRuntimeEvidence-syntax-probe');
await run(['scripts/worldRuntimeEvidencePlan.mjs'], 'worldRuntimeEvidence-plans-terminal');
const actualParents = [];
for (const profile of ['reader', 'letters', 'beginner']) { const p = await worldRuntimeEvidenceParent(await worldRuntimeEvidencePlan(profile)); actualParents.push({ profile, pins: p.pins, actualLocations: p.actualLocations, inheritedFixtures: p.inheritedFixtures, sourceOnlyRead: true }); }
await run(['scripts/worldRuntimeEvidenceFirefox.mjs', 'preflight', '.local/worldRuntimeEvidence/plans/worldRuntimeEvidence-baseline-reader.json'], 'worldRuntimeEvidence-unsupported-cohort-terminal', 1);
for (const [file, hash] of Object.entries(before)) { after[file] = worldRuntimeEvidenceSHA(await fs.readFile(path.join(worldRuntimeEvidenceRoot, file))); assert.equal(after[file], hash, 'Concurrent protected delta: ' + file); }
const proof = { namespace: 'worldRuntimeEvidence', sourceOnly: true, actualBrowser: false, actualNetwork: false, actualOffline: false, actualPerformanceComparison: false, sharedWrites: 0, actualParentsReadOnly: actualParents, commands, protectedCount: Object.keys(before).length, before, after, cloudContinuity23Exact: true, privateCloudExact: true, ownerAndHostPinsExact: true, retainedFailures: ['worldRuntimeEvidence-tests-first.txt: genuine backup versus later checkpoint location, learning and journey otherwise exact', 'worldRuntimeEvidence-tests-third.txt: absolute Firefox executable pin path joined as a relative path, corrected to path.resolve', 'worldRuntimeEvidence-unsupported-cohort-terminal.txt: intentional strict rejection of missing actual copied/applied cohort'], pauseSourceSHA256: worldRuntimeEvidenceSHA(await fs.readFile(path.join(worldRuntimeEvidenceRoot, 'docs/complete-game/pausedSourceCheckpoint.json'))), pending: ['Root serial actual Firefox runs with real copied applied hosts', 'Installed streaming/offline worker/root contracts', 'Actual observed tool terminals', 'Device/player/native/qualified/human/owner acceptance'] };
await fs.writeFile(path.join(dir, 'worldRuntimeEvidence-source-proof.json'), JSON.stringify(proof, null, 2) + '\n'); console.log(JSON.stringify({ sourceOnly: true, commands: commands.length, parents: actualParents.length, protected: proof.protectedCount, actualBrowser: false }));
