import { clubs, districts } from './coast.js';

export const legs = ['Quarter-final', 'Semi-final', 'Final'];
export function teamName(n) {
  return clubs[n % 4][0] + (n >= 4 ? ' Juniors' : ' Firsts');
}
export function openCup(s) {
  if (s.cup || s.active || !s.clubJoined || !s.contest || s.debt !== null || s.week >= 12) return s;
  const pair = [
    s.club,
    ((s.club + 1) % 4) + 4,
    (s.club + 2) % 4,
    4 + ((s.club + 3) % 4),
    (s.club + 1) % 4,
    4 + ((s.club + 2) % 4),
    (s.club + 3) % 4,
    s.club + 4,
  ];
  const venues = [0, 6, 12].map((k, i) => k + ((s.season * 3 + s.club + 2 * i) % 6));
  return { ...s, cup: { pair, venues, rounds: [], winner: null }, selected: venues[0] };
}
export function leg(s) {
  if (!s.cup || s.cup.winner !== null) return null;
  const { pair, venues, rounds } = s.cup,
    round = rounds.length;
  return {
    name: legs[round],
    rival: pair[1] % 4,
    opponent: teamName(pair[1]),
    district: venues[round],
    round,
  };
}
// Other fixtures are local score projections. The club nearer to the venue
// has a small edge; a club with a better route record is harder to dislodge.
function projection(s, venue, n) {
  const club = n % 4,
    d = districts[venue];
  const home = Number(d.region === districts[clubs[club][3]].region);
  const form = s.areas.reduce((m, a) => m + Number(a.owner === club), 0);
  return 66 + home * 7 + form * 2 + ((n * 19 + d.column * 13 + (s.season + 3) * (n + 5)) % 33);
}
export function settleCup(s, game) {
  const { venues } = s.cup;
  const rounds = [...s.cup.rounds];
  let pair = s.cup.pair;
  do {
    const district = venues[rounds.length],
      matches = [],
      next = [];
    for (let i = 0; i < pair.length; i += 2) {
      const a = pair[i],
        b = pair[i + 1];
      const play = a === s.club;
      const points = play ? game.points : [projection(s, district, a), projection(s, district, b)];
      const winner = (play ? game.winner === 0 : points[0] >= points[1]) ? a : b;
      matches.push({ a, b, points, winner });
      next.push(winner);
    }
    rounds.push(matches);
    pair = next;
  } while (pair.length > 1 && pair[0] !== s.club);
  const winner = pair.length === 1 ? pair[0] : null,
    trophy = winner === s.club;
  return {
    ...s,
    cup: { venues, rounds, pair, winner },
    cups: s.cups + Number(trophy),
    boards: s.boards + (trophy ? 4 : 0),
    favour: s.favour + (trophy ? 2 : 0),
  };
}
