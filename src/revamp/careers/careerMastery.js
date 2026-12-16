// A capstone is a particular pair of workshop and mentoring rules.
// The two participants earn in their own books. Teaching never adds
// fake completions to an Arabic lesson, exhibition or practice counter.
const signatures = [
  ['margin', 2, 'Allow two more moves per bench card.'],
  ['fee', 5, 'Earn five extra tokens on dispatch.'],
  ['clues', 2, 'Use two extra hints per card without losing gold.'],
  ['battery', 2, 'Receive two extra resource units at Stock.'],
  ['crown', 2, 'Earn two more career XP on gold shifts.'],
  ['endurance', 1, 'Recover the shift energy at dispatch.'],
  ['recall', 2, 'Allow two extra sign corrections.'],
  ['leverage', 1, 'Advance one more move with each tool.'],
  ['reset', 3, 'Recover three more resource units on dispatch.'],
  ['practice', 4, 'Earn four extra specialism XP per shift.'],
  ['perfect', 7, 'Earn seven extra tokens on gold shifts.'],
  ['item', 1, 'Reduce paid tool uses by one resource unit.'],
  ['card', 1, 'Earn one career XP for each finished card.'],
  ['tea', 4, 'Take four more tokens when you visit the break table.'],
];
const exchanges = [
  ['teach', 2, 'Teach the other trade two extra XP.'],
  ['share', 4, 'Leave four extra tokens with the other trade.'],
  ['refill', 3, 'Restore three resource units in the other trade.'],
  ['relief', 3, 'Restore three energy in the other trade.'],
  ['pass', 2, 'Gain two extra resource units at handover.'],
  ['insight', 2, 'Earn two extra specialism XP at a joint desk.'],
  ['guide', 2, 'Use two extra hints on a partner card.'],
  ['concert', 3, 'Allow three more moves on a partner card.'],
  ['supply', 4, 'Earn four extra tokens if the other trade has joined.'],
];
// Keep the chosen pair stable even if text or art changes.
export function capstone(id) {
  const code = (id * 59 + 7) % 126;
  const first = signatures[code % 14],
    second = exchanges[Math.floor(code / 14)];
  return {
    benefit: { [first[0]]: first[1], [second[0]]: second[1] },
    text: first[2] + ' ' + second[2],
  };
}
export const toolBonus = {
  Heat: 'Earn two extra tokens.',
  Charge: 'Advance a second move if one remains.',
  Stamina: 'Recover one energy on dispatch.',
  Supplies: 'Receive a token and one specialism XP.',
  Focus: 'Allow one more sign correction.',
  Fuel: 'Allow two extra moves on the card.',
};
export const invited = [
  ['margin', 1, 'One extra move per card.'],
  ['practice', 1, 'One extra specialism XP on dispatch.'],
  ['clues', 1, 'One extra hint per card.'],
  ['recall', 1, 'One more sign correction.'],
  ['pass', 1, 'One more resource unit at handover.'],
  ['fee', 2, 'Two extra tokens on dispatch.'],
];
export const dayWork = [
  ['The long table', 'A shared commission pays five extra tokens.', { fee: 5 }],
  ['Room to learn', 'Use two extra hints per card.', { clues: 2 }],
  ['The borrowed bench', 'Tool uses cost one resource unit less.', { item: 1 }],
  ['From hand to hand', 'The other trade earns three extra career XP.', { teach: 3 }],
  ['A quiet afternoon', 'Allow three more moves per card.', { margin: 3 }],
  ['Double entry', 'Earn four more specialism XP.', { practice: 4 }],
  ['The public showing', 'Gold shifts earn eight extra tokens.', { perfect: 8 }],
];
export const rankFor = (xp) =>
  ['New hand', 'Apprentice', 'Practitioner', 'Tutor', 'Master artisan'][
    [8, 20, 40, 75].filter((v) => xp >= v).length
  ];
