import { first } from './oasis.js';
import { library } from './library.js';
import { market } from './market.js';
import { farm } from './farm.js';
import { camp } from './camp.js';
import { mountain } from './mountain.js';
import { coast } from './coast.js';
import { palace } from './palace.js';
import { home } from './home.js';
export const stories = [
  home[0],
  ...first,
  ...library,
  ...market,
  ...farm,
  ...camp,
  ...mountain,
  ...coast,
  ...palace,
  ...home.slice(1),
];
export const byCode = Object.fromEntries(stories.map((s) => [s.id, s]));
