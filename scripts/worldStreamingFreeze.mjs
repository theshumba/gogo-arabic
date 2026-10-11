// Freeze the explicit owned source allowlist. No shared application, deletion, build or git action.
import fs from 'node:fs/promises';
import crypto from 'node:crypto';
import assert from 'node:assert/strict';
const sha = (b) => crypto.createHash('sha256').update(b).digest('hex');
const allowlistFile = 'docs/complete-game/worldStreamingOwnedFiles.json',
  receiptFile = '.local/worldStreaming/worldStreaming-ready-source-hashes.json';
export async function worldStreamingFreeze() {
  const sources = [];
  for (const dir of ['src/services', 'scripts'])
    for (const name of await fs.readdir(dir))
      if (name.startsWith('worldStreaming') && /\.(js|mjs)$/.test(name))
        sources.push(dir + '/' + name);
  const files = [
    ...sources,
    'docs/complete-game/worldStreamingHandoff.md',
    'docs/complete-game/worldStreamingResources.json',
    'docs/complete-game/worldStreamingIntegration.json',
    allowlistFile,
  ].sort();
  const allowlist = {
    schema: 1,
    sourceOnly: true,
    files,
    count: files.length,
    privateEvidenceExcluded: true,
    sharedApplication: false,
  };
  const prior = await fs.readFile(receiptFile).catch(() => null);
  if (prior) {
    const frozen = JSON.parse(prior);
    assert.deepEqual(files, Object.keys(frozen.files).sort(), 'Frozen owned allowlist drift');
    for (const [file, before] of Object.entries(frozen.files))
      assert.equal(sha(await fs.readFile(file)), before, 'Frozen owned source drift: ' + file);
    for (const [file, before] of Object.entries(frozen.privateArtifactPins || {}))
      assert.equal(
        sha(await fs.readFile(file)),
        before,
        'Frozen private graph/proposal drift: ' + file
      );
    console.log(
      JSON.stringify({
        ownedFiles: files.length,
        receiptSHA256: sha(prior),
        frozenExact: true,
        sharedWrites: 0,
      })
    );
    return frozen;
  }
  const existing = await fs.readFile(allowlistFile).catch(() => null);
  if (existing) assert.deepEqual(JSON.parse(existing), allowlist, 'Existing allowlist drift');
  else await fs.writeFile(allowlistFile, JSON.stringify(allowlist, null, 2) + '\n');
  const integration = JSON.parse(
    await fs.readFile('docs/complete-game/worldStreamingIntegration.json')
  );
  for (const row of integration.guards) {
    assert.equal(
      sha(await fs.readFile(row.sharedSource)),
      row.beforeSHA256,
      'Shared source guard drift'
    );
    assert.equal(
      sha(await fs.readFile(row.privateCandidate)),
      row.afterSHA256,
      'Private proposal drift'
    );
  }
  const baseline = JSON.parse(await fs.readFile(integration.baseline.file));
  assert.equal(sha(await fs.readFile(integration.baseline.file)), integration.baseline.sha256);
  for (const [file, before] of Object.entries(baseline.files))
    assert.equal(
      sha(await fs.readFile(file)),
      before,
      'Frozen production/owner/source drift: ' + file
    );
  const resources = JSON.parse(
    await fs.readFile('docs/complete-game/worldStreamingResources.json')
  );
  for (const run of resources.executions) {
    assert.equal(run.actualToolExitCode, 0);
    assert.equal(sha(await fs.readFile(run.log)), run.logSHA256, 'Actual tool log drift');
  }
  const hashes = {};
  for (const file of files) hashes[file] = sha(await fs.readFile(file));
  const artifactFiles = new Set([
    '.local/worldStreaming/worldStreaming-graph.json',
    '.local/worldStreaming/worldStreaming-legacy-graph.json',
    '.local/worldStreaming/worldStreaming-baseline.json',
    '.local/worldStreaming/worldStreaming-lifecycle-before.json',
    '.local/worldStreaming/worldStreaming-boundary-before.json',
  ]);
  for (const proposal of [
    '.local/worldStreaming/worldStreaming-candidates.json',
    '.local/worldStreaming/worldStreaming-legacy-candidates.json',
    '.local/worldStreaming/worldStreaming-lifecycle-candidates.json',
    '.local/worldStreaming/worldStreaming-boundary-candidates.json',
  ]) {
    artifactFiles.add(proposal);
    for (const row of JSON.parse(await fs.readFile(proposal)).receipts)
      artifactFiles.add(row.privateCandidate);
  }
  const artifactPins = {};
  for (const file of [...artifactFiles].sort()) artifactPins[file] = sha(await fs.readFile(file));
  const proofFile = '.local/worldStreaming/worldStreaming-source-proof.json',
    receipt = {
      schema: 1,
      sourceOnly: true,
      actualBuild: false,
      actualBrowser: false,
      nativeAccepted: false,
      playerAccepted: false,
      humanAccepted: false,
      ownerAccepted: false,
      files: hashes,
      ownedCount: files.length,
      allowlistSHA256: hashes[allowlistFile],
      frozenPinsExact: Object.keys(baseline.files).length,
      sourceProof: { file: proofFile, sha256: sha(await fs.readFile(proofFile)) },
      privateGuards: integration.guards,
      privateArtifactPins: artifactPins,
      sharedWrites: 0,
      productionWrites: 0,
    };
  await fs.writeFile(receiptFile, JSON.stringify(receipt, null, 2) + '\n');
  console.log(
    JSON.stringify({
      ownedFiles: files.length,
      allowlistSHA256: receipt.allowlistSHA256,
      receiptSHA256: sha(await fs.readFile(receiptFile)),
      frozenPinsExact: receipt.frozenPinsExact,
      sharedWrites: 0,
      actualBrowser: false,
    })
  );
  return receipt;
}
if (process.argv[1] === new URL(import.meta.url).pathname) await worldStreamingFreeze();
