// Conversation progress belongs to the household. Keep guest introductions,
// short exchanges and lane decisions separate from the existing project book.
import { neighbours, lanes, place, spots, times, visit } from '../town.js';
import { partner, record } from '../society.js';
import { voice } from './voices.js';
import { circles } from './circles.js';
import { replies } from './invitations.js';

const valid = (d, day, from = 0) => Number.isSafeInteger(d) && d >= from && d <= day;
const either = (i) => i === 0 || i === 1;
const participants = neighbours.map((p) =>
  circles[p.lane].paths.map(({ job }, index) => {
    const options = neighbours
      .slice(p.lane * 20, p.lane * 20 + 20)
      .filter((r) => r.job === job && r.id !== p.id);
    return options[(p.id + p.lane + index) % options.length];
  })
);
export function page(s, id = s.id) {
  const r = record(s, id).conversation;
  if (!r || !valid(r.asked, s.day)) return {};
  const note = { asked: r.asked };
  if (!either(r.way) || !valid(r.chosen, s.day, r.asked)) return note;
  Object.assign(note, { chosen: r.chosen, way: r.way, guest: partner(id, r.way) });
  if (!valid(r.marked, s.day, r.chosen)) return note;
  note.marked = r.marked;
  if (valid(r.joined, s.day, r.marked + 1)) note.joined = r.joined;
  return note;
}
const change = (s, id, delta, patch = {}) => {
  const r = record(s, id);
  return {
    ...s,
    friends: { ...s.friends, [id]: { ...r, points: Math.min(20, r.points + delta), ...patch } },
  };
};
const saveNote = (s, n, delta = 0) => {
  const conversation = { ...n };
  // Guests are determined by the saved route. Ignore stale link ids.
  delete conversation.guest;
  return change(s, s.id, delta, { conversation });
};
export function ask(s) {
  if (page(s).asked != null) return s;
  return saveNote(visit(s), { asked: s.day });
}
export function respond(s, way) {
  const n = page(s);
  if (!either(way) || n.asked == null || n.chosen != null) return s;
  return saveNote(s, { ...n, chosen: s.day, way });
}
export function remember(s, word) {
  const n = page(s);
  if (n.chosen == null || n.marked != null || voice(neighbours[s.id]).word !== word) return s;
  return saveNote(s, { ...n, marked: s.day }, 1);
}
export const welcome = (s, id = s.id) => {
  const n = page(s, id);
  return n.marked != null && n.joined == null && n.marked < s.day;
};
function seat(s, id) {
  // A meeting counts as today's greeting, with the same cap and no repeated payment.
  const next = visit({ ...s, id });
  return { ...next, id: s.id };
}
export function introduce(s, word) {
  const n = page(s);
  if (!welcome(s) || word !== voice(neighbours[s.id]).word) return s;
  return saveNote(seat(s, n.guest), { ...n, joined: s.day }, 1);
}
const spares = [
  'tuffah',
  'kitab',
  'tamr',
  'siniyya',
  'waraqa',
  'maida',
  'miftah',
  'shams',
  'qalam',
  'kursi',
  'tawila',
  'asal',
  'zill',
  'dabab',
  'sham',
  'suq',
  'zahra',
  'shay',
  'rih',
  'khubz',
  'misbah',
  'jarra',
  'bawwaba',
  'milaqa',
  'khayt',
  'badhra',
  'ghurub',
];
export function choices(id, word, step = 0, extra = []) {
  const pick = [word, ...extra.filter((w) => word !== w)];
  const offset = (id + step * 11) % spares.length;
  for (let i = 0; pick.length < 3 && i < spares.length; i++) {
    const w = spares[(offset + i * 7) % spares.length];
    if (!pick.includes(w)) pick.push(w);
  }
  const shift = (Math.floor(id / 3) + word.length + step) % 3;
  return [pick[shift], pick[(shift + 1) % 3], pick[(shift + 2) % 3]];
}
export function memoryCards(s, id = s.id) {
  const n = page(s, id),
    first = voice(neighbours[id]).word;
  if (n.guest == null || n.marked == null || n.joined != null || n.marked === s.day)
    return choices(id, first);
  const friend = voice(neighbours[n.guest]).word;
  return choices(id, first, 1, [friend]);
}

