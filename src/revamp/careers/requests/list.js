import { bakery } from './bakery.js';
import { first } from './first.js';
import { found } from './found.js';
import { away } from './away.js';
import { checks } from './checks.js';
export const requests = [...first, ...found, ...away, ...bakery].map((q) =>
  checks[q.id] ? { ...q, check: checks[q.id] } : q
);
export const requestsById = new Map(requests.map((q) => [q.id, q]));
