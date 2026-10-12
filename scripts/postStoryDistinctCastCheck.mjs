import fs from 'node:fs/promises';
import path from 'node:path';
import crypto from 'node:crypto';
import assert from 'node:assert/strict';
import {spawnSync} from 'node:child_process';
import {fileURLToPath, pathToFileURL} from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const OUT = path.join(ROOT, '.local/postStoryDistinctCast');
const digest = bytes => crypto.createHash('sha256').update(bytes).digest('hex');
const read = file => fs.readFile(path.resolve(ROOT, file));
const json = async file => JSON.parse(await read(file));
const run = spawnSync('python3', ['scripts/postStoryDistinctCast.py'], {
  cwd: ROOT, encoding: 'utf8', maxBuffer: 1024 * 1024,
});
await fs.mkdir(OUT, {recursive: true});
const toolReceipt = {
  schemaVersion: 1, sourceOnly: true,
  command: 'python3 scripts/postStoryDistinctCast.py',
  exit: run.status, stdout: run.stdout, stderr: run.stderr,
  artSourceSHA256: digest(await read('scripts/postStoryDistinctCast.py')),
  actualProductBuild: false, actualBrowser: false, actualPlayed: false,
  nativeHumanAcceptance: false, qualifiedAcceptance: false, ownerAcceptance: false,
};
await fs.writeFile(path.join(OUT, 'tool-receipt.json'), JSON.stringify(toolReceipt, null, 2) + '\n');
if (run.status !== 0) throw new Error(run.stderr || 'Bounded original cast builder failed');

const manifest = await json('.local/postStoryDistinctCast/cast-overlay.json');
const sources = await json('.local/postStoryDistinctCast/source-cast.json');
const receipt = await json('.local/postStoryDistinctCast/receipt.json');
const placements = await json(receipt.placementGraph.file);
assert.equal(manifest.schemaVersion, 1);
assert.equal(manifest.sourceOnly, true);
assert.equal(manifest.rows.length, 84);
assert.equal(new Set(manifest.rows.map(row => row.role)).size, 84);
assert.equal(new Set(manifest.rows.map(row => row.sourceRow)).size, 84);
assert.equal(new Set(sources.roles.map(row => row.uncoloredGeometrySHA256)).size, 84);
assert.equal(new Set(sources.roles.map(row => row.semanticGridSHA256)).size, 84);
assert.equal(receipt.boundedChecks.dimensions, 1344);
assert.equal(receipt.boundedChecks.blankFaceRegions, 1344);
assert.equal(receipt.boundedChecks.visibleHands, 1344);
assert.equal(receipt.boundedChecks.walkingDirections, 336);
assert.equal(receipt.priorBase286AndSeaGarden12Unchanged, true);
assert.equal(receipt.actualSourceArtBytes < receipt.boundedSourceArtBytes, true);

const candidateBytes = await read(manifest.rows[0].candidate);
// Inspect real PNG header independently of the builder's expected dimensions.
assert.equal(candidateBytes.subarray(1, 4).toString(), 'PNG');
assert.equal(candidateBytes.readUInt32BE(16), 256);
assert.equal(candidateBytes.readUInt32BE(20), 84 * 24);
for (const row of manifest.rows) {
  assert.equal(row.sha256, digest(candidateBytes));
  assert.equal(row.frameWidth, 16);
  assert.equal(row.frameHeight, 24);
  assert.equal(row.columns, 16);
  assert.equal(row.placeholder, false);
  assert.equal(row.candidate.startsWith('.local/postStoryDistinctCast/'), true);
  const target = placements.peopleRows.indexOf(row.role);
  assert.equal(target >= 286 && target < 382, true);
  assert.equal(target >= 346 && target <= 351, false);
  assert.equal(target >= 376 && target <= 381, false);
  assert.equal(sources.roles[row.sourceRow].role, row.role);
  assert.equal(sources.roles[row.sourceRow].targetRow, target);
}
for (const pin of receipt.priorPins) assert.equal(digest(await read(pin.file)), pin.sha256);
for (const [file, sha256] of Object.entries(receipt.ownerMixedPinsUnchanged)) {
  assert.equal(digest(await read(file)), sha256);
}
assert.equal(digest(await read(manifest.sourceAdapter.candidate)), manifest.sourceAdapter.sha256);
const adapter = await import(pathToFileURL(path.resolve(ROOT, manifest.sourceAdapter.candidate)).href);
const grip = adapter[manifest.sourceAdapter.exportName];
assert.equal(typeof grip, 'function');
let anchorChecks = 0;
for (const carry of sources.carry) {
  for (const row of carry.perFrameAttachments) {
    const goods = row.asset.split('-held-')[1].split('-')[0];
    assert.deepEqual(grip(carry.role, goods, row.direction, row.frame), row.grip);
    assert.equal(digest(await read(row.candidate)), row.sha256);
    const frame = sources.roles.find(role => role.role === carry.role).frames.find(
      value => value.direction === row.direction && value.frame === row.frame,
    );
    const actualHands = Object.values(frame.hands).flatMap(hand => hand.pixels);
    for (const contact of row.contacts) {
      assert.equal(actualHands.some(pixel => pixel[0] === contact.hand[0] && pixel[1] === contact.hand[1]), true);
      assert.deepEqual([row.grip.x + contact.prop[0], row.grip.y + contact.prop[1]], contact.hand);
    }
    const returned = grip(carry.role, goods, row.direction, row.frame);
    returned.x += 999;
    assert.deepEqual(grip(carry.role, goods, row.direction, row.frame), row.grip);
    anchorChecks++;
  }
}
assert.equal(anchorChecks, 32);
for (const invalid of [
  ['other', 'dates', 'down', 0], ['merchantsIslandnada', 'jar', 'down', 0],
  ['merchantsIslandnada', 'dates', 'side', 0], ['merchantsIslandnada', 'dates', 'down', 4],
  ['merchantsIslandnada', 'dates', 'down', -1], ['merchantsIslandnada', 'dates', 'down', 0.5],
]) assert.throws(() => grip(...invalid), RangeError);
const proof = {
  schemaVersion: 1, sourceOnly: true, passed: true,
  actualBuilderExit: run.status, roles: 84, frameDimensions: 1344,
  blankFaceRegions: 1344, visibleFrameHands: 1344, walkingDirections: 336,
  distinctUncoloredGeometry: 84, correctlyMappedRows: 84,
  originalBase286AndSeaGarden12PinnedUnchanged: true,
  worldCargoAnchors: anchorChecks, invalidCargoInputsRejected: 6,
  castOverlaySHA256: digest(await read('.local/postStoryDistinctCast/cast-overlay.json')),
  sourceAdapterSHA256: manifest.sourceAdapter.sha256,
  boundedArtReceiptSHA256: digest(await read('.local/postStoryDistinctCast/receipt.json')),
  actualGameIntegration: false, actualRuntimeCarryConsumption: false,
  actualProductBuild: false, actualBrowser: false, actualPlayed: false,
  nativeHumanAcceptance: false, qualifiedAcceptance: false, ownerAcceptance: false,
  fullReleaseAcceptance: false,
};
await fs.writeFile(path.join(OUT, 'check-receipt.json'), JSON.stringify(proof, null, 2) + '\n');
console.log(JSON.stringify(proof));
