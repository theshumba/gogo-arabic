import fs from 'node:fs/promises';
import path from 'node:path';
import assert from 'node:assert/strict';
import { transformWithEsbuild } from 'vite';
import { worldRuntimeEvidenceRoot, worldRuntimeEvidenceSHA } from './worldRuntimeEvidencePreflight.mjs';
export function worldRuntimeEvidenceHostCandidate(source, kind, variant) {
  const importPath = kind === 'native' ? '../../services/worldRuntimeEvidenceProbe.js' : '../services/worldRuntimeEvidenceProbe.js';
  let needle, inserted;
  if (variant === 'baseline') { needle = kind === 'native' ? '    game.current = instance;' : '    gameRef.current = game;'; inserted = needle + `\n    installWorldRuntimeEvidenceProbe(${kind === 'native' ? 'instance' : 'game'}, '${kind}', () => store.getState());`; }
  else { needle = kind === 'native' ? 'onGame:instance=>{game.current=instance;' : 'const old=gameRef.current;gameRef.current=instance;'; inserted = needle + `if(instance)installWorldRuntimeEvidenceProbe(instance,'${kind}',()=>store.getState());`; }
  assert.equal(source.split(needle).length, 2, 'Exact unique host anchor required');
  return `import { installWorldRuntimeEvidenceProbe } from '${importPath}';\n` + source.replace(needle, inserted);
}
export async function worldRuntimeEvidenceCandidates() {
  const integrationPath = 'docs/complete-game/worldStreamingIntegration.json', bytes = await fs.readFile(path.join(worldRuntimeEvidenceRoot, integrationPath)), integration = JSON.parse(bytes);
  const dir = path.join(worldRuntimeEvidenceRoot, '.local/worldRuntimeEvidence/candidates'); await fs.mkdir(dir, { recursive: true }); const guards = [];
  for (const variant of ['baseline', 'streamed']) for (const [kind, host] of [['native', 'src/components/Opening/OpeningWorld.jsx'], ['campaign', 'src/game/PhaserGame.jsx']]) {
    const streamed = integration.guards.find(g => g.sharedSource === host); assert(streamed);
    const beforePath = variant === 'baseline' ? host : streamed.privateCandidate, source = await fs.readFile(path.join(worldRuntimeEvidenceRoot, beforePath), 'utf8');
    if (variant === 'streamed') assert.equal(worldRuntimeEvidenceSHA(source), streamed.afterSHA256, 'Retain frozen streamed candidate bytes');
    const candidate = worldRuntimeEvidenceHostCandidate(source, kind, variant); await transformWithEsbuild(candidate, host, { loader: 'jsx', jsx: 'automatic' });
    const target = `.local/worldRuntimeEvidence/candidates/WorldRuntimeEvidence-${variant}-${kind}.unapplied.jsx`, file = path.join(worldRuntimeEvidenceRoot, target);
    // Never overwrite a previous cohort/candidate silently.
    try { assert.equal(await fs.readFile(file, 'utf8'), candidate, 'Retain existing candidate, write a new version explicitly for source changes'); } catch (e) { if (e.code !== 'ENOENT') throw e; await fs.writeFile(file, candidate, { flag: 'wx' }); }
    guards.push({ variant, kind, sharedSource: host, beforePath, beforeSHA256: worldRuntimeEvidenceSHA(source), candidate: target, afterSHA256: worldRuntimeEvidenceSHA(candidate), originalSharedSHA256: worldRuntimeEvidenceSHA(await fs.readFile(path.join(worldRuntimeEvidenceRoot, host))), applied: false, syntaxTransform: true });
  }
  const receipt = { schema: 1, sourceOnly: true, actualBrowser: false, actualOffline: false, actualPerformance: false, sharedWrites: 0, rootStreamingReceipt: { path: integrationPath, sha256: worldRuntimeEvidenceSHA(bytes) }, guards, prerequisite: 'Streamed candidates still require every real WorldStreaming and WorldContentPacks root binding. These observer adapters do not supply or claim those bindings.' };
  await fs.writeFile(path.join(dir, 'worldRuntimeEvidence-host-candidates.json'), JSON.stringify(receipt, null, 2) + '\n'); return receipt;
}
if (process.argv[1] === new URL(import.meta.url).pathname) console.log(JSON.stringify(await worldRuntimeEvidenceCandidates(), null, 2));