export function circle(s, id = s.id) {
  const { lane } = neighbours[id];
  const g = s.civic?.circles?.[lane];
  const validHost =
    Number.isInteger(g?.host) &&
    neighbours[g.host]?.lane === lane &&
    page(s, g.host).marked != null;
  const seen =
    validHost &&
    Number.isInteger(g.seen) &&
    g.seen > 0 &&
    g.seen <= 3 &&
    either(g.last) &&
    !!(g.seen & (1 << g.last)) &&
    valid(g.start, s.day, page(s, g.host).marked)
      ? g.seen
      : 0;
  const host = seen ? g.host : id;
  const guests = participants[host];
  const proof =
    seen === 3 && Number.isInteger(g.proof) && g.proof >= 0 && g.proof <= 3 ? g.proof : 0;
  const plan = proof === 3 && either(g.plan) && valid(g.chosen, s.day, g.start) ? g.plan : null;
  const done = plan != null && valid(g.finished, s.day, g.chosen + 1);
  const current = {
    host,
    seen,
    last: seen ? g.last : null,
    start: seen ? g.start : null,
    proof,
    plan,
    chosen: plan != null ? g.chosen : null,
    finished: done ? g.finished : null,
  };
  const ready = plan != null && g.chosen < s.day && !done;
  const phase = !seen
    ? 'new'
    : seen !== 3
      ? 'invite'
      : proof !== 3
        ? 'recall'
        : plan == null
          ? 'decide'
          : done
            ? 'done'
            : ready
              ? 'ready'
              : 'tomorrow';
  const story = circles[lane];
  return {
    lane,
    id,
    here: id === host,
    host,
    guests,
    story,
    phase,
    current,
    choice: plan == null ? null : story.paths[plan],
  };
}
function saveCircle(s, { lane, current }, patch) {
  return {
    ...s,
    civic: { ...s.civic, circles: { ...s.civic?.circles, [lane]: { ...current, ...patch } } },
  };
}
export function invite(s, index) {
  const c = circle(s);
  if (!either(index) || !c.here || page(s).marked == null || c.current.seen & (1 << index))
    return s;
  return saveCircle(seat(s, c.guests[index].id), c, {
    seen: c.current.seen | (1 << index),
    last: index,
    start: c.current.start ?? s.day,
  });
}
export function identify(s, index, word) {
  const c = circle(s);
  if (
    !c.here ||
    !either(index) ||
    c.phase !== 'recall' ||
    c.current.proof & (1 << index) ||
    c.story.paths[index].word !== word
  )
    return s;
  return saveCircle(s, c, { proof: c.current.proof | (1 << index), last: index });
}
export function decide(s, index) {
  const c = circle(s);
  if (!c.here || !either(index) || c.phase !== 'decide') return s;
  return saveCircle(s, c, { plan: index, chosen: s.day, last: index });
}
export function closeCircle(s) {
  const c = circle(s);
  if (!c.here || c.phase !== 'ready') return s;
  let next = saveCircle(s, c, { finished: s.day });
  for (const { id } of [...c.guests, neighbours[s.id]]) next = change(next, id, 1);
  return next;
}
export function desk(s, id = s.id) {
  const p = neighbours[id],
    n = page(s, id),
    c = circle(s, id);
  const ready = welcome(s, id);
  const prompt =
    n.asked == null
      ? 'Ask a question'
      : n.chosen == null
        ? 'Choose a reply'
        : n.marked == null
          ? 'Mark a word'
          : ready
            ? 'Make an introduction'
            : c.phase === 'ready' && c.here
              ? 'See what changed'
              : n.joined != null
                ? 'Read together'
                : 'Sit down again';
  const section = n.chosen == null ? 0 : n.marked == null || ready ? 1 : 2;
  return {
    p,
    n,
    c,
    prompt,
    section,
    guest: neighbours[n.guest],
    voice: voice(p),
    responses: replies(p),
    spot: spots[place(id, s.day, s.period)],
  };
}
export function conversationLine(s, id) {
  const c = circle(s, id);
  if (c.phase === 'done' && c.current.finished >= s.day - 1) return c.choice.ending;
  if (welcome(s, id))
    return (
      'I kept the extra chair for ' + neighbours[page(s, id).guest].name + '. Come sit with us.'
    );
  const n = page(s, id);
  if (n.joined === s.day) return replies(neighbours[id])[n.way][2];
  if (
    c.current.seen &&
    (c.host === id || c.guests.some((g, i) => g.id === id && c.current.seen & (1 << i))) &&
    c.phase !== 'done'
  )
    return 'I’ve been thinking about “' + c.story.title + '”. Can you come back to the table?';
  return '';
}
export function tablePlan(s, id, period) {
  const c = circle(s, id);
  if (welcome(s, id) && period === (id + page(s, id).marked) % times.length)
    return 'Keeping an extra chair for ' + neighbours[page(s, id).guest].name;
  if (
    c.phase === 'done' &&
    period === (id + s.day) % times.length &&
    ((s.day - c.current.finished + id) % 7 === 0 || s.day === c.current.finished)
  )
    return 'Talking about “' + c.story.title + '”';
  if (c.phase === 'ready' && c.host === id && period === s.period)
    return 'Waiting to tell you what changed on ' + lanes[c.lane] + ' Lane';
  return '';
}
export function openPages(s) {
  const entries = Object.keys(s.friends)
    .map(Number)
    .filter((id) => neighbours[id] && page(s, id).asked != null);
  const groups = lanes.map((_, k) => circle(s, k * 20)).filter((c) => c.current.seen);
  const due = groups.filter((c) => c.phase === 'ready').map((c) => c.host);
  const marked = entries.filter((id) => page(s, id).marked != null);
  const joined = marked.filter((id) => page(s, id).joined != null);
  return {
    entries,
    groups,
    marked,
    joined,
    due: [...new Set([...due, ...marked.filter((id) => welcome(s, id))])],
  };
}
