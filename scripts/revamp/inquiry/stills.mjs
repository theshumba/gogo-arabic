import { paintPromise } from '../../../src/revamp/inquiry/handshake.js';
import { paintCart } from '../../../src/revamp/inquiry/cart.js';
import { paintCord } from '../../../src/revamp/inquiry/cord.js';
import { paintDial } from '../../../src/revamp/inquiry/dial.js';
import { paintHem } from '../../../src/revamp/inquiry/hem.js';
import { paintDryWell } from '../../../src/revamp/inquiry/dryWell.js';
import { paintParcel } from '../../../src/revamp/inquiry/parcel.js';
import { paintRoses } from '../../../src/revamp/inquiry/roses.js';
import { paintPupil } from '../../../src/revamp/inquiry/pupil.js';
import { paintMaster } from '../../../src/revamp/inquiry/master.js';
import { paintDawnLoom } from '../../../src/revamp/inquiry/dawnLoom.js';
import { paintPan } from '../../../src/revamp/inquiry/pan.js';
import { paintPole } from '../../../src/revamp/inquiry/pole.js';
import { paintFare } from '../../../src/revamp/inquiry/fare.js';
import { paintThreshold } from '../../../src/revamp/inquiry/threshold.js';
import { paintSunThread } from '../../../src/revamp/inquiry/sunThread.js';
import { paintSixBells } from '../../../src/revamp/inquiry/sixBells.js';
import { paintFrame } from '../../../src/revamp/inquiry/emptyFrame.js';
import { paintWatch } from '../../../src/revamp/inquiry/nightWatch.js';
import { paintBlueCord } from '../../../src/revamp/inquiry/blueCord.js';
import { paintReaderSeat } from '../../../src/revamp/inquiry/readerSeat.js';
import { paintPastureBell } from '../../../src/revamp/inquiry/pastureBell.js';
import { paintOnionPans } from '../../../src/revamp/inquiry/onionPans.js';
import { paintWindPath } from '../../../src/revamp/inquiry/windPath.js';
import { paintAppleGate } from '../../../src/revamp/inquiry/appleGate.js';
import { paintHasanString } from '../../../src/revamp/inquiry/hasanString.js';
import { paintPaperFleet } from '../../../src/revamp/inquiry/paperFleet.js';
import { paintCampCloth } from '../../../src/revamp/inquiry/campCloth.js';
import { paintBlueCups } from '../../../src/revamp/inquiry/blueCups.js';
import { paintTwoSigns } from '../../../src/revamp/inquiry/twoSigns.js';
import { paintLostSea } from '../../../src/revamp/inquiry/lostSea.js';
import { paintWarmBread } from '../../../src/revamp/inquiry/warmBread.js';
import { paintPaperBoat } from '../../../src/revamp/inquiry/paperBoat.js';
import { paintFourthButton } from '../../../src/revamp/inquiry/fourthButton.js';
import { paintWax } from '../../../src/revamp/inquiry/wax.js';
import { paintPasture } from '../../../src/revamp/inquiry/pasture.js';
import { paintRib } from '../../../src/revamp/inquiry/rib.js';
import { paintRabab } from '../../../src/revamp/inquiry/rabab.js';
import { paintLastLight } from '../../../src/revamp/inquiry/lastLight.js';
import { paintBend } from '../../../src/revamp/inquiry/pearBend.js';
import { paintSailLine } from '../../../src/revamp/inquiry/sailLine.js';
import { paintSkyTile } from '../../../src/revamp/inquiry/aLittleSky.js';
import { paintPebbles } from '../../../src/revamp/inquiry/pebbles.js';
import { paintLastNod } from '../../../src/revamp/inquiry/lastNod.js';
import { paintRim, paintRimRoom } from '../../../src/revamp/inquiry/fields/rim.js';
import { paintMarkers, paintMarkersRoom } from '../../../src/revamp/inquiry/fields/markers.js';
import { paintLeaf, paintLeafRoom } from '../../../src/revamp/inquiry/fields/leaf.js';
import { paintTeacher, paintTeacherRoom } from '../../../src/revamp/inquiry/fields/teacher.js';
import { paintFish, paintFishRoom } from '../../../src/revamp/inquiry/fields/fish.js';
import { marketScale, counterSize } from '../../../src/revamp/inquiry/fields/goods.js';
import { paintSeal, paintSealRoom } from '../../../src/revamp/inquiry/fields/seal.js';
import { paintRecipe, paintRecipeRoom } from '../../../src/revamp/inquiry/fields/recipe.js';
import {
  paintContract,
  paintContractRoom,
  paintPockets,
} from '../../../src/revamp/inquiry/fields/contract.js';
import { paintFigs } from '../../../src/revamp/inquiry/figs.js';
import { paintPalms } from '../../../src/revamp/inquiry/palms.js';
import { stillEvidence } from '../../../src/revamp/inquiry/tableArt.js';
import { createRequire } from 'node:module';
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { resolve } from 'node:path';
import { drawChoice } from '../../../src/revamp/inquiry/objects.js';
import { stations } from '../../../src/revamp/inquiry/fields/stations.js';
import { drawRoom, size } from '../../../src/revamp/inquiry/scene.js';
const { PNG } = createRequire(import.meta.url)('playwright-core/lib/utilsBundle');
const family = process.argv[3] || '';
if (family && !/^[a-z0-9]+$/i.test(family)) throw Error('Invalid scene name');
const dest = resolve(process.argv[2] || '/tmp/gogo-inquiry', family);
mkdirSync(dest, { recursive: true });
const read = (name) => PNG.sync.read(readFileSync(name));
const cast = read('public/assets/opening/people.png');
const screens = {};
const dir = 'public/revamp/places/';
function sheet(id, label, width, height, render, zoom = 4) {
  if (family && !id.startsWith(family + '-')) return;
  const scene = new PNG({ width: width * zoom, height: height * zoom });
  const things = [];
  function object({ label, x, y, width, height }) {
    things.push({ name: label, x: x / 16, y: y / 16, w: width / 16, h: height / 16, kind: 'room' });
  }
  function block(x, y, w, h, color) {
    if (!color || !Number.isInteger(x) || !Number.isInteger(y))
      throw Error(id + ' invalid paint ' + [x, y, w, h, color]);
    const rgb = typeof color === 'string' ? parseInt(color.slice(1) + 'ff', 16) : color;
    for (let i = Math.max(0, y * zoom); i < Math.min((y + h) * zoom, scene.height); i++)
      for (let j = Math.max(0, x * zoom); j < Math.min((x + w) * zoom, scene.width); j++)
        scene.data.writeUInt32BE(rgb, 4 * (i * scene.width + j));
  }
  const paste = (b, s, t, w, h, x, y) => {
    for (let i = 0; i < h; i++)
      for (let j = 0; j < w; j++) {
        const rgb = b.data.readUInt32BE(4 * ((t + i) * b.width + s + j));
        if (rgb & 255) block(x + j, y + i, 1, 1, rgb);
      }
  };
  const actor = (row, dir, x, y) => paste(cast, dir * 64, row * 24, 16, 24, x, y);
  render(block, paste, actor, object);
  const filename = id + '.png';
  screens[filename] = { label, zoom, squarePx: 16, camera: [0, 0], things };
  writeFileSync(resolve(dest, filename), PNG.sync.write(scene));
}
for (const [current, id, label] of [
  ['script-class', 'school', 'Tasnim at the school'],
  ['small-council', 'court', 'A second sitting'],
  ['palm-groves', 'grove', 'The crooked row of palms'],
]) {
  if (family) break;
  const root = dir + current + '/';
  const p = JSON.parse(readFileSync(root + 'place.json')),
    ground = read(root + 'ground.png'),
    art = read(root + 'objects.png');
  sheet(
    id + '-before',
    p.label,
    ground.width,
    ground.height,
    (_, paste, actor, take) => {
      paste(ground, 0, 0, ground.width, ground.height, 0, 0);
      for (const ob of p.objects.sort((a, b) => a.depth - b.depth)) {
        if (ob.when && !ob.when.startsWith('!')) continue;
        const [u, v, w, h] = ob.frame;
        paste(art, u, v, w, h, ob.x, ob.y);
        take({ label: ob.name, x: ob.x, y: ob.y, width: w, height: h });
      }
      for (const k of p.people) {
        const x = k.x * 16,
          y = k.y * 16 - 8;
        actor(k.row, ['down', 'left', 'right', 'up'].indexOf(k.dir), x, y);
        take({ label: k.name, x, y, width: 16, height: 24 });
      }
    },
    current === 'palm-groves' ? 1 : 4
  );
  for (const n of [0, 3]) {
    sheet(id + n, label, ...size, (plot, _paste, actor, take) =>
      drawRoom(plot, id, n, actor, take)
    );
  }
}
for (const [i, room, phase] of [
  [0, 'court', 0],
  [1, 'chairs', 0],
  [2, 'chairs', 3],
  [3, 'shade', 0],
  [4, 'shade', 1],
])
  sheet('chairs-' + i, 'The last sitting', ...size, (plot, _paste, actor, take) =>
    drawRoom(plot, room, phase, actor, take)
  );
