// Only these six player lines have the same words from both speakers.
// The selection never substitutes for another character or a learning card.
import { PHRASES } from '../../../experiments/five/shared/data.js';
export const introductions = [
  'sabahReply',
  'salamReply',
  'shukran',
  'shukranJazilan',
  'wantBread',
  'wantWater',
];
export const replyReaders = ['Player', 'Arabic teacher', 'Read it myself'];
export function replySpeaker(id, ar, preference) {
  const source = id === 'khubz' ? 'wantBread' : id === 'maa' ? 'wantWater' : id;
  if (!introductions.includes(source) || PHRASES[source].ar !== ar) return 'Player';
  return preference === 2 ? null : preference === 1 ? 'Arabic teacher' : 'Player';
}
