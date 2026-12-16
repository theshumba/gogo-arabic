// One request can travel through two careers, but it never copies their
// books, modifies a chapter or changes earned language scores.
import { requests, requestsById } from './list.js';
import { jobs } from '../occupations.js';
import { limits } from '../skills.js';
import { blankJob } from '../fieldwork.js';
export const FIND = 0,
  ASK = 1,
  HEAR = 2,
  WRITE = 3,
  SEND = 4,
  DONE = 5,
  RECALL = 6,
  CLOSED = 7;
const knownIndex = (n, max) => Number.isInteger(n) && n >= 0 && n < max;
const career = (n) => knownIndex(n, jobs.length);
const selected = (k) => k === 0 || k === 1;
const startOf = (r) => (r.source ? FIND : ASK);
const sheet = (r) => ({ step: startOf(r) });
const reached = (entry, step) => entry?.step >= step;
export const wordsOf = (line) => line.ar.replace(/[.؟!،]/gu, '').split(' ');
export function blocks(line, seed = 0) {
  const words = wordsOf(line),
    tiles = words.map((word, index) => ({ word, index }));
  let n = words.join('').length + seed * 11;
  for (let i = tiles.length - 1; i > 0; i--) {
    n = (Math.imul(n, 1664525) + 1013904223) >>> 0;
    const to = (n >>> 8) % (i + 1);
    [tiles[i], tiles[to]] = [tiles[to], tiles[i]];
  }
  if (tiles[0].index === 0) tiles.push(tiles.shift());
  return tiles;
}
function plain(text) {
  return text
    .normalize('NFC')
    .replace(/[،؟.!]/gu, ' ')
    .replace(/\s+/gu, ' ')
    .trim();
}
// Compare the same Arabic letters, including hamza seats and ta marbuta.
// Vowels may be left out. Any mark the player did write must fit.
function sameWord(typed, model) {
  const parts = (s) => s.match(/.[\u064b-\u0652\u0670]*/gu) || [];
  const a = parts(typed),
    b = parts(model);
  return (
    a.length === b.length &&
    a.every((v, i) => {
      if (v[0] !== b[i][0]) return false;
      const marks = Array.from(v.slice(1));
      return marks.length === new Set(marks).size && marks.every((m) => b[i].includes(m));
    })
  );
}
export function checkMessage(line, input) {
  const target = wordsOf(line);
  const written = Array.isArray(input)
    ? input.map((i) => target[i])
    : typeof input === 'string' && input.length < 500
      ? plain(input).split(' ')
      : [];
  for (let i = 0; i < target.length; i++) {
    if (!written[i] || !sameWord(written[i].normalize('NFC'), target[i].normalize('NFC')))
      return { ok: false, at: i };
  }
  return { ok: written.length === target.length, at: target.length };
}
// Typed register entries never reach the passport. Where the same letters
// have different readings, at least one distinguishing mark is needed.
export function entryFor(rows, input) {
  const matches = [];
  if (typeof input !== 'string' || !input.trim()) return { status: 'missing' };
  rows.forEach((row, i) => {
    if (checkMessage(row, input).ok) matches.push(i);
  });
  return matches.length > 1
    ? { status: 'ambiguous' }
    : matches.length === 1
      ? { status: 'found', index: matches[0] }
      : { status: 'unknown' };
}
export const between = (r, e) =>
  e?.step === WRITE && r.check && (e.progress || 0) < r.check.sequence.length;