sheet('bread', 'Shares for three households', 180, 48, (plot, _paste, _actor, take) => {
  for (let i = 0; i < 3; i++) drawChoice(plot, 'PAT-047', i, take, i * 60);
});
sheet('sun', 'Morning dials', 240, 48, (plot, _paste, _actor, take) => {
  for (let i = 0; i < 4; i++) drawChoice(plot, 'PAT-048', i, take, i * 60);
});
for (const id of ['HRG-01', 'HRG-02', 'HRG-03']) {
  for (let part = 0; part < 2; part++)
    for (let stage = 0; stage < 3; stage++) {
      sheet(
        id + '-' + part + '-' + stage,
        'On Sadiqa’s table',
        ...size,
        (plot, _paste, _actor, take) => stillEvidence(plot, id, part, stage, take)
      );
    }
}
for (let j = 0; j < 6; j++)
  for (let pos = 0; pos < 3; pos++)
    sheet('INQ-01-' + j + '-' + pos, 'By the fifth palm', ...size, (plot, _paste, _actor, take) =>
      paintPalms(plot, j, pos, take)
    );
for (let j = 0; j < 2; j++)
  for (let pos = 0; pos < 3; pos++)
    sheet('HRG-04-' + j + '-' + pos, 'Fallen figs', ...size, (plot, _paste, _actor, take) =>
      paintFigs(plot, j, pos, take)
    );
