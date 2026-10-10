import { mkdirSync, writeFileSync, readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { buildOpeningPlacements } from '../src/data/opening/placements.js';
import { BAGHDAD_SPACES, BAGHDAD_CAST, BAGHDAD_IDS, BAGHDAD_ART, BAGHDAD_PERIOD } from '../src/data/oasis/baghdadPlaces.js';
import { baghdadDemoMoment, baghdadDemoPose } from '../src/data/oasis/baghdadDemo.js';
import { projectBaghdadMap } from '../src/data/oasis/baghdadProjection.js';
const out = '.local/complete-game-evidence/baghdad';
mkdirSync(out, { recursive: true });
const compiled = buildOpeningPlacements({ spaces: BAGHDAD_SPACES, cast: BAGHDAD_CAST, ids: BAGHDAD_IDS, assets: BAGHDAD_ART });
const baseMaps = Object.fromEntries(Object.keys(BAGHDAD_SPACES).map(id => [id, { ...compiled.maps[id], review: { composition: 'source-only-original-fictional-native-study-pending-owner-review', language: 'pending-native-review', audio: 'not-recorded' } }]));
const originalRows = Object.fromEntries(BAGHDAD_CAST.map(([id,,key]) => [id, compiled.peopleRows.findIndex(other => compiled.castKeys[other] === key)]));
const views = [];
for (const [phase, variant] of [['idle', 'page-number'], ['compare', 'page-number'], ['remembered', 'reader-name']]) {
  const state = baghdadDemoMoment(phase, variant);
  views.push({ phase, variant, state, pose: baghdadDemoPose(phase), maps: Object.fromEntries(Object.entries(baseMaps).map(([id, map]) => [id, projectBaghdadMap(map, state)])) });
}
const hashes = Object.fromEntries(['src/data/oasis/baghdadPlaces.js', 'src/data/oasis/baghdad.js', 'src/data/oasis/baghdadLines.js', 'src/data/oasis/baghdadCurriculum.js', 'src/data/oasis/baghdadCommands.js', 'src/data/oasis/baghdadDemo.js', 'src/data/oasis/baghdadProjection.js', 'public/assets/opening/people.png'].map(path => [path, createHash('sha256').update(readFileSync(path)).digest('hex')]));
writeFileSync(`${out}/source.json`, JSON.stringify({ sourceOnly: true, registered: false, releaseReady: false, period: BAGHDAD_PERIOD, palette: compiled.palette, art: BAGHDAD_ART, assets: compiled.assets, spaces: BAGHDAD_SPACES, originalRows, views, hashes }, null, 2));
process.stdout.write(JSON.stringify({ sourceOnly: true, maps: 5, states: views.length, path: `${out}/source.json` }) + '\n');
