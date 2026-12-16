import { pottery } from './pottery.js';
import { weaving } from './weaving.js';
import { grower } from './grower.js';
import { coast } from './coast.js';
import { joiners } from './joiners.js';
import { binders } from './binders.js';
import { guides } from './guides.js';
import { bakery } from './bakery.js';
import { first } from './first.js';
import { found } from './found.js';
import { away } from './away.js';
import { checks } from './checks.js';
export const requests = [
  ...first,
  ...found,
  ...away,
  ...pottery,
  ...weaving,
  ...grower,
  ...coast,
  ...joiners,
  ...binders,
  ...guides,
  ...bakery,
].map((q) => (checks[q.id] ? { ...q, check: checks[q.id] } : q));
export const requestsById = new Map(requests.map((q) => [q.id, q]));