export const stationFor = (r, e) => {
  if (between(r, e)) return r.check.route?.[e.progress] ?? r.check.station;
  if (e.step >= RECALL) return r.echo.station;
  if (e.step >= SEND) return 5;
  return e.step === WRITE ? r.paths[e.choice].station : r.source;
};
const jobFor = (r, e) => (e.step >= RECALL ? r.echo.job : r.job);
export const statusOf = (r, entry) => {
  if (between(r, entry))
    return r.check.route
      ? 'Stop ' + (entry.progress + 1) + ' of ' + r.check.sequence.length
      : r.check.title;
  if (!entry) return r.source ? 'Find the note' : 'New request';
  return [
    'Find the note',
    'Choose a reply',
    'Read the answer',
    'Finish writing',
    'Ready to send',
    'A new visitor',
    'Recall a phrase',
    'In the book',
  ][entry.step];
};
export function requestView(state) {
  const file = state.requests;
  const panel = file?.open;
  const request = requestsById.get(panel);
  const entries = file?.entries || {};
  const committed = requests.filter((r) => reached(entries[r.id], DONE)).length;
  const revisits = requests.filter((r) => reached(entries[r.id], CLOSED)).length;
  const base = { directory: panel === 'list', entries, committed, revisits };
  if (!request) return base;
  const entry = entries[panel] || sheet(request);
  if (jobFor(request, entry) !== state.career) return base;
  const branch = request.paths[entry.choice],
    step = entry.step;
  const station = stationFor(request, entry);
  const stage = step < WRITE ? 0 : step === WRITE ? 1 : step === SEND || step === RECALL ? 2 : 3;
  return {
    ...base,
    request,
    branch,
    entry,
    station,
    step,
    symbol: {
      id: request.id,
      kind: request.kind,
      branch: entry.choice,
      stage,
      from: step === FIND || step === RECALL ? 0 : station,
    },
  };
}
export function nextRequest(state) {
  const file = state.requests,
    all = file?.entries || {};
  const resume = requestsById.get(file?.last);
  const progress = Object.keys(all)
    .reverse()
    .map((k) => requestsById.get(k))
    .filter(Boolean);
  return (
    (resume && all[resume.id]?.step < CLOSED ? resume : null) ||
    progress.find((r) => all[r.id].step < CLOSED) ||
    requests.find((r) => !all[r.id] && r.job === state.career) ||
    requests.find((r) => !all[r.id]) ||
    resume ||
    requests[0]
  );
}
export function freshAtStation(state, k) {
  if (!k) return undefined;
  return requests.find(
    (r) =>
      r.job === state.career &&
      r.source === k &&
      (!state.requests?.entries?.[r.id] || state.requests.entries[r.id].step === FIND)
  );
}
function readRecord(raw, r) {
  if (!raw || typeof raw !== 'object' || !knownIndex(raw.step, CLOSED + 1) || raw.step < startOf(r))
    return null;
  const item = { step: raw.step };
  if (raw.step >= HEAR) {
    if (!selected(raw.choice)) return null;
    item.choice = raw.choice;
  }
  if (raw.step >= WRITE && selected(raw.closing) && r.closings?.[raw.closing])
    item.closing = raw.closing;
  if (raw.step === WRITE) {
    if (r.check)
      item.progress = knownIndex(raw.progress, r.check.sequence.length + 1) ? raw.progress : 0;
    const max = wordsOf(r.paths[item.choice].write).length;
    const a = raw.cards;
    item.cards =
      Array.isArray(a) &&
      a.length <= max &&
      new Set(a).size === a.length &&
      a.every((i) => knownIndex(i, max))
        ? [...a]
        : [];
  }
  return item;
}
export function restoreRequests(raw, job) {
  const entries = {};
  for (const [id, v] of Object.entries(raw?.entries || {})) {
    const r = requestsById.get(id);
    const e = r && readRecord(v, r);
    if (e) entries[id] = e;
  }
  const active = requestsById.get(raw?.open);
  const open =
    active && entries[active.id] && jobFor(active, entries[active.id]) === job
      ? active.id
      : raw?.open === 'list'
        ? 'list'
        : '';
  const last = requestsById.has(raw?.last) && Object.hasOwn(entries, raw.last) ? raw.last : '';
  return {
    entries,
    open,
    last,
    origin: career(raw?.origin) ? raw.origin : job,
    help: raw?.help !== false,
  };
}
function granted(books, id, xp, tokens) {
  const b = { ...blankJob(), ...books[id] };
  const gain = Math.min(xp, Math.max(0, limits.points - b.earned));
  // Preserve earned totals in old saves. At cap the extra career points
  // pay one trade token each, so a master can still take a useful job.
  return {
    ...books,
    [id]: { ...b, earned: b.earned + gain, tokens: b.tokens + tokens + xp - gain },
  };
}
function pay(state, r, branch, recall = false) {
  if (recall) return granted(state.books, r.echo.job, 1, 2);
  const shared = branch.benefit === 'share';
  const own = granted(state.books, r.job, 2, shared ? 3 : 6);
  return shared ? granted(own, r.echo.job, 1, 0) : own;
}
function put(state, file, r, entry, books = state.books) {
  return {
    ...state,
    career: jobFor(r, entry),
    books,
    requests: {
      ...file,
      open: r.id,
      last: r.id,
      entries: { ...file.entries, [r.id]: entry },
    },
  };
}
export function requestAction(state, command) {
  const { op, id, station, value } = command || {};
  const file = state.requests || restoreRequests(null, state.career);
  const opened = file.open ? file : { ...file, origin: state.career };
  if (op === 'list') return { ...state, requests: { ...opened, open: 'list' } };
  if (op === 'close' && file.open)
    return { ...state, career: file.origin, requests: { ...file, open: '' } };
  if (op === 'here' && file.open) return { ...state, requests: { ...file, open: '' } };
  if (op === 'guide' && file.open) return { ...state, requests: { ...file, help: !file.help } };
  const r = requestsById.get(id);
  if (!r) return state;
  const e = file.entries[id] || sheet(r);
  if (op === 'start') return put(state, opened, r, e);
  if (
    op === 'discover' &&
    r.job === state.career &&
    r.source &&
    station === r.source &&
    e.step === FIND
  )
    return put(state, opened, r, { step: ASK });
  if (file.open !== id || jobFor(r, e) !== state.career || station !== stationFor(r, e))
    return state;
  const advance = (next, books) => put(state, file, r, next, books);
  const branch = r.paths[e.choice];
  switch (e.step) {
    case FIND:
      if (op === 'find') return advance({ step: ASK });
      break;
    case ASK:
      if (op === 'ask' && selected(value)) return advance({ step: HEAR, choice: value });
      break;
    case HEAR:
      if (op === 'another') return advance({ step: ASK });
      if (op === 'plan')
        return advance({ ...e, step: WRITE, cards: [], ...(r.check ? { progress: 0 } : {}) });
      break;
    case WRITE: {
      if (between(r, e)) {
        if (op === 'mark' && r.check.sequence[e.progress] === value)
          return advance({ ...e, progress: e.progress + 1 });
        if (op === 'another') return advance({ step: ASK });
        return state;
      }
      const max = wordsOf(branch.write).length;
      if (op === 'tile' && knownIndex(value, max) && !e.cards.includes(value))
        return advance({ ...e, cards: [...e.cards, value] });
      if (op === 'lift' && knownIndex(value, e.cards.length))
        return advance({ ...e, cards: e.cards.filter((_, i) => i !== value) });
      if (op === 'clear' && e.cards.length) return advance({ ...e, cards: [] });
      if (op === 'another') return advance({ step: ASK });
      if (
        op === 'write' &&
        checkMessage(
          branch.write,
          value === undefined ? e.cards : typeof value === 'string' ? value : null
        ).ok
      )
        return advance({
          step: SEND,
          choice: e.choice,
          ...(selected(e.closing) ? { closing: e.closing } : {}),
        });
      break;
    }
    case SEND:
      if (op === 'closeLine' && r.closings) {
        if (selected(value) && r.closings[value]) return advance({ ...e, closing: value });
        if (value === null) return advance({ step: SEND, choice: e.choice });
      }
      if (op === 'post') return advance({ ...e, step: DONE }, pay(state, r, branch));
      if (op === 'edit')
        return advance({
          ...e,
          step: WRITE,
          cards: wordsOf(branch.write).map((_, i) => i),
          ...(r.check ? { progress: r.check.sequence.length } : {}),
        });
      break;
    case DONE:
      if (op === 'visit') return advance({ ...e, step: RECALL });
      break;
    case RECALL:
      if (op === 'recall' && value === r.echo.question)
        return advance({ ...e, step: CLOSED }, pay(state, r, branch, true));
      break;
  }
  return state;
}

