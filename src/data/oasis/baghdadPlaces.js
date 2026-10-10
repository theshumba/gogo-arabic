import { nativeArt as art, nativeTable as table, surfaceItem as item, nativeExit as exit, nativeDoor as door, nativePaths } from './nativePlaceTools.js';
export const BAGHDAD_ID = 'baghdad';
export const BAGHDAD_PERIOD = {
  label: 'Ninth-century Abbasid Baghdad, fictional book-making quarter',
  register: 'Vowelled Modern Standard Arabic for teaching, with Classical reading vocabulary',
  notice: 'People, conversations, working places and this layout are original fiction. This is not a historical reconstruction or a claim about everyday ninth-century speech.',
  source: 'https://www.metmuseum.org/essays/the-art-of-the-abbasid-period-750-1258',
};
const districtId = 'baghdad:copy-commission';
export const BAGHDAD_NAMES = { baghdadarrival: 'The book-carriers’ court', baghdadpaperlane: 'The paper sellers’ lane', baghdadcopyroom: 'The copyists’ workroom', baghdadcomparisonroom: 'The comparison room', baghdadreadingcourt: 'The readers’ courtyard' };
export const BAGHDAD_IDS = Object.fromEntries(Object.keys(BAGHDAD_NAMES).map(id => [id, `${districtId}:${id.slice(7)}`]));
// Existing original faceless cast art is a local study stand-in, not new approved character art.
export const BAGHDAD_CAST = [['baghdadmaher', 'Maher', 'adil_courier'], ['baghdadlubna', 'Lubna', 'nasma_paper'], ['baghdadiman', 'Iman', 'hana_copyist'], ['baghdadfawzi', 'Fawzi', 'basil_indexer'], ['baghdadrawan', 'Rawan', 'sahar_reader'], ['baghdadyunus', 'Yunus', 'nadim_reader']];
export const BAGHDAD_ART = Object.fromEntries([
  ['baghdad-copy-front', 64, 80], ['baghdad-comparison-front', 64, 80], ['baghdad-paper-stock', 64, 24],
  ['baghdad-three-leaves', 32, 24], ['baghdad-three-leaves-ordered', 32, 24], ['baghdad-corrected-set', 32, 24],
  ['baghdad-loan-copy', 32, 24], ['baghdad-source-volume', 32, 24],
  ['baghdad-request-slip', 24, 16], ['baghdad-writing-tools', 24, 16],
].map(([id, w, h]) => [id, { w, h, original: 'scripts/baghdad-native-study.py', status: 'private-study-only-pending-owner-review' }]));
const person = (id, x, y, dir = 'down') => ({ id, x, y, dir, activity: 'baghdad-person' });
const card = (id, asset, x, y, activity, extra = {}) => [table(id + '-table', x, y), item(id, asset, x, y, id + '-table', activity, extra)];
const study = (map, x, y) => card(map + '-study', 'journal', x, y, 'baghdad-study', { study: map });
const front = (id, asset, x, y, to) => art(id, asset, x, y, 4, 3, { doors: [{ x: x + 2, y: y + 2, to, ax: 16, ay: 22, dir: 'up' }] });
const room = (id, objects, people) => ({ name: BAGHDAD_NAMES[id], districtId, w: 34, h: 28, interior: true, floor: 'wood', nativeGroundLayers: true, start: { x: 16, y: 22, dir: 'up' }, ground: Array.from({ length: 28 }, (_, y) => y < 2 || y === 27 ? '#'.repeat(34) : '#' + '.'.repeat(32) + '#'), objects, people });
const outdoors = (id, w, h, paths, objects, people) => ({ name: BAGHDAD_NAMES[id], districtId, w, h, interior: false, floor: 'sand', nativeGroundLayers: true, boundaryOpenings: [{ x: 0, y: 23, w: 8, h: 10 }, { x: w - 8, y: 23, w: 8, h: 10 }], start: { x: 30, y: 28, dir: 'up' }, ground: nativePaths(w, h, paths).map(row => row.replaceAll('p', '=')), objects, people });
export const BAGHDAD_SPACES = {
  baghdadarrival: outdoors('baghdadarrival', 88, 52, [[0, 25, 88, 7], [24, 18, 15, 25], [55, 18, 15, 25]], [
    { id: 'baghdad-arrival-sign', kind: 'signpost', x: 27, y: 25, activity: 'baghdad-period', look: BAGHDAD_PERIOD.notice },
    ...card('baghdad-request', 'baghdad-request-slip', 32, 25, 'baghdad-request'),
    front('baghdad-comparison-front', 'baghdad-comparison-front', 38, 21, 'baghdadcomparisonroom'),
    ...[24, 45, 72].map((x, i) => ({ id: 'baghdad-arrival-palm:' + i, kind: 'palm', x, y: 25, w: 2 })),
    art('baghdad-arrival-storage', 'catalogue-cabinet', 27, 22, 3, 3),
    ...study('baghdadarrival', 37, 35),
    exit('baghdad-arrival-paper', 83, 28, 'baghdadpaperlane', 5, 28, 'right'),
  ], [person('baghdadmaher', 31, 26, 'right')]),
  baghdadpaperlane: outdoors('baghdadpaperlane', 96, 56, [[0, 25, 96, 7], [31, 17, 14, 26], [65, 17, 14, 26]], [
    { id: 'baghdad-paper-stall', kind: 'stall', x: 34, y: 24, w: 5, asset: 'stall-orange' },
    item('baghdad-paper-stock', 'baghdad-paper-stock', 34, 24, 'baghdad-paper-stall', 'baghdad-stock'),
    ...card('baghdad-sort', 'baghdad-three-leaves', 42, 34, 'baghdad-sort'),
    front('baghdad-copy-front', 'baghdad-copy-front', 47, 24, 'baghdadcopyroom'),
    ...[29, 53, 86].map((x, i) => ({ id: 'baghdad-paper-palm:' + i, kind: 'palm', x, y: 27, w: 2 })),
    art('baghdad-paper-ready-shelf', 'catalogue-shelf', 39, 21, 5, 3),
    ...study('baghdadpaperlane', 29, 37),
    exit('baghdad-paper-arrival', 4, 28, 'baghdadarrival', 79, 28, 'left'),
    exit('baghdad-paper-readers', 91, 28, 'baghdadreadingcourt', 5, 28, 'right'),
  ], [person('baghdadlubna', 37, 25, 'down')]),
  baghdadcopyroom: room('baghdadcopyroom', [
    art('baghdad-copy-shelf', 'catalogue-shelf', 5, 7, 5, 3),
    art('baghdad-copy-reference-shelf', 'catalogue-shelf', 24, 7, 5, 3),
    ...card('baghdad-source', 'baghdad-source-volume', 14, 11, 'baghdad-compare', { sample: 'source' }),
    ...card('baghdad-working-copy', 'baghdad-three-leaves', 20, 11, 'baghdad-compare', { sample: 'copy' }),
    ...card('baghdad-ink', 'binder-ink', 14, 16, 'baghdad-look'),
    ...card('baghdad-copy-bench', 'baghdad-writing-tools', 18, 12, 'baghdad-look'),
    ...study('baghdadcopyroom', 5, 19),
    door('baghdad-copy-return', 16, 24, 'baghdadpaperlane', 49, 27),
  ], [person('baghdadiman', 18, 13, 'left')]),
  baghdadcomparisonroom: room('baghdadcomparisonroom', [
    art('baghdad-comparison-cabinet', 'catalogue-cabinet', 5, 6, 3, 3),
    ...card('baghdad-older-copy', 'baghdad-three-leaves', 11, 12, 'baghdad-look'),
    ...card('baghdad-corrected-copy', 'baghdad-corrected-set', 20, 12, 'baghdad-collate'),
    ...card('baghdad-note', 'catalogue-description', 20, 17, 'baghdad-discover'),
    ...card('baghdad-comparison-bench', 'baghdad-writing-tools', 16, 12, 'baghdad-look'),
    ...study('baghdadcomparisonroom', 5, 19),
    door('baghdad-comparison-return', 16, 24, 'baghdadarrival', 40, 24),
  ], [person('baghdadfawzi', 16, 13, 'right')]),
  baghdadreadingcourt: outdoors('baghdadreadingcourt', 84, 52, [[0, 25, 58, 7], [26, 18, 28, 23]], [
    ...card('baghdad-reader-desk', 'catalogue-empty-stand', 34, 25, 'baghdad-deliver'),
    ...card('baghdad-return-note', 'baghdad-request-slip', 46, 32, 'baghdad-commission'),
    ...[27, 48].map((x, i) => ({ id: 'baghdad-reader-palm:' + i, kind: 'palm', x, y: 26, w: 2 })),
    { id: 'baghdad-reader-quiet-shelf', kind: 'bookshelf', x: 39, y: 25, w: 2 },
    ...study('baghdadreadingcourt', 28, 36),
    exit('baghdad-readers-paper', 4, 28, 'baghdadpaperlane', 87, 28, 'left'),
  ], [person('baghdadrawan', 33, 26, 'right'), person('baghdadyunus', 45, 33, 'left')]),
};
export const BAGHDAD_ARRIVAL = { map: 'baghdadarrival', position: { x: 30, y: 28, dir: 'up' } };
