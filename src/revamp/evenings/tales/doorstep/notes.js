import { DOORSTEP, sortingLimit, guessNights } from '../../serialLog.js';
import { doorstep } from './index.js';
export const friends = [
  { ar: 'هَاشِمٌ', en: 'Hashim · date grower' },
  { ar: 'نُورَةُ', en: 'Nura · basket maker' },
  { ar: 'سَعْدٌ', en: 'Saad · boatman' },
  { ar: 'أَمِينَةُ', en: 'Amina · laundress' },
  { ar: 'لَا أَدْرِي بَعْدُ', en: 'I don’t know yet' },
];
export const labels = [
  { ar: 'تُؤَيِّدُهُ الْحِكَايَةُ', en: 'The story supports it' },
  { ar: 'تُخَالِفُهُ الْحِكَايَةُ', en: 'The story contradicts it' },
  { ar: 'لَا نَعْرِفُ بَعْدُ', en: 'We don’t know yet' },
];
export const result = (file) =>
  file.marks.length === 24 || (file.marks.length === 23 && file.step >= 1);
export function predictions(file) {
  return Array.from(file.guesses ?? '', (choice, i) => ({
    number: guessNights[i],
    friend: friends[+choice],
  }));
}
export function nextSlip(file) {
  const i = file.sorted ?? 0;
  return i < sortingLimit(file) ? doorstep[i] : null;
}
export function sortSlip(log, number, answer) {
  const file = log.series?.[DOORSTEP];
  const next = file && nextSlip(file);
  if (!next || next.number !== number || next.slip.label !== answer) return log;
  return {
    ...log,
    rev: log.rev + 1,
    series: { ...log.series, [DOORSTEP]: { ...file, sorted: number } },
  };
}