for (let j = 0; j < 2; j++)
  for (let pos = 0; pos < 3; pos++)
    sheet('HRG-05-' + j + '-' + pos, 'The handshake', ...size, (plot, _paste, _actor, take) =>
      paintPromise(plot, j, pos, take)
    );
for (let j = 0; j < 2; j++)
  for (let pos = 0; pos < 3; pos++)
    sheet(
      'HRG-06-' + j + '-' + pos,
      'The travelling library',
      ...size,
      (plot, _paste, _actor, take) => paintCart(plot, j, pos, take)
    );
for (let j = 0; j < 2; j++)
  for (let pos = 0; pos < 3; pos++)
    sheet('HRG-07-' + j + '-' + pos, 'Two parcels', ...size, (plot, _paste, _actor, take) =>
      paintCord(plot, j, pos, take)
    );
for (let j = 0; j < 2; j++)
  for (let pos = 0; pos < 3; pos++)
    sheet('HRG-08-' + j + '-' + pos, 'The missing shadow', ...size, (plot, _paste, _actor, take) =>
      paintDial(plot, j, pos, take)
    );
for (let j = 0; j < 2; j++)
  for (let pos = 0; pos < 3; pos++)
    sheet('HRG-09-' + j + '-' + pos, 'Two doors', ...size, (plot, _paste, _actor, take) =>
      paintHem(plot, j, pos, take)
    );
