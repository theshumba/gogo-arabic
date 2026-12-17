import oas1 from './oas-1.js';
import oas2 from './oas-2.js';
import oas3 from './oas-3.js';
import lib1 from './lib-1.js';
import lib2 from './lib-2.js';
import lib3 from './lib-3.js';
import mkt1 from './mkt-1.js';
import mkt2 from './mkt-2.js';
import mkt3 from './mkt-3.js';
import frm1 from './frm-1.js';
import frm2 from './frm-2.js';
import frm3 from './frm-3.js';
import cmp1 from './cmp-1.js';
import cmp2 from './cmp-2.js';
import cmp3 from './cmp-3.js';
import mtn1 from './mtn-1.js';
import mtn2 from './mtn-2.js';
import mtn3 from './mtn-3.js';
import cst1 from './cst-1.js';
import cst2 from './cst-2.js';
import cst3 from './cst-3.js';
import pal1 from './pal-1.js';
import pal2 from './pal-2.js';
import pal3 from './pal-3.js';
export const accounts = [
  oas1,
  oas2,
  oas3,
  lib1,
  lib2,
  lib3,
  mkt1,
  mkt2,
  mkt3,
  frm1,
  frm2,
  frm3,
  cmp1,
  cmp2,
  cmp3,
  mtn1,
  mtn2,
  mtn3,
  cst1,
  cst2,
  cst3,
  pal1,
  pal2,
  pal3,
];
export const accountById = new Map(accounts.map((w) => [w.id, w]));
