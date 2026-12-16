// Custom details for the native 16 x 24 walker. One character is one pixel.
// Workwear, mobility supports and gestures are independent of route bonuses.
// A blank in a stitch means the original cloth stays visible.
export const hems = [
  'None',
  'Market apron',
  'Buttoned coat',
  'Shoulder cape',
  'Tied overskirt',
  'Cross-body vest',
  'Pleated overcoat',
  'Quilted bib',
  'Survey jacket',
];
export const edges = [
  'Original',
  'Embroidered band',
  'Folded border',
  'Diagonal wrap',
  'Twin piping',
  'Scalloped seam',
  'Side knot',
];
export const supports = [
  'Walking stick',
  'Arm crutch',
  'Lower leg splint',
  'Support glove',
  'Paired forearm cuffs',
  'Wheelchair',
];
export const signals = [
  'Carry a lamp',
  'Offer tea',
  'Check a note',
  'Lift a basket',
  'Point the way',
  'Show a flower',
  'Open a chart',
  'Pass a spool',
];
export const postures = [
  'Hold a notebook',
  'Carry a basket',
  'Rest a hand on a bag',
  'Stand with a lantern',
];
export const habits = ['Check the time', 'Adjust a cuff', 'Read a note', 'Settle a shoulder strap'];
export const badges = [
  'Plain',
  'Bar',
  'Kite',
  'Steps',
  'Cross stitch',
  'Stripe',
  'Vine',
  'Checker',
  'Arch',
  'Waves',
];
const cuts = [
  // Covering, clothes, main dye, head dye, trim, outer garment, edging, bag, gesture, stance
  [2, 1, 2, 3, 4, 5, 2, 2, 9, 5],
  [3, 0, 5, 9, 8, 1, 1, 1, 11, 4],
  [6, 3, 10, 15, 3, 8, 3, 4, 12, 3],
  [0, 5, 1, 7, 3, 6, 5, 1, 10, 1],
  [5, 0, 6, 3, 4, 7, 6, 0, 13, 2],
  [1, 3, 9, 13, 3, 8, 2, 4, 3, 6],
  [4, 2, 5, 9, 4, 4, 0, 5, 9, 1],
  [6, 2, 10, 3, 15, 2, 4, 4, 12, 3],
  [3, 4, 11, 6, 14, 4, 4, 3, 13, 2],
  [2, 2, 9, 3, 13, 1, 2, 0, 9, 5],
  [7, 5, 10, 2, 4, 6, 5, 5, 0, 1],
  [0, 4, 13, 14, 3, 3, 1, 4, 10, 6],
  [6, 5, 12, 5, 13, 2, 1, 0, 8, 4],
  [1, 1, 11, 10, 4, 5, 2, 1, 4, 6],
  [5, 3, 9, 5, 13, 8, 4, 2, 11, 1],
  [7, 3, 4, 11, 3, 7, 2, 2, 4, 6],
  [2, 2, 10, 15, 3, 1, 5, 0, 2, 4],
  [3, 0, 7, 11, 8, 6, 2, 0, 8, 4],
  [4, 3, 12, 9, 13, 7, 0, 1, 5, 1],
  [0, 4, 2, 10, 15, 3, 3, 3, 6, 7],
  [6, 1, 0, 9, 3, 5, 1, 5, 3, 1],
  [1, 3, 6, 4, 3, 8, 4, 0, 6, 7],
  [5, 0, 5, 3, 14, 4, 6, 1, 11, 5],
  [7, 5, 11, 14, 3, 2, 3, 4, 8, 4],
];
export function familyFit(w, origin) {
  const [cover, robe, body, head, trim, outer, edge, pack, gesture, stance] =
    cuts[origin] ?? cuts[0];
  return {
    ...w,
    cover,
    robe,
    body,
    head,
    trim,
    outer,
    edge,
    pack,
    gesture,
    stance,
    badge: 1 + (origin % 9),
    pattern: origin % 6,
    detail: 2,
    idle: 4 + (origin % 4),
  };
}
const marks = [
  '',
  'TTT',
  '_T_/T_T/_T_',
  '__T/_TT/TTT',
  'T_T/_T_/T_T',
  'TTT/___/TTT',
  'T__/TTT/__T',
  'T_T/_T_/T_T/_T_',
  '_T_/T_T/T_T',
  '_TT/T__/__T/TT_',
];
export const fittingLimits = { outer: hems.length, edge: edges.length, badge: badges.length };

