import fs from 'node:fs/promises';
import path from 'node:path';
import { createHash } from 'node:crypto';
import { fileURLToPath, pathToFileURL } from 'node:url';
export const baghdadSHA = bytes => createHash('sha256').update(bytes).digest('hex');
export function baghdadCandidate(bytes, row) {
  if (baghdadSHA(bytes) !== row.beforeSHA256) throw new Error('Shared source drift: ' + row.path + '. Review and replace the proposal deliberately.');
  let text = bytes.toString('utf8');
  for (const edit of row.edits) {
    if (!edit.before || text.split(edit.before).length !== 2) throw new Error('Ambiguous proposal anchor: ' + row.path);
    text = text.replace(edit.before, edit.after);
  }
  if (baghdadSHA(text) !== row.afterSHA256) throw new Error('Candidate hash mismatch: ' + row.path);
  return text;
}
export async function prepareBaghdadProposal() {
  if (process.argv.slice(2).length) throw new Error('This script has no apply or refresh mode. It only prepares private candidates.');
  const root = fileURLToPath(new URL('../', import.meta.url)), dir = path.join(root, '.local/complete-game-evidence/baghdad/integration');
  const proposal = JSON.parse(await fs.readFile(path.join(root, 'docs/complete-game/baghdad-shared-proposal.json'), 'utf8'));
  const originals = new Map(), candidates = new Map();
  for (const guard of proposal.readOnlyGuards) {
    const bytes = await fs.readFile(path.join(root, guard.path));
    if (baghdadSHA(bytes) !== guard.sha256) throw new Error('Read-only interface drift: ' + guard.path);
  }
  // All preconditions are checked before writing anything, including private candidates.
  for (const row of proposal.files) {
    if (!row.path.startsWith('src/') || row.path.includes('..')) throw new Error('Invalid source path');
    const bytes = await fs.readFile(path.join(root, row.path)); originals.set(row.path, bytes);
    candidates.set(row.path, baghdadCandidate(bytes, row));
  }
  await fs.mkdir(dir, { recursive: true });
  for (const [name, candidate] of candidates) {
    const target = path.join(dir, 'candidate', name); await fs.mkdir(path.dirname(target), { recursive: true }); await fs.writeFile(target, candidate);
  }
  const guards = [];
  for (const [name, before] of originals) {
    const after = await fs.readFile(path.join(root, name));
    if (!before.equals(after)) throw new Error('Shared source changed during preparation: ' + name);
    guards.push({ path: name, sharedBeforeSHA256: baghdadSHA(before), sharedAfterSHA256: baghdadSHA(after), candidateSHA256: baghdadSHA(candidates.get(name)) });
  }
  const receipt = { version: 1, generatedAt: new Date().toISOString(), sharedFilesWritten: 0, proposalSHA256: baghdadSHA(await fs.readFile(path.join(root, 'docs/complete-game/baghdad-shared-proposal.json'))), guards, normalAccess: 'locked-until-genuine-eight-page-ending', productionAssetsReady: false, browserJourneys: 0, humanAcceptance: 'pending' };
  await fs.writeFile(path.join(dir, 'receipt.json'), JSON.stringify(receipt, null, 2) + '\n');
  return receipt;
}
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const r = await prepareBaghdadProposal(); console.log(JSON.stringify({ candidateFiles: r.guards.length, sharedFilesWritten: 0, protectedChanged: r.guards.filter(g => g.sharedBeforeSHA256 !== g.sharedAfterSHA256), normalAccess: r.normalAccess }));
}
