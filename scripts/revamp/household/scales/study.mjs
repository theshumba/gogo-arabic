import { surface, save, finish, marker } from '../../character/native.mjs';
import { paint, frame } from '../../../../src/revamp/household/scales/beam.js';
import { mass } from '../../../../src/revamp/household/scales/archive.js';
const [w, h] = frame;
const plate = surface(w * 5, h * 5);
for (let j = 0; j < 25; j++) {
  const picture = surface(w, h),
    things = [];
  const mark = ({ label, x, y, width, height }) =>
    things.push(marker(label, 'Weigh house', x, y, width, height));
  const mask = [0, 5, 8, 21, 31][j % 5];
  const target = [5, 8, 5, 12, 13][j % 5];
  const q = {
    lane: j,
    period: j % 3,
    season: Math.floor(j / 3) % 4,
    level: Math.min(3, j % 5),
    job: j,
    mask,
    target,
    tied: target === mass(mask),
  };
  paint(picture.ctx, q, undefined, null, mark);
  save(String(j).padStart(2, '0'), picture, 4, [0, 0], things);
  plate.ctx.drawImage(picture.png, (j % 5) * w, Math.floor(j / 5) * h);
}
save('all', plate, 1, [0, 0], []);
finish();
