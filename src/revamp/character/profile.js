import { newCuts } from './thread/needle.js';
import { blankBook, readBook, threadChoice, validCut } from './thread/book.js';
import {
  outfit,
  covers,
  robes,
  dyes,
  hairTones,
  skinTones,
  stitches,
  footwear,
  baggage,
  aids,
  gestures,
  idles,
  stances,
} from './tailor.js';
import { fittingLimits } from './finishes.js';
import { blankWork, readWork } from './workbook.js';
export const key = 'gogo-revamp:character-v1';
export const skills = ['stamina', 'pace', 'focus', 'carry', 'care', 'craft', 'safety'];
export const perks = [
  'Adds two steps to a delivery route.',
  'Grants a free step at the start of a route.',
  'Saves a step when asking for a translation.',
  'Adds a parcel slot. Extra slots save steps after three.',
  'Protects a parcel on a rough tile.',
  'Earns another point per finished order.',
  'Protects your footing on a rough tile.',
];
// These are human communities and family trades in the fictional towns.
export const origins = [
  ['Quay porters', 'You learnt to balance baskets on the stone steps up from the quay.', 3, 0],
  ['Orchard stewards', 'You wrapped fruit in clean cloth before the morning carts arrived.', 4, 3],
  ['Canal surveyors', 'You grew up reading the level marks on the lower canal.', 2, 6],
  ['Valley couriers', 'You beat the midday heat by taking the back lanes.', 1, 0],
  ['Market menders', 'You collected the cloth scraps from the market and made small purses.', 5, 2],
  ['Bridge keepers', 'You checked each loose board before the first crossing.', 6, 4],
  ['Terrace farmers', 'Carrying water up a steep path is how you learnt to pace yourself.', 0, 3],
  ['Harbour pilots', 'You kept watch on the tide as your neighbours sailed home.', 2, 1],
  ['Hill weavers', 'You learnt to find a missing thread by running your hand along a seam.', 5, 4],
  ['Riverside bakers', 'You made the bread deliveries before the loaves cooled.', 1, 3],
  ['Well wardens', 'You helped keep the long path to the spring clear.', 0, 6],
  ['Salt road guides', 'You learnt which stretches of open road have shade at noon.', 6, 1],
  ['Bookbinders', 'You used a bone folder to make every page lie flat.', 4, 5],
  [
    'Station clerks',
    'You could sort a whole sack of letters by street before the train left.',
    1,
    2,
  ],
  ['Palm growers', 'You kept the young palms watered through the dry months.', 4, 0],
  ['Storehouse crews', 'You knew which boxes could go on the top shelf.', 3, 6],
  ['Tile makers', 'You spent long afternoons piecing together blue and white borders.', 5, 0],
  ['Courtyard readers', 'You remember the way your neighbours took turns reading aloud.', 2, 4],
  ['Garden carpenters', 'You built light trays to carry fragile seedlings.', 3, 5],
  ['Pass wardens', 'You checked the weather before walking each path through the hills.', 6, 2],
  ['Ferry crews', 'You grew up helping people make the morning crossing.', 0, 1],
  ['Lamp makers', 'You traced the shapes of the lantern panels before cutting the paper.', 2, 5],
  ['Nursery keepers', 'You cleared the stones away from the pots after the rain.', 4, 6],
  ['Archive runners', 'You took the finished catalogues through the library by hand.', 1, 5],
].map(([name, story, primary, secondary]) => ({ name, story, primary, secondary }));

