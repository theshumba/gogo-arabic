import { surface, save, finish, marker } from '../../character/native.mjs';
import { faults } from '../../../../src/revamp/vault/faults/cabinet.js';
import { diagram, unwind } from '../../../../src/revamp/vault/faults/instrument.js';
import { commissions } from '../../../../src/revamp/vault/commissions.js';
import { paint, view } from '../../../../src/revamp/vault/faults/stage.js';
const [w, h] = view;
const selected = process.argv.slice(2).map(Number);
let subjects = faults;
const preview = process.env.GOGO_MACHINE_PREVIEW;
if (preview) {
  if (!/^[a-z]+$/.test(preview)) throw Error('Invalid instrument');
  subjects = (await import('../../../../src/revamp/vault/faults/diagrams/' + preview + '.js'))[
    preview
  ];
}
for (const f of subjects) {
  if (selected.length && !selected.includes(f.id)) continue;
  const { name } = commissions[f.id];
  const route = diagram(f).par;
  const plate = surface(w * 3, h);
  for (const [j, prefix] of ['', route.slice(0, Math.ceil(route.length * 0.5)), route].entries()) {
    const frame = surface(w, h),
      things = [];
    const mark = ({ label, x, y, width, height }) =>
      things.push(marker(label, name, x, y, width, height));
    const state = unwind(f, prefix);
    paint(frame.ctx, f, state, state, j === 1 ? 0.78 : 0, null, mark);
    save('machine-' + f.id + '-' + j, frame, 3, 'From the inner walkway', things);
    plate.ctx.drawImage(frame.png, w * j, 0);
  }
  save('states-' + f.id, plate, 2, name, []);
}
finish();
