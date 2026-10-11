import assert from 'node:assert/strict';
import { worldRuntimeEvidenceSHA } from './worldRuntimeEvidencePreflight.mjs';
export function worldRuntimeEvidenceCancellation(row, faultPath) {
  return row.startedPhase === 'controlled-art-failure' && row.error === 'NS_BINDING_ABORTED' && new URL(row.url).pathname.endsWith('.png') && new URL(row.url).pathname !== faultPath;
}
export function worldRuntimeEvidenceRequests(page, cohort, origin) {
  let phase = 'journey'; const controlled = new Map(); const started = new WeakMap(), rows = [], jobs = new Set();
  const push = row => { if (rows.length >= 30000) throw Error('Finite request ledger exhausted'); rows.push(row); };
  const pins = new Map([...cohort.files, ...cohort.requestedAssets].filter(p => p.requestPath).map(p => [p.requestPath, p.sha256]));
  const request = r => { started.set(r, { phase, monotonicMs: performance.now() }); push({ type: 'request', url: r.url(), phase, monotonicMs: performance.now() }); };
  const failed = r => push({ type: 'failed', url: r.url(), error: r.failure()?.errorText, startedPhase: started.get(r)?.phase, failedPhase: phase, monotonicMs: performance.now() });
  const response = r => {
    const job = (async () => {
      const url = new URL(r.url()), row = { type: 'response', url: r.url(), status: r.status(), startedPhase: started.get(r.request())?.phase, monotonicMs: performance.now() };
      push(row); const expected = pins.get(url.pathname); if (url.origin === origin && url.pathname.includes('/assets/') && r.status() === 200 && !expected) row.unpinnedCanonicalAsset = true; if (url.origin !== origin && ['http:', 'https:'].includes(url.protocol)) row.externalApplicationRequest = true;
      if (url.origin === origin && expected && r.status() === 200) { try { const body = await r.body(); row.actualDecodedResponseBytes = body.length; row.sha256 = worldRuntimeEvidenceSHA(body); row.expectedSHA256 = expected; row.exactPinnedBytes = row.sha256 === expected; } catch (error) { row.bodyObservationError = String(error); } }
    })(); jobs.add(job); job.finally(() => jobs.delete(job));
  };
  page.on('request', request); page.on('requestfailed', failed); page.on('response', response);
  return { rows, controlled(phaseName, paths) { assert(phaseName.startsWith('controlled-pack-')); assert(paths.length && paths.every(path => pins.has(path)), 'Only actual cohort-pinned update assets'); controlled.set(phaseName, new Set(paths)); }, async recoverControlled() { for (const row of rows.filter(r => r.type === 'failed' && controlled.get(r.startedPhase)?.has(new URL(r.url).pathname))) { const response = await page.request.get(row.url); assert.equal(response.status(), 200); const sha = worldRuntimeEvidenceSHA(await response.body()); assert.equal(sha, pins.get(new URL(row.url).pathname)); row.recoveryHTTPStatus = 200; row.recoverySHA256 = sha; } }, phase(value) { phase = value; }, async drain() { while (jobs.size) await Promise.all([...jobs]); }, assert(faultPath) {
    assert.deepEqual(rows.filter(r => r.type === 'failed' && !worldRuntimeEvidenceCancellation(r, faultPath) && !(controlled.get(r.startedPhase)?.has(new URL(r.url).pathname) && r.error === 'NS_BINDING_ABORTED' && r.recoveryHTTPStatus === 200 && r.recoverySHA256 === pins.get(new URL(r.url).pathname))), [], 'Ordinary request cancellation is an actual failure');
    assert.deepEqual(rows.filter(r => r.type === 'response' && (r.status >= 400 && !(r.startedPhase === 'controlled-art-failure' && new URL(r.url).pathname === faultPath && r.status === 404) && !(controlled.get(r.startedPhase)?.has(new URL(r.url).pathname) && r.status === 404))), [], 'Only the scoped actual 404 is expected');
    assert.deepEqual(rows.filter(r => r.exactPinnedBytes === false || r.bodyObservationError || r.unpinnedCanonicalAsset || r.externalApplicationRequest), [], 'Requested source/media must match its own immutable cohort');
  } };
}
