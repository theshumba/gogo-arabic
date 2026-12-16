import { fieldNotes } from './notes.js';
import { activePin } from './exhibitions.js';
import { honours } from './district.js';
import { domainFor, domains, invested, mastery } from './practice.js';
import { commissions } from './commissions.js';

export const limits = {
  level: 40,
  points: 120,
  prestige: 3,
  energy: 60,
  resource: 12,
  XP: 12,
  fee: 80,
};
export const branches = [
  ['Endurance', 'Adds 1 shift energy'],
  ['Barter', 'Adds 1 token to work and orders'],
  ['Practice', 'Adds 2 study marks to each correct order'],
  ['Rhythm', 'Adds 2 rest marks to each correct order'],
];

const extras = {
  grace: (n) => n + ' extra move' + (n === 1 ? '' : 's') + ' for gold',
  reserve: (n, job) => '+' + n + ' maximum ' + job.resource.toLowerCase(),
  rest: (n) => 'recover ' + n + ' extra energy on completion',
  recharge: (n, job) => 'recover ' + n + ' more ' + job.resource.toLowerCase() + ' on completion',
  help: (n) => n + ' clue' + (n === 1 ? '' : 's') + ' without losing gold',
  fee: (n) => '+' + n + ' tokens per commission',
  partner: (n, job) => '+' + n + ' tokens when ' + job.partner.toLowerCase() + ' has joined',
  perfect: (n) => '+' + n + ' tokens for gold',
  base: (n) => '+' + n + ' career XP per commission',
  bonus: (n) => '+' + n + ' career XP for gold',
  refund: (n, job) => 'recover ' + n + ' ' + job.resource.toLowerCase() + ' after an ultimate',
  discount: (n) => 'reduce ultimate cost by ' + n,
  tolerance: (n) => n + ' extra correction' + (n === 1 ? '' : 's') + ' for gold',
  shift: (n) => '+' + n + ' energy on a new shift',
  mentor: (n, job) => job.partner + ' earns ' + n + ' career XP when helping',
};
// The graph is four ten-step paths in each of a profession’s three books.
// Every step has its original rank benefit plus a commission-specific benefit.
// Four paths stay independent so old allocations are valid without rewriting.
const paths = [
  [
    ['Pacing', 'grace'],
    ['Tool care', 'reserve'],
    ['Comfort break', 'rest'],
    ['Steady hands', 'tolerance'],
    ['End of shift', 'shift'],
    ['Measured effort', 'grace'],
    ['Team lift', 'partner', 2],
    ['Extra capacity', 'reserve'],
    ['Second wind', 'rest'],
    ['Lead by example', 'mentor'],
  ],
  [
    ['First invoice', 'fee'],
    ['Quality check', 'perfect'],
    ['Joint order', 'partner'],
    ['Stock allowance', 'fee'],
    ['Finishing touch', 'perfect', 2],
    ['Repeat buyers', 'fee'],
    ['Shared delivery', 'partner', 2],
    ['Signed receipt', 'fee'],
    ['Special order', 'perfect', 3],
    ['Guild contract', 'fee', 3],
  ],
  [
    ['Margin notes', 'help'],
    ['Apprentice journal', 'base'],
    ['Tutor feedback', 'bonus'],
    ['Rehearsal', 'grace'],
    ['Cross check', 'tolerance'],
    ['Annotated plan', 'help'],
    ['Field notes', 'base'],
    ['Demonstration', 'bonus'],
    ['Partner lesson', 'mentor'],
    ['Teaching licence', 'bonus', 2],
  ],
  [
    ['Tool reset', 'recharge'],
    ['Hand rhythm', 'grace'],
    ['Busy morning', 'reserve'],
    ['Quick recovery', 'rest'],
    ['Second set', 'recharge'],
    ['Reserve stock', 'refund'],
    ['Spare tools', 'reserve'],
    ['Clean handover', 'grace'],
    ['Finish early', 'refund'],
    ['Perfect cadence', 'discount'],
  ],
];
const specialNames = {
  steps: ['Dry run', 'Batch pricing', 'Process notes', 'Smooth handover'],
  weigh: ['Light load', 'Portion pricing', 'Scale readings', 'Weight check'],
  agenda: ['Time buffer', 'Slot pricing', 'Planning notes', 'Shift change'],
  weave: ['Steady repeat', 'Pattern pricing', 'Colour key', 'Clean edges'],
  path: ['Trail rest', 'Route pricing', 'Landmark notes', 'Short crossing'],
  flow: ['Steady current', 'Connection pricing', 'Line diagram', 'Balanced flow'],
  sort: ['Extra shelf', 'Grade pricing', 'Reference labels', 'Fast filing'],
  inspect: ['Second glance', 'Inspection fee', 'Comparison notes', 'Final review'],
};
export function skillTree(job, spec) {
  const project = commissions[job.index][spec];
  return paths.flatMap((nodes, branch) =>
    nodes.map(([label, stat, amount = 1], k) => {
      let name = label;
      const notes = branch === 2 && k === 3 ? fieldNotes[project.kind] : null;
      if (notes) name = notes[0];
      if (k === 0) name = specialNames[project.kind][branch];
      if (k === 4)
        name = [
          job.tool + ' care',
          job.partner + ' orders',
          job.instrument + ' notes',
          job.signature,
        ][branch];
      const slot = branch + 4 * spec;
      return {
        id: job.index + '.' + spec + '.' + branch + '.' + k,
        parent: k ? job.index + '.' + spec + '.' + branch + '.' + (k - 1) : null,
        title: name,
        track: branches[branch][0],
        tier: k + 1,
        branch,
        slot,
        stat,
        amount,
        effect:
          branches[branch][1] +
          ' and ' +
          extras[stat](amount, job) +
          '.' +
          (notes ? ' ' + notes[1] : ''),
      };
    })
  );
}
export const allocation = (book, spec) => {
  const output = Object.fromEntries(Object.keys(extras).map((k) => [k, 0]));
  for (const [branch, track] of paths.entries()) {
    const n = book.ranks[spec * 4 + branch];
    for (const [, kind, nudge = 1] of track.slice(0, n)) output[kind] += nudge;
  }
  return output;
};
export const totalSeals = (state) =>
  Object.values(state.books).reduce((sum, b) => sum + (b.prestige || 0), 0);
