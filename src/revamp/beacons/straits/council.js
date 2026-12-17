import { departure, current, trip, resultOf, signedWatch } from '../watch/service.js';
import { seasons } from './mandates.js';
import { signed, signLetter } from './letters.js';
import { clubs, districts } from './coast.js';
import { athletes, autofill } from '../athletes.js';
import { startRun, peaceful } from './contest.js';
import { leg, settleCup } from './cup.js';

export const weeks = 12;
export const projects = [
  ['Provision store', 'The crew regains two stamina on reaching a numbered post.'],
  ['Weather shelter', 'Ignore the first three slow patches for each crew member.'],
  [
    'Landing lights',
    'Begin with a three-beat sprint. A complete set protects the district for two weeks.',
  ],
];
export const xpranks = [0, 4, 12, 24];
export const rankNames = ['Volunteer', 'Courier', 'Helmsman', 'Pathfinder'];
export function rank(s, id) {
  return xpranks.reduce((n, r) => n + Number((s.xp[id] || 0) >= r), -1);
}
export const gestures = ['Thank the other crew', 'Share the route notes', 'Return the spare kit'];
export const awards = [
  'Leave tools for the neighbours',
  'Ask for a travel pass',
  'Sign a district truce',
];
export const bounty = (s, id) => (s.news === id ? 4 : 2) + Number(signed(s.local, 5));
const home = (c) => clubs[c][3];
const makeAreas = () =>
  districts.map((d) => {
    const owner = clubs.findIndex((c) => c[3] === d.id);
    return {
      owner,
      strength: owner === -1 ? 0 : 2,
      level: 0,
      improvements: [],
      peace: 0,
      rescues: 0,
      relay: 0,
      repairs: 0,
      visits: 0,
      last: null,
    };
  });
