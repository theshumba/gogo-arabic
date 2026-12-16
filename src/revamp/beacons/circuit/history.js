import { gameLength, xy } from '../court.js';
import { athletes } from '../athletes.js';
import { courses } from '../match.js';
export const topics = [
  'Great teamwork',
  'Smart route',
  'Share the next stop',
  'Blocked path',
  'Missed signal',
  'Pause and take turns',
];
export function validNote(mark) {
  return (
    Number.isInteger(mark?.at) &&
    mark.at >= 0 &&
    mark.at <= gameLength &&
    Number.isInteger(mark.id) &&
    athletes[mark.id] &&
    Number.isInteger(mark.topic) &&
    !!topics[mark.topic]
  );
}
export function annotate(league, index, at, seat, topic) {
  const source = index === -1 ? league.saved : league.results[index];
  if (!source || !Number.isInteger(seat)) return league;
  const mark = { at, id: source.config.picks[seat], topic };
  if (!validNote(mark)) return league;
  const notes = [
    mark,
    ...(source.notes ?? []).filter((m) => m.at !== at || m.id !== mark.id),
  ].slice(0, 8);
  const entry = { ...source, notes };
  return index === -1
    ? { ...league, saved: entry }
    : { ...league, results: league.results.map((e, i) => (i === index ? entry : e)) };
}
export function landmarks(frames) {
  return frames.flatMap((g) =>
    g.feed.filter(
      (row) =>
        row.at === g.tick && ['event', 'flag', 'signal', 'signature', 'shape'].includes(row.kind)
    )
  );
}
export function weekRecord(g, config, points) {
  return {
    course: config.course,
    format: config.format,
    points,
    leader: config.picks[0],
    score: g ? g.score : null,
    signals: g?.people[0].reads ?? 0,
    events: g?.meet?.points[0] ?? 0,
  };
}
export function validWeek(r) {
  return (
    Number.isInteger(r?.course) &&
    courses[r.course] &&
    ['large', 'small', 'open'].includes(r.format) &&
    [0, 1, 3].includes(r.points) &&
    Number.isInteger(r.leader) &&
    athletes[r.leader] &&
    (r.score === null ||
      (Array.isArray(r.score) && r.score.length <= 6 && r.score.every(Number.isInteger))) &&
    Number.isInteger(r.events) &&
    Number.isInteger(r.signals)
  );
}
// Extract a compact timeline while keeping the replay format as input orders.
// Include both cells of a sprint. The trace never bridges a jump through water.
export function trail(frames, aim, at, window = 30) {
  const line = [];
  for (let i = Math.max(0, at - window); i <= at; i++) {
    const p = frames[i].people[aim];
    if (p.via != null) line.push(p.via);
    if (line.at(-1) !== p.pos) line.push(p.pos);
  }
  const points = [];
  for (let i = 0; i < line.length; i++) {
    const [x, y] = xy(line[i]);
    points.push([x * 16 + 8, y * 16 + 8]);
  }
  return points;
}
