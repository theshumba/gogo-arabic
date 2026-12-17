// Small and text-free, so the opening walk and keepsake can consult it
// without parsing the stories. Each digit limits committed alternatives.
// Paper and written turns are fixed. Never store the player's words.
export const key = 'gogo-revamp:episodes-v1';
export const choices = {
  'STO-OAS-1': '2211211311121',
  'STO-OAS-2': '2111113111211',
  'STO-OAS-3': '2221112112121',
  'STO-OAS-4': '1111131211111',
  'STO-OAS-5': '2111311111121',
  'STO-OAS-6': '2111223111211',
  'MAS-OAS': '211111112111111211',
  'STO-LIB-1': '1211131111311',
  'STO-LIB-2': '2111111123211',
  'STO-LIB-3': '2112112132111',
  'STO-LIB-4': '2113111121211',
  'STO-LIB-5': '1112211131211',
  'STO-LIB-6': '2111121131111',
  'MAS-LIB': '211111111112112111',
  'STO-MKT-1': '1311132112111',
  'STO-MKT-2': '2112311212121',
  'STO-MKT-3': '2112112131211',
  'STO-MKT-4': '2111141112111',
  'STO-MKT-5': '2211331121211',
  'STO-MKT-6': '1111311111211',
  'MAS-MKT': '311111121111111121',
  'STO-FRM-1': '2111311111211',
  'STO-FRM-2': '1114111112211',
  'STO-FRM-3': '2111113112111',
  'STO-FRM-4': '1211141112111',
  'STO-FRM-5': '2114112111211',
  'STO-FRM-6': '1211111211121',
  'MAS-FRM': '121121121311211211',
  'STO-CMP-1': '1111311122111',
  'STO-CMP-2': '1111121111211',
  'STO-CMP-3': '1113321111211',
  'STO-CMP-4': '331411312111221',
  'STO-CMP-5': '2111312112111',
  'STO-CMP-6': '2111121131211',
  'MAS-CMP': '221121221112111211',
  'STO-MTN-1': '2112113111211',
  'STO-MTN-2': '1211131112111',
  'STO-MTN-3': '2311212122111',
  'STO-MTN-4': '1211131121111',
  'STO-MTN-5': '2312111112121',
  'STO-MTN-6': '231122331111111',
  'MAS-MTN': '121212311212211211',
  'STO-CST-1': '2111232113211',
  'STO-CST-2': '1211141111221',
  'STO-CST-3': '2111311112211',
  'STO-CST-4': '1214111122121',
  'STO-CST-5': '13121511132211',
  'STO-CST-6': '2114111121111',
  'MAS-CST': '231232212111221311',
  'STO-PAL-1': '2111311112121',
  'STO-PAL-2': '2111131111211',
  'STO-PAL-3': '2111112311111',
  'STO-PAL-4': '2111411112111',
  'STO-PAL-5': '2111213111221',
  'STO-PAL-6': '21132123111121',
  'MAS-PAL': '212212112321111121',
};
export const ids = Object.keys(choices);
export const empty = () => ({ v: 1, active: ids[0], records: {} });
export const blank = () => ({ route: '', stage: 0 });
export const ready = (o) => !!(o?.facts?.delivered || o?.facts?.boundManuscript);
export const done = (s, id) =>
  ids.includes(id) && s.records[id]?.route?.length === choices[id].length;
