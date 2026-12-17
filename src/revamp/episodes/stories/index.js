import { basket } from './basket.js';
import { dates } from './dates.js';
import { pool } from './pool.js';
import { prices } from './prices.js';
import { stand } from './stand.js';
import { paths } from './paths.js';
import { stranger } from './stranger.js';
export const stories = [basket, dates, pool, prices, stand, paths, stranger];
export const books = Object.fromEntries(stories.map((s) => [s.id, s]));
