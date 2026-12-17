import price from './price.js';
import usual from './usual.js';
import mark from './mark.js';
import salt from './salt.js';
import harbour from './harbour.js';
import hearing from './hearing.js';
import upside from './upside.js';
import screen from './screen.js';
import halves from './halves.js';
import tea from './tea.js';
import forty from './forty.js';
import bench from './bench.js';
import adil from './adil.js';
import needle from './needle.js';
import labib from './labib.js';
import night from './night.js';
import well from './well.js';
import salma from './salma.js';
export const stories = [
  price,
  usual,
  mark,
  salt,
  harbour,
  hearing,
  upside,
  screen,
  halves,
  tea,
  forty,
  bench,
  adil,
  needle,
  labib,
  night,
  well,
  salma,
];
export const byId = Object.fromEntries(stories.map((s) => [s.id, s]));
