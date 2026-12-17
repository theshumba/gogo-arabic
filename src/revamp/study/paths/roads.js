import { WORDS } from '../../../data/opening/learning.js';
import { WORLDS, worldOf, districtOf, isReached, districtDone, masterDone } from '../../atlas.js';
import { canonical, mix } from '../text.js';
import { earned, fresh, finished } from './archive.js';
import { loads } from './parcels.js';
import { claims } from './claims.js';
import { post } from './mail.js';
import { oasis } from './streets/oasis.js';
import { library } from './streets/library.js';
import { market } from './streets/market.js';
import { farm } from './streets/farm.js';
import { camp } from './streets/camp.js';
import { mountain } from './streets/mountain.js';
import { coast } from './streets/coast.js';
import { palace } from './streets/palace.js';
const chapters = [oasis, library, market, farm, camp, mountain, coast, palace];
export const places = {
  table: ['عَلَى الْمَائِدَةِ.', 'On the table.', 'maida'],
  basket: ['فِي السَّلَّةِ.', 'In the basket.', 'salla'],
  door: ['عِنْدَ الْبَابِ.', 'By the door.', 'bab'],
  shelf: ['عَلَى الرَّفِّ.', 'On the shelf.', 'raff'],
  window: ['عِنْدَ النَّافِذَةِ.', 'By the window.', 'nafidha'],
  box: ['فِي الصُّنْدُوقِ.', 'In the box.', 'sunduq'],
};
const nearby = Object.keys(places);
export const visits = chapters.flatMap((stops, w) =>
  stops.map((s, i) => {
    const n = w * 7 + i,
      word = loads[w][i],
      world = WORLDS[w],
      district = world.districts[i];
    const name = district?.en || world.master.who + '’s last stop';
    const [proof, ar, en, why] = claims[w][i];
    const fragments = s.report[0].split('/');
    const report = [fragments.join(' '), s.report[1]];
    const picks = [
      word,
      ...mix(
        loads[w].filter((k) => k !== word),
        'stall' + n
      ).slice(0, 2),
    ];
    const drops = [
      s.destination,
      ...mix(
        nearby.filter((k) => k !== s.destination),
        'sill' + n
      ).slice(0, 2),
    ];
    return {
      ...s,
      w,
      i,
      n,
      word,
      world,
      district,
      name,
      report,
      fragments,
      picks,
      drops,
      proof,
      question: [ar, en],
      why,
      versions: [report, s.extra, s.mistake],
      say: ['Neither account', ...s.voices, 'Both accounts together'],
      place: (district || world.districts[5]).places[0],
      tag: WORDS[word],
    };
  })
);
// Keep optional reading and actual travel separate. A learner can open a
// new chapter at the last trial, but may only jump back to visited streets.
export function openVisit(v, o, here) {
  if (!v || !o) return false;
  const { world, district, i } = v;
  if (o.facts?.boundManuscript || masterDone(o, world)) return true;
  if (!district) return world.districts.every((d) => districtDone(o, d));
  return !!(
    districtOf(here) === district ||
    districtDone(o, district) ||
    (i === 0 ? isReached(world, o, here) : districtDone(o, world.districts[i - 1])) ||
    (district.id === 'spring' && o.facts?.springVisit)
  );
}
export function canTravel(v, o, here) {
  if (!v || !o || here === v.place || o.trial?.status === 'active') return false;
  return !!(
    o.facts?.boundManuscript ||
    masterDone(o, v.world) ||
    districtDone(o, v.district || v.world.districts[5])
  );
}
export function initial(pref, here, o) {
  const w = worldOf(here),
    n = w ? WORLDS.indexOf(w) * 7 + w.districts.indexOf(districtOf(here)) : 0;
  return fresh(pref?.read === 2 ? 1 : 0, openVisit(visits[n], o, here) ? n : 0);
}
export function sanitise(book, here, o) {
  const at = book.at.map((n) => (openVisit(visits[n], o, here) ? n : initial(null, here, o).at[0]));
  return { ...book, at, inside: book.inside && at[book.lane] === book.at[book.lane] };
}
export function pick(s, n, o, here, inside = false) {
  if (!openVisit(visits[n], o, here)) return s;
  const at = s.at.slice();
  at[s.lane] = n;
  return { ...s, inside, at };
}
export function prefer(s, w, o, here, lane = s.lane) {
  const all = visits.filter((v) => v.w === w && openVisit(v, o, here));
  return (all.find((v) => !earned(s, lane, v.n)) || all[0])?.n;
}
export function nextJob(s, n, o, here) {
  for (let i = 1; i < 56; i++) {
    const k = (i + n) % 56;
    if (openVisit(visits[k], o, here) && !earned(s, s.lane, k)) return k;
  }
  return null;
}
export function parcelReceipt(s, lane, w) {
  const option = s.mail[lane * 8 + w];
  if (option == null || finished(s, lane, w).length !== 7) return null;
  const [parcel, ar, en, note] = post[lane][w][option];
  return {
    parcel,
    ar,
    en,
    note,
    home: w === 7,
    from: WORLDS[w].en,
    to: w === 7 ? 'Mum at home' : WORLDS[w + 1].en,
  };
}
function vary(list, seed) {
  const r = mix(list, seed);
  // The answer should not already be sitting in complete order in the tray.
  if (r.join('') === list.join('') && r.length > 1) r.push(r.shift());
  return r;
}
export const pictureOrder = (v, step, round = 0) => {
  const a = mix(v.picks, 'lesson' + v.n + ':' + round);
  if (step < 1) return a;
  const b = mix(v.picks, 'counter' + v.n + ':' + round);
  if (b.indexOf(v.word) === a.indexOf(v.word)) b.push(b.shift());
  return b;
};
export const addressOrder = (v, round = 0) => mix(v.drops, 'delivery' + v.n + ':' + round);
export const testimonyOrder = (v, round = 0) => mix([0, 1, 2], 'decision' + v.n + ':' + round);
export const sourceOrder = (v, round = 0) => mix([0, 1, 2, 3], 'source' + v.n + ':' + round);
export function compose(v, lane, round = 0) {
  const model = lane ? v.report[0] : v.tag.ar;
  const parts = lane ? v.fragments : canonical(model, false).split('');
  const tray = vary(parts, 'tray' + v.n + ':' + lane + ':' + round);
  return { model, parts, tray, join: lane ? ' ' : '' };
}
export function checkLine(s, model) {
  const bare = canonical(s, false);
  if (!bare) return 'empty';
  if (canonical(s) === canonical(model)) return 'exact';
  if (bare === canonical(model, false)) return canonical(s) === bare ? 'letters' : 'marks';
  return 'retry';
}
