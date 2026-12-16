import { cols } from '../court.js';
export const partnerStep = { KeyI: -cols, KeyJ: -1, KeyK: cols, KeyL: 1 };
export const partnerSkill = { Digit7: 0, Digit8: 1, Digit9: 2, Digit0: 3 };
// Keep a separate direction and skill per seat even if the keys are pressed
// in a different order or both players use them on the same frame.
export function queueOrder(before, order) {
  const pending = { ...before };
  for (const seat of ['', 'two_']) {
    const moves = ['step', 'hold', 'lane', 'goal', 'rally'].map((k) => seat + k);
    if (moves.some((k) => order[k] != null)) for (const k of moves) delete pending[k];
  }
  return { ...pending, ...order };
}
