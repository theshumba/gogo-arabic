import fs from 'node:fs/promises';
import path from 'node:path';
import assert from 'node:assert/strict';
import { worldRuntimeEvidenceRoot, worldRuntimeEvidenceSHA, worldRuntimeEvidencePinned } from './worldRuntimeEvidencePreflight.mjs';
// Root invokes only after creating and applying a real separate source/media copy.
// This indexes existing bytes, never copies, builds, serves or alters the game.
export async function worldRuntimeEvidenceCohort(input) {
  const root = path.resolve(worldRuntimeEvidenceRoot, input.copyRoot || '');
  assert(root.startsWith(path.join(worldRuntimeEvidenceRoot, '.local/worldRuntimeEvidence/cohorts/')));
  assert(['baseline', 'streamed'].includes(input.variant)); assert.equal(input.hostAdapters?.length, 2);
  const files = async entries => Promise.all(entries.map(async entry => {
    const file = path.resolve(root, entry.file); assert(file.startsWith(root + path.sep));
    const bytes = await fs.readFile(file); if (entry.expectedSHA256) assert.equal(worldRuntimeEvidenceSHA(bytes), entry.expectedSHA256, 'Explicit applied candidate/delta must match');
    return { ...entry, sha256: worldRuntimeEvidenceSHA(bytes), bytes: bytes.length };
  }));
  const adapters = await files(input.hostAdapters);
  for (const adapter of adapters) {
    const source = await fs.readFile(path.resolve(root, adapter.file), 'utf8'); assert(source.includes('installWorldRuntimeEvidenceProbe'), 'Require actual installed read-only observer source');
    assert(adapter.expectedSHA256 && adapter.applicationReceipt, 'Pin actual copied application/delta; a prepared candidate is not an applied host'); await worldRuntimeEvidencePinned(adapter.applicationReceipt);
  }
  if (input.variant === 'streamed') { assert(input.installedStreaming?.configured && input.installedStreaming.actualCopiedSourceApplication && input.installedStreaming.bindings?.length); for (const pin of input.installedStreaming.bindings) await worldRuntimeEvidencePinned(pin); }
  const manifest = { schema: 1, variant: input.variant, copyRoot: input.copyRoot, evidenceProbeInstalled: true, files: await files(input.files), hostAdapters: adapters, requestedAssets: await files(input.requestedAssets), installedStreaming: input.installedStreaming || null, actualBrowserAcceptance: false, actualOfflineAcceptance: false, actualPerformanceAcceptance: false, provenance: 'Hash index of an actual copied and applied source/media cohort, not a played parent or measured result.' };
  const paths = manifest.requestedAssets.map(a => a.requestPath); assert(paths.every(p => p?.startsWith('/') && !p.includes('..'))); assert.equal(new Set(paths).size, paths.length);
  const target = path.join(root, 'worldRuntimeEvidence-cohort.json'); await fs.writeFile(target, JSON.stringify(manifest, null, 2) + '\n', { flag: 'wx' }); return { path: path.relative(worldRuntimeEvidenceRoot, target), sha256: worldRuntimeEvidenceSHA(await fs.readFile(target)) };
}
if (process.argv[1] === new URL(import.meta.url).pathname) { if (!process.argv[2]) throw Error('Supply a root-prepared actual copy index, not a fixture parent'); console.log(JSON.stringify(await worldRuntimeEvidenceCohort(JSON.parse(await fs.readFile(process.argv[2]))))); }
