// Finite conservative closure from current registered ZONES and actual renderer literal dependencies.
import fs from 'node:fs/promises';
import crypto from 'node:crypto';
import { ZONES } from '../src/data/zones.js';
import { KENMI_CATALOG } from '../src/data/kenmiCatalog.js';
import { SHARED_ASSETS } from '../src/data/zoneAssetManifests.js';
import { SPRITE_KEY_MAP, NPC_KEY_MAP } from '../src/data/spriteKeyMap.js';
import { worldContentPacksStableJSON } from '../src/services/worldContentPacksManifest.js';
const sha = (b) => crypto.createHash('sha256').update(b).digest('hex');
export async function worldStreamingLegacyGraph() {
  const rendererFiles = [
      'src/game/systems/MapLoader.js',
      'src/game/systems/InteractableManager.js',
      'src/game/systems/GatheringSpotManager.js',
      'src/game/sprites/Player.js',
      'src/game/sprites/NPC.js',
    ],
    literal = new Set();
  const byKey = new Map([...SHARED_ASSETS, ...KENMI_CATALOG].map((a) => [a.key, a]));
  for (const file of rendererFiles) {
    const text = await fs.readFile(file, 'utf8');
    for (const match of text.matchAll(/['"]([a-zA-Z0-9_-]+)['"]/g))
      if (byKey.has(match[1])) literal.add(match[1]);
  }
  const zones = {},
    files = new Map(),
    unresolved = [];
  // Existing shared player outfit, UI, portrait and interior bindings are kept as a finite common closure.
  const avatar = /^(body-|head-)/;
  const common = new Set(
    SHARED_ASSETS.filter((a) => !a.key.startsWith('npc-') && !a.key.startsWith('portrait-')).map(
      (a) => a.key
    )
  );
  for (const key of [...literal])
    if (/^(body-|head-|npc-|portrait-)/.test(key)) literal.delete(key);
  for (const [id, zone] of Object.entries(ZONES)) {
    const keys = new Set([...common, ...literal]);
    for (const obj of zone.objects || [])
      keys.add(obj.frames || obj.frame ? obj.key : SPRITE_KEY_MAP[obj.key] || obj.key);
    for (const p of zone.npcs || []) {
      keys.add(NPC_KEY_MAP[p.key] || p.key);
      const portrait = 'portrait-' + p.id;
      if (byKey.has(portrait)) keys.add(portrait);
    }
    for (const p of zone.interactables || []) if (p.sprite?.key) keys.add(p.sprite.key);
    // Include the existing selected Tiled file and its exact tileset names, or explicit procedural branch.
    const mapPath = 'assets/maps/' + id.replaceAll('_', '-') + '.json',
      mapBytes = await fs.readFile('public/' + mapPath).catch(() => null);
    let tiled = null;
    if (mapBytes) {
      const data = JSON.parse(mapBytes);
      for (const ts of data.tilesets || []) if (ts.name) keys.add(ts.name);
      tiled = {
        kind: 'tilemap',
        key: 'map-' + id.replaceAll('_', '-'),
        path: mapPath,
        bytes: mapBytes.length,
        sha256: sha(mapBytes),
      };
    }
    const assets = [];
    for (const key of [...keys].sort()) {
      const entry = byKey.get(key);
      if (!entry) {
        if (!['__DEFAULT', '__MISSING'].includes(key)) unresolved.push({ zone: id, key });
        continue;
      }
      if (!files.has(key)) {
        const bytes = await fs.readFile('public' + entry.path).catch(() => null);
        if (!bytes) {
          unresolved.push({ zone: id, key, path: entry.path, reason: 'actual-file-absent' });
          continue;
        }
        if (bytes.readUInt32BE(0) !== 0x89504e47)
          throw Error('Actual legacy image is not PNG: ' + key);
        files.set(key, {
          ...entry,
          path: entry.path.slice(1),
          kind: 'image',
          width: bytes.readUInt32BE(16),
          height: bytes.readUInt32BE(20),
          bytes: bytes.length,
          sha256: sha(bytes),
        });
      }
      assets.push(files.get(key));
    }
    const body = {
      schema: 1,
      id: 'legacy:' + id,
      world: id,
      sourceCohort: sha(
        worldContentPacksStableJSON(
          await Promise.all(rendererFiles.map(async (f) => [f, sha(await fs.readFile(f))]))
        )
      ),
      assets,
      tiled,
      policy:
        'finite common shared media plus exact current-zone objects/cast and conservative actual renderer literal set',
      procedural: !tiled,
    };
    const selected = assets.filter(
      (a) => !avatar.test(a.key) || ['body-simple-thobe', 'head-kufi'].includes(a.key)
    );
    body.defaultKeys = selected.map((a) => a.key);
    body.decodedBytes = selected.reduce((n, a) => n + a.width * a.height * 4, 0);
    body.encodedBytes = selected.reduce((n, a) => n + a.bytes, 0);
    zones[id] = { ...body, version: sha(worldContentPacksStableJSON(body)) };
  }
  return {
    schema: 1,
    sourceOnly: true,
    actualLegacyPlayer: false,
    zones,
    rendererFiles,
    literalKeys: [...literal].sort(),
    unresolved,
    wholeCatalogEntries: KENMI_CATALOG.length,
    finiteUniqueImages: files.size,
    maxPlaceImages: Math.max(...Object.values(zones).map((z) => z.defaultKeys.length)),
    maxPlaceDecodedBytes: Math.max(...Object.values(zones).map((z) => z.decodedBytes)),
    maxPlaceEncodedBytes: Math.max(...Object.values(zones).map((z) => z.encodedBytes)),
    limitations: [
      'Literal closure conservatively covers all current renderer biome helpers, including inactive scatter helpers; it is not pixel or journey acceptance.',
      'Explicit runtime capture must reject any future dynamic texture outside these finite keys.',
      'Legacy battle/interior travel needs its own authoritative current-scene adapter before application.',
    ],
  };
}
if (process.argv[1] === new URL(import.meta.url).pathname) {
  const g = await worldStreamingLegacyGraph();
  await fs.writeFile(
    '.local/worldStreaming/worldStreaming-legacy-graph.json',
    JSON.stringify(g, null, 2) + '\n'
  );
  console.log(
    JSON.stringify({
      zones: Object.keys(g.zones).length,
      finiteUniqueImages: g.finiteUniqueImages,
      wholeCatalogEntries: g.wholeCatalogEntries,
      maxPlaceImages: g.maxPlaceImages,
      maxPlaceEncodedBytes: g.maxPlaceEncodedBytes,
      maxPlaceDecodedBytes: g.maxPlaceDecodedBytes,
      unresolved: g.unresolved,
      actualPlayer: false,
    })
  );
}