// The posture artwork is kept clear of every original face token, even when
// the player changes height. No accessory ever paints across a face.
export function dress(pixels, w, dir = 'down', step = 0, action = 'idle', phase = 0) {
  const side = dir === 'left' || dir === 'right',
    back = dir === 'up',
    right = dir === 'right';
  const lifted = phase === 1 || phase === 2;
  const y0 =
    2 -
    w.height +
    Number(
      (action === 'emote' && w.gesture === 1 && lifted) ||
        (action === 'idle' && w.idle === 1 && phase === 2)
    );
  const move = action === 'walk',
    sway = move && (step === 1 || step === 3);
  const seated = w.support === 11;
  if (seated) {
    // Lower the seated figure and set its feet on the front support.
    pixels.splice(22, 2);
    pixels.unshift(Array(16).fill('.'), Array(16).fill('.'));
  }
  const stamp = (x, y, p, cloth = false) => {
    for (const [j, line] of p.split('/').entries())
      for (let i = 0; i < line.length; i++) {
        const c = line[i],
          xx = right ? 15 - x - i : x + i,
          yy = y + j,
          old = pixels[yy]?.[xx];
        if (
          !old ||
          c === '_' ||
          c === ' ' ||
          (cloth && !['H', 'h', 'C', 'c', 't', 'T', 'F', 'f'].includes(old))
        )
          continue;
        if (yy <= 12 + y0 + 2 * Number(seated) && 'Ss'.includes(old)) continue;
        pixels[yy][xx] = c;
      }
  };
  const stitch = (x, y, p) => stamp(x, y, p, true);
  const hand = 17 + Math.min(y0, 1),
    left = side ? 2 : 4,
    torso = 14 + Math.min(y0, 1);
  if (w.edge && w.cover !== 4) {
    const patterns = [
      '',
      '_tTtTtTtTtTtTt_',
      '___hHHHhhHHhh/__hHHhhHHhhHH/_thhhHHhhHHht',
      '_________ttTT__/______ttTThhT__/___ttTThhhhT/__TThhhhT',
      '___TTTTTTTTTT/___hhhhhhhhhh/__TTTTTTTTTTTT',
      '____t__t__t_/___tTttTttTtt/__ThhhThhThhT',
      '___hHHHHhHHHh/__hHHHhhHHhhh/_hHhhhhhHHhhh',
    ];
    stitch(0, y0 + 1 + 2 * Number(seated), patterns[w.edge] || '');
    if (w.edge === 6) stamp(10, y0 + 3 + 2 * Number(seated), '_#t#/#TtT#/_#t#/__tT/__tT/___t');
  }
  const bib = w.outer;
  if (bib) {
    const front = [
      '',
      '__TTTTTT__/__TttttT__/_TTTTTTTT_/_TtTttTtT_/_TttttttT_/_TTTTTTTT_/_tttttttt_',
      'tT__tT__Tt/tT__Tt__Tt/tT__tT__Tt/tT__Tt__Tt/tT__tT__Tt/tT__Tt__Tt/tT__tT__Tt',
      'HHHHhhHHHH/hHHHHHHHHh/ThHHHHHHhT/_TthHHhtT_/___TttT___',
      'TTTTTTTTTT/tttttttTTt/______TTt_/_____TTt__/____TTt___/___TTt____/__TTt_____',
      '_ttT__Ttt_/_TtTTTTtT_/_TttTTttT_/_TttttttT_/__TTTTTT__/___TttT___',
      'Tt__TT__tT/TT__tt__TT/Tt__TT__tT/Tt__tt__tT/TtT_TT_TtT/TtT_tt_TtT/TtT_TT_TtT',
      '__TtTtTt__/__tTtTtT__/_TtTtTtTt_/_tTtTtTtT_/_TtTtTtTt_/_tttttttt_/_TTTTTTTT_',
      'tttttttttt/Tt_TttT_tT/__tttttt__/_TTt__tTT_/_ttt__ttt_/_TTt__tTT_/TttttttttT',
    ];
    if (back && bib !== 3) {
      stitch(3, torso, 'TTTTTTTTTT/t___tt___t/____TT____/T___tt___T');
    } else if (side)
      stitch(
        2,
        torso,
        front[bib]
          ?.split('/')
          .map((line) => line.slice(3, 8))
          .join('/') || ''
      );
    else stitch(3, torso, front[bib] || '');
    if (bib === 3) stamp(side ? 9 : 12, torso, 'ht#_/Hh#_/Hh#_/ht#_/t#__');
  }
  if (w.badge) stitch(side ? 4 : back ? 5 : 4, 17, marks[w.badge] || '');
  const pose =
    action === 'emote' && lifted
      ? w.gesture
      : action === 'idle'
        ? w.stance === 4
          ? 8
          : w.stance === 5
            ? 9
            : w.stance === 7
              ? 6
              : 0
        : 0;
  const level = hand - (phase === 2 && action === 'emote' ? 1 : 0);
  if (!back) {
    if (pose === 6) stamp(0, level - 2, '__#__/S###_/#TtT#/#PDP#/#PTP#/#####/__t__');
    if (pose === 7)
      stamp(left - 1, level - 2, '__P_P___/_#DDD##_/_#DPD_#_/_#ddd#__/STTTTTTS/_######_');
    if (pose === 8) stamp(left + 1, level - 2, '_#####/#PTTP#/#PPPP#/#PTTP#/SPPPPS/#####_');
    if (pose === 9)
      stamp(
        left - 1,
        level - 2,
        '__####____/_#TttT#__/_#_TT_#__/S#######S/#TtTtTtT#/##ttttt##/_#######_'
      );
    if (pose === 10) stamp(0, level - 2, '_#####/SSSCTT/_#####');
    if (pose === 11) stamp(1, level - 4, '__T___/_TPT__/__T___/H_h__H/_HHHH_/__h___/_#S#__');
    if (pose === 12)
      stamp(left - 1, level - 1, '_#######_/#PPPtPPP#/#PtttPtP#/SPPPtPtPS/_#######_');
    if (pose === 13) stamp(left + 1, level - 2, '#TTTT#/##hh##/_hHHh_/Shhhhs/#TTTT#');
    if (action === 'idle' && w.stance === 6) stamp(side ? 5 : 9, hand - 1, '#CT#/_#SS/__##');
    if (action === 'idle' && lifted) {
      if (w.idle === 4) stamp(left - 1, hand - 1, '#C#D##/#CTSs#/_####_');
      if (w.idle === 5) stamp(5, hand - 1, '#CCTT#/#SsTt#/_####_');
      if (w.idle === 6) stamp(left + 1, hand - 2, '#####/#PTP#/#PPT#/SPPPS/#####');
      if (w.idle === 7) stamp(9, hand - 2, '#ST#/_Sbt/_#bb');
    }
  }
  // The personal support is always visible. Equipment icons stay to the
  // opposite side, with no lenses or markings on the skin field.
  if (w.support === 6) stamp(0, 16, '####/#TS#/bD__/bD__/bD__/bD__/bD__/##__');
  if (w.support === 7) stamp(0, 14, '#d#/#DD/_D_/#DD/Sd#/_D_/_D_/_D_/_D_/_#_');
  if (w.support === 8) stamp(3, 19, '#DD#/#dd#/#DD#/_DD_/__#_');
  if (w.support === 9) stamp(side ? 5 : 1, hand - 2, '#tt#/tDDt/#dD#/_##_');
  if (w.support === 10) for (const i of side ? [5] : [1, 12]) stamp(i, hand - 3, '#d#/DDD/#d#/DDD');
  if (w.support === 11) {
    if (side) {
      stamp(
        0,
        14,
        '_____________##_/____________#dD#/___######___#D##/__#CTctTC####d#_/_#CCcCCcctttdc#_/_#CCTTCCcttttc#_/_#TcttTT######__/__#BB#__________/__####__________/__#D#___________'
      );
      stamp(
        6,
        15,
        '___####__/__#PDDD#_/_#D#d##D#/#D#d__#D#/#DddPddD#/#D#___#D#/_#D###D#_/__#DDD#__/___####__'
      );
      stamp(0, 21, '_####D/___#d#/___##_');
      if (sway) stamp(8, 18, 'D__d/_dD_/d__D');
    } else {
      stamp(
        0,
        16,
        '_##__________##_/#Dd#________#dD#/#DD#________#DD#/#dd#TCCttCCT#dd#/#DD#CCCTTCCC#DD#/#dd#B##BB##B#dd#/#DD#DddddddD#DD#/_##_########_##_'
      );
      if (back) stamp(3, 15, '##########/#dddddddd#/#DDddddDD#/#dDDddDDd#/##########');
    }
  }
  const kit = w.tools;
  if (kit) {
    const active = (i) => Number.isInteger(kit[i]) && kit[i] >= 0 && kit[i] < 10;
    if (active(0)) stitch(2, y0 + 2, 'ttDD_____DDtt/_D________D_');
    if (active(1)) stamp(side ? 7 : 12, hand - 1, 'dDd/_D_');
    if (active(2) && w.support !== 11) stamp(9, 21, 'DTd/_D_');
    if (active(3) && back) stamp(5, 14, '_####_/#DTTD#/#dddd#/#DDDD#/######');
    if (active(4)) stamp(side ? 9 : 11, 18, '#D#/#T#/###');
    if (active(5)) stitch(3, 20, 'DT___T___D');
    if (active(6)) stitch(4, y0 + 3, '_DD____DD');
  }
  if (sway && w.support === 6) stamp(1, 22, 'D_/#_');
  return pixels;
}