export const careerXP = (book, amount) =>
  Math.min(limits.points, Math.max(0, book.earned + amount));
export const referral = (record) => !!record && (record.earned >= 3 || record.prestige > 0);
export function badges(state, record, job, spec) {
  const tier = invested(record, spec);
  const joined = referral(state.books[job.partnerId]);
  const seals = totalSeals(state);
  const skill = allocation(record, spec);
  const awards = honours(state);
  const pin = activePin(state);
  if (pin) skill[pin.stat] += pin.tier;
  if (awards[0]) skill.rest++;
  if (awards[1]) skill.recharge++;
  if (awards[3]) skill.help++;
  if (awards[4]) skill.grace += 2;
  if (awards[5]) skill.fee += 2;
  const studied = domainFor(job, spec);
  const units = state.claimed?.[studied] || 0;
  const practice = mastery(units * 3);
  const perk = domains[studied][2];
  const active = record.equipped || 0;
  const cap = Math.min(
    limits.resource,
    5 +
      Number(state.background === 3) +
      skill.reserve +
      Number(active === 2) +
      Math.min(2, record.prestige || 0)
  );
  const power = Math.min(record.power ?? 2, cap);
  const annotated = record.ranks[spec * 4 + 2] >= 4;
  const personal = record.completed?.[spec] || 0;
  const rest = skill.rest + (active === 1 ? 1 : 0);
  const endgame = personal >= 6;
  const grace =
    skill.grace + 2 * Number(state.background === 5) + Number(joined) + Number(practice.rank >= 3);
  const level = personal < 3 ? 'Apprentice' : endgame ? 'Master' : 'Journeyman';
  const ultimateCost = 4 - skill.discount;
  const gate = personal >= 3 || tier >= 8;
  return {
    annotated,
    pin,
    awards,
    skill,
    tier,
    joined,
    seals,
    studied,
    practice,
    perk,
    active,
    cap,
    power,
    personal,
    rest,
    endgame,
    grace,
    level,
    ultimateCost,
    gate,
  };
}

export const resourceActions = {
  Heat: 'Add a second batch worth 5 extra tokens.',
  Charge: 'Advance two puzzle moves automatically.',
  Supplies: 'Pack spare stock for 3 tokens and 1 extra career XP.',
  Fuel: 'Advance once and allow two extra moves for gold.',
  Stamina: 'Restore 2 energy and mark the next two moves.',
  Focus: 'Mark the next three moves and forgive one correction.',
};
export const finales = [
  'Recover 4 energy and gain 2 career XP.',
  'Restore the whole shift and recover 2 extra resource units.',
  'Earn 8 extra tokens and 1 career XP.',
  'Earn 3 extra career XP.',
  'Earn 5 tokens, restore 3 energy and recover 1 resource unit.',
  'Earn 4 tokens and teach your partner 2 career XP.',
];
export const gearEffect = [
  'No extra tool fitted.',
  'Restore 1 energy on each commission.',
  'Raise resource capacity by 1 and gain 2 tokens on gold work.',
];
const kitCost = [0, 12, 24];
export const toolPrice = (info, id) => (id === 0 ? 0 : kitCost[id] - (info.awards[2] ? 4 : 0));