const object = (a) => !!a && typeof a === 'object' && !Array.isArray(a);
export const limits = {
  'STO-OAS-2': { 3: 255 },
  'STO-OAS-3': { 5: 2, 6: 1 },
  'STO-OAS-4': { 10: 3 },
  'STO-OAS-5': { 6: 3 },
  'STO-OAS-6': { 5: 2 },
  'MAS-OAS': { 6: 1 },
  'STO-LIB-1': { 4: 5 },
  'STO-LIB-2': { 4: 4 },
  'STO-LIB-3': { 6: 1 },
  'STO-LIB-4': { 4: 1 },
  'STO-LIB-5': { 6: 4 },
  'STO-LIB-6': { 6: 3, 9: 3 },
  'MAS-LIB': { 8: 3 },
  'STO-MKT-1': { 6: 3 },
  'STO-MKT-2': { 4: 3 },
  'STO-MKT-3': { 4: 3, 5: 3 },
  'STO-MKT-4': { 3: 15 },
  'STO-MKT-5': { 4: 3 },
  'STO-MKT-6': { 6: 4 },
  'MAS-MKT': { 10: 4 },
  'STO-FRM-1': { 6: 3 },
  'STO-FRM-2': { 6: 3, 7: 3 },
  'STO-FRM-3': { 5: 3 },
  'STO-FRM-4': { 4: 3 },
  'STO-FRM-5': { 5: 3 },
  'STO-FRM-6': { 7: 3, 9: 3 },
  'MAS-FRM': { 8: 4 },
  'STO-CMP-1': { 6: 3 },
  'STO-CMP-2': { 4: 4, 6: 63 },
  'STO-CMP-3': { 8: 3 },
  'STO-CMP-4': { 4: 3, 9: 4 },
  'STO-CMP-5': { 3: 3, 8: 3 },
  'STO-CMP-6': { 4: 6 },
  'MAS-CMP': { 10: 4, 14: 3 },
  'STO-MTN-1': { 5: 3 },
  'STO-MTN-2': { 4: 3 },
  'STO-MTN-3': { 3: 4, 8: 63 },
  'STO-MTN-4': { 4: 3, 8: 3 },
  'STO-MTN-5': { 5: 3, 8: 3 },
  'STO-MTN-6': { 3: 3, 8: 3, 11: 3, 12: 3 },
  'MAS-MTN': { 5: 3, 10: 5 },
  'STO-CST-1': { 8: 3, 10: 3 },
  'STO-CST-2': { 4: 3, 8: 15 },
  'STO-CST-3': { 3: 2, 9: 4 },
  'STO-CST-4': { 5: 3, 9: 2 },
  'STO-CST-5': { 3: 3, 8: 3 },
  'STO-CST-6': { 6: 3, 8: 2 },
  'MAS-CST': { 3: 3, 7: 2, 12: 2 },
  'STO-PAL-1': { 3: 3, 8: 2 },
  'STO-PAL-2': { 3: 3, 9: 2 },
  'STO-PAL-3': { 5: 2, 9: 2 },
  'STO-PAL-4': { 2: 7, 8: 3 },
  'STO-PAL-5': { 5: 2, 9: 3 },
  'STO-PAL-6': { 1: 2, 5: 2, 8: 1, 10: 2, 11: 1 },
  'MAS-PAL': { 6: 2, 11: 3, 16: 2 },
};
export function isEpisodes(s) {
  if (
    !object(s) ||
    (Object.keys(s).length !== 3 &&
      !(Object.keys(s).length === 4 && Object.hasOwn(s, 'lamp') && object(s.lamp))) ||
    s.v !== 1 ||
    !ids.includes(s.active) ||
    !object(s.records)
  )
    return false;
  for (const [id, r] of Object.entries(s.records)) {
    if (!ids.includes(id) || !object(r) || Object.keys(r).length !== 2) return false;
    const shape = choices[id];
    if (typeof r.route !== 'string' || r.route.length > shape.length || /[^0-9]/u.test(r.route))
      return false;
    if ([...r.route].some((v, i) => Number(v) >= Number(shape[i]))) return false;
    if (
      id === 'STO-OAS-6' &&
      r.route.length >= 7 &&
      r.route[6] !== '2' &&
      r.route[6] !== r.route[5]
    )
      return false;
    if (id === 'STO-LIB-6' && r.route.length === 9 && r.route[8] !== '2' && r.stage !== 0)
      return false;
    if (id === 'STO-CMP-2' && r.route.length === 6 && r.route[5] === '0' && r.stage > 31)
      return false;
    const max = limits[id]?.[r.route.length] ?? 0;
    if (!Number.isInteger(r.stage) || r.stage < 0 || r.stage > max) return false;
  }
  // Each optional stitch records only a choice in a finished story.
  if (Object.hasOwn(s, 'lamp')) {
    if (!object(s.lamp)) return false;
    for (const [id, pick] of Object.entries(s.lamp)) {
      if (!done(s, id) || !(pick === 0 || pick === 1)) return false;
    }
  }
  return true;
}
