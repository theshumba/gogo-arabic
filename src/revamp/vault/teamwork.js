// One coordinated call per phase. Either trade can lead. The six possible
// pairs offer a choice between speed, water control, safety and recovery.
import { jobs } from './shifts.js';
import { commissions } from './commissions.js';
export const drills = [
  [[0, 1], 'Cold start', 'Restore all safety and stamina. Vent steam and refresh your role.'],
  [
    [0, 2],
    'Bench service',
    'Lift to gold. Your next three instrument moves in this phase use no stamina or brake.',
  ],
  [[0, 3], 'Stop the tide', 'Hold back the next four waves in this phase.'],
  [[1, 2], 'Return ticket', 'Arrive with a second lift ready and a full stamina tank.'],
  [
    [1, 3],
    'High rail',
    'Build a rail that raises safety by two for the rest of this job. Later calls refill safety.',
  ],
  [[2, 3], 'Flying change', 'Lift to gold. Recharge your role and give every shift 40 charge.'],
].map(([pair, name, effect], id) => ({
  id,
  pair,
  name,
  effect,
  signal: pair.map((i) => jobs[i].name).join(' + '),
}));
// Each row follows the ten machine families. Favour techniques useful for
// the rule in question, e.g. repeated travel for permits and part depots.
const assignments = [
  '1532401534',
  '3352535355',
  '0010241050',
  '1115021141',
  '5353355533',
  '1013411030',
  '2452401202',
  '3353335533',
  '4214421020',
  '2224240222',
  '4235204022',
  '3525431532',
  '3355355335',
  '1115111141',
  '2424240420',
  '3353553535',
];
export const preferred = (c) => {
  const job = commissions[c.machine];
  return drills[Number(assignments[job.rule][job.shape])];
};
export const underway = (r) => r.partner != null && !r.paired && r.turn - r.partnerTurn < 4;
export function assist(r, job) {
  if (!underway(r) || job === r.partner) return null;
  return drills.find(({ pair }) => pair.includes(job) && pair.includes(r.partner));
}
export function coordinate(r, i, capacity) {
  if (r.paired) return;
  // The turn counter is already advanced when a call is resolved.
  const plan = assist({ ...r, turn: r.turn - 1 }, i);
  if (!plan) {
    r.partner = i;
    r.partnerTurn = r.turn;
    return;
  }
  r.paired = true;
  r.teamwork = [...r.teamwork, plan.id];
  switch (plan.id) {
    case 0:
      r.safety = capacity;
      r.heat = 0;
      r.cool = 0;
      break;
    case 1:
      r.freeMoves = 3;
      break;
    case 2:
      r.suppress = 4;
      break;
    case 3:
      r.jobs[2] = 100;
      break;
    case 4:
      r.safety = capacity + Number(!r.rail) * 2;
      r.rail = true;
      break;
    case 5:
      r.cool = 0;
      r.jobs = r.jobs.map((n) => Math.min(100, n + 40));
      break;
  }
  r.note = plan.name + ' · ' + plan.effect;
}
