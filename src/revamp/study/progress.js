import { createEmptyCard, fsrs, generatorParameters, Rating } from 'ts-fsrs';
import { modes } from './starting.js';
import { cards, byId, rows, voiced, hash } from './shelf.js';
const schedule = fsrs(generatorParameters({ enable_fuzz: false }));
const storageKey = 'gogo-revamp:learning-v1';
const number = (n) => Number.isSafeInteger(n) && n >= 0;
const modeId = (key) => modes.find((k) => key[0] === k[0]);
export const taskKey = (mode, card) => mode[0] + card.uid;
export const blank = () => ({
  rev: 1,
  seen: {},
  samples: {},
  matched: [],
  stars: [],
  results: {},
  attempt: null,
  waiting: {},
  last: null,
  batch: 0,
});
export function loadStudy(storage) {
  const s = blank();
  try {
    const saved = JSON.parse((storage || globalThis.localStorage).getItem(storageKey));
    if (!saved || saved.rev !== 1) return s;
    const validKey = (k) => !!modeId(k) && cards.has(k.slice(1));
    for (const [k, v] of Object.entries(saved.seen || {}))
      if (validKey(k) && Array.isArray(v) && v.length >= 5 && v.every(number)) s.seen[k] = v;
    for (const [k, v] of Object.entries(saved.samples || {}))
      if (validKey(k) && Array.isArray(v) && v.length === 3 && v.every(number)) s.samples[k] = v;
    const previous = Array.isArray(saved.matched) ? saved.matched : [];
    s.matched = Array.from(
      new Set([
        ...previous.filter(
          (k) => typeof k === 'string' && s.seen[k] && validKey(k) && modeId(k) !== 'speak'
        ),
        ...Object.keys(s.seen).filter(
          (k) => modeId(k) !== 'speak' && (s.seen[k][0] === 2 || s.seen[k][1] === 2)
        ),
      ])
    );
    if (Array.isArray(saved.stars)) s.stars = saved.stars.filter((k) => cards.has(k));
    if (number(saved.batch)) s.batch = saved.batch;
    if (
      saved.last &&
      byId.has(saved.last.book) &&
      modes.includes(saved.last.mode) &&
      number(saved.last.index)
    )
      s.last = saved.last;
    for (const m of modes)
      if (Array.isArray(saved.results?.[m]))
        s.results[m] = saved.results[m]
          .filter(
            (r) =>
              number(r?.when) &&
              number(r?.independent) &&
              number(r?.supported) &&
              number(r?.missed) &&
              number(r?.rounds)
          )
          .slice(0, 10);
    const valid = (a) =>
      Boolean(
        a &&
        modes.includes(a.mode) &&
        Array.isArray(a.history) &&
        a.history.length < 10 &&
        number(a.seed) &&
        number(a.level) &&
        a.level <= 3 &&
        a.history.every(
          (h) => cards.has(h?.uid) && [0, 1, 2, 3].includes(h.mark) && number(h.level)
        )
      );
    if (valid(saved.attempt)) s.attempt = saved.attempt;
    for (const k of modes) {
      const a = saved.waiting?.[k];
      if (valid(a) && a.mode === k && s.attempt?.mode !== k) s.waiting[k] = a;
    }
  } catch {
    /* A private session still has a desk. */
  }
  return s;
}
export function saveStudy(s, storage) {
  try {
    (storage || globalThis.localStorage).setItem(storageKey, JSON.stringify(s));
    return true;
  } catch {
    return false;
  }
}

// Compact form of the same scheduler as the opening. Keep first evidence and last outcome separate.
// 0 needs work, 1 used help, 2 independent match, 3 speaking self-report only.
const day = 86400000;
function packed(card) {
  return [
    Math.round(card.stability * 1e6),
    Math.round(card.difficulty * 1e6),
    card.elapsed_days,
    card.scheduled_days,
    card.reps,
    card.lapses,
    card.state,
    card.learning_steps || 0,
  ];
}
function unpacked(v) {
  if (!v || v.length < 13) return null;
  const [
    ,
    ,
    due,
    ,
    last,
    st,
    diff,
    elapsed_days,
    scheduled_days,
    reps,
    lapses,
    state,
    learning_steps,
  ] = v;
  return {
    due: new Date(due),
    stability: st / 1e6,
    difficulty: diff / 1e6,
    elapsed_days,
    scheduled_days,
    reps,
    lapses,
    state,
    learning_steps,
    last_review: new Date(last),
  };
}
export function record(s, mode, card, mark, sample, now = Date.now()) {
  if (
    !modes.includes(mode) ||
    !cards.has(card?.uid) ||
    ![0, 1, 2, 3].includes(mark) ||
    !number(now) ||
    (mode === 'listen' && !card.voice) ||
    (mode === 'speak' && mark === 2)
  )
    return s;
  const key = taskKey(mode, card);
  const prior = s.seen[key];
  const next = { ...s, batch: s.batch + 1 };
  if (
    !prior &&
    !Object.hasOwn(s.samples, key) &&
    Array.isArray(sample) &&
    sample.length === 3 &&
    sample.every(number)
  ) {
    next.samples = { ...s.samples, [key]: sample };
  }
  // Turning straight back to the page never adds recall or changes the next review.
  if (prior && prior[2] > now) return next;
  if (mark === 2 && !s.matched.includes(key)) next.matched = [...s.matched, key];
  let due = now + day,
    memory = [];
  if (mark === 0 || mark === 2) {
    const old = unpacked(prior) || createEmptyCard(new Date(now));
    const item = schedule.repeat(old, new Date(now))[mark === 2 ? Rating.Good : Rating.Again].card;
    due = new Date(item.due).getTime();
    memory = packed(item);
  } else if (mark === 1) due = now + 45000;
  next.seen = {
    ...s.seen,
    [key]: [prior?.[0] ?? mark, mark, due, (prior?.[3] || 0) + 1, now, ...memory],
  };
  return next;
}
export function accounting(s) {
  const totals = { reading: 0, listening: 0, writing: 0, all: 0 };
  for (const [k, stamp] of Object.entries(s.samples)) {
    if (!Object.hasOwn(s.seen, k)) continue;
    totals.reading += stamp[0];
    totals.listening += stamp[1];
    totals.writing += stamp[2];
  }
  totals.all = totals.reading + totals.listening + totals.writing;
  return totals;
}
export function dueList(s, now = Date.now()) {
  return Object.entries(s.seen)
    .filter(([k, v]) => v[2] <= now && (modeId(k) !== 'listen' || cards.get(k.slice(1))?.voice))
    .sort((a, b) => a[1][2] - b[1][2])
    .map(([k]) => ({ mode: modeId(k), card: cards.get(k.slice(1)) }));
}
export function bookmark(s, card) {
  const uid = card.uid;
  return {
    ...s,
    stars: s.stars.includes(uid) ? s.stars.filter((k) => k !== uid) : [uid, ...s.stars],
  };
}

