import price from './price.js';
import usual from './usual.js';
export const stories = [price, usual];
export const byId = Object.fromEntries(stories.map((s) => [s.id, s]));
