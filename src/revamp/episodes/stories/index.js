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
import { jar } from './jar.js';
import { beans } from './beans.js';
import { makers } from './makers.js';
import { change } from './change.js';
import { dusk } from './dusk.js';
import { salt } from './salt.js';
import { literal } from './literal.js';
import { four } from './four.js';
import { canal } from './canal.js';
import { orchard } from './orchard.js';
import { herd } from './herd.js';
import { tray } from './tray.js';
import { caller } from './caller.js';
import { shutters } from './shutters.js';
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
  jar,
  beans,
  makers,
  change,
  dusk,
  salt,
  literal,
  four,
  canal,
  orchard,
  herd,
  tray,
  caller,
  shutters,
];
export const books = Object.fromEntries(stories.map((s) => [s.id, s]));