// Foreground input only. Each interval has one owner. Never use time while a menu is open.
// A single play of the model, one deliberate reading hold and connected typing are eligible.
export function meter(clock = () => performance.now()) {
  const totals = [0, 0, 0];
  let time = clock(),
    reading = false,
    readUntil = 0,
    heard = false,
    audio = false,
    lastKey = null,
    closed = false;
  function settle() {
    const now = clock();
    if (!closed) {
      const delta = Math.max(0, now - time);
      if (audio) totals[1] += delta;
      else if (reading) totals[0] += Math.max(0, Math.min(readUntil, now) - time);
    }
    time = now;
    return now;
  }
  function pause() {
    settle();
    reading = false;
    audio = false;
    lastKey = null;
  }
  return {
    read(on) {
      const now = settle();
      lastKey = null;
      if (on && !readUntil) readUntil = now + 3500;
      reading = on && now < readUntil;
    },
    audio(on) {
      settle();
      lastKey = null;
      audio = on && (!heard || audio);
      if (on) heard = true;
    },
    key() {
      const now = settle();
      if (
        !audio &&
        !reading &&
        lastKey != null &&
        now >= lastKey &&
        now - lastKey <= 1900 &&
        !closed
      )
        totals[2] += now - lastKey;
      lastKey = !audio && !reading ? now : null;
    },
    pause,
    finish() {
      pause();
      closed = true;
      return totals.map(Math.round);
    },
  };
}
export const levelFor = (c) => (c.kind === 'word' ? 0 : c.length <= 3 ? 1 : c.length <= 7 ? 2 : 3);
export function chooseSitting(s, a) {
  const waiting = { ...s.waiting };
  if (s.attempt && s.attempt.mode !== a.mode) waiting[s.attempt.mode] = s.attempt;
  delete waiting[a.mode];
  return { ...s, attempt: a, waiting };
}
export function newSitting(mode, seed = Date.now()) {
  return { mode, level: 0, seed, history: [] };
}
export function sittingCard(a) {
  if (!a) return null;
  const all = a.mode === 'listen' ? voiced : rows;
  const choices = all.filter(
    (c) => levelFor(c) === a.level && !a.history.some((h) => h.uid === c.uid)
  );
  const prior = cards.get(a.history.at(-1)?.uid);
  const fresh = choices.filter((c) => c.book !== prior?.book);
  const pile = fresh.length ? fresh : choices;
  return pile[hash(a.seed + ':' + a.history.length) % pile.length] || null;
}
export function advanceSitting(s, card, mark, now = Date.now()) {
  const a = s.attempt;
  if (!a || sittingCard(a)?.uid !== card.uid) return s;
  const history = [...a.history, { uid: card.uid, mark, level: a.level }];
  const misses = history.slice(-2).filter((x) => x.mark === 0).length;
  const wrap = history.length >= 3 && history.slice(-3, -1).every((x) => x.mark === 0);
  if (history.length === 10 || wrap) {
    const independent = history.filter((x) => x.mark === 2);
    const note = {
      when: now,
      rounds: history.length,
      independent: independent.length,
      supported: history.filter((x) => x.mark === 1).length,
      missed: history.filter((x) => x.mark === 0).length,
      topics: new Set(independent.map((x) => cards.get(x.uid).book)).size,
      longest: Math.max(0, ...independent.map((x) => cards.get(x.uid).length)),
    };
    return {
      ...s,
      attempt: null,
      results: { ...s.results, [a.mode]: [note, ...(s.results[a.mode] || [])].slice(0, 10) },
    };
  }
  const level =
    misses === 2 ? 0 : Math.max(0, Math.min(3, a.level + (mark === 0 ? -1 : mark === 1 ? 0 : 1)));
  return { ...s, attempt: { ...a, history, level } };
}