for (let j = 0; j < 2; j++)
  for (let pos = 0; pos < 3; pos++)
    sheet(
      'HRG-10-' + j + '-' + pos,
      'Plans for a dry well',
      ...size,
      (plot, _paste, _actor, take) => paintDryWell(plot, j, pos, take)
    );
for (let j = 0; j < 2; j++)
  for (let pos = 0; pos < 3; pos++)
    sheet(
      'HRG-11-' + j + '-' + pos,
      'Two women named Hana',
      ...size,
      (plot, _paste, _actor, take) => paintParcel(plot, j, pos, take)
    );
for (let j = 0; j < 2; j++)
  for (let pos = 0; pos < 3; pos++)
    sheet('HRG-12-' + j + '-' + pos, 'A year of roses', ...size, (plot, _paste, _actor, take) =>
      paintRoses(plot, j, pos, take)
    );
for (let j = 0; j < 2; j++)
  for (let pos = 0; pos < 3; pos++)
    sheet('HRG-13-' + j + '-' + pos, 'The unused book', ...size, (plot, _paste, _actor, take) =>
      paintPupil(plot, j, pos, take)
    );
for (let j = 0; j < 2; j++)
  for (let pos = 0; pos < 3; pos++)
    sheet(
      'HRG-14-' + j + '-' + pos,
      'The pupil who learned too much',
      ...size,
      (plot, _paste, _actor, take) => paintMaster(plot, j, pos, take)
    );
for (let j = 0; j < 2; j++)
  for (let pos = 0; pos < 3; pos++)
    sheet('HRG-15-' + j + '-' + pos, 'The loom at dawn', ...size, (plot, _paste, _actor, take) =>
      paintDawnLoom(plot, j, pos, take)
    );
for (let j = 0; j < 2; j++)
  for (let pos = 0; pos < 3; pos++)
    sheet('HRG-16-' + j + '-' + pos, 'Two olive handles', ...size, (plot, _paste, _actor, take) =>
      paintPan(plot, j, pos, take)
    );
for (let j = 0; j < 2; j++)
  for (let pos = 0; pos < 3; pos++)
    sheet('HRG-17-' + j + '-' + pos, 'Four white knots', ...size, (plot, _paste, _actor, take) =>
      paintPole(plot, j, pos, take)
    );
for (let j = 0; j < 2; j++)
  for (let pos = 0; pos < 3; pos++)
    sheet(
      'HRG-18-' + j + '-' + pos,
      'Two tickets for one place',
      ...size,
      (plot, _paste, _actor, take) => paintFare(plot, j, pos, take)
    );
for (let j = 0; j < 2; j++)
  for (let pos = 0; pos < 3; pos++)
    sheet(
      'step-' + j + '-' + pos,
      'The height of the step',
      ...size,
      (plot, _paste, _actor, take) => paintThreshold(plot, j, pos, take)
    );
for (let j = 0; j < 2; j++)
  for (let pos = 0; pos < 3; pos++)
    sheet('knock-' + j + '-' + pos, 'A light on the floor', ...size, (plot, _paste, _actor, take) =>
      paintSunThread(plot, j, pos, take)
    );
for (let j = 0; j < 2; j++)
  for (let pos = 0; pos < 3; pos++)
    sheet('ferry-' + j + '-' + pos, 'The breakfast boat', ...size, (plot, _paste, _actor, take) =>
      paintSixBells(plot, j, pos, take)
    );
for (let j = 0; j < 2; j++)
  for (let pos = 0; pos < 3; pos++)
    sheet('portrait-' + j + '-' + pos, 'Hamid’s workroom', ...size, (plot, _paste, _actor, take) =>
      paintFrame(plot, j, pos, take)
    );
for (let j = 0; j < 2; j++)
  for (let pos = 0; pos < 3; pos++)
    sheet(
      'night-' + j + '-' + pos,
      'An hour without a line',
      ...size,
      (plot, _paste, _actor, take) => paintWatch(plot, j, pos, take)
    );
for (let j = 0; j < 2; j++)
  for (let pos = 0; pos < 3; pos++)
    sheet('cord-' + j + '-' + pos, 'Make me another one', ...size, (plot, _paste, _actor, take) =>
      paintBlueCord(plot, j, pos, take)
    );
