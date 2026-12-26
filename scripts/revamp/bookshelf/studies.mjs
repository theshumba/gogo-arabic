import { illustrate as camp, openings } from '../../../src/revamp/bookshelf/seventh/campArt.js';
import { illustrate, views, inspectLeaf } from '../../../src/revamp/bookshelf/seventh/roadsArt.js';
import { folio, plateHeight, plateWidth } from '../../../src/revamp/bookshelf/folio.js';
import { scene } from '../../../src/revamp/conversations/halls.js';
import { stall, width, height } from '../../../src/revamp/bookshelf/stall.js';
process.env.GOGO_CHARACTER_PROOF = process.env.GOGO_SHELF_PROOF || '/tmp/gogo-shelf-dec/art';
const { save, surface, finish, marker } = await import('../character/native.mjs');
function proof(name, rows, draw, h = height, w = width) {
  const frame = surface(w, h * rows.length + 5 * (rows.length - 1)),
    things = [];
  for (const [i, v] of rows.entries()) {
    const y = i * (h + 5),
      native = surface(w, h);
    draw(native.ctx, {
      ...v,
      put: (n, k, x, b, w, d) => things.push(marker(n, k, x, y + b, w, d)),
    });
    frame.ctx.drawImage(native.png, 0, y);
  }
  save(name, frame, 4, [0, 0], things);
}
proof('00-reading-at-the-lectern', [{ kind: 'TAL', speaker: 0 }], scene, 100);
proof(
  '01-the-long-shelf',
  [
    {},
    { stage: 'find', open: 1, phase: 1, finished: 9, host: 0, location: 1 },
    { stage: 'circle', phase: 3, host: 7, location: 7, volume: 'Date plate', finished: 43 },
  ],
  stall
);
proof(
  '02-folios',
  [{ key: 'Nest' }, { key: 'Door', tint: 1, step: 2 }, { key: 'Sky', tint: 2, step: 4, total: 6 }],
  folio,
  plateHeight,
  plateWidth
);
proof(
  '03-old-letter',
  [{ key: 'Dot', total: 8, step: 2, tint: 1 }],
  folio,
  plateHeight,
  plateWidth
);
for (const key of Object.keys(views)) {
  proof(
    '04-' + key,
    [{ key, step: 2, total: 8, tint: 1 }],
    (ctx, draft) => {
      folio(ctx, draft);
      illustrate(ctx, draft);
    },
    plateHeight,
    plateWidth
  );
}
for (let step = 0; step < 3; step++) proof('05-reading-' + step, [{ step }], inspectLeaf, 62, 156);
proof(
  '06-before-the-fire',
  [{ key: 'Quiet', step: 6, total: 9, tint: 4 }],
  folio,
  plateHeight,
  plateWidth
);
for (const key of openings)
  proof(
    '07-' + key,
    [{ key, step: 6, total: 9, tint: 4 }],
    (ctx, v) => {
      folio(ctx, {
        ...v,
        put: (name, kind, ...box) => {
          if (!['plate', 'ornament'].includes(kind)) v.put(name, kind, ...box);
        },
      });
      camp(ctx, v);
    },
    plateHeight,
    plateWidth
  );
finish();
