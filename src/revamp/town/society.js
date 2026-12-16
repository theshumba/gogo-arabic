import { neighbours, lanes, wares, trade, visit, prices } from './town.js';
import { projects } from './projects.js';
import { memoryOf } from './memories.js';
import { voice } from './table/voices.js';
import { returnLine } from './table/returns.js';
import { residents, townMap, inPerson, isHome, available, counters, reached } from './lane.js';

export const record = (s, id) => s.friends[id] ?? { points: 0 };
export const met = (s, id) => Number.isInteger(record(s, id).talk);
export const occasion = (s, id) => s.day % 28 === neighbours[id].birthday;
export const wishes = ['Leave a card', 'Wish them well'];
export const ranks = ['Neighbour', 'Friend', 'Close friend', 'Trusted friend'];
export const bond = (s, id) => {
  const n = record(s, id).points;
  return ranks[n >= 20 ? 3 : n >= 12 ? 2 : n >= 5 ? 1 : 0];
};
const plus = (s, id, n, fields = {}) => {
  const r = record(s, id);
  return {
    ...s,
    friends: { ...s.friends, [id]: { ...r, ...fields, points: Math.min(20, r.points + n) } },
  };
};
export const savedPins = (s) =>
  Array.isArray(s.civic?.pins)
    ? s.civic.pins.filter((id) => Number.isInteger(id) && neighbours[id])
    : [];
