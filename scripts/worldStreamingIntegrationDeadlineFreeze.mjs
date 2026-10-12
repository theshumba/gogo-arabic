import fs from 'node:fs/promises';
import path from 'node:path';
import { createHash } from 'node:crypto';

const root = path.resolve(new URL('../', import.meta.url).pathname);
const namespace = '.local/worldStreamingIntegrationDeadline';
const sha = (bytes) => createHash('sha256').update(bytes).digest('hex');
const read = (file) => fs.readFile(path.join(root, file));
const write = (file, value) => fs.writeFile(
  path.join(root, file), JSON.stringify(value, null, 2) + '\n', { flag: 'wx' }
);
const beforeFile = namespace + '/protected-before.json';
const beforeBytes = await read(beforeFile);
const before = JSON.parse(beforeBytes);
const protectedFiles = [];
for (const row of before.files) {
  const afterSHA256 = sha(await read(row.file));
  const unchanged = afterSHA256 === row.beforeSHA256;
  const external = row.role === 'root-owned-concurrent-observation';
  if (!unchanged && !external) throw Error('Protected streaming deadline input drifted: ' + row.file);
  protectedFiles.push({ ...row, afterSHA256, unchanged, externalRootObservation: external && !unchanged });
}
const edition = JSON.parse(await read(
  '.local/nativeOfflineIntegration/preparation12/reproduction/.local/nativeRuntimeEdition/editions/current231/nativeRuntimeEdition.json'
));
const base = edition.packs[edition.maps.backlanes.district];
const model = edition.models.mhUnderstood;
const sourceAssets = [...base.assets, { path: model.path, sha256: model.sha256, bytes: model.bytes }];
const fixtureFiles = [];
for (const asset of sourceAssets) {
  const file = '.local/nativeOfflineIntegration/preparation12/current231/source/public/' + asset.path;
  const bytes = await read(file);
  if (bytes.length !== asset.bytes || sha(bytes) !== asset.sha256) {
    throw Error('Frozen real media bytes drifted: ' + asset.path);
  }
  fixtureFiles.push({ file, sha256: asset.sha256, bytes: asset.bytes });
}
const proof = {
  schema: 1, sourceOnly: true,
  before: { path: beforeFile, sha256: sha(beforeBytes) },
  protectedFiles,
  immutableExactFiles: protectedFiles.filter((row) => row.role !== 'root-owned-concurrent-observation').length,
  ownerSixExact: protectedFiles.filter((row) => row.role === 'authoritative-owner-six').every((row) => row.unchanged),
  root9ExternallyChanged: protectedFiles.filter((row) => row.externalRootObservation),
  fixtureFiles, sourceAssets: fixtureFiles.length,
  sourceAssetBytes: fixtureFiles.reduce((sum, row) => sum + row.bytes, 0),
  originalGuardsRefreshed: false, originalTestEdited: false, originalTestTransformed: false,
  actualBrowser: false, actualBuild: false, sharedApplication: false,
};
const proofFile = namespace + '/protected-after.json';
await write(proofFile, proof);

const inventoryFile = namespace + '/private-inventory.json';
const excluded = new Set(['private-inventory.json', 'freeze-tool.json']);
const privateRows = [];
for (const entry of (await fs.readdir(path.join(root, namespace), { withFileTypes: true })).sort((a, b) => a.name.localeCompare(b.name))) {
  if (!entry.isFile() || excluded.has(entry.name)) continue;
  const file = namespace + '/' + entry.name;
  const bytes = await read(file);
  privateRows.push({ file, sha256: sha(bytes), bytes: bytes.length });
}
await write(inventoryFile, {
  schema: 1, sourceOnly: true, files: privateRows,
  selfAndFinalFreezeToolExcluded: true,
  excluded: [...excluded],
});

const ownedPaths = [];
for (const directory of ['src/services', 'scripts']) {
  for (const name of await fs.readdir(path.join(root, directory))) {
    if (name.startsWith('worldStreamingIntegrationDeadline')) ownedPaths.push(directory + '/' + name);
  }
}
ownedPaths.push(...['Evidence.json', 'Resources.json', 'Handoff.md'].map(
  (suffix) => 'docs/complete-game/worldStreamingIntegrationDeadline' + suffix
));
const ownedFiles = [];
for (const file of ownedPaths.sort()) {
  const bytes = await read(file);
  ownedFiles.push({ file, sha256: sha(bytes), bytes: bytes.length });
}
const manifestFile = 'docs/complete-game/worldStreamingIntegrationDeadlineOwnedFiles.json';
await write(manifestFile, {
  schema: 1,
  ownership: 'Only these new worldStreamingIntegrationDeadline files and private namespace. All legacy tests, production files and guards remain unowned and frozen.',
  sourceOnly: true, files: ownedFiles, fileCountIncludingSelf: ownedFiles.length + 1,
  self: manifestFile, selfExcludedFromHashes: true,
  privateInventory: { path: inventoryFile, sha256: sha(await read(inventoryFile)), files: privateRows.length },
  protectedReceipt: { path: proofFile, sha256: sha(await read(proofFile)), immutableExactFiles: proof.immutableExactFiles, ownerSixExact: proof.ownerSixExact, fixtureFiles: fixtureFiles.length },
  root9ExternalObservations: proof.root9ExternallyChanged,
  originalTestEdited: false, originalTestTransformed: false,
  originalGuardsRefreshed: false, timeoutRaised: false, skippedAssertions: false,
  actualBrowser: false, actualBuild: false, sharedApplication: false, fullSuiteRerun: false,
});
console.log(JSON.stringify({
  file: manifestFile, sha256: sha(await read(manifestFile)),
  ownedFilesIncludingSelf: ownedFiles.length + 1,
  immutableExactFiles: proof.immutableExactFiles, ownerSixExact: proof.ownerSixExact,
  fixtureFiles: fixtureFiles.length,
  root9ExternalObservations: proof.root9ExternallyChanged.length,
  privateInventoryFiles: privateRows.length,
}));