for (let j = 0; j < 2; j++)
  for (let pos = 0; pos < 3; pos++)
    sheet(
      'seat-' + j + '-' + pos,
      'A place for the reader',
      ...size,
      (plot, _paste, _actor, take) => paintReaderSeat(plot, j, pos, take)
    );
for (let j = 0; j < 2; j++)
  for (let pos = 0; pos < 3; pos++)
    sheet(
      'pasture-' + j + '-' + pos,
      'A morning of his own',
      ...size,
      (plot, _paste, _actor, take) => paintPastureBell(plot, j, pos, take)
    );
for (let j = 0; j < 2; j++)
  for (let pos = 0; pos < 3; pos++)
    sheet(
      'onions-' + j + '-' + pos,
      'The basket in the window',
      ...size,
      (plot, _paste, _actor, take) => paintOnionPans(plot, j, pos, take)
    );
for (let j = 0; j < 2; j++)
  for (let pos = 0; pos < 3; pos++)
    sheet(
      'smoke-' + j + '-' + pos,
      'The baker and the house',
      ...size,
      (plot, _paste, _actor, take) => paintWindPath(plot, j, pos, take)
    );
for (let j = 0; j < 2; j++)
  for (let pos = 0; pos < 3; pos++)
    sheet('gate-' + j + '-' + pos, 'Under the apple tree', ...size, (plot, _paste, _actor, take) =>
      paintAppleGate(plot, j, pos, take)
    );
for (let j = 0; j < 2; j++)
  for (let pos = 0; pos < 3; pos++)
    sheet('wool-' + j + '-' + pos, 'A letter and a name', ...size, (plot, _paste, _actor, take) =>
      paintHasanString(plot, j, pos, take)
    );
for (let j = 0; j < 2; j++)
  for (let pos = 0; pos < 3; pos++)
    sheet(
      'fleet-' + j + '-' + pos,
      'A promise and eight boats',
      ...size,
      (plot, _paste, _actor, take) => paintPaperFleet(plot, j, pos, take)
    );
for (let j = 0; j < 2; j++)
  for (let pos = 0; pos < 3; pos++)
    sheet('cloth-' + j + '-' + pos, 'Between the seams', ...size, (plot, _paste, _actor, take) =>
      paintCampCloth(plot, j, pos, take)
    );
for (let j = 0; j < 2; j++)
  for (let pos = 0; pos < 3; pos++)
    sheet(
      'cups-' + j + '-' + pos,
      'The potter and his grandson',
      ...size,
      (plot, _paste, _actor, take) => paintBlueCups(plot, j, pos, take)
    );
for (let j = 0; j < 2; j++)
  for (let pos = 0; pos < 3; pos++)
    sheet('signs-' + j + '-' + pos, 'Clay and figs', ...size, (plot, _paste, _actor, take) =>
      paintTwoSigns(plot, j, pos, take)
    );
for (let j = 0; j < 2; j++)
  for (let pos = 0; pos < 3; pos++)
    sheet(
      'caps-' + j + '-' + pos,
      'The boy who lost the sea',
      ...size,
      (plot, _paste, _actor, take) => paintLostSea(plot, j, pos, take)
    );
for (let j = 0; j < 2; j++)
  for (let pos = 0; pos < 3; pos++)
    sheet('weigh-' + j + '-' + pos, 'Muna and the loaf', ...size, (plot, _paste, _actor, take) =>
      paintWarmBread(plot, j, pos, take)
    );
for (let j = 0; j < 2; j++)
  for (let pos = 0; pos < 3; pos++)
    sheet('fold-' + j + '-' + pos, 'One long afternoon', ...size, (plot, _paste, _actor, take) =>
      paintPaperBoat(plot, j, pos, take)
    );
for (let j = 0; j < 2; j++)
  for (let pos = 0; pos < 3; pos++)
    sheet('cuff-' + j + '-' + pos, 'The fourth button', ...size, (plot, _paste, _actor, take) =>
      paintFourthButton(plot, j, pos, take)
    );
