import fs from 'node:fs/promises';
import assert from 'node:assert/strict';
import { worldRuntimeEvidenceRSS } from './worldRuntimeEvidenceRSS.mjs';
import { worldRuntimeEvidencePinned } from './worldRuntimeEvidencePreflight.mjs';
export async function worldRuntimeEvidenceRSSImport(input) {
  const launch = JSON.parse(await worldRuntimeEvidencePinned(input.launch));
  const sample = JSON.parse(await worldRuntimeEvidencePinned(input.sample));
  const binding = JSON.parse(await worldRuntimeEvidencePinned(input.externalProcessBinding));
  const terminal = JSON.parse(await worldRuntimeEvidencePinned(input.actualKernelToolReceipt)); assert.equal(terminal.actualObservedToolExitCode, 0); assert.equal(terminal.sampleSHA256, input.sample.sha256); assert(terminal.observedCommand && terminal.observedToolSessionId, 'Retain actual external kernel tool command and terminal');
  assert.equal(launch.publicAPI, 'BrowserServer.process()'); assert.equal(launch.pid, binding.pid); assert.equal(launch.runId, binding.runId); assert.equal(launch.sourceCohortSHA256, binding.cohortSHA256);
  assert.equal(binding.actualObservedProcessBinding, true, 'Root must observe PID/start/executable and process ancestry, not infer them from launch options');
  assert(Date.parse(sample.observedAt) >= Date.parse(launch.launchObservedUTC));
  return { sample: worldRuntimeEvidenceRSS(sample, binding), exactPins: input, actualRuntimeAcceptance: false, limits: 'A retained independently observed kernel sample; silence prefs and actual muted media-end events are separate. Never restart a journey because optional preferences are absent or unreadable.' };
}
if (process.argv[1] === new URL(import.meta.url).pathname) { const input = JSON.parse(await fs.readFile(process.argv[2])); console.log(JSON.stringify(await worldRuntimeEvidenceRSSImport(input), null, 2)); }
