import { worlds, siteFor } from '../routes.js';

export const benefits = {
  label: 'One extra fare when you send a parcel from an outpost.',
  cart: 'Recover a second spare part when the cart reaches the catch.',
  dial: 'Start a fresh lookout with the first bearing already set.',
  water: 'An extra point of habitat care when you release a spring.',
};

// Two impressions on each card. The short private histories are original,
// and every object, size and colour on the labels belongs to the course.
const collection = [
  [
    'School post',
    'label',
    'daftar kitab',
    'A folded register page smells faintly of apple peel. A pupil traced a pattern through the paper.',
    'On the back is a sketch of the books in the school basket. Each spine has its own little stripe.',
    'Reem’s class puts a tracing of your stamp inside every new register.',
  ],
  [
    'The basket seam',
    'water',
    'habl mishbak',
    'A piece of knotted cord hangs on the north hook. The knot was made with one hand.',
    'A tiny clasp joins the two handles on the back of the slip. It still has a bit of reed caught in it.',
    'The passenger baskets now come back tied in pairs.',
  ],
  [
    'Quiet light',
    'dial',
    'misbah sitar',
    'Someone folded the old lamp tickets into a sleeve to protect the ink from the sun.',
    'The last ticket is stitched to a curtain sample. One end is faded and the other has never seen daylight.',
    'The evening route board has a small curtain of its own.',
  ],
  [
    'The last cabin',
    'cart',
    'kursi kis',
    'A row of seat numbers runs down the lift plan. The final one is written on the paper cover.',
    'At the foot of the lift is a bag tag with the same seat number.',
    'A cloth pocket now hangs behind the last seat.',
  ],
  [
    'Two crossings',
    'water',
    'qarib qalam',
    'The old ferry clerk drew boats in the margin to record the extra sailings.',
    'Inside the drawer is a receipt for the pen used in the margins. A blue thumbprint stands in for a signature.',
    'The next clerk has made room for the extra sailings on the timetable.',
  ],
  [
    'The kiln shelf',
    'cart',
    'lawh sunduq',
    'One board in the potters’ ledger bears the round imprint of a cup.',
    'The same cup is stamped on the box label next to a row of tidy dots.',
    'The school kiln marks the first cup on each shelf with that pattern.',
  ],
  [
    'Seed post',
    'label',
    'kis tard',
    'A little paper bag has two neat folds where the seeds once sat.',
    'Under the last fold is the dispatch number for a seed parcel.',
    'The growers keep a copy of the parcel number for next year’s exchange.',
  ],
  [
    'Lamp library',
    'dial',
    'miftah khatam',
    'The key register has a dark smudge at the bottom of the page.',
    'Viewed beside the gallery mirror, the mark is a ring with a numbered band.',
    'The library issues a matching ring with each lamp key.',
  ],
  [
    'The paper wind',
    'dial',
    'amud habl',
    'The mast diagram has a loop at the top, just large enough for a kite line.',
    'A spool card is tied to a short piece of the same rope.',
    'A paper kite hangs from the observation roof on still mornings.',
  ],
  [
    'A shared chair',
    'label',
    'kursi sitar',
    'A pencil outline on the market map leaves a space for one more seat.',
    'A curtain order lists the exact width of that space. The seller used to close the stall for reading.',
    'A new reading seat appears behind the cloth stall at midday.',
  ],
  [
    'Before dawn',
    'cart',
    'tard miftah',
    'The first parcel on the night list was never put aboard a train.',
    'The label on the platform key has the same number. It belonged to the early porter.',
    'The porter’s desk has a tray for the first parcel of each new day.',
  ],
  [
    'Two evenings',
    'water',
    'kitab misbah',
    'The day book was bound with a pocket on either cover. Both pockets hold the same little sketch.',
    'A lamp inventory on the other sheet records which window was lit at each change of shift.',
    'The second desk now keeps a separate reading lamp for the evening watch.',
  ],
];
export const prints = collection.map(([title, bonus, objects, first, last, shared], c) => ({
  c,
  title,
  bonus,
  objects: objects.split(' '),
  first,
  last,
  shared,
}));
export const bookOf = (st) =>
  st?.postcards && typeof st.postcards === 'object' && !Array.isArray(st.postcards)
    ? st.postcards
    : {};
export const edition = (st, id = st.site) => {
  const record = bookOf(st)[id];
  return [1, 2, 3, 4].includes(record) ? record : 0;
};
export function pinned(st) {
  const id = st?.postcard,
    site = siteFor(id);
  if (site.id !== id || edition(st, id) < 3) return null;
  const print = prints[worlds[site.world].c];
  return { ...print, site, thread: edition(st, id) - 3 };
}
export const carrying = (st, feature) => pinned(st)?.bonus === feature;