export function register(leader = 0, size = 3) {
  return {
    version: 1,
    seals: 0,
    lastGrant: -1,
    clubJoined: false,
    club: 0,
    contest: false,
    season: 0,
    week: 0,
    selected: 6,
    news: 6,
    areas: makeAreas(),
    favour: 1,
    boards: 0,
    travel: 0,
    debt: null,
    size: size === 5 ? 5 : 3,
    picks: autofill('large', [leader], [], 0).slice(0, 5),
    rating: 0,
    speed: 1,
    cups: 0,
    cup: null,
    xp: {},
    history: [],
    record: [],
    wins: 0,
    calls: 0,
    best: [0, 0, 0],
    ribbons: [],
    local: Array(18).fill(-1),
    active: null,
    message: '',
    clock: 0,
  };
}
export function join(s, club, contest) {
  if (s.clubJoined || !Number.isInteger(club) || !clubs[club]) return s;
  return {
    ...s,
    clubJoined: true,
    club,
    contest: !!contest,
    selected: home(club),
    news: home(club),
  };
}
export function selectCaptain(s, seat, id) {
  if (
    s.active ||
    !Number.isInteger(id) ||
    !athletes[id] ||
    !Number.isInteger(seat) ||
    s.picks[seat] == null
  )
    return s;
  const picks = [...s.picks],
    other = picks.indexOf(id);
  if (other >= 0) picks[other] = picks[seat];
  picks[seat] = id;
  return { ...s, picks };
}
export function table(s) {
  return clubs
    .map(([name], club) => {
      const owned = districts.filter((d) => s.areas[d.id].owner === club);
      const links = owned.reduce(
        (n, d) => n + d.links.filter((i) => i > d.id && s.areas[i].owner === club).length,
        0
      );
      const works = owned.reduce((n, d) => n + s.areas[d.id].level, 0);
      return {
        club,
        name,
        count: owned.length,
        links,
        works,
        points: owned.length * 3 + links + works,
      };
    })
    .sort((a, b) => b.points - a.points || a.club - b.club);
}
export function reachable(s, district, club = s.club) {
  return (
    district === home(club) ||
    s.areas[district].owner === club ||
    districts[district].links.some((n) => n === home(club) || s.areas[n].owner === club)
  );
}
function heat(s, district, club) {
  const d = districts[district],
    a = s.areas[district];
  const connected = d.links.filter((n) => s.areas[n].owner === club).length;
  const aim = [
    Number(d.region === 1) * 4,
    Number(d.region === 2) * 4,
    Number(d.region === 0) * 4,
    connected * 2,
  ][club];
  return (
    connected * 2 +
    Number(seasons[s.season % 4][2] === d.region) * 2 +
    aim +
    Number(a.owner === -1) * 3 -
    a.strength +
    ((district * 17 + s.week * 7 + club) % 5)
  );
}
export function prediction(s) {
  if (!s.contest || s.week >= weeks) return null;
  const club = (s.club + 1 + ((s.week + s.season) % 3)) % 4;
  const choices = districts
    .map((d) => d.id)
    .filter((n) => s.areas[n].owner !== club && reachable(s, n, club) && !s.areas[n].peace);
  if (!choices.length) return null;
  const district = choices.sort((i, j) => heat(s, j, club) - heat(s, i, club))[0];
  return { club, district };
}
const nearby = (s, district) => (s.club + 1 + ((s.week + district) % 3)) % 4;
export function invitation(s, district) {
  const a = s.areas[district],
    other = prediction(s);
  if (a.owner >= 0 && a.owner !== s.club) return a.owner;
  if (other?.district === district) return other.club;
  return nearby(s, district);
}
export function request(s, mode, project = 0) {
  const bracket = mode === 'cup',
    next = bracket ? leg(s) : null;
  if (!s.clubJoined) return 'Choose your club first.';
  if (s.active || current(s)) return 'Finish your current run.';
  if (bracket && !next) return 'Sign up for the cup first.';
  if (s.week >= weeks && !bracket && mode !== 'redress') return 'Open the next season first.';
  if (!['works', 'redress', 'aid', 'race', 'relay', 'cup'].includes(mode)) return 'Choose a run.';
  const a = s.areas[s.selected];
  if (mode === 'redress' && s.debt !== s.selected) return 'No repair is due here.';
  if (!peaceful(mode)) {
    if (!s.contest) return 'Choose district competition at the council to join a fixture.';
    if (s.debt !== null) return 'Restore the lane at ' + districts[s.debt].name + ' first.';
    if (!bracket && a.peace) return 'This district is keeping a truce.';
    if (mode === 'relay' && !reachable(s, s.selected) && !s.travel)
      return 'Connect a neighbouring district or earn a travel pass.';
  }
  if (mode === 'works') {
    if (s.boards < 2) return 'Recover packs to earn two boards.';
    if (!projects[project] || a.improvements.includes(project)) return 'Already built here.';
  }
  return '';
}
export function launch(s, mode, project = 0) {
  if (request(s, mode, project)) return s;
  const bracket = mode === 'cup',
    stage = bracket ? leg(s) : null,
    district = stage?.district ?? s.selected;
  const a = s.areas[district],
    travelling = mode === 'relay' && !reachable(s, district);
  const g = startRun({
    district,
    mode: bracket ? 'relay' : mode,
    size: s.size,
    picks: s.picks,
    seed: (s.season + 1) * 97 + s.week * 41 + district * 11 + s.club,
    week: s.week,
    season: s.season,
    rival: stage?.rival ?? invitation(s, district),
    club: s.club,
    rating: stage ? Math.min(2, stage.round + s.rating) : s.rating,
    level: a.level,
    bonus: peaceful(mode) ? a.level * 3 : 0,
    bracket,
  });
  // Facilities are community resources even after a flag changes. Cup rounds
  // use the standard club kit so that the same venue is fair to both sides.
  g.services = bracket ? [] : [...a.improvements];
  g.project = mode === 'works' ? project : null;
  g.pass = travelling;
  g.clean = s.debt === null;
  g.posted = s.local[district] >= 0;
  g.reading = !bracket && signed(s.local, 2);
  for (const q of g.crew) {
    if (q.side) continue;
    if (g.services.includes(2)) q.surge = 3;
    q.shelter += g.services.includes(1) ? 3 : 0;
    if (!bracket) {
      const grade = rank(s, q.id);
      q.surge += grade === 3 ? 2 : 0;
      q.shelter += Number(grade >= 1);
      q.rig = grade >= 2 ? 2 : 0;
      const region = districts[district].region;
      if (signed(s.local, 1)) q.shelter++;
      if (region === 0 && signed(s.local, 3)) q.surge += 2;
      if ((region === 1 && signed(s.local, 0)) || (region === 2 && signed(s.local, 4)))
        q.rig = Math.max(3, q.rig);
    }
  }
  return { ...s, selected: district, message: '', active: g };
}
function block(a, amount, by) {
  if (a.owner === by) {
    a.strength = Math.min(2 + a.level, a.strength + amount);
    return;
  }
  if (a.strength > amount) {
    a.strength -= amount;
    return;
  }
  a.owner = by;
  a.strength = 1 + a.level;
}
export function pact(s) {
  if (s.favour < 1 || s.areas[s.selected].peace || s.active || s.week >= weeks || !s.contest)
    return s;
  const areas = s.areas.map((a, i) => (i === s.selected ? { ...a, peace: 3 } : a));
  return {
    ...s,
    areas,
    favour: s.favour - 1,
    message: 'No club can contest ' + districts[s.selected].name + ' for three weeks.',
  };
}
export function replaceBoards(s) {
  if (s.debt === null || s.boards < 2 || s.active) return s;
  const areas = s.areas.map((a, i) =>
    i === s.debt ? { ...a, peace: Math.max(2, a.peace), repairs: a.repairs + 1 } : a
  );
  return {
    ...s,
    debt: null,
    areas,
    boards: s.boards - 2,
    message: 'The lane is open. Two weeks of quiet for ' + districts[s.debt].name + '.',
  };
}
function describe(a) {
  return a.owner < 0 ? 'open' : clubs[a.owner][0] + ' · ' + a.strength + ' hold';
}
function advanceWeek(s, game, log, held = []) {
  const rival = prediction(s);
  if (rival) {
    const a = s.areas[rival.district],
      name = districts[rival.district].name,
      club = clubs[rival.club][0];
    if (game.district === rival.district || held.includes(rival.district)) {
      log.push(club + ' left ' + name + ' to your crew this week.');
    } else {
      block(a, 1, rival.club);
      log.push(club + ' ran a local fixture at ' + name + '. Now ' + describe(a) + '.');
    }
  }
  for (const a of s.areas) a.peace = Math.max(0, a.peace - 1);
  s.week++;
  s.news = (s.week * 7 + s.season * 5 + home(s.club)) % 18;
}
// Settle once when the result is signed. A paused race, aborted preview or
// reloaded final score cannot silently advance the calendar or duplicate pay.
export function fileResult(state, gesture = 0, award = 0) {
  const g = state.active;
  if (!g?.finished || !gestures[gesture] || !awards[award]) return state;
  const s = {
    ...state,
    areas: state.areas.map((a) => ({ ...a })),
    ribbons: [...state.ribbons],
    best: [...state.best],
    xp: { ...state.xp },
  };
  const a = s.areas[g.district],
    d = districts[g.district],
    won = g.winner === 0,
    log = [];
  s.active = null;
  const offer = bounty(s, g.district);
  if (!g.bracket && s.week < weeks) advanceWeek(s, g, log);
  if (g.shortcuts) {
    s.debt = g.district;
    log.push('The shortcut needs a repair bundle. Restore it before entering another fixture.');
  }
  if (g.pass) s.travel--;
  if (g.mode === 'works') s.boards -= 2;
  const credit = Number(g.tick > 0) + Number(won) + Number(g.accurate >= 2);
  for (const q of g.crew) if (!q.side) s.xp[q.id] = (s.xp[q.id] || 0) + credit;
  s.calls += g.accurate;
  s.wins += Number(won);
  a.visits++;
  if (won && g.mode === 'aid' && g.accurate >= 2 && !g.shortcuts && !s.ribbons.includes(d.id)) {
    s.ribbons.push(d.id);
    log.push('A route stamp for your journal at ' + d.name + '.');
  }
  if (g.accurate >= 2) {
    s.favour++;
    log.push('Two or more correct calls earned one favour.');
  }
  if (!g.shortcuts && won) {
    if (gesture === 0) s.favour++;
    if (gesture === 1) s.xp[g.crew[0].id]++;
    if (gesture === 2) s.boards++;
  }
  if (g.bracket) {
    const next = settleCup(s, g);
    Object.assign(s, next);
    if (s.cup.winner === s.club) log.push('Cup won. Four boards and two favours for your crew.');
    else
      log.push(
        s.cup.winner === null
          ? 'The next cup round is ready.'
          : 'The cup is complete. The next draw opens next season.'
      );
  } else if (won) {
    if (g.mode === 'aid') {
      a.rescues++;
      const amount = offer;
      s.boards += amount;
      log.push(d.name + ' paid the rescue bounty of ' + amount + ' boards.');
      if (!s.best[d.region] || s.best[d.region] > g.tick) s.best[d.region] = g.tick;
      if (award === 0) {
        s.boards++;
        log.push('A neighbour matched your gift with another board.');
      }
      if (award === 1) {
        s.travel++;
        log.push('The post issued a pass for one unconnected district relay.');
      }
      if (award === 2) {
        a.peace = 3;
        log.push('All clubs have agreed to a three-week truce here.');
      }
    }
    if (g.mode === 'works') {
      a.level++;
      a.improvements = [...a.improvements, g.project];
      if (a.owner >= 0) a.strength++;
      if (a.level === 3) a.peace = Math.max(2, a.peace);
      log.push(projects[g.project][0] + ' opened in ' + d.name + '.');
    }
    if (g.mode === 'redress') {
      a.repairs++;
      a.peace = Math.max(2, a.peace);
      s.debt = null;
      s.favour++;
      log.push('The lane is open again. One favour and two weeks of quiet.');
    }
    if (g.mode === 'relay' || g.mode === 'race') {
      if (g.mode === 'relay') a.relay++;
      if (g.mode === 'relay' || reachable(s, d.id)) block(a, g.mode === 'relay' ? 2 : 1, s.club);
      else {
        s.travel++;
        log.push('Away duel won. Earned a travel pass.');
      }
      log.push(d.name + ' is now ' + describe(a) + '.');
    }
  } else {
    if (g.mode === 'works') {
      s.boards += 2;
      log.push('The unused boards came back with you.');
    }
    if (!peaceful(g.mode) && g.winner === 1) {
      block(a, 1, g.rival);
      log.push(d.name + ' is now ' + describe(a) + '.');
    }
  }
  signLetter(s, g, log);
  const result = {
    district: g.district,
    mode: g.mode,
    season: g.season,
    week: g.week,
    bracket: g.bracket,
    winner: g.winner,
    points: g.points,
    tick: g.tick,
    leader: g.crew[0].id,
    rival: g.rival,
    gesture,
    clean: !g.shortcuts,
    accurate: g.accurate,
    log,
  };
  a.last = result;
  s.record = [result, ...s.record].slice(0, 24);
  s.message = log.join(' ') || 'Run entered in the log.';
  return s;
}
export function rollover(s, keep = -1) {
  if (s.week < weeks || s.active || current(s)) return s;
  const areas = makeAreas().map((fresh, i) => {
    const a = s.areas[i],
      carry = keep === i && a.owner === s.club && fresh.owner < 0;
    const owner = carry ? s.club : fresh.owner;
    return { ...a, owner, peace: 0, strength: owner < 0 ? 0 : 1 + a.level + Number(!carry) };
  });
  const chart = table(s);
  const entry = {
    season: s.season,
    position:
      1 + chart.filter((x) => x.points > chart.find((t) => t.club === s.club).points).length,
    compete: s.contest,
    points: chart.find((t) => t.club === s.club).points,
    cup: s.cup?.winner === s.club,
  };
  return {
    ...s,
    season: s.season + 1,
    travel: s.travel + (s.seals === 15 ? 2 : 0),
    areas,
    history: [entry, ...s.history].slice(0, 24),
    week: 0,
    news: home(s.club),
    selected: home(s.club),
    cup: null,
    message: 'The routes have reopened. Your crew experience and workshops carry over.',
  };
}
// An invitation concerns exactly one named district. Other crossings receive
// aid irrespective of the result. The club has to opt in at Council and again
// on the rescue board. Local truces stay intact and away races cost one pass.
export function watchInvite(s, id) {
  if (!s.contest) return 'District races are off. You can opt in at Council.';
  if (s.debt !== null) return 'Repair the lane at ' + districts[s.debt].name + ' before racing.';
  if (s.areas[id].peace) return 'A truce protects this district.';
  if (!reachable(s, id) && s.travel === 0) return 'Earn a pass to race away from home.';
  return '';
}
export function openWatch(s, col, id = -1) {
  if (!s.clubJoined || s.active || current(s) || s.week >= weeks) return s;
  if (id !== -1 && (!trip(col).includes(id) || watchInvite(s, id))) return s;
  return departure(s, col, id === -1 ? -1 : invitation(s, id), id);
}
export function fileWatch(state) {
  const entry = resultOf(state);
  if (!entry || state.week >= weeks || state.active) return state;
  const { col, opponent, district, won } = entry;
  if (opponent !== -1 && watchInvite(state, district)) return state;
  const ids = trip(col),
    first = !state.watch.records[col],
    away = district !== -1 && !reachable(state, district);
  const s = {
    ...state,
    areas: state.areas.map((a) => ({ ...a })),
    xp: { ...state.xp },
    selected: district === -1 ? col : district,
  };
  const log = [];
  const pay = ids.includes(s.news) ? 4 : 3;
  // No scheduled fixture can run on any of the three lanes in service.
  advanceWeek(s, { district }, log, ids);
  for (const i of ids) {
    const a = s.areas[i];
    a.rescues++;
    a.visits++;
    if (i !== district) a.peace = Math.max(1, a.peace);
  }
  s.boards += pay;
  s.favour++;
  for (let j = 0; j < 3; j++) {
    const id = s.picks[j];
    s.xp[id] = (s.xp[id] || 0) + 1;
  }
  log.push(
    'Three crews home. Earned ' + pay + ' boards, one favour and one experience point per pilot.'
  );
  if (first) {
    s.travel++;
    log.push('First crossing here. The ferry gave you a travel pass.');
  }
  if (district !== -1) {
    if (away) {
      s.travel--;
      log.push('Used one pass for the away fixture.');
    }
    const a = s.areas[district];
    a.relay++;
    if (won !== 0) block(a, won === 1 ? 2 : 1, won === 1 ? s.club : opponent);
    if (won === 1) s.wins++;
    log.push(
      (won === 1
        ? 'Your crew won. '
        : won === -1
          ? clubs[opponent][0] + ' won. '
          : 'Even finish. ') +
        districts[district].name +
        ' is now ' +
        describe(a) +
        '.'
    );
  }
  if (first && s.watch.records.filter(Boolean).length === 5) {
    for (const a of s.areas) a.peace = Math.max(2, a.peace);
    s.favour += 2;
    log.push(
      'All six routes linked. Every district has two weeks of quiet. Two more favours earned.'
    );
  }
  s.message = log.join(' ');
  s.watch = signedWatch(s, entry, s.message);
  return s;
}
