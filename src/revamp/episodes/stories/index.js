import { basket } from './basket.js';
import { dates } from './dates.js';
import { pool } from './pool.js';
import { prices } from './prices.js';
import { stand } from './stand.js';
import { paths } from './paths.js';
import { stranger } from './stranger.js';
import { tea } from './tea.js';
import { binding } from './binding.js';
import { drawer } from './drawer.js';
import { chalk } from './chalk.js';
import { roof } from './roof.js';
import { flood } from './flood.js';
import { inks } from './inks.js';
export const stories = [
  basket,
  dates,
  pool,
  prices,
  stand,
  paths,
  stranger,
  tea,
  binding,
  drawer,
  chalk,
  roof,
  flood,
  inks,
];
export const books = Object.fromEntries(stories.map((s) => [s.id, s]));
