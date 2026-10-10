// Read actual registered placements and bytes, write only private worldContentPacks manifests.
import fs from 'node:fs/promises';
import path from 'node:path';
import crypto from 'node:crypto';
import { pathToFileURL } from 'node:url';
import { OPENING_PLACEMENTS } from '../src/data/opening/placements.js';
import { nativePeopleAtlasInfo } from '../src/data/oasis/nativePeopleAtlas.js';
import { WORDS } from '../src/data/opening/learning.js';
import {
  worldContentPacksStableJSON,
  worldContentPacksValidate,
  worldContentPacksCanonicalModelID,
} from '../src/services/worldContentPacksManifest.js';
const hash = (b) => crypto.createHash('sha256').update(b).digest('hex');
const root = process.cwd();
export async function worldContentPacksCreate({
  district,
  modelIds = [],
  extraPictures = [],
  shellSourceFiles = [
    'src/data/opening/placements.js',
    'src/game/scenes/OpeningScene.js',
    'src/services/openingAudio.js',
    'src/data/oasis/nativePeopleAtlas.js',
    'src/data/oasis/nativePeopleAtlasBaseline.json',
  ],
} = {}) {
  modelIds = modelIds.map(worldContentPacksCanonicalModelID);
  const maps = Object.values(OPENING_PLACEMENTS.maps).filter((m) => m.districtId === district);
  if (!maps.length) throw Error('District is not registered');
  if (new Set(modelIds).size !== modelIds.length) throw Error('Duplicate selected model');
  const selectedMaps = new Set(maps.map((m) => m.id)),
    assets = OPENING_PLACEMENTS.assets,
    required = new Set([
      'people',
      'bread',
      'date-basket',
      'souk-honey-order',
      'carried-water',
      'farm-village-carried-produce',
      'orchard-carried-apples',
      'farm-workshops-held-wheat',
    ]),
    global = new Set(required),
    scopes = new Map();
  for (const m of maps)
    for (const s of m.sprites) {
      required.add(s.asset);
      if (!scopes.has(s.asset)) scopes.set(s.asset, new Set());
      scopes.get(s.asset).add(m.id);
    }
  for (const m of maps)
    for (const p of m.people)
      if (p.poseAsset) {
        required.add(p.poseAsset);
        if (!scopes.has(p.poseAsset)) scopes.set(p.poseAsset, new Set());
        scopes.get(p.poseAsset).add(m.id);
      }
  // Actual registered author contracts provide all dynamic future states, including art absent from initial maps.
  const moduleNames = (await fs.readdir('src/data/oasis')).filter((n) => n.endsWith('Places.js'));
  const authored = [];
  for (const name of moduleNames) {
    const mod = await import(pathToFileURL(path.resolve('src/data/oasis', name)));
    if (
      !Object.entries(mod).some(
        ([k, v]) =>
          k.endsWith('_IDS') &&
          v &&
          typeof v === 'object' &&
          Object.keys(v).some((id) => selectedMaps.has(id))
      )
    )
      continue;
    const stem = name.slice(0, -'Places.js'.length);
    authored.push(stem);
    for (const file of [name, stem + 'Art.js']) {
      if (!(await fs.stat('src/data/oasis/' + file).catch(() => null))) continue;
      const data = await import(pathToFileURL(path.resolve('src/data/oasis', file)));
      for (const value of Object.values(data)) {
        if (!value || typeof value !== 'object') continue;
        for (const [id, a] of Object.entries(value.pieces || value))
          if (assets[id] && a && typeof a === 'object') {
            required.add(id);
            global.add(id);
          }
      }
    }
  }
  for (const id of extraPictures) {
    if (!assets[id]) throw Error('Picture is not registered: ' + id);
    required.add(id);
    global.add(id);
  }
  const banks = (await fs.readdir('src/data/opening')).filter(
    (n) => /AudioModels\.json$/.test(n) || n === 'audioModels.json'
  );
  const rows = {};
  for (const name of banks) {
    const data = JSON.parse(await fs.readFile('src/data/opening/' + name));
    for (const [id, row] of Object.entries(data)) {
      if (rows[id] && worldContentPacksStableJSON(rows[id]) !== worldContentPacksStableJSON(row))
        throw Error('Registered model ID collision: ' + id);
      rows[id] = row;
    }
  }
  for (const id of modelIds) {
    if (!rows[id]) throw Error('Selected model is not registered: ' + id);
    const icon = WORDS[id]?.icon;
    if (icon && assets[icon]) {
      required.add(icon);
      global.add(icon);
    }
  }
  const atlas = nativePeopleAtlasInfo(OPENING_PLACEMENTS.peopleRows);
  if (!atlas) throw Error('Root native cast cohort is invalid');
  const entries = [];
  async function bytes(file) {
    const absolute = path.resolve('public', file),
      real = await fs.realpath(absolute);
    if (!real.startsWith(path.resolve('public') + path.sep))
      throw Error('Content symlink escaped public');
    return fs.readFile(real);
  }
  for (const id of [...required].sort()) {
    if (!assets[id]) throw Error('Actual unconditional scene picture is missing: ' + id);
    const a = assets[id],
      file = 'assets/opening/' + (id === 'people' ? atlas.filename : id + '.png'),
      b = await bytes(file);
    if (b.readUInt32BE(0) !== 0x89504e47) throw Error('Not actual PNG bytes');
    const width = b.readUInt32BE(16),
      height = b.readUInt32BE(20);
    if (width !== a.w || height !== a.h) throw Error('Registered picture dimensions differ: ' + id);
    const rootFrames = {
      ...Object.fromEntries(
        Object.entries(assets)
          .filter(([, a]) => a.frames > 1)
          .map(([key, a]) => [key, { width: a.w / a.frames, height: a.h }])
      ),
      ...Object.fromEntries(
        Object.values(OPENING_PLACEMENTS.maps).flatMap((map) =>
          map.sprites.filter((s) => s.frames > 1).map((s) => [s.asset, s])
        )
      ),
    };
    const framed =
      id === 'people'
        ? { frameWidth: 16, frameHeight: 24 }
        : rootFrames[id]
          ? { frameWidth: rootFrames[id].width, frameHeight: rootFrames[id].height }
          : {};
    entries.push({
      path: file,
      sha256: hash(b),
      bytes: b.length,
      kind: 'image',
      key: 'opening:' + id,
      width,
      height,
      ...framed,
      maps: global.has(id) ? ['*'] : [...(scopes.get(id) || selectedMaps)].sort(),
    });
  }
  for (const m of maps) {
    for (const suffix of [
      '',
      ...(['backlanes', 'grovechannel', 'datefarm', 'reedbanks'].includes(m.id) ? ['-wet'] : []),
    ]) {
      const file = 'assets/opening/ground-' + m.id + suffix + '.png',
        b = await bytes(file);
      entries.push({
        path: file,
        sha256: hash(b),
        bytes: b.length,
        kind: 'image',
        key: 'opening:ground:' + m.id + (suffix ? ':wet' : ''),
        width: b.readUInt32BE(16),
        height: b.readUInt32BE(20),
        maps: [m.id],
      });
    }
  }
  const models = [];
  for (const id of modelIds) {
    const r = rows[id];
    if (!r.file || !r.ar || !r.en || !r.source) throw Error('Incomplete teaching meaning: ' + id);
    const file = 'assets/opening/audio/' + r.file,
      b = await bytes(file);
    if (r.sha256 && r.sha256 !== hash(b)) throw Error('Registered teaching bytes changed: ' + id);
    if (!entries.some((a) => a.path === file))
      entries.push({ path: file, sha256: hash(b), bytes: b.length, kind: 'audio' });
    models.push({
      id,
      ar: r.ar,
      en: r.en,
      source: r.source,
      registeredRow: structuredClone(r),
      path: file,
      sha256: hash(b),
    });
  }
  const sourceHashes = Object.fromEntries(
      await Promise.all(shellSourceFiles.map(async (f) => [f, hash(await fs.readFile(f))]))
    ),
    sourceCohort = hash(worldContentPacksStableJSON(sourceHashes));
  const body = {
    schema: 1,
    id: district + ':' + hash(worldContentPacksStableJSON(modelIds.slice().sort())).slice(0, 12),
    world: district.split(':')[0],
    district,
    maps: maps.map((m) => m.id).sort(),
    sourceCohort,
    assets: entries.sort((a, b) => a.path.localeCompare(b.path)),
    models: models.sort((a, b) => a.id.localeCompare(b.id)),
    bytes: entries.reduce((n, a) => n + a.bytes, 0),
    nativePeopleAtlas: { ...atlas, rows: [...OPENING_PLACEMENTS.peopleRows] },
    dynamicAuthorContracts: authored.sort(),
  };
  const manifest = { ...body, version: hash(worldContentPacksStableJSON(body)) };
  worldContentPacksValidate(manifest);
  return {
    manifest,
    sourceHashes,
    registeredMaps: Object.keys(OPENING_PLACEMENTS.maps).length,
    registeredModels: Object.keys(rows).length,
    geometryUnchanged: true,
  };
}
if (process.argv[1] === new URL(import.meta.url).pathname) {
  const district = process.env.GOGO_PACK_DISTRICT || 'coastal_port:arrival_quay',
    ids = JSON.parse(process.env.GOGO_PACK_MODELS || '["caRepeatMale","mhUnderstood"]'),
    r = await worldContentPacksCreate({ district, modelIds: ids });
  await fs.mkdir('.local/worldContentPacks', { recursive: true });
  await fs.writeFile('.local/worldContentPacks/manifest.json', JSON.stringify(r, null, 2) + '\n');
  console.log(
    JSON.stringify({
      district,
      files: r.manifest.assets.length,
      selectedModels: r.manifest.models.length,
      actualFileBytes: r.manifest.bytes,
      actualBrowser: false,
    })
  );
}
