// Fixed benchmarks from local rivals. No currency, admission fee or random rewards.
export const cups = [
  {
    name: 'Reed relay',
    rival: 'Yara',
    target: 175,
    rule: 'Three straight casts. Aim for the centre.',
    events: 'fff',
  },
  {
    name: 'Wing circuit',
    rival: 'Idris',
    target: 190,
    rule: 'Three insect surveys at the pier.',
    events: 'bbb',
  },
  {
    name: 'Crosswind',
    rival: 'Maha',
    target: 215,
    rule: 'Switch between fish and insects on a fast current.',
    events: 'fbf',
    speed: 1.25,
  },
  {
    name: 'Four colours',
    rival: 'Tariq',
    target: 295,
    rule: 'Four rounds. A changing breeze pushes the net.',
    events: 'bffb',
    wave: true,
  },
  {
    name: 'Stone cup',
    rival: 'Sana',
    target: 320,
    rule: 'Four narrow rings. Restoration helps.',
    events: 'ffbb',
    tight: 3,
  },
  {
    name: 'Ferry final',
    rival: 'Amin',
    target: 415,
    rule: 'Five rounds with wind and narrow rings.',
    events: 'fbfbf',
    tight: 2,
    speed: 1.2,
    wave: true,
  },
];
export const currentEvent = (s) =>
  s.reserve.cup ? cups[s.site].events[s.reserve.cup.scores.length] : null;
export function enterCup(s, site) {
  if (s.reserve.cup || !cups[site] || s.contest?.length < 3) return s;
  return {
    ...s,
    site,
    target: null,
    contest: null,
    reserve: { ...s.reserve, bugTarget: null, cup: { site, scores: [] } },
  };
}
export function finishRound(s, points) {
  const cup = s.reserve.cup;
  if (!cup || cup.site !== s.site) return s;
  const scores = [...cup.scores, points],
    r = cups[cup.site];
  if (scores.length < r.events.length)
    return { ...s, reserve: { ...s.reserve, cup: { ...cup, scores } } };
  const total = scores.reduce((sum, n) => sum + n, 0);
  const best = Math.max(total, s.reserve.cups[cup.site] || 0);
  return {
    ...s,
    reserve: {
      ...s.reserve,
      cup: null,
      cups: { ...s.reserve.cups, [cup.site]: best },
      lastCup: { scores, total, site: cup.site, won: total >= r.target },
    },
  };
}
export const cupWins = (s) => cups.filter((c, i) => s.reserve.cups[i] >= c.target).length;
