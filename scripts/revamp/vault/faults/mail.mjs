import { surface, save, finish } from '../../character/native.mjs';
import { byId } from '../../../../src/revamp/vault/faults/cabinet.js';
import { packet } from '../../../../src/revamp/vault/faults/packet.js';
for (const id of [0, 4, 5, 9, 19, 137, 148, 159]) {
  for (const j of [0, 1]) {
    const tray = surface(320, 176);
    packet(tray.ctx, byId[id], j);
    save('post-' + id + '-' + j, tray, 3, 'A reply from the workshop', []);
  }
}
finish();
