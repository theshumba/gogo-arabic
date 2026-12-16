import { paint as p, threads } from '../../art/craft/pixel.js';
import { post, flags } from '../../art/craft/canvaswork.js';
import { rolls, fronds, letter } from '../../art/craft/details.js';

// Each yard has a physical clue to what the neighbours are making. The second
// line is shown on a later visit once their first batch of work is home.
export const yards = [
  [
    [
      10,
      12,
      5,
      'Pear racks',
      'The top shelf tilts a little. A ripe pear rolls straight into the padded end.',
      'Someone has sewn a wool pocket to the end to catch the very small pears too.',
    ],
    [
      20,
      7,
      5,
      'School orchard',
      'A strip of red cloth marks the last tree watered by the children.',
      'The row is finished. A red ribbon now marks the first tree in the next row.',
    ],
  ],
  [
    [
      2,
      9,
      4,
      'Rain nursery',
      'An upside-down basket shields the shoots from hard drops.',
      'There are two more baskets under the youngest fronds.',
    ],
    [
      14,
      12,
      4,
      'Reed screens',
      'These woven panels dry quicker standing on edge.',
      'One screen is missing. There is a new patch of shade on the ferry.',
    ],
  ],
  [
    [
      15,
      13,
      5,
      'Clay pipes',
      'The short pieces turn a corner. The long ones reach under the road.',
      'Damp earth marks the new pipe all the way to the roots.',
    ],
    [
      22,
      8,
      4,
      'Shade line',
      'Sacks of salt dry on one side. A canopy keeps the other side cool.',
      'The last dry sack has a new rope round its middle.',
    ],
  ],
  [
    [
      8,
      12,
      5,
      'Sled runners',
      'The wide runners are for the first haul through fresh snow.',
      'A pair of narrow tracks follows the wide ones back.',
    ],
    [
      19,
      10,
      5,
      'Pass shelters',
      'Fresh snow stops in a bank just short of the sloping boards.',
      'The wood here is dry enough to write on. Someone has chalked the morning shift.',
    ],
  ],
  [
    [
      5,
      13,
      5,
      'Sailcloth frames',
      'The cloth bellies out in the breeze. A row of stones holds the lower seam down.',
      'The seam is taut now. Small pieces of folded cloth cover the roughest stones.',
    ],
    [
      22,
      10,
      4,
      'Skiff cradle',
      'One block is shorter so the stern sits level.',
      'A line of fresh paint marks how deep the boat can sit.',
    ],
  ],
  [
    [
      9,
      11,
      6,
      'Tile tables',
      'There are six different shades of red on the cooling table.',
      'A red tile is gone from each row. The wash house has a striped floor now.',
    ],
    [
      20,
      6,
      4,
      'Glaze shelf',
      'The pots are paired. A single dot marks the trial batch.',
      'The dotted pots have all gone to the school kitchen.',
    ],
  ],
  [
    [
      4,
      12,
      6,
      'Barley trials',
      'A cord divides the grain sown a week apart.',
      'The later grain has almost caught up in the shelter of the fence.',
    ],
    [
      21,
      11,
      4,
      'Winnowing screens',
      'The mesh here is just wide enough for a barley grain.',
      'The sack underneath is half full of clean grain.',
    ],
  ],
  [
    [
      13,
      12,
      4,
      'Lamp return',
      'Each lamp hangs above its own chalk number.',
      'A clean glass shield now hangs beside each lamp.',
    ],
    [
      19,
      8,
      5,
      'Rail trolley',
      'The trolley is the width of the old arch, with a thumb to spare.',
      'The crew have padded the corners with wool.',
    ],
  ],
  [
    [
      10,
      14,
      6,
      'Kite frames',
      'The blue one has a tail twice as long as the rest.',
      'The crew folded the long tail in two for the next flight.',
    ],
    [
      19,
      10,
      5,
      'Cloud screens',
      'Drops gather beneath the nets and fall into a trough.',
      'The old tide gauge serves as a depth marker in the trough.',
    ],
  ],
  [
    [
      9,
      13,
      5,
      'Night stalls',
      'A single lamp above each table lights the open account book.',
      'The tables are bare. A small receipt sits under each lamp.',
    ],
    [
      2,
      8,
      5,
      'Print shop',
      'Three rollers carry a different colour each.',
      'The first three-colour poster is up. Its edges are still damp.',
    ],
  ],
  [
    [
      14,
      12,
      5,
      'Freight sleds',
      'Raised strips keep the boxes clear of the wet floor.',
      'A canvas strap links two boxes for the early train.',
    ],
    [
      20,
      7,
      5,
      'Signal desk',
      'The board lists each crane by its colour.',
      'A second board gives the number too, for the foggy days.',
    ],
  ],
  [
    [
      10,
      12,
      5,
      'Growing trays',
      'The tallest plants lean towards the gallery windows.',
      'The crew have turned the trays round to keep the stems straight.',
    ],
    [
      2,
      7,
      6,
      'Light collectors',
      'The blue panels follow the light around the ring.',
      'A narrow silver panel now fills the gap at the far end.',
    ],
  ],
];
const wood = [p.ink, p.walnut, p.cedar, p.oak, p.straw];
export function yard(b, c, i, width, t, u, progress) {
  const { r, l, gem, oval, d } = b,
    w = width * 16;
  const centre = w / 2;
  const kind = [
    ['fruit', 'trees'],
    ['trees', 'cloth'],
    ['tubes', 'cloth'],
    ['sled', 'roof'],
    ['cloth', 'boat'],
    ['tiles', 'pots'],
    ['grain', 'cloth'],
    ['lights', 'sled'],
    ['kite', 'cloth'],
    ['lights', 'press'],
    ['sled', 'lights'],
    ['trees', 'tiles'],
  ][c][i];
  const cloth = kind === 'cloth' || kind === 'kite';
  const high = cloth || kind === 'lights';
  r(2, 36, w - 4, 4, p.shade, 0.35);
  for (let x = 3; x < w - 3; x += 5) {
    r(x, 27, 5, 11, p.ink);
    r(x, 28, 4, 9, p.cedar);
    r(x, 28, 2, 8, p.oak);
  }
  r(2, 27, w - 4, 2, p.straw);
  if (high) {
    for (let x of [5, w - 6]) post(b, x, 7, 32, wood);
    if (kind === 'lights') flags(b, 5, 8, w - 11, 4, t, u);
    else {
      r(5, 9, w - 10, 2, p.walnut);
      r(5, 9, w - 10, 1, p.straw);
    }
  }
  if (kind === 'boat') {
    for (let n = 0; n < 12; n++) {
      const a = 4 + Math.ceil(Math.sqrt(n) * 4);
      r(a, 12 + n, w - 2 * a, 1, n === 0 ? p.ink : n === 1 ? p.gilt : n % 3 === 0 ? t[1] : t[3]);
    }
    for (let j of [14, w - 15]) r(j, 12, 4, 18, p.walnut);
    r(19, 19, w - 38, 3, p.straw);
  } else if (kind === 'grain') {
    for (let x = 6; x < w - 6; x += 3) {
      const y = 8 + b.rand(8) + (x > centre ? 4 : 0);
      l(x, 30, x - 2, y, p.grass);
      r(x - 3, y, 3, 8, p.oak);
      r(x - 3, y, 1, 7, p.gilt);
      d(x - 2, y, p.ivory);
    }
  } else if (kind === 'tiles') {
    const a = c === 11 ? threads.azure : t;
    for (let j = 0; j < 3; j++)
      for (let x = 5; x < w - 10; x += 9) {
        r(x, 11 + j * 6, 9, 7, a[0]);
        r(x + 1, 11 + j * 6, 7, 6, a[2 + (j % 2)]);
        r(x + 1, 11 + j * 6, 6, 1, a[4]);
        if (c === 11) l(x + 2, 15 + j * 6, x + 4, 12 + j * 6, p.mist);
      }
  } else if (kind === 'roof') {
    for (let j = 0; j < 20; j++) {
      r(12 - j / 2, 10 + j, w - 24 + j, 1, p.walnut);
      r(14 - j / 2, 10 + j, w - 28 + j, 1, j < 4 ? p.frost : j % 4 === 0 ? p.cedar : u[1]);
      r(16 - j / 2, 10 + j, 3, 1, p.straw);
    }
  } else {
    const n = kind === 'sled' || kind === 'press' ? 3 : width - 1;
    for (let j = 0; j < n; j++) {
      const x = Math.round(centre + ((j - (n - 1) / 2) * (w - 14)) / n);
      const a = j % 2 ? t : u;
      if (kind === 'fruit' || kind === 'pots') {
        for (let m of [0, 1]) {
          const yy = 27 - m * 11;
          r(x - 8, yy, 17, 3, p.walnut);
          r(x - 8, yy, 17, 1, p.gilt);
          if (kind === 'pots') {
            oval(x, yy - 5, 6, 4, a[1]);
            oval(x - 1, yy - 5, 4, 4, a[3]);
            r(x - 4, yy - 10, 9, 3, a[1]);
            r(x - 3, yy - 7, 6, 1, p.gilt);
          } else
            for (let k = 0; k < 3; k++) {
              const xx = x + 4 * k - 5;
              oval(xx, yy - 4, 3, 3, p.red);
              oval(xx - 1, yy - 5, 2, 2, j % 2 ? p.blush : p.oak);
              d(xx - 1, yy - 5, p.ivory);
              r(xx, yy - 8, 2, 1, p.grass);
            }
        }
      } else if (kind === 'trees') {
        r(x - 1, 19, 3, 12, wood[1]);
        fronds(b, x, 22, threads.olive);
        fronds(b, x - 2, 27, threads.pine);
      } else if (kind === 'tubes') {
        for (let m = 0; m < 3; m++) {
          let xx = x + 5 * m;
          r(xx - 5, 12, 5, 15, p.walnut);
          r(xx - 4, 12, 3, 15, p.oak);
          r(xx - 4, 13, 1, 13, p.gilt);
          r(xx - 4, 12, 3, 1, p.ink);
        }
      } else if (kind === 'lights') {
        r(x, 11, 1, 9, p.walnut);
        gem(x, 19, 5, p.ink);
        gem(x, 19, 4, p.oak);
        gem(x, 19, 3, p.gilt);
        if (c === 9) letter(b, x - 5, 23, a);
      } else if (kind === 'kite') {
        gem(x, 18, 9, a[0]);
        gem(x, 18, 8, a[2]);
        gem(x, 18, 5, a[3]);
        l(x, 10, x, 27, p.gilt);
        l(x - 7, 18, x + 7, 18, p.straw);
      } else if (kind === 'cloth') {
        r(x - 7, 10, 15, 18, a[0]);
        r(x - 6, 10, 13, 17, c === 4 || j % 2 ? p.ivory : a[3]);
        r(x - 5, 11, 2, 16, p.oak, 0.55);
        r(x - 6, 23, 13, 2, a[2]);
        r(x - 6, 13, 13, 1, a[2]);
        gem(x, 18, 2, a[2]);
      } else if (kind === 'press') {
        rolls(b, x, 21, a);
        r(x - 4, 21, 12, 6, a[1]);
        r(x - 4, 22, 10, 3, a[3]);
      } else {
        r(x - 9, 16, 19, 11, a[0]);
        r(x - 8, 17, 17, 9, a[2]);
        l(x - 8, 17, x + 7, 25, p.gilt);
        l(x + 7, 17, x - 8, 25, p.gilt);
        for (let dx of [-5, 5]) {
          oval(x + dx, 28, 4, 4, p.walnut);
          gem(x + dx, 28, 2, p.straw);
        }
      }
    }
  }
  r(3, 32, w - 6, 3, p.walnut);
  r(3, 32, w - 6, 1, p.straw);
  if (progress) letter(b, centre - 5, 28, t);
}
