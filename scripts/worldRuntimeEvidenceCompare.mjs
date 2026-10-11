import fs from 'node:fs/promises';
import assert from 'node:assert/strict';
import { worldRuntimeEvidencePinned } from './worldRuntimeEvidencePreflight.mjs';
export async function worldRuntimeEvidenceCompletedRun(run) {
  const result = JSON.parse(await worldRuntimeEvidencePinned(run.result)), requests = JSON.parse(await worldRuntimeEvidencePinned(run.requests)), cohort = JSON.parse(await worldRuntimeEvidencePinned(run.cohort)), terminal = JSON.parse(await worldRuntimeEvidencePinned(run.actualTerminal));
  assert.equal(terminal.actualObservedToolExitCode, 0); assert.equal(terminal.resultSHA256, run.result.sha256); assert(terminal.observedToolSessionId, 'Retain an actual observed terminal'); assert.equal(result.sourceCohortSHA256, run.cohort.sha256);
  assert.equal(result.browser, 'Firefox'); assert.equal(result.actualRuntime, true); assert.equal(result.disposableBrowserClosed, true); assert.deepEqual(result.failures, []); assert.equal(result.closeFailure, undefined);
  return { result, requests, cohort, terminal };
}
export async function worldRuntimeEvidenceCompare(input) {
  const baseline = await worldRuntimeEvidenceCompletedRun(input.baseline), streamed = await worldRuntimeEvidenceCompletedRun(input.streamed);
  assert.equal(baseline.result.variant, 'baseline'); assert.equal(streamed.result.variant, 'streamed'); assert.notEqual(input.baseline.cohort.sha256, input.streamed.cohort.sha256);
  for (const key of ['profile', 'parent', 'inheritedFixtures', 'physicalRoute', 'helperPins']) assert.deepEqual(streamed.result[key], baseline.result[key], 'Same genuine profile/actions/source cohort helpers: ' + key);
  const bMedia = new Map(baseline.cohort.requestedAssets.map(p => [p.requestPath, p.sha256])); for (const pin of streamed.cohort.requestedAssets) assert.equal(bMedia.get(pin.requestPath), pin.sha256, 'Same canonical source/media meaning across separate host variants');
  const observe = run => {
    const native = run.result.events.filter(e => e.type === 'drawn-ready' && e.kind === 'native');
    const fps = native.map(e => e.actualFps).filter(Number.isFinite), deltas = native.map(e => e.deltaMs).filter(Number.isFinite);
    return { actualRequestEvents: run.requests.filter(r => r.type === 'request').length, actualHTTPResponses: run.requests.filter(r => r.type === 'response').length, actualDecodedPinnedResponseBytes: run.requests.reduce((sum, r) => sum + (r.actualDecodedResponseBytes || 0), 0), nativePostRenderSamples: native.length, observedPhaserActualFps: fps, observedPhaserDeltaMs: deltas, nativeFiniteShutdownObserved: run.result.nativeFiniteShutdownObserved, toolSessionId: run.terminal.observedToolSessionId };
  };
  return { schema: 1, exactPins: input, baseline: observe(baseline), streamed: observe(streamed), actualSeparateRuns: true, performanceAcceptance: 'pending device and repeated controlled runs', playerAcceptance: 'pending', rss: 'Separate optional PID-bound kernel samples only', limits: 'Request counts include repeats and actual controlled-failure phases. Response bytes are decoded HTTP body bytes, not wire bytes. Phaser FPS is its observed estimate, not an independently calibrated hardware benchmark. Body hashing, snapshots and screenshots add instrumentation cost. No JS heap, GPU, texture-budget, human duration or improvement claim is generated.' };
}
if (process.argv[1] === new URL(import.meta.url).pathname) console.log(JSON.stringify(await worldRuntimeEvidenceCompare(JSON.parse(await fs.readFile(process.argv[2]))), null, 2));
