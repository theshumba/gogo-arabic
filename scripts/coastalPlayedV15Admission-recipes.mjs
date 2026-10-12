// Five narrowly renamed frozen13 rows, with no source, learning, media or result guard removed.
import assert from 'node:assert/strict';
import {deriveV14Travel,deriveV14TravelParent} from './coastalPlayedV14Admission-recipes.mjs';
const rename=s=>s.replaceAll('coastalPlayedV13Admission','coastalPlayedV15Admission').replaceAll('CoastalPlayedV13','CoastalPlayedV15').replaceAll('v13','v15');
const undo=s=>s.replaceAll('coastalPlayedV15Admission','coastalPlayedV13Admission').replaceAll('CoastalPlayedV15','CoastalPlayedV13').replaceAll('v15','v13');
export function deriveV15Row(file,before){assert(/^scripts\/coastalPlayedHostGates-(core|evidence|cohort|collector|copy)\.mjs$/.test(file));return rename(before);}
export function restoreV15Row(file,after){assert(/^scripts\/coastalPlayedHostGates-(core|evidence|cohort|collector|copy)\.mjs$/.test(file));return undo(after);}
// Reuse the existing sparse Travel API and its unchanged source/compiler boundaries.
export function deriveV15Travel(before,connection){let s=deriveV14Travel(before,connection).replaceAll('coastalPlayedV14Admission','coastalPlayedV15Admission').replaceAll('v14','v15').replaceAll('V14_ROOT','V15_ROOT');s=s.replaceAll('{reader:8,letters:13,beginner:14,public:6}','{reader:8,letters:15,beginner:15,public:6}').replaceAll('Explicit reader8/letters13/beginner14/public6, no relabelling','Explicit reader8/letters15/beginner15/public6, no relabelling');return s;}
export function deriveV15TravelParent(before){return deriveV14TravelParent(before).replaceAll('coastalPlayedV14Admission','coastalPlayedV15Admission').replaceAll('CoastalPlayedV14','CoastalPlayedV15').replaceAll('GOGO_TRAVEL_V14_BOATYARD_COHORT','GOGO_TRAVEL_V15_BOATYARD_COHORT').replaceAll('Genuine V13 parent consumption only','Genuine explicit8/15/15/6 parent consumption only').replaceAll('genuine completed four-role V13 Boatyard cohort','genuine completed reader8/letters15/beginner15/public6 Boatyard cohort');}
