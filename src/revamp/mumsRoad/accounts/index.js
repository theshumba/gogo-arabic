import oas1 from './oas-1.js';
import oas2 from './oas-2.js';
import oas3 from './oas-3.js';
import lib1 from './lib-1.js';
import lib2 from './lib-2.js';
import lib3 from './lib-3.js';
export const accounts = [oas1, oas2, oas3, lib1, lib2, lib3];
export const accountById = new Map(accounts.map((w) => [w.id, w]));
