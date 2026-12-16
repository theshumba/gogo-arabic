import { cards, knots, silks } from './patterns.js';
export const headdresses = [
  'Original',
  'Sun brim',
  'Folded sash',
  'High wrap',
  'Rain hood',
  'Twin cords',
  'Knotted ribbon',
];
export const mantles = [
  'None',
  'Capelet',
  'Criss-cross',
  'One shoulder',
  'Fringed shawl',
  'Collar and tails',
  'Double stole',
];
export const carries = [
  'None',
  'Date sprig',
  'Sealed letter',
  'Spindle',
  'Basket of apples',
  'Pocket compass',
  'Clay cup',
];
export const actions = [
  'Offer a sprig',
  'Post a letter',
  'Spin a spindle',
  'Share apples',
  'Check north',
  'Raise a cup',
  'Unfurl a sample',
];
export const manners = [
  'Hold a cutting',
  'Hold a letter',
  'Hold a spindle',
  'Gather apples',
  'Read a compass',
  'Hold a cup',
  'Hold a sample',
];
export const flourishes = [
  'Turn a spindle',
  'Polish a compass',
  'Sip from a cup',
  'Check a sample',
];
export const newCuts = {
  wrap: headdresses.length,
  mantle: mantles.length,
  spool: silks.length,
  signature: cards.length + 1,
  reverse: 2,
  carry: carries.length,
};
export const plain = Object.fromEntries(Object.keys(newCuts).map((k) => [k, 0]));
export function threadColours(w) {
  const [, J, K, L] = silks[w.spool] || silks[0];
  return { J, K, L, U: '#f5bf57', V: '#f37054', W: '#95cf74', X: '#3a784a', Y: '#b5443f' };
}
const hats = [
  '',
  '____########____/___#KLKLKLKL#___/__#LLLLLLLLLL#__/#KKKKKKKKKKKKKK#/####________####',
  '____########____/__##KKKKLLLJ##__/__#KKLLLJJKKK#__/_#LLLJJKKKLLLJ#_',
  '___##########___/__#KKLLLKKLLJ#__/_#KLLLKKLLLJJJ#_/_#LLKKLLLJJLJJ#_/_#KJ________JJ#_',
  '___##########___/__#KKKKKKKKLJ#__/_#KLLLLLLLLLLJ#_/#KLJJJJJJJJJLLJ#/#KJ__________LJ#/#L___________LJ#/#J____________J#',
  '____########____/___#LLLLLLLJ#___/__#JJJJJJJJJJ#__/__#KKKKKKKKKK#__',
  '_____######_____/___##LLLLLL##_#_/__#KKKKKKKKK##K#/_#LLLLLLLJJJKLK#/_#J_________#K#_/_____________LJ_/_____________K#_',
];
const shoulders = [
  '',
  'JJLLLLLLLLLLJJ/LKKKKKKKKKKKKL/KLLLJJKKJJLLLK/JKKK______KKKJ/JL__________LJ',
  'KLLK______KLLK/_KLLK____KLLK_/__KLLK__KLLK__/___KLLKKLLK___/____KKLLKK____/___KLLK_KLLK__',
  '______KLLLLLK_/____KLLLLLLK__/__KLLLLLLK____/_KLLLLLK______/KLLLLK________/KLLK__________',
  'KLLLLLLLLLLLLK/JJKKKKKKKKKKJJ/LKJJLLLLLLJJKL/KLKKJJKKJJKKLK/K_KLKKJJKKLK_K/__K_KLKKLK_K__/____K_KK_K____',
  'KKKLLLLLLLLKKK/_LKKKKKKKKKKL_/_KLLJJKKJJLLK_/_KLK______KLK_/_KLK______KLK_/_KLK______KLK_/_KKK______KKK_',
  '_KLK______KLK_/_KJK______KJK_/_KLK______KLK_/_KJK______KJK_/_KLK______KLK_/_KJK______KJK_/_KLK______KLK_',
];
const goods = [
  '',
  'W__WW/XWWX_/_XXWW/__X__/__B__',
  '#####/#PbP#/#bYb#/#PPP#/#####',
  '_#B#_/#UUU#/#YYY#/#VYV#/#UUU#/_#b#_',
  '_X_W_/VYVVY/YVYYV/BUBUB/#BBB#',
  '_###_/#PUb#/#PVP#/#bPP#/_###_',
  '_____/####_/#UP##/#LV##/_###_',
];
export function adorn(pixels, w, dir = 'down', step = 0, action = 'idle', phase = 0) {
  if (
    !w.signature &&
    !w.wrap &&
    !w.mantle &&
    !w.carry &&
    w.gesture < 14 &&
    w.idle < 8 &&
    w.stance < 8
  )
    return pixels;
  const side = dir === 'left' || dir === 'right',
    right = dir === 'right',
    back = dir === 'up',
    seated = w.support === 11;
  const walking = action === 'walk',
    emote = action === 'emote',
    active = phase === 1 || phase === 2;
  const top =
    2 -
    w.height +
    2 * Number(seated) +
    Number(
      (emote && w.gesture === 1 && active) || (action === 'idle' && w.idle === 1 && phase === 2)
    );
  const shift =
    action === 'idle' && !side && w.idle === 2 ? (phase === 1 ? 1 : phase === 3 ? -1 : 0) : 0;
  function stamp(x, y, map, cloth = false) {
    for (const [j, line] of map.split('/').entries())
      for (let i = 0; i < line.length; i++) {
        const u = right ? 15 - x - i : x + i,
          v = y + j,
          was = pixels[v]?.[u],
          c = line[i];
        if (!was || c === '_' || 'Dd'.includes(was) || ('Ss'.includes(was) && v <= top + 12))
          continue;
        if (
          seated &&
          v >= 15 &&
          (side ? (right ? u < 10 : u > 5) || v > 19 : u < 4 || u > 11 || v > 19 || back)
        )
          continue;
        // Preserve the handgrip and braces on the leading arm.
        if ((w.support === 6 || w.support === 7) && v >= 14 && (right ? u >= 13 : u <= 2)) continue;
        if (cloth && !'CcTtHhJKL'.includes(was)) continue;
        pixels[v][u] = c;
      }
  }
  if (w.wrap) stamp(shift, top, hats[w.wrap]);
  if (w.mantle) {
    stamp(side ? 2 : 1, top + 11, shoulders[w.mantle], true);
    if (side || back) {
      const flap = walking && step === 1 ? 1 : 0;
      stamp(10 + flap, top + 11, 'JJL#/LLK#/JKL#/KLJ#/JK#_');
    }
  }
  const sample = knots(w);
  if (sample) {
    const hem = seated ? 15 : w.hem === 0 ? 15 : 16;
    const rows = sample.map((row) => [...row].map((k) => 'JKL'[k]).join(''));
    stamp(side ? 4 : 3, hem, rows.map((r) => (side ? r.slice(2, 8) : r)).join('/'), true);
    if (w.reverse) stamp(3, hem - 1, 'KKKKKKKKK', true);
  }
  if (w.carry && !(w.pack && back)) {
    const lift = walking && step === 3 ? 1 : 0;
    const leading = w.support === 6 || w.support === 7;
    const pocket = seated
      ? side
        ? 1
        : 5
      : side
        ? leading
          ? 9
          : 2
        : back
          ? leading
            ? 10
            : 2
          : w.pack && !leading
            ? 2
            : 10;
    if (!(seated && back)) stamp(pocket, 16 - lift - Number(seated), goods[w.carry]);
  }
  if (walking || back) return pixels;
  const posture = emote
    ? active
      ? w.gesture - 13
      : 0
    : active && w.idle >= 8
      ? [3, 5, 6, 7][w.idle - 8]
      : w.stance - 7;
  if (!(posture > 0)) return pixels;
  const x = side ? 0 : 3,
    y = 16 + Number(top > 0) - Number(phase === 2);
  const arms = w.support === 4 ? 'DC_______CS' : 'SC_______CS';
  stamp(x, y + 2, arms);
  if (posture === 7) {
    const banner = (sample || cards[8].rows)
      .map((row) => [...row].map((k) => 'JKL'[k]).join(''))
      .join('/');
    stamp(
      x,
      y - 1,
      '_#########_/#_________#/#_________#/#_________#/#_________#/#_________#/_#########_'
    );
    stamp(x + 1, y, banner);
  } else {
    stamp(x + 1, y + 2, 'CT_____TC/_cTTTTTc_');
    stamp(x + 3, y, goods[posture]);
    if (posture === 3 && phase === 2) stamp(x + 7, y, '_U_/U_U/__U');
    if (posture === 6 && phase === 2) stamp(x + 4, y - 2, 'P_P/_P_/P_P');
  }
  return pixels;
}
