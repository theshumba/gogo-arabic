// One clue per book. Keep the readings out of the initial bundle.
export const editions = [
  [
    'SHE-7-01|Library|On borrowing|فِي الْإِعَارَةِ وَالِاسْتِعَارَةِ|Huda|Pen|I agree with most of these essays. On the ninth I used up two pots of ink and wore a hole in the paper. Look for the little square of blue cloth.',
    5137,
    true,
    () => import('./borrow.js'),
  ],
];
export const opening = {
  'SHE-7-01':
    'Pin the sentence about the unopened case in essay nine. Which hands did it leave out?',
};
