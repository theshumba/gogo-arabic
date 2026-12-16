import { lessons, fieldBenefits, entrances, prior } from './lessons.js';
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
// Keep the original commission benefits and the order of the rank counters.
const paths = [
  [
    ['grace'],
    ['reserve'],
    ['rest'],
    ['tolerance'],
    ['shift'],
    ['grace'],
    ['partner', 2],
    ['reserve'],
    ['rest'],
    ['mentor'],
  ],
  [
    ['fee'],
    ['perfect'],
    ['partner'],
    ['fee'],
    ['perfect', 2],
    ['fee'],
    ['partner', 2],
    ['fee'],
    ['perfect', 3],
    ['fee', 3],
  ],
  [
    ['help'],
    ['base'],
    ['bonus'],
    ['grace'],
    ['tolerance'],
    ['help'],
    ['base'],
    ['bonus'],
    ['mentor'],
    ['bonus', 2],
  ],
  [
    ['recharge'],
    ['grace'],
    ['reserve'],
    ['rest'],
    ['recharge'],
    ['refund'],
    ['reserve'],
    ['grace'],
    ['refund'],
    ['discount'],
  ],
];
export function skillTree(job, spec) {
  const project = commissions[job.index][spec],
    id = job.index * 3 + spec,
    cards = lessons(id);
  return paths.flatMap((nodes, branch) =>
    nodes.map(([stat, amount = 1], k) => {
      const card = cards[k],
        skill = card.titles[branch],
        index = branch * 10 + k;
      const notes = branch === 2 && k === 3 ? fieldNotes[project.kind] : null;
      const name = notes ? notes[0] : skill;
      const slot = branch + 4 * spec;
      return {
        id: job.index + '.' + spec + '.' + branch + '.' + k,
        parent: k ? job.index + '.' + spec + '.' + branch + '.' + (k - 1) : null,
        title: name,
        skill,
        index,
        card: card.titles[0],
        kind: card.kind,
        parents: entrances(id, index),
        field: fieldBenefits[branch] + ' on “' + card.titles[0] + '”.',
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
  for (const i of prior(book, spec)) {
    const [kind, nudge = 1] = paths[Math.floor(i / 10)][i % 10];
    output[kind] += nudge;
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
  const annotated = prior(record, spec).has(23);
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