export const slots = [
  [
    'Eyes',
    'Headband',
    'Reading light|Glare screen|Trail lens|Tilt cue|Rack finder|Guide lamp|Clip loupe|Distance lens|Sign reader|Survey light',
  ],
  [
    'Arms',
    'Wrist',
    'Grip cuff|Counter strap|Grip liner|Wrist guide|Carry sling|Elbow sleeve|Fabric guide|Hand rest|Stitch counter|Load brace',
  ],
  [
    'Legs',
    'Boots',
    'Heel cushions|Tempo clip|Step guide|Ankle support|Load soles|Soft tread|Lacing guide|Hill grips|Rhythm soles|Spring insoles',
  ],
  [
    'Spine',
    'Back',
    'Back pad|Pace harness|Posture cue|Spine guard|Bag frame|Cradle straps|Tool loop|Load belt|Balance harness|Pack stays',
  ],
  [
    'Core',
    'Belt',
    'Water holder|Pace timer|Task counter|Level gauge|Belt loops|Cup cradle|Tool tray|Cooling band|Parcel sorter|Field pack',
  ],
  [
    'Skin',
    'Lining',
    'Cool mesh|Light weave|Tactile cuff|Padding|Cargo lining|Soft pocket|Measuring seam|Vent panels|Quilted sleeve|Weather shell',
  ],
  [
    'Nerves',
    'Touch cues',
    'Rest reminder|Step pulse|Focus cue|Slip warning|Lift pulse|Gentle cue|Stitch pulse|Cadence cue|Turn cue|Pattern guide',
  ],
].map(([name, wear, names], slot) => ({
  name,
  wear,
  items: names.split('|').map((label, id) => {
    const specialty = [2, 3, 1, 6, 3, 4, 2][slot];
    const main =
      id < 7
        ? [0, 1, 2, 6, 3, 4, 5][id]
        : [
            [2, 2, 6],
            [0, 5, 3],
            [6, 1, 0],
            [0, 6, 3],
            [0, 2, 3],
            [0, 4, 6],
            [1, 2, 5],
          ][slot][id - 7];
    const second = main === specialty ? (main + (slot % 6) + 1) % 7 : specialty;
    const power = 1 + ((slot + id) % 3) + Number(id > 6);
    const heat = 1 + ((id * 2 + slot) % 3) + Number(id > 7);
    return { label, id, main, second, power, heat };
  }),
}));
export const cutLimits = {
  ...fittingLimits,
  ...newCuts,
  cover: covers.length,
  head: dyes.length,
  robe: robes.length,
  body: dyes.length,
  trim: dyes.length,
  skin: skinTones.length,
  hair: hairTones.length,
  pattern: stitches.length,
  boot: dyes.length,
  foot: footwear.length,
  pack: baggage.length,
  support: aids.length,
  height: 3,
  width: 3,
  hem: 3,
  cuff: 3,
  fold: 3,
  detail: 4,
  stance: stances.length,
  idle: idles.length,
  gesture: gestures.length,
};
export function fitted(raw) {
  const base = outfit();
  for (const [key, max] of Object.entries(cutLimits))
    if (Number.isInteger(raw?.[key]) && raw[key] >= 0 && raw[key] < max) base[key] = raw[key];
  return base;
}
export const defaultCharacter = (index = 0) => ({
  enabled: false,
  fit: outfit(index),
  origin: 0,
  reader: 0,
  history: '0'.repeat(origins.length),
  kit: Array(7).fill(-1),
  level: Array(7).fill(0),
  outfits: Array(6).fill(null),
  scores: {},
  wave: 0,
  work: blankWork(),
  sewing: blankBook(),
});
const number = (n, max, otherwise = 0) =>
  Number.isInteger(n) && n >= 0 && n < max ? n : otherwise;
