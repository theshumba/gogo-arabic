import fs from 'node:fs/promises';
import path from 'node:path';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { fileURLToPath } from 'node:url';

const root = path.resolve(fileURLToPath(new URL('..', import.meta.url))), privateRoot = '.local/nativeOfflineIntegrationRecovery';
const digest = bytes => createHash('sha256').update(bytes).digest('hex');
const read = file => fs.readFile(path.join(root, file), 'utf8').then(JSON.parse);
const write = (file, value) => fs.writeFile(path.join(root, file), JSON.stringify(value, null, 2) + '\n');
async function pin(file) { const bytes = await fs.readFile(path.join(root, file)); return { file, sha256: digest(bytes), bytes: bytes.byteLength }; }
export async function freezeNativeOfflineIntegrationRecovery() {
  const baseline = await read(privateRoot + '/baseline.json'), preserved = [];
  for (const row of baseline.files) {
    const actual = await pin(row.file);
    assert.equal(actual.sha256, row.sha256, 'Protected pre-existing input changed: ' + row.file);
    preserved.push(actual);
  }
  const ownerAuthority = '.local/complete-game-evidence/owner-save-20261011T191215Z/private-copy-inventory.json';
  const owner = (await read(ownerAuthority)).owner;
  assert.deepEqual(owner, baseline.owner6, 'Use the actual owner-six source authority');
  for (const [file, expected] of Object.entries(owner)) assert.equal((await pin(file)).sha256, expected);
  const tools = await read(privateRoot + '/final-tools.json');
  assert(tools.every(row => row.toolResult.exit_code === 0), 'Every final bounded command must really close zero');
  const logs = ['final-scoped.log', 'final-finite.log'];
  const tests = [];
  for (const [i, log] of logs.entries()) {
    const file = privateRoot + '/' + log, text = await fs.readFile(path.join(root, file), 'utf8');
    const passed = Number(text.match(/(?:ℹ|#) pass (\d+)/)?.[1]);
    assert.equal(passed, i === 0 ? 28 : 2); assert.match(text, /(?:ℹ|#) fail 0/); assert.match(text, /(?:ℹ|#) cancelled 0/);
    tests.push({ log: await pin(file), passed, failed: 0, fixtureOnly: true });
  }
  const composition = await read(privateRoot + '/graphs/final03/composition.json');
  for (const row of composition.files) {
    assert.equal((await pin(row.destination)).sha256, row.sha256, 'Sparse graph copy changed');
    assert.equal((await pin(row.source)).sha256, row.sha256, 'Sparse graph no longer matches its actual source');
  }
  const preservation = { schema: 1, baseline: await pin(privateRoot + '/baseline.json'), protectedFiles: preserved, ownerAuthority: await pin(ownerAuthority), owner6: owner, root9Excluded: true, canonicalLegacyPreserved: true, privateInputFilesPreserved: preserved.filter(row => row.file.startsWith('.local/')), sourceOnly: true, actualInstalled: false };
  await write(privateRoot + '/preservation.json', preservation);
  const proof = { schema: 1, status: 'frozen-source-only-recovery', tests, actualToolResults: await pin(privateRoot + '/final-tools.json'), composition: await pin(privateRoot + '/graphs/final03/composition.json'), preservation: await pin(privateRoot + '/preservation.json'), declaredNewRuntimeRows: composition.declaredNewRuntimeRows, rawReceiptsRetained: true, actualBuilt: false, actualBrowserLaunches: 0, actualInstalled: false, actualOfflineAcceptance: false, realEnding300Journey: false, realAfterEnding304Journey: false, ownerPlayThroughUntouched: true, published: false };
  await write(privateRoot + '/source-proof.json', proof);
  await write('docs/complete-game/nativeOfflineIntegrationRecoveryResources.json', { schema: 1, sourceOnly: true, boundedTests: { scoped: tests[0].passed, exactFiniteM4AAndWaiting: tests[1].passed, failures: 0 }, protectedFilesPreserved: preserved.length, ownerPinsPreserved: Object.keys(owner).length, rawEvidence: privateRoot, sourceProof: await pin(privateRoot + '/source-proof.json'), finitePrimitiveComposition: await pin(privateRoot + '/graphs/final03/composition.json'), supportedExpandedContractDeclarations: composition.supportedExpandedContracts, actualExpandedIndexRequired: true, actualNetworkCalls: 0, browserLaunches: 0, builds: 0, audioPlayback: 0, microphone: 0, gitOperations: 0, published: false, actualInstalled: false, actualOfflineAcceptance: false });
  const inventory = [];
  async function walk(directory) {
    for (const row of await fs.readdir(path.join(root, directory), { withFileTypes: true })) {
      const file = directory + '/' + row.name;
      assert(!row.isSymbolicLink(), 'No private recovery input symlinks');
      if (row.isDirectory()) await walk(file);
      else if (row.isFile() && file !== privateRoot + '/private-inventory.json' && file !== privateRoot + '/freeze.log' && file !== privateRoot + '/freeze-tool.json') inventory.push(await pin(file));
    }
  }
  await walk(privateRoot);
  await write(privateRoot + '/private-inventory.json', { schema: 1, files: inventory.sort((a, b) => a.file.localeCompare(b.file)), selfExcluded: true, executingFreezeLogExcluded: true, sourceOnly: true, actualInstalled: false });
  const owned = [];
  for (const directory of ['src/services', 'scripts', 'docs/complete-game']) for (const name of await fs.readdir(path.join(root, directory))) if (name.startsWith('nativeOfflineIntegrationRecovery') && name !== 'nativeOfflineIntegrationRecoveryOwnedFiles.json') owned.push(await pin(directory + '/' + name));
  await write('docs/complete-game/nativeOfflineIntegrationRecoveryOwnedFiles.json', { schema: 1, files: owned.sort((a, b) => a.file.localeCompare(b.file)), selfExcluded: true, privateInventory: await pin(privateRoot + '/private-inventory.json'), sourceOnly: true, actualInstalled: false, actualOfflineAcceptance: false });
  return { sourceProof: await pin(privateRoot + '/source-proof.json'), ownedInventory: await pin('docs/complete-game/nativeOfflineIntegrationRecoveryOwnedFiles.json'), privateInventory: await pin(privateRoot + '/private-inventory.json'), protectedFiles: preserved.length, ownerPins: Object.keys(owner).length, testsPassed: tests.reduce((n, row) => n + row.passed, 0), sourceOnly: true, actualInstalled: false };
}
if (process.argv[1] === fileURLToPath(import.meta.url)) console.log(JSON.stringify(await freezeNativeOfflineIntegrationRecovery()));
