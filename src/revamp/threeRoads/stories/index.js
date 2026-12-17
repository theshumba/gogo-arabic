import price from './price.js';
import usual from './usual.js';
import mark from './mark.js';
import salt from './salt.js';
import harbour from './harbour.js';
import hearing from './hearing.js';
import upside from './upside.js';
export const stories = [price, usual, mark, salt, harbour, hearing, upside];
export const byId = Object.fromEntries(stories.map((s) => [s.id, s]));