// Search the lines that the player has actually unlocked. A hidden
// commission can be found by its room or place, never by its secret.
function indexKey(s) {
  return s
    .normalize('NFC')
    .toLowerCase()
    .replace(/[\u064b-\u0652\u0670ـ]/gu, '')
    .replace(/[.،؟?!]/gu, ' ')
    .replace(/\s+/gu, ' ')
    .trim();
}
export function matchingRequest(r, entry, query) {
  const key = indexKey(query);
  if (!key) return { matches: true };
  const revealed = !r.source || entry?.step >= ASK;
  if (revealed && [r.title, r.client].some((label) => indexKey(label).includes(key)))
    return { matches: true };
  if (entry && entry.step > FIND) {
    const p = r.paths[entry.choice];
    const lines = [r.speech, ...r.paths.map((v) => v.ask)];
    if (p) {
      lines.push(p.answer);
      if (entry.step >= WRITE) {
        const c = r.check;
        if (c) {
          lines.push(c.speech);
          if (c.further) {
            const read = entry.step > WRITE ? c.further.length : entry.progress || 0;
            for (const row of c.further.slice(0, read)) lines.push(row.speech);
          }
        }
        if (!between(r, entry)) lines.push(p.write);
      }
      if (entry.step >= SEND && r.closings) lines.push(...r.closings);
      if (entry.step >= DONE) lines.push(p.reply);
      if (entry.step >= RECALL) lines.push(r.echo.speech);
      if (entry.step === CLOSED) for (const v of r.paths) lines.push(v.answer, v.write, v.reply);
    }
    const found = lines.find((l) => [l.ar, l.tr, l.en].some((v) => indexKey(v).includes(key)));
    if (found) return { matches: true, found };
  }
  return { matches: [jobs[r.job].title, r.world, r.family].some((v) => indexKey(v).includes(key)) };
}