for (let j = 0; j < 2; j++)
  for (let pos = 0; pos < 3; pos++)
    sheet('wax-' + j + '-' + pos, 'First on the steps', ...size, (plot, _paste, _actor, take) =>
      paintWax(plot, j, pos, take)
    );
for (let j = 0; j < 2; j++)
  for (let pos = 0; pos < 3; pos++)
    sheet('pasture-' + j + '-' + pos, 'The gate', ...size, (plot, _paste, _actor, take) =>
      paintPasture(plot, j, pos, take)
    );
for (let j = 0; j < 2; j++)
  for (let pos = 0; pos < 3; pos++)
    sheet('rib-' + j + '-' + pos, 'A piece of wood', ...size, (plot, _paste, _actor, take) =>
      paintRib(plot, j, pos, take)
    );
for (let j = 0; j < 2; j++)
  for (let pos = 0; pos < 3; pos++)
    sheet('rabab-' + j + '-' + pos, 'The little pot', ...size, (plot, _paste, _actor, take) =>
      paintRabab(plot, j, pos, take)
    );
for (let j = 0; j < 2; j++)
  for (let pos = 0; pos < 3; pos++)
    sheet(
      'lastLight-' + j + '-' + pos,
      'The last of twelve',
      ...size,
      (plot, _paste, _actor, take) => paintLastLight(plot, j, pos, take)
    );
for (let j = 0; j < 2; j++)
  for (let pos = 0; pos < 3; pos++)
    sheet('pearBend-' + j + '-' + pos, 'A short cut', ...size, (plot, _paste, _actor, take) =>
      paintBend(plot, j, pos, take)
    );
for (let j = 0; j < 2; j++)
  for (let pos = 0; pos < 3; pos++)
    sheet(
      'sailLine-' + j + '-' + pos,
      'The wind has turned',
      ...size,
      (plot, _paste, _actor, take) => paintSailLine(plot, j, pos, take)
    );
for (let j = 0; j < 2; j++)
  for (let pos = 0; pos < 3; pos++)
    sheet(
      'aLittleSky-' + j + '-' + pos,
      'Yusra and the blue tile',
      ...size,
      (plot, _paste, _actor, take) => paintSkyTile(plot, j, pos, take)
    );
for (let j = 0; j < 2; j++)
  for (let pos = 0; pos < 3; pos++)
    sheet('pebbles-' + j + '-' + pos, 'Seven pebbles', ...size, (plot, _paste, _actor, take) =>
      paintPebbles(plot, j, pos, take)
    );
for (let j = 0; j < 2; j++)
  for (let pos = 0; pos < 3; pos++)
    sheet('lastNod-' + j + '-' + pos, 'The last hearing', ...size, (plot, _paste, _actor, take) =>
      paintLastNod(plot, j, pos, take)
    );
for (let j = 0; j < 6; j++)
  for (let pos = 0; pos < 3; pos++)
    sheet('rim-' + j + '-' + pos, 'At the date counter', ...size, (plot, _paste, _actor, take) =>
      paintRim(plot, j, pos, take)
    );
for (let j = 0; j < 4; j++)
  sheet('rim-room' + j, 'Husna at the counter', ...size, (plot, _paste, actor, take) =>
    paintRimRoom(plot, j, actor, take)
  );
for (let j = 0; j < 6; j++)
  for (let pos = 0; pos < 3; pos++)
    sheet(
      'markers-' + j + '-' + pos,
      'On the Caravan Road',
      ...size,
      (plot, _paste, _actor, take) => paintMarkers(plot, j, pos, take)
    );
for (let j = 0; j < 4; j++)
  sheet('markers-room' + j, 'By the northern stones', ...size, (plot, _paste, actor, take) =>
    paintMarkersRoom(plot, j, actor, take)
  );
for (const [id, field] of Object.entries(stations))
  for (const n of [0, 6, 7])
    sheet('kept-' + id + '-' + n, field.title, ...size, (plot, _paste, actor, take) =>
      drawRoom(plot, field.scene, n, actor, take)
    );
