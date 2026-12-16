import { pottery } from './pottery.js';
import { weaving } from './weaving.js';
import { grower } from './grower.js';
import { coast } from './coast.js';
import { joiners } from './joiners.js';
import { binders } from './binders.js';
import { guides } from './guides.js';
import { oasisTrail } from './oasisTrail.js';
import { libraryTrail } from './libraryTrail.js';
import { marketTrail } from './marketTrail.js';
import { farmTrail } from './farmTrail.js';
import { campTrail } from './campTrail.js';
import { mountainTrail } from './mountainTrail.js';
import { coastTrail } from './coastTrail.js';
import { palaceTrail } from './palaceTrail.js';
import { oasisCouncil } from './oasisCouncil.js';
import { libraryCouncil } from './libraryCouncil.js';
import { marketCouncil } from './marketCouncil.js';
import { farmCouncil } from './farmCouncil.js';
import { campCouncil } from './campCouncil.js';
import { mountainCouncil } from './mountainCouncil.js';
import { coastCouncil } from './coastCouncil.js';
import { palaceCouncil } from './palaceCouncil.js';
import { oasisPost } from './oasisPost.js';
import { libraryPost } from './libraryPost.js';
import { marketPost } from './marketPost.js';
import { farmPost } from './farmPost.js';
import { campPost } from './campPost.js';
import { mountainPost } from './mountainPost.js';
import { coastPost } from './coastPost.js';
import { palacePost } from './palacePost.js';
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
  ...oasisTrail,
  ...libraryTrail,
  ...marketTrail,
  ...farmTrail,
  ...campTrail,
  ...mountainTrail,
  ...coastTrail,
  ...palaceTrail,
  ...oasisCouncil,
  ...libraryCouncil,
  ...marketCouncil,
  ...farmCouncil,
  ...campCouncil,
  ...mountainCouncil,
  ...coastCouncil,
  ...palaceCouncil,
  ...oasisPost,
  ...libraryPost,
  ...marketPost,
  ...farmPost,
  ...campPost,
  ...mountainPost,
  ...coastPost,
  ...palacePost,
  ...bakery,
].map((q) => (checks[q.id] ? { ...q, check: checks[q.id] } : q));
export const requestsById = new Map(requests.map((q) => [q.id, q]));
