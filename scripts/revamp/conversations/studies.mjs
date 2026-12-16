import {
  desk,
  width as oldWidth,
  height as oldHeight,
  places,
} from '../../../src/revamp/letters/sortingRoom.js';
import { scene, width, height } from '../../../src/revamp/conversations/halls.js';
process.env.GOGO_CHARACTER_PROOF = process.env.GOGO_TALK_PROOF || '/tmp/gogo-talk-dec/art';
const { save, surface, finish, marker, border } = await import('../character/native.mjs');
const previous = surface(oldWidth, oldHeight);
desk(previous.ctx, 11, 4, Array(12).fill(true), 2);
save(
  '00-post',
  previous,
  4,
  [0, 0],
  places.map((a) => marker(...a))
);
for (const [name, rows] of [
  [
    '01-council',
    [
      { kind: 'DEB', speaker: 0, item: 'Clay nail' },
      { kind: 'DEB', speaker: 1, item: 'Clay nail', second: true },
      { kind: 'TEA', speaker: 2, second: true },
    ],
  ],
  [
    '02-river',
    [
      { kind: 'MED', speaker: 0 },
      { kind: 'MED', speaker: 2, host: 5, visitor: 6 },
      { kind: 'TAL', speaker: 1, second: true },
    ],
  ],
]) {
  const frame = surface(width, height * rows.length + 4 * (rows.length - 1)),
    spots = [];
  border(frame);
  for (const [i, row] of rows.entries()) {
    const native = surface(width, height),
      y = (height + 4) * i;
    scene(native.ctx, {
      ...row,
      phase: i,
      put: (n, k, a, b, w, h) => spots.push(marker(n, k, a, b + y, w, h)),
    });
    frame.ctx.drawImage(native.png, 0, y);
  }
  save(name, frame, 4, [0, 0], spots);
}
finish();
