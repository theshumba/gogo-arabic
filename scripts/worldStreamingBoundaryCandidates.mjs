import fs from 'node:fs/promises';
import crypto from 'node:crypto';
import assert from 'node:assert/strict';
import { transform } from 'esbuild';
import { worldStreamingReplace } from './worldStreamingCandidates.mjs';
const sha = (b) => crypto.createHash('sha256').update(b).digest('hex');
// A separately dated source guard, never refresh old lifecycle/Boatyard before hashes.
export async function worldStreamingBoundaryCandidates() {
  const pinsFile = '.local/worldStreaming/worldStreaming-boundary-before.json',
    dir = '.local/worldStreaming/candidate/worldStreaming-boundaries';
  const files = [
    'src/game/systems/SceneStackManager.js',
    'src/game/sprites/Player.js',
    'src/game/systems/equipment/EquipmentManager.js',
  ];
  let pins = JSON.parse(await fs.readFile(pinsFile).catch(() => Buffer.from('{}')));
  const rows = [];
  await fs.mkdir(dir, { recursive: true });
  for (const file of files) {
    const original = await fs.readFile(file, 'utf8'),
      before = sha(original);
    if (pins[file]) assert.equal(before, pins[file], 'Legacy boundary source drift');
    else pins[file] = before;
    let text = original;
    if (file.endsWith('SceneStackManager.js')) {
      text =
        "import {worldStreamingLegacySubscene} from '../../services/worldStreamingLegacyBoundary.js';\n" +
        text;
      text = worldStreamingReplace(
        text,
        '  pushScene(interiorSceneKey, data = {}) {',
        '  pushScene(interiorSceneKey, data = {}) {\n    worldStreamingLegacySubscene(this.scene,interiorSceneKey,data);'
      );
    } else if (file.endsWith('Player.js')) {
      text =
        "import {worldStreamingLegacyPictureChange} from '../../services/worldStreamingLegacyBoundary.js';\n" +
        text;
      text = worldStreamingReplace(
        text,
        '    const newBodyKey = OUTFIT_KEYS[outfitId];',
        '    const newBodyKey = OUTFIT_KEYS[outfitId];\n    worldStreamingLegacyPictureChange(this.scene,[newBodyKey]);'
      );
      text = worldStreamingReplace(
        text,
        '    const newHeadKey = HEAD_KEYS[coveringId];',
        '    const newHeadKey = HEAD_KEYS[coveringId];\n    worldStreamingLegacyPictureChange(this.scene,[newHeadKey]);'
      );
    } else {
      text =
        "import {worldStreamingLegacyPictureChange} from '../../../services/worldStreamingLegacyBoundary.js';\n" +
        text;
      text = worldStreamingReplace(
        text,
        '    const equipped = store.getState().inventory.equipped;',
        '    const equipped = store.getState().inventory.equipped;\n    worldStreamingLegacyPictureChange(this.scene,Object.values(equipped).filter(Boolean).map(id=>`equipment_${id}`));'
      );
    }
    await transform(text, { loader: 'js', target: 'es2022', format: 'esm' });
    const target = dir + '/WorldStreaming' + file.split('/').at(-1).replace('.js', '.unapplied.js');
    await fs.writeFile(target, text);
    rows.push({
      sharedSource: file,
      beforeSHA256: before,
      privateCandidate: target,
      afterSHA256: sha(text),
      syntaxTransform: true,
      applied: false,
    });
  }
  const prior = JSON.parse(
    await fs.readFile('.local/worldStreaming/worldStreaming-lifecycle-candidates.json')
  );
  const worldRow = prior.receipts.find((r) => r.sharedSource.endsWith('/WorldScene.js'));
  assert.equal(sha(await fs.readFile(worldRow.sharedSource)), worldRow.beforeSHA256);
  assert.equal(sha(await fs.readFile(worldRow.privateCandidate)), worldRow.afterSHA256);
  let world = await fs.readFile(worldRow.privateCandidate, 'utf8');
  world =
    "import {worldStreamingLegacySubscene} from '../../services/worldStreamingLegacyBoundary.js';\n" +
    world;
  world = worldStreamingReplace(
    world,
    '    if (!interiorId) return;',
    "    if (!interiorId) return;\n    worldStreamingLegacySubscene(this,'InteriorScene',{interiorId,entryPosition});"
  );
  await transform(world, { loader: 'js', target: 'es2022', format: 'esm' });
  const worldFile = dir + '/WorldStreamingWorldScene.boundary.unapplied.js';
  await fs.writeFile(worldFile, world);
  rows.push({
    ...worldRow,
    privateCandidate: worldFile,
    afterSHA256: sha(world),
    supersedes: worldRow.privateCandidate,
  });
  await fs.writeFile(pinsFile, JSON.stringify(pins, null, 2) + '\n');
  const receipt = {
    schema: 1,
    sourceOnly: true,
    actualBrowser: false,
    sharedWrites: 0,
    receipts: rows,
    applicationBlocked: [
      'Interior/battle adapters must prepare and pin their own finite closures and validate native scene creation before enabling subscene admission.',
      'Avatar changes need a current-place reprepare and correctly keyed animation replacement before existing player appearance updates are admitted.',
      'Equipment art absent from the reviewed production catalogue cannot be made ready by a streaming guard.',
    ],
  };
  await fs.writeFile(
    '.local/worldStreaming/worldStreaming-boundary-candidates.json',
    JSON.stringify(receipt, null, 2) + '\n'
  );
  console.log(
    JSON.stringify({
      guardedBoundaryCandidates: rows.length,
      syntaxOnly: true,
      sharedWrites: 0,
      actualPlayer: false,
    })
  );
  return receipt;
}
if (process.argv[1] === new URL(import.meta.url).pathname) await worldStreamingBoundaryCandidates();
