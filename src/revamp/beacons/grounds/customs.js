// Each invitation has a local convention. Both clubs trigger it in exactly
// the same way, at most once per runner in a thirty-beat period.
import { siteAt, camps, distance } from '../court.js';
import { stage } from '../circuit/rules.js';
import { pitchOf } from './maps.js';

export const customs = [
  ['Fresh fruit', 'Visit a spring to ready your second skill.'],
  ['Orange peel', 'Sprint across a ridge to gain two stamina.'],
  ['Shared shade', 'Join a teammate on the same ring for a strength boost.'],
  ['Turning wheel', 'A quick mat readies your first skill.'],
  ['Basket relay', 'Pass a teammate away from the rings to start a sprint.'],
  ['Tailwind', 'Collect a signal for a longer sprint.'],
  ['Clean finish', 'Use your third skill on a ring to refresh your first two skills.'],
  ['Blue tile', 'Carry a route into a ring to ready your fourth skill.'],
  ['Post stop', 'Visit a market for a strength boost.'],
  ['Cold start', 'Step off a ring for two stamina and a sprint.'],
];
const push = (p) => {
  p.power = Math.max(5, p.power);
  p.boost = Math.max(9, p.boost);
};
const run = (p) => {
  p.sprint = Math.max(7, p.sprint);
};
export function custom(g, p, fill, announce) {
  if (g.config.away !== 1 || p.customAt === stage(g)) return;
  const m = pitchOf(g);
  if (!m) return;
  const end = siteAt(p.pos);
  const moved = p.pos !== p.prev;
  const steps = p.via == null ? [p.pos] : [p.via, p.pos];
  const visit = (type) => moved && camps.some((c) => type === c.type && steps.includes(c.cell));
  switch (m.garden) {
    case 0:
      if (!visit('spring')) return;
      p.cd[1] = 0;
      break;
    case 1:
      if (!p.sprint || !moved || !steps.some((cell) => m.slow.has(cell))) return;
      fill(p, 2);
      break;
    case 2:
      if (
        !moved ||
        end < 0 ||
        !g.people.some((o) => p !== o && o.team === p.team && siteAt(o.pos) === end)
      )
        return;
      push(p);
      break;
    case 3:
      if (p.lastPad !== g.tick) return;
      p.cd[0] = 0;
      break;
    case 4:
      if (
        !moved ||
        end >= 0 ||
        !g.people.some((o) => p !== o && o.team === p.team && distance(o.pos, p.pos) === 1)
      )
        return;
      run(p);
      break;
    case 5:
      if (p.decoded !== stage(g)) return;
      run(p);
      break;
    case 6:
      if (end < 0 || p.skillPlayed !== 2) return;
      p.cd[0] = 0;
      p.cd[1] = 0;
      break;
    case 7:
      if (p.delivered !== stage(g)) return;
      p.cd[3] = 0;
      break;
    case 8:
      if (!visit('market')) return;
      push(p);
      break;
    case 9:
      if (end >= 0 || siteAt(p.prev) < 0) return;
      fill(p, 2);
      run(p);
      break;
    default:
      return;
  }
  p.customAt = stage(g);
  p.customs = (p.customs ?? 0) + 1;
  p.flash = 5;
  if (g.people[0] === p) announce(g, customs[m.garden].join(' · '), 'signal');
}
