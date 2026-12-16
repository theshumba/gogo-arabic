import { wordForStory } from './souvenirs.js';
// A bench shift has its own saved card and receipt. Movement is local to
// a room. Only decisions that change an order touch the passport.
import { jobs } from './occupations.js';
import { chapter } from './catalogue.js';
import { prior, lessons } from './lessons.js';
import { badges, limits, referral } from './skills.js';
import { blankJob } from './fieldwork.js';
import { validCount } from './practice.js';
import { board, evaluate } from './boards.js';
import { capstone, invited, dayWork } from './careerMastery.js';
const fresh = () => ({
  complete: 0,
  shifts: 0,
  xp: 0,
  stamps: Array(10).fill(0),
  week: Array(7).fill(0),
  visits: 0,
  lastDay: -1,
  medal: 0,
  attempts: 0,
  team: 0,
  run: null,
  last: null,
});
export const modes = ['chapter', 'trial', 'daily', 'practice'];
const campaign = [[0], [1, 2], [3, 4]];
const current = (pilot, spec) => pilot?.workshops?.[spec] || fresh();
const authorised = (record, mode, choice) => {
  if (mode === 'chapter') return record.complete < 3;
  if (mode === 'daily') return record.complete >= 1;
  if (mode === 'trial') return record.complete === 3;
  return mode === 'practice' && validCount(choice) && choice < 10 && record.stamps[choice] > 0;
};
export function clips(record, mode, choice) {
  if (mode === 'chapter') return campaign[record.complete];
  if (mode === 'trial') return [5, 6, 7];
  if (mode === 'daily') return [8, 9];
  return [choice];
}
export const mastered = (r) => r.medal >= 2 || r.attempts >= 3;
const count = (v, limit) => validCount(v) && v <= limit;
const dayOk = (v) => count(v, 1000000000);
const masterCards = (day) => day % 7;
const tradeId = (career, spec) => career * 3 + spec;
const plain = (o) => o && typeof o === 'object' && !Array.isArray(o);
const blankBoard = () => ({ actions: [], hints: 0, toolAt: -1, assisted: false, advice: false });
function plan(record, run) {
  const tickets = clips(record, run.mode, run.choice);
  return [
    { kind: 'stock', station: 1, word: 0 },
    { kind: 'bench', station: 2, n: 0, card: tickets[0] },
    { kind: 'handover', station: 3, word: 1, partner: true },
    ...(tickets.length > 1
      ? [{ kind: 'bench', station: 3, n: 1, card: tickets[1], partner: true }]
      : []),
    ...(tickets.length > 2 ? [{ kind: 'bench', station: 4, n: 2, card: tickets[2] }] : []),
    { kind: 'inspect', station: 4, word: 2 },
    { kind: 'send', station: 5 },
  ];
}
const idFrom = (job, spec) => tradeId(job.index, spec);
function gearData(job, spec, run, index) {
  const id = idFrom(job, spec),
    kind = lessons(id)[index].kind;
  const seed = id * 277 + run.day * 19 + index * 7 + run.attempt * 352 + run.partner;
  const depth =
    run.mode === 'trial'
      ? 6
      : run.mode === 'daily'
        ? 3 + (run.day % 4)
        : run.mode === 'practice'
          ? 4
          : 2 + Math.floor(index / 2);
  return board(kind, seed, depth);
}
function parseRun(job, spec, record, r) {
  if (
    !plain(r) ||
    !authorised(record, r.mode, r.choice) ||
    !dayOk(r.day) ||
    !count(r.partner, jobs.length - 1) ||
    r.partner === job.index ||
    r.attempt !== record.shifts ||
    !count(r.misses, 999) ||
    typeof r.duo !== 'boolean' ||
    !Array.isArray(r.boards)
  )
    return null;
  const pieces = plan(record, r);
  if (
    !count(r.step, pieces.length - 1) ||
    r.boards.length !== pieces.filter((x) => x.kind === 'bench').length
  )
    return null;
  const boards = [];
  for (const [i, p] of pieces.entries()) {
    if (p.kind !== 'bench') continue;
    const a = r.boards[p.n];
    if (
      !plain(a) ||
      !Array.isArray(a.actions) ||
      a.actions.length > 180 ||
      !count(a.hints, 999) ||
      !(a.toolAt === -1 || count(a.toolAt, a.actions.length - 1)) ||
      a.actions.some((n) => !count(n, 5)) ||
      (i > r.step && (a.actions.length || a.hints || a.assisted))
    )
      return null;
    const config = gearData(job, spec, r, p.card);
    const result = evaluate(config, a.actions);
    if (!result || result.done !== i < r.step) return null;
    boards.push({
      actions: a.actions,
      hints: a.hints,
      toolAt: a.toolAt,
      assisted: a.assisted === true,
      advice: a.hints > 0 && a.advice === true,
    });
  }
  return {
    chapter: record.complete,
    mode: r.mode,
    choice: r.mode === 'practice' ? r.choice : 0,
    day: r.day,
    partner: r.partner,
    duo: r.duo,
    attempt: r.attempt,
    step: r.step,
    misses: r.misses,
    kit: r.kit === true,
    tea: r.tea === true,
    boards,
  };
}
function parseReceipt(receipt) {
  if (
    !plain(receipt) ||
    !modes.includes(receipt.mode) ||
    !count(receipt.partner, jobs.length - 1) ||
    !count(receipt.choice, 9) ||
    !['score', 'tokens', 'xp', 'local', 'help', 'gift', 'n', 'moves', 'errors', 'day'].every((k) =>
      validCount(receipt[k])
    ) ||
    !count(receipt.score, 3) ||
    receipt.score === 0 ||
    !count(receipt.n, 3)
  )
    return null;
  return {
    mode: receipt.mode,
    choice: receipt.choice,
    score: receipt.score,
    day: receipt.day,
    partner: receipt.partner,
    n: receipt.n,
    tokens: receipt.tokens,
    xp: receipt.xp,
    local: receipt.local,
    help: receipt.help,
    gift: receipt.gift,
    moves: receipt.moves,
    errors: receipt.errors,
    newSeal: receipt.newSeal === true,
    fresh: receipt.fresh === true,
  };
}
export function restoreCases(data, career) {
  const out = {};
  for (let spec = 0; spec < 3; spec++) {
    const a = data?.[spec];
    const marks = (m, n) => Array.isArray(m) && m.length === n && m.every((i) => count(i, 3));
    if (
      !plain(a) ||
      !count(a.complete, 3) ||
      !marks(a.stamps, 10) ||
      !marks(a.week, 7) ||
      !['shifts', 'attempts', 'xp', 'team', 'visits'].every((k) => validCount(a[k])) ||
      !(a.lastDay === -1 || dayOk(a.lastDay)) ||
      !count(a.medal, 3)
    )
      continue;
    const record = {
      complete: a.complete,
      shifts: a.shifts,
      xp: a.xp,
      stamps: a.stamps,
      week: a.week,
      visits: a.visits,
      lastDay: a.lastDay,
      medal: a.medal,
      attempts: a.attempts,
      team: a.team,
    };
    out[spec] = {
      ...record,
      run: parseRun(jobs[career], spec, record, a.run),
      last: parseReceipt(a.last),
    };
  }
  return out;
}
function shuffled(a, seed) {
  const copy = a.slice();
  for (let i = a.length - 1; i > 0; i--) {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    const j = (seed >>> 10) % (i + 1);
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}
// Words are edition words in the existing professional sets. The
// inspection asks for a pair on the dispatch sheet, in a stated order.
export function signs(job, spec, run) {
  const other = jobs[run.partner];
  const n = run.attempt + spec * 2 + run.day;
  const lead =
    run.mode === 'chapter' ? wordForStory(job, spec, run.chapter) : job.words[n % job.words.length];
  const term = other.words.filter((w) => w !== lead);
  const reply = term[(n + job.index) % term.length];
  const pick = (v, target, s) =>
    shuffled(
      [
        target,
        ...shuffled(
          v.filter((w) => w !== target),
          s
        ).slice(0, 3),
      ],
      s + 421
    );
  const pair = (n + run.partner) % 2 ? [lead, reply] : [reply, lead];
  const distinct = shuffled(
    Array.from(new Set([...other.words, ...job.words])).filter((w) => !pair.includes(w)),
    n
  );
  const pairs = shuffled(
    [pair, [pair[1], pair[0]], [pair[0], distinct[0]], [distinct[1], pair[1]]],
    n * 111
  );
  return [
    { answer: lead, choices: pick(job.words, lead, n + 778) },
    { answer: reply, choices: pick(other.words, reply, n + 72) },
    { answer: pair.join('/'), choices: pairs.map((row) => row.join('/')) },
  ];
}

export function availablePartners(state, job) {
  return jobs.filter(
    (j) => j.index !== job.index && (j.index === job.partnerId || referral(state.books[j.index]))
  );
}
function add(p, k, v) {
  p[k] = (p[k] ?? 0) + v;
}
function benefits(state, b, job, r, run) {
  const partner = jobs[run.partner],
    joined = referral(state.books[run.partner]);
  const known = prior(b, b.focus);
  const out = mastered(r) ? { ...capstone(idFrom(job, b.focus)).benefit } : {};
  if (r.xp >= 8) add(out, 'battery', 1);
  if (r.xp >= 20) add(out, 'teach', 1);
  if (r.xp >= 40) add(out, 'clues', 1);
  if (r.xp >= 75) add(out, 'card', 1);
  if (run.mode === 'daily')
    for (const [k, v] of Object.entries(dayWork[masterCards(run.day)][2])) add(out, k, v);
  if (joined) {
    const [key, value] = invited[partner.district];
    add(out, key, value);
    if (job.partnerId === partner.index) add(out, 'margin', 1);
  }
  return { known, bonus: out, joined };
}
function assessment(state, book, job, r, run, pieces, info) {
  const { known, bonus: b, joined } = benefits(state, book, job, r, run);
  let cash = 0,
    tools = 0,
    lost = 0,
    used = 0;
  const desks = pieces
    .filter((p) => p.kind === 'bench')
    .map((p) => {
      const card = gearData(job, book.focus, run, p.card),
        log = run.boards[p.n];
      const playing = evaluate(card, log.actions);
      const usedTool = log.toolAt !== -1;
      if (usedTool) tools++;
      const freeTool = known.has(30 + p.card) || (run.kit && p.n === 0);
      const cost = freeTool ? 0 : Math.max(0, 2 - (b.item || 0));
      const margin =
        Number(known.has(p.card)) * 2 +
        (b.margin || 0) +
        (p.partner ? b.concert || 0 : 0) +
        Number(usedTool && job.resource === 'Fuel') * 2 +
        Number(book.equipped === 1) +
        Number(!!p.partner && log.assisted) * 2;
      const allowance =
        Number(known.has(20 + p.card)) + (b.clues || 0) + (p.partner ? b.guide || 0 : 0);
      const limit = card.par + margin;
      used += log.actions.length;
      cash += Number(known.has(10 + p.card)) * 3;
      lost += Number(log.actions.length > limit || log.hints > allowance);
      return {
        card,
        log,
        playing,
        usedTool,
        cost,
        allowance,
        limit,
        lesson: lessons(idFrom(job, book.focus))[p.card],
      };
    });
  const free = (b.recall || 0) + Number(job.resource === 'Focus') * tools;
  const score = 3 - Number(run.misses > free) - Number(lost > 0);
  const freshDay = run.mode === 'daily' && run.day > r.lastDay;
  const clock = freshDay ? 5 : 0;
  const crown = Number(score === 3);
  const tokens =
    6 +
    cash +
    score * 2 +
    clock +
    Number(joined) * (2 + (b.supply || 0)) +
    Number(run.duo) * 2 +
    (b.fee || 0) +
    (b.perfect || 0) * crown +
    (run.tea ? b.tea || 0 : 0) +
    (job.resource === 'Heat' ? 2 : job.resource === 'Supplies' ? 1 : 0) * tools +
    Number(book.equipped === 2) * 2 * crown;
  const local =
    desks.length +
    score +
    (b.practice || 0) +
    (b.insight || 0) +
    Number(job.resource === 'Supplies') * tools +
    (freshDay ? 3 : 0);
  const gain =
    desks.length +
    score +
    (freshDay ? 2 : 0) +
    (b.crown || 0) * crown +
    (b.card || 0) * desks.length;
  const coach = state.books[run.partner] || blankJob();
  return {
    desks,
    bonus: b,
    joined,
    free,
    score,
    used,
    freshDay,
    tokens,
    local,
    xp: Math.max(0, Math.min(limits.points - book.earned, gain)),
    help: Math.max(0, Math.min(limits.points - coach.earned, 1 + Number(run.duo) + (b.teach || 0))),
    gift: 1 + Number(run.duo) + (b.share || 0),
    energy: (b.endurance || 0) + Number(job.resource === 'Stamina') * tools,
    power: Math.min(info.cap, info.power + 1 + (b.reset || 0)),
  };
}
export function service(state, b) {
  const job = jobs[state.career],
    spec = b.focus,
    r = current(b, spec),
    run = r.run;
  const story = chapter(job, spec);
  const info = badges(state, b, job, spec);
  const details = { job, spec, r, story, info, master: mastered(r) };
  if (!run) return details;
  const route = plan(r, run),
    step = route[run.step],
    grade = assessment(state, b, job, r, run, route, info);
  const other = jobs[run.partner];
  const label = step.word != null ? signs(job, spec, run)[step.word] : null;
  return { ...details, other, run, step, grade, route, label, desk: grade.desks[step.n] };
}
function filed(state, b, r, patch = {}, extra = {}) {
  const workshops = { ...b.workshops, [b.focus]: r };
  return {
    ...state,
    books: { ...state.books, ...extra, [state.career]: { ...b, ...patch, workshops } },
  };
}
function finish(state, b, d) {
  const { r, run, other, grade: g, master } = d;
  const { score, tokens, local, xp, gift, help } = g;
  const complete = r.complete + Number(run.mode === 'chapter');
  const stamps = r.stamps.slice(),
    week = r.week.slice();
  for (const p of d.route) if (p.kind === 'bench') stamps[p.card] = Math.max(stamps[p.card], score);
  if (run.mode === 'daily')
    week[masterCards(run.day)] = Math.max(week[masterCards(run.day)], score);
  const next = {
    complete,
    shifts: r.shifts + 1,
    team: r.team + Number(run.duo),
    xp: r.xp + local,
    stamps,
    week,
    visits: r.visits + Number(g.freshDay),
    lastDay: g.freshDay ? run.day : r.lastDay,
    medal: run.mode === 'trial' ? Math.max(score, r.medal) : r.medal,
    attempts: r.attempts + Number(run.mode === 'trial'),
    run: null,
  };
  next.last = {
    mode: run.mode,
    n: complete,
    choice: run.choice,
    day: run.day,
    partner: other.index,
    score,
    tokens,
    xp,
    local,
    help,
    gift,
    moves: g.used,
    errors: run.misses,
    newSeal: !master && mastered(next),
    fresh: g.freshDay,
  };
  const coach = state.books[other.index] || blankJob();
  const updated = {
    ...coach,
    tokens: coach.tokens + gift,
    earned: coach.earned + help,
    power: Math.min(
      badges(state, coach, other, coach.focus).cap,
      coach.power + (g.bonus.refill || 0)
    ),
    spent: Math.max(0, coach.spent - (g.bonus.relief || 0)),
  };
  const hung =
    run.mode === 'chapter' && complete === 3 && (state.shelf?.length || 0) < 3
      ? { ...state, shelf: [...(state.shelf || []), d.story.id] }
      : state;
  return filed(
    hung,
    b,
    next,
    {
      spent: Math.max(0, b.spent - g.energy),
      power: g.power,
      tokens: b.tokens + tokens,
      earned: b.earned + xp,
    },
    { [other.index]: updated }
  );
}
export function shift(state, b, stats, action) {
  if (!plain(action)) return state;
  const { type, arg } = action,
    d = service(state, b);
  const { r, job, run, desk, label, step, grade, info } = d;
  if (
    type === 'start' &&
    !run &&
    stats.energy >= 1 &&
    authorised(r, arg?.mode, arg?.choice) &&
    dayOk(arg.day) &&
    availablePartners(state, job).some((j) => j.index === arg.partner)
  ) {
    const mode = arg.mode,
      choice = mode === 'practice' ? arg.choice : 0;
    const next = {
      chapter: r.complete,
      mode,
      choice,
      duo: arg.duo === true,
      day: arg.day,
      partner: arg.partner,
      attempt: r.shifts,
      step: 0,
      misses: 0,
      kit: false,
      tea: false,
      boards: clips(r, mode, choice).map(blankBoard),
    };
    return filed(state, b, { ...r, run: next, last: null }, { spent: b.spent + 1 });
  }
  if (type === 'close' && !run && r.last) return filed(state, b, { ...r, last: null });
  if (!run) return state;
  if (type === 'cancel') return filed(state, b, { ...r, run: null });
  const progress = (changes = {}, power = info.power) =>
    filed(state, b, { ...r, run: { ...run, ...changes } }, { power: Math.min(info.cap, power) });
  if (type === 'kit' && !run.kit && r.complete && run.step <= 1 && run.boards[0].toolAt < 0)
    return progress({ kit: true });
  if (type === 'tea' && !run.tea) return progress({ tea: true }, info.power + 2);
  if (type === 'dispatch' && step.kind === 'send') return finish(state, b, d);
  if (type === 'word' && label?.choices.includes(arg)) {
    if (arg !== label.answer) return progress({ misses: Math.min(999, run.misses + 1) });
    const gain =
      step.word === 0
        ? 1 + (grade.bonus.battery || 0)
        : step.word === 1
          ? Number(grade.joined) + (grade.bonus.pass || 0)
          : 0;
    return progress({ step: run.step + 1 }, info.power + gain);
  }
  if (!desk) return state;
  const { card, playing, log, usedTool, cost } = desk;
  const patch = (changes, power) => {
    const row = { ...log, advice: changes.actions ? false : log.advice, ...changes };
    const done = evaluate(card, row.actions).done;
    return progress(
      { step: run.step + Number(done), boards: run.boards.map((x, i) => (step.n === i ? row : x)) },
      power
    );
  };
  if (type === 'hint' && !log.advice && log.hints < 999)
    return patch({ hints: log.hints + 1, advice: true });
  if (type === 'undo' && log.actions.length > log.toolAt + 1)
    return patch({ actions: log.actions.slice(0, -1) });
  if (type === 'reset' && log.actions.length) return patch({ actions: [], toolAt: -1 });
  if (type === 'assist' && step.partner && !log.assisted && grade.joined)
    return patch({ assisted: true });
  if (type === 'use' && !usedTool && info.power >= cost) {
    const actions = log.actions.slice();
    const length = 1 + Number(job.resource === 'Charge') + (grade.bonus.leverage || 0);
    for (let k = 0; k < length && actions.length < 180; k++) {
      const { done, hint } = evaluate(card, actions);
      if (done) break;
      actions.push(hint);
    }
    if (actions.length !== log.actions.length)
      return patch({ actions, toolAt: log.actions.length }, info.power - cost);
  }
  if (type === 'move' && log.actions.length < 180 && playing.available.includes(arg))
    return patch({ actions: [...log.actions, arg] });
  return state;
}
