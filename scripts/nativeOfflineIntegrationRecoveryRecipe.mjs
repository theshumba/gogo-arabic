import fs from 'node:fs/promises';
import path from 'node:path';
import { createHash } from 'node:crypto';
import { fileURLToPath } from 'node:url';

const root = path.resolve(fileURLToPath(new URL('..', import.meta.url)));
const privateRoot = '.local/nativeOfflineIntegrationRecovery';
const primitiveRoot = '.local/nativeOfflineIntegration/preparation12/current231/source/src/services';
const pinnedPrimitives = Object.freeze({
  'worldContentPacksManifest.js': 'c8606d503b5894734ade4de62bba10950ca5b3288067af8b2ede6fc9c70e5874',
  'worldContentPacksDownload.js': 'ed756530346b8a8b92d8a315ec1b6e4c4ee2ed2ba68535e4495b27b57f26534b',
  'worldContentPacksStorage.js': 'ee9fd5af31257c38f2190b90e2b18205fdf65235d6acf94c02b5ce7f25b46722',
  'worldContentPacksState.js': '3de0b746160e84c53ef6aa6bd24c202fda461d5d3b2a33255e8d064a8990ce60',
  'worldContentPacksOffline.js': '67b8383bb2ea82f2b409feb0a13ce5fc70d74fde55487a4f86f935d2e6e9be9e',
  'worldContentPacksShell.js': '0ba49a92cfc514dbf3cbb137ce020cb847a53eb4f5cceb3ef5caf35e67f0aa0d',
  'worldContentPacksWorker.js': '0cd04571b3d32b3e7627c25c75281e9da89df046106c77130f94adfc8d71f7a2',
  'nativeOfflineIntegrationTransport.js': 'ca7af22c15196581362c2e9c10392a6fc180c0911befbb1622bab5d7614cedd2',
  'nativeRuntimeEditionIndex.js': 'dc67ab7967a2aed0f31bb006442265fe5490524e66b17382342c52d6f915589f',
  'nativeRuntimeEditionAccess.js': 'e75e9836d1882e0e979a5e239158ef94480a4eb4cdbca1e7538e5494b5153c07',
  'nativeOfflineIntegrationActivation.js': 'a0d7ae58a36429755ec08c06486a2e8fb4e1056f9983beeab59a60be099a21fc',
});
const owned = ['nativeOfflineIntegrationRecovery.js', 'nativeOfflineIntegrationRecoveryChannel.js', 'nativeOfflineIntegrationRecoveryWorker.js'];
const sha = bytes => createHash('sha256').update(bytes).digest('hex');
export async function prepareNativeOfflineIntegrationRecoveryGraph(id) {
  if (!/^[a-zA-Z0-9-]{1,48}$/.test(id || '')) throw Error('A fresh recovery graph name is required');
  const directory = path.join(root, privateRoot, 'graphs', id), files = [];
  // This recipe copies exact existing finite primitives. It never rewrites a canonical API,
  // builds a game, invents an edition index, or materialises a new atlas.
  const inputs = [];
  for (const [name, expected] of Object.entries(pinnedPrimitives)) {
    const file = primitiveRoot + '/' + name, bytes = await fs.readFile(path.join(root, file));
    if (sha(bytes) !== expected) throw Error('Pinned finite primitive changed: ' + file);
    inputs.push({ name, file, bytes });
  }
  for (const name of owned) inputs.push({ name, file: 'src/services/' + name, bytes: await fs.readFile(path.join(root, 'src/services', name)) });
  await fs.mkdir(path.dirname(directory), { recursive: true });
  await fs.mkdir(directory); // Existing outputs never get overwritten.
  await fs.mkdir(path.join(directory, 'src/services'), { recursive: true });
  for (const input of inputs) {
    const destination = path.join(directory, 'src/services', input.name);
    await fs.writeFile(destination, input.bytes, { flag: 'wx' });
    files.push({ source: input.file, destination: path.relative(root, destination), sha256: sha(input.bytes), bytes: input.bytes.byteLength });
  }
  await fs.writeFile(path.join(directory, 'package.json'), JSON.stringify({ private: true, type: 'module' }) + '\n', { flag: 'wx' });
  const receipt = { schema: 1, graph: path.relative(root, directory), files, declaredNewRuntimeRows: owned.map(name => 'src/services/' + name), suppliedCatalogRequired: true, supportedExpandedContracts: [{ maps: 241, cast: 229 }, { maps: 300, cast: 286 }, { maps: 304, cast: 292 }], countsAreDeclarationsOnly: true, actualBuilt: false, actualInstalled: false, actualOfflineAcceptance: false, sourceOnly: true };
  await fs.writeFile(path.join(directory, 'composition.json'), JSON.stringify(receipt, null, 2) + '\n', { flag: 'wx' });
  return receipt;
}
if (process.argv[1] === fileURLToPath(import.meta.url)) console.log(JSON.stringify(await prepareNativeOfflineIntegrationRecoveryGraph(process.argv[2])));