export const mastered = (p) => Object.keys(p.scores).length;
export function capacity(p) {
  const n = mastered(p);
  return {
    power: 14 + Math.min(4, Math.floor(n / 3)),
    heat: 13 + Math.min(4, Math.floor((n + 1) / 3)),
  };
}
export function item(p, slot) {
  const piece = slots[slot]?.items[p.kit[slot]];
  if (!piece) return null;
  const tune = p.level[slot];
  return {
    ...piece,
    power: piece.power + Number(tune === 2),
    heat: piece.heat + Number(tune > 0),
    value: 1 + Number(piece.id >= 7) + Number(tune > 0),
    support: Number(piece.id >= 7) + Number(tune === 2),
  };
}
export function loadout(p) {
  const total = { power: 0, heat: 0 };
  for (let i = 0; i < slots.length; i++) {
    const worn = item(p, i);
    if (worn) {
      total.power += worn.power;
      total.heat += worn.heat;
    }
  }
  const cap = capacity(p);
  return { ...total, cap, ok: total.power <= cap.power && total.heat <= cap.heat };
}
export function bonuses(profile = readCharacter()) {
  const stats = Object.fromEntries(skills.map((k) => [k, 0]));
  if (!profile?.enabled) return stats;
  const home = origins[profile.origin];
  stats[skills[home.primary]] += 2;
  stats[skills[home.secondary]]++;
  const extra = threadChoice(profile);
  if (extra) stats[skills[origins[extra.id][extra.field]]]++;
  if (loadout(profile).ok)
    for (let i = 0; i < slots.length; i++) {
      const worn = item(profile, i);
      if (!worn) continue;
      stats[skills[worn.main]] += worn.value;
      stats[skills[worn.second]] += worn.support;
    }
  return stats;
}
export function fitGear(p, i, id, tune = 0) {
  if (
    !slots[i] ||
    (!slots[i].items[id] && id !== -1) ||
    !Number.isInteger(id) ||
    !Number.isInteger(tune) ||
    tune < 0 ||
    tune > 2
  )
    return p;
  const kit = p.kit.slice(),
    level = p.level.slice();
  kit[i] = id;
  level[i] = id === -1 ? 0 : tune;
  return { ...p, kit, level };
}
export function chooseOrigin(p, index) {
  if (!Number.isInteger(index) || !origins[index]) return p;
  return { ...p, origin: index };
}
export function saveOutfit(p, index) {
  if (!Number.isInteger(index) || index < 0 || index >= 6) return p;
  const outfits = p.outfits.slice();
  outfits[index] = { fit: { ...p.fit }, kit: p.kit.slice(), level: p.level.slice() };
  return { ...p, outfits };
}
export function wearOutfit(p, index) {
  const set = p.outfits[index];
  return set ? { ...p, fit: { ...set.fit }, kit: [...set.kit], level: [...set.level] } : p;
}
function parseLook(raw) {
  return {
    fit: fitted(raw?.fit),
    kit: slots.map((_, i) => number(raw?.kit?.[i], 10, -1)),
    level: slots.map((_, i) => number(raw?.level?.[i], 3)),
  };
}
export function decode(raw, index = 0) {
  const base = defaultCharacter(index);
  if (!raw?.fit || typeof raw.fit !== 'object') return base;
  const p = {
    ...base,
    ...parseLook(raw),
    origin: number(raw.origin, origins.length),
    reader: number(raw.reader, 3),
    history: typeof raw.history === 'string' && /^[012]{24}$/.test(raw.history) ? raw.history : base.history,
    wave: number(raw.wave, 1e9),
    enabled: raw.enabled === true,
    work: readWork(raw.work),
    sewing: readBook(raw.sewing),
  };
  for (let i = 0; i < 24; i++)
    if (Number.isSafeInteger(raw.scores?.[i]) && raw.scores[i] > 0) p.scores[i] = raw.scores[i];
  p.outfits = base.outfits.map((_, i) =>
    raw.outfits?.[i]?.fit ? parseLook(raw.outfits[i]) : null
  );
  validCut(p.fit, p.sewing);
  for (const set of p.outfits) if (set) validCut(set.fit, p.sewing);
  if (!loadout(p).ok) {
    p.kit = base.kit;
    p.level = base.level;
  }
  return p;
}
export function readCharacter(storage) {
  let index = 0;
  try {
    const s = storage ?? globalThis.localStorage;
    const original = ['hijab', 'kufi', 'ghutra', 'patterned', 'bare', 'khimar'].indexOf(
      s.getItem('gogo-revamp:look')
    );
    if (original >= 0) index = original;
    return decode(JSON.parse(s.getItem(key)), index);
  } catch {
    return defaultCharacter(index);
  }
}
export function writeCharacter(p, storage) {
  try {
    if (!loadout(p).ok) return false;
    (storage ?? globalThis.localStorage).setItem(key, JSON.stringify(decode(p)));
    return true;
  } catch {
    return false;
  }
}