for (let j = 0; j < 6; j++)
  for (let pos = 0; pos < 3; pos++)
    sheet(
      'leaf-' + j + '-' + pos,
      'The leaf in the blue pocket',
      ...size,
      (plot, _paste, _actor, take) => paintLeaf(plot, j, pos, take)
    );
for (let j = 0; j < 4; j++)
  sheet('leaf-room' + j, 'Basim’s bookstall', ...size, (plot, _paste, actor, take) =>
    paintLeafRoom(plot, j, actor, take)
  );
for (let j = 0; j < 8; j++)
  sheet('teacher-room' + j, 'The teacher’s teacher', ...size, (plot, _paste, actor, take) =>
    paintTeacherRoom(plot, j, actor, take)
  );
for (let j = 0; j < 6; j++)
  for (let pos = 0; pos < 3; pos++)
    sheet(
      'teacher-' + j + '-' + pos,
      'The teacher’s glass counters',
      ...size,
      (plot, _paste, _actor, take) => paintTeacher(plot, j, pos, take)
    );
for (let j = 0; j < 8; j++)
  sheet(
    'fish-room' + j,
    'The reader who signed with a fish',
    ...size,
    (plot, _paste, actor, take) => paintFishRoom(plot, j, actor, take)
  );
for (let j = 0; j < 6; j++)
  for (let pos = 0; pos < 3; pos++)
    sheet('fish-' + j + '-' + pos, 'The fish in the index', ...size, (plot, _paste, _actor, take) =>
      paintFish(plot, j, pos, take)
    );
for (let j = 0; j < 8; j++)
  sheet('seal-room' + j, 'Half a seal', ...size, (plot, _paste, actor, take) =>
    paintSealRoom(plot, j, actor, take)
  );
for (let j = 0; j < 6; j++)
  for (let pos = 0; pos < 3; pos++)
    sheet(
      'seal-' + j + '-' + pos,
      'The other half of the seal',
      ...size,
      (plot, _paste, _actor, take) => paintSeal(plot, j, pos, take)
    );
for (const [i, [n, group, tip]] of [
  [3, [], 0],
  [3, [1, 0], -1],
  [5, [0, 1, 2, 3], 0],
  [7, [0, 2, 3, 1], 1],
  [9, [0, 3, 1, 4, 2, 5], -1],
  [9, [7, 8], 0],
].entries())
  sheet('balance-' + i, 'Iman’s little door', ...counterSize, (plot, _paste, _actor, take) =>
    marketScale(plot, n, group, tip, take)
  );
for (let j = 0; j < 8; j++)
  sheet(
    'recipe-room' + j,
    'A recipe that crossed the desert',
    ...size,
    (plot, _paste, actor, take) => paintRecipeRoom(plot, j, actor, take)
  );
for (let j = 0; j < 6; j++)
  for (let pos = 0; pos < 3; pos++)
    sheet(
      'recipe-' + j + '-' + pos,
      'A recipe that crossed the desert',
      ...size,
      (plot, _paste, _actor, take) => paintRecipe(plot, j, pos, take)
    );
for (let j = 0; j < 8; j++)
  sheet(
    'contract-room' + j,
    'The missing line in the agreement',
    ...size,
    (plot, _paste, actor, take) => paintContractRoom(plot, j, actor, take)
  );
for (let j = 0; j < 6; j++)
  for (let pos = 0; pos < 3; pos++)
    sheet('contract-' + j + '-' + pos, 'The missing line', ...size, (plot, _paste, _actor, take) =>
      paintContract(plot, j, pos, take)
    );
for (const [i, status] of [
  [-1, -1, -1, -1],
  [0, 1, -1, -1],
  [0, 1, 0, 1],
  [1, 0, 0, 1],
].entries())
  sheet('pockets-' + i, 'Rim’s delivery book', ...size, (plot, _paste, _actor, take) =>
    paintPockets(plot, status, [0, 2, 3, -1][i], take)
  );
writeFileSync(resolve(dest, 'things.json'), JSON.stringify({ screens }, null, 2) + '\n');
console.log(dest);
