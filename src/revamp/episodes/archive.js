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
};
export function isEpisodes(s) {
  if (
    !object(s) ||
    Object.keys(s).length !== 3 ||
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
    const max = limits[id]?.[r.route.length] ?? 0;
    if (!Number.isInteger(r.stage) || r.stage < 0 || r.stage > max) return false;
  }
  return true;
}