export function pin(s, id) {
  if (!Number.isInteger(id) || !neighbours[id]) return s;
  const old = savedPins(s);
  const pins = old.includes(id) ? old.filter((k) => k !== id) : [id, ...old];
  return { ...s, civic: { ...s.civic, pins } };
}
export function greet(s, id, kind) {
  if (!neighbours[id] || !occasion(s, id) || record(s, id).wish === s.day || ![0, 1].includes(kind))
    return s;
  return plus(s, id, 1, { wish: s.day, card: kind });
}
export function give(s) {
  const next = visit(s, true);
  return next !== s && occasion(s, s.id) ? plus(next, s.id, 0, { present: s.day }) : next;
}
export const mailDue = (s, id) => {
  const r = record(s, id);
  const stamp = Math.max(r.present ?? -1, r.wish ?? -1);
  return stamp >= 0 && stamp < s.day && stamp > (r.read ?? -1);
};
export function readMail(s, id) {
  if (!mailDue(s, id)) return s;
  const r = record(s, id);
  return plus(s, id, 0, { read: Math.max(r.present ?? -1, r.wish ?? -1) });
}
export function cardWord(s, id) {
  const n = record(s, id).conversation;
  if (
    !neighbours[id] ||
    !Number.isSafeInteger(n?.marked) ||
    n.marked < 0 ||
    n.marked > s.day ||
    ![0, 1].includes(n.way)
  )
    return null;
  return voice(neighbours[id]).word;
}
export function sendLine(s, id, word) {
  if (
    !Number.isInteger(id) ||
    !neighbours[id] ||
    !word ||
    cardWord(s, id) !== word ||
    !occasion(s, id) ||
    record(s, id).cardMemory === s.day
  )
    return s;
  const next = greet(s, id, 0);
  return plus(next, id, 0, { cardMemory: s.day });
}
export function thankYou(s, id) {
  const r = record(s, id);
  const note = thanks(s, id);
  if (
    !Number.isInteger(r.cardMemory) ||
    r.cardMemory !== r.wish ||
    r.present > r.wish ||
    !cardWord(s, id)
  )
    return note;
  return note + ' ' + returnLine(neighbours[id]);
}
function thanks(s, id) {
  const r = record(s, id);
  if ((r.present ?? -1) >= (r.wish ?? 0)) {
    return [
      'We shared the dates at the gate.',
      'The bread went straight onto the supper table.',
      'The little honey jar made the rounds at breakfast.',
      'We put out extra cups for tea.',
      'Your flower is on the windowsill.',
      'I chose a border for your cloth.',
      'I read the first page aloud.',
      'We passed the water round after the walk.',
    ][neighbours[id].like];
  }
  return r.card === 0
    ? 'Your card has a place beside our family letters.'
    : 'I told my family you remembered the day.';
}
// Every relative shares a family name, but lives and works in a second lane.
export function partner(id, choice) {
  const person = neighbours[id],
    index = id % 20;
  const other = (index + 1 + (person.lane % 4)) % 20;
  const lane = choice === 0 ? person.lane : (person.lane + 7 * (index - other) + 150) % 25;
  return lane * 20 + other;
}
export function story(s, id) {
  const m = record(s, id).project;
  if (!m || ![0, 1].includes(m.choice) || !Number.isInteger(m.started)) return null;
  return m;
}
export function stage(s, id) {
  const m = story(s, id);
  if (!m) return met(s, id) ? 'open' : 'new';
  if (Number.isInteger(m.finished)) return 'done';
  if (Number.isInteger(m.carried)) return m.carried < s.day ? 'reply' : 'tomorrow';
  return 'carry';
}
export const recipient = (s, id) => partner(id, story(s, id)?.choice ?? 0);
export const plan = (s, id) => projects[neighbours[id].lane].choices[story(s, id)?.choice ?? 0];
export function links(s) {
  const result = { carry: [], reply: [], tomorrow: [], done: [], letters: [] };
  for (const id of Object.keys(s.friends).map(Number)) {
    if (!neighbours[id]) continue;
    const state = stage(s, id);
    if (result[state]) result[state].push(id);
    if (mailDue(s, id)) result.letters.push(id);
  }
  return result;
}
export function track(s, id) {
  if (id != null && !['carry', 'reply', 'tomorrow'].includes(stage(s, id))) return s;
  return { ...s, civic: { ...s.civic, track: id } };
}
export const tracked = (s) => {
  const id = s.civic?.track;
  return Number.isInteger(id) && neighbours[id] && story(s, id) ? id : null;
};
export function enrol(s, id, choice) {
  if (!neighbours[id] || stage(s, id) !== 'open' || ![0, 1].includes(choice)) return s;
  return track(plus(s, id, 1, { project: { choice, started: s.day } }), id);
}
export function cardWords(s, id) {
  const answer = plan(s, id).word;
  const options = [answer];
  const origin = neighbours[id].lane;
  for (let i = 1; options.length < 3 && i < projects.length; i++) {
    const word = projects[(origin + i) % projects.length].choices[(id + i) % 2].word;
    if (!options.includes(word)) options.push(word);
  }
  const shift = (id + recipient(s, id) + origin) % 3;
  return [...options.slice(shift), ...options.slice(0, shift)];
}
export function carry(s, owner, guest, position, word) {
  if (
    !neighbours[owner] ||
    stage(s, owner) !== 'carry' ||
    recipient(s, owner) !== guest ||
    !inPerson(s, guest, position) ||
    plan(s, owner).word !== word
  )
    return s;
  const m = story(s, owner);
  const next = plus(s, owner, 1, { project: { ...m, carried: s.day } });
  const count = (record(s, guest).introductions || 0) + 1;
  return plus(next, guest, 1, { introductions: count });
}
export function finish(s, id) {
  if (s.id !== id || stage(s, id) !== 'reply') return s;
  const next = plus(s, id, 3, { project: { ...story(s, id), finished: s.day } });
  return tracked(s) === id ? track(next, null) : next;
}
export function worksite(s, lane) {
  const votes = [0, 0];
  for (const person of residents(lane))
    if (stage(s, person.id) === 'done') votes[story(s, person.id).choice]++;
  const total = votes[0] + votes[1];
  const tier = total === 20 ? 4 : total >= 12 ? 3 : total >= 5 ? 2 : total ? 1 : 0;
  const preferred = Number(votes[1] > votes[0]);
  const merged = votes[0] > 0 && votes[1] > 0;
  return {
    votes,
    total,
    tier,
    preferred,
    merged,
    project: projects[lane],
    next: [1, 5, 12, 20, null][tier],
  };
}
export const recollection = (s, id) => memoryOf(neighbours[id])[stage(s, id) === 'done' ? 1 : 0];
export const invitation = (s, id) => stage(s, id) === 'done' || record(s, id).points >= 5;
export const expectedVisit = (s, id) => {
  for (let d = 0; d <= 3; d++)
    for (let h = 0; h < 3; h++) {
      if (!d && h < s.period) continue;
      if (isHome({ ...s, day: s.day + d, period: h }, id)) return { day: s.day + d, period: h };
    }
};
export function hosting(s, id, pos) {
  if (!neighbours[id] || !invitation(s, id) || !isHome(s, id)) return false;
  const map = townMap(s);
  return map.open.has(pos) && reached(map.byKey['house' + id], pos);
}
export function homeWords(s, id) {
  const index = neighbours[id].like;
  const offset = (s.day + id) % 3;
  const list = [index, (index + 1) % wares.length, (index + 5) % wares.length];
  return [...list.slice(offset), ...list.slice(0, offset)];
}
export function cup(s, id, position, index) {
  if (!hosting(s, id, position) || index !== neighbours[id].like || record(s, id).hosted === s.day)
    return s;
  return plus(s, id, 1, { hosted: s.day, visits: (record(s, id).visits || 0) + 1 });
}
export function atShop(s, pos, spot) {
  const map = townMap(s);
  return map.open.has(pos) && reached(map.byKey['shop' + spot], pos) && available(s, spot);
}
export function shop(s, pos, spot, index, buy) {
  if (!atShop(s, pos, spot) || !counters[spot]?.stock.includes(index) || !prices[index]) return s;
  return trade(s, index, buy);
}
export const address = (id) => lanes[neighbours[id].lane] + ' Lane · Door ' + (1 + (id % 20));
