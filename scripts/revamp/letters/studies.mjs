import { PNG } from 'playwright-core/lib/utilsBundle';
import { readFileSync } from 'node:fs';
import { desk, width, height, places } from '../../../src/revamp/letters/sortingRoom.js';
process.env.GOGO_CHARACTER_PROOF = process.env.GOGO_MAIL_PROOF || '/tmp/gogo-letters-dec/art';
const { save, surface, finish, marker, border } = await import('../character/native.mjs');
if (process.env.GOGO_POST_BEFORE) {
  const png = PNG.sync.read(readFileSync(process.env.GOGO_POST_BEFORE));
  save(
    'short-post',
    { png },
    1,
    [0, 0],
    [marker('Existing letters', 'interface', 0, 0, png.width, png.height)]
  );
}
const senders = [
  'Khadija',
  'Sami',
  'Huda',
  'Mazin',
  'Sanaa',
  'Rida',
  'Akram',
  'Siham',
  'Latifa',
  'Lubaba',
  'Zaki',
  'Sakina',
];
for (const group of [
  [0, 2, 4],
  [6, 7, 8],
  [9, 10, 11],
]) {
  const frame = surface(width, height * 3 + 8);
  border(frame);
  const spots = [];
  for (const [j, n] of group.entries()) {
    const room = surface(width, height),
      y = j * (height + 4);
    desk(
      room.ctx,
      n,
      j + 1,
      senders.map((_, k) => k <= n),
      2
    );
    frame.ctx.drawImage(room.png, 0, y);
    spots.push(
      ...places.map(([name, type, a, b, w, h]) =>
        marker(type === 'resident' && a === 53 ? senders[n] : name, type, a, b + y, w, h)
      )
    );
  }
  save(senders[group[0]], frame, 4, [0, 0], spots);
}
finish();
