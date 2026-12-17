// The offline catalogue is for content counts and the harbour tracker.
// In the game, load the selected tale directly so one trip only opens one book.
import {
  WELL,
  CARAVAN,
  SLATE,
  DOORS,
  HOURS,
  DOORSTEP,
  CARTS,
  DAY,
  VILLAGE,
  LETTERS,
  READERS,
  GATE,
  RECEIPTS,
  COUNTER,
  PLEDGE,
  KILN,
  INN,
  BARTER,
  RIVER,
  STABLE,
  HARVEST,
  MILL,
  FLOWERS,
  FENCE,
  CROSSING,
  NAMES,
  SADDLE,
  COUSIN,
  DRIFTS,
  EMBERS,
  MIST,
  WINTERS,
  GUIDE,
  APPRENTICE,
  PROMISE,
  SOUP,
  HELM,
  SHORE,
  DIVER,
  VOYAGES,
  WITNESS,
  ISLAND,
  MURAL,
  DEPUTY,
  ARBOUR,
  COURTESY,
  TONGUES,
  RESERVED,
} from '../serialLog.js';
import { caravan } from './caravan/index.js';
import { well } from './well/index.js';

import { letters } from './letters/index.js';
import { reserved } from './reserved/index.js';
import { tongues } from './tongues/index.js';
import { courtesy } from './courtesy/index.js';
import { arbour } from './arbour/index.js';
import { deputy } from './deputy/index.js';
import { mural } from './mural/index.js';
import { island } from './island/index.js';
import { witness } from './witness/index.js';
import { voyages } from './voyages/index.js';
import { diver } from './diver/index.js';
import { shore } from './shore/index.js';
import { helm } from './helm/index.js';
import { soup } from './soup/index.js';
import { promise } from './promise/index.js';
import { apprentice } from './apprentice/index.js';
import { guide } from './guide/index.js';
import { winters } from './winters/index.js';
import { mist } from './mist/index.js';
import { embers } from './embers/index.js';
import { drifts } from './drifts/index.js';
import { cousin } from './cousin/index.js';
import { saddle } from './saddle/index.js';
import { names } from './names/index.js';
import { crossing } from './crossing/index.js';
import { fence } from './fence/index.js';
import { flowers } from './flowers/index.js';
import { mill } from './mill/index.js';
import { harvest } from './harvest/index.js';
import { stable } from './stable/index.js';
import { river } from './river/index.js';
import { barter } from './barter/index.js';
import { inn } from './inn/index.js';
import { kiln } from './kiln/index.js';
import { pledge } from './pledge/index.js';
import { counter } from './counter/index.js';
import { receipts } from './receipts/index.js';
import { gate } from './gate/index.js';
import { readers } from './readers/index.js';
import { village } from './village/index.js';
import { missingDay } from './missingDay/index.js';
import { carts } from './carts/index.js';
import { doorstep } from './doorstep/index.js';
import { hours } from './hours/index.js';
import { doors } from './doors/index.js';
import { slate } from './slate/index.js';
export const serials = Object.freeze({
  [WELL]: well,
  [CARAVAN]: caravan,
  [SLATE]: slate,
  [DOORS]: doors,
  [HOURS]: hours,
  [DOORSTEP]: doorstep,
  [CARTS]: carts,
  [DAY]: missingDay,
  [VILLAGE]: village,
  [LETTERS]: letters,
  [READERS]: readers,
  [GATE]: gate,
  [RECEIPTS]: receipts,
  [COUNTER]: counter,
  [PLEDGE]: pledge,
  [KILN]: kiln,
  [INN]: inn,
  [BARTER]: barter,
  [RIVER]: river,
  [STABLE]: stable,
  [HARVEST]: harvest,
  [MILL]: mill,
  [FLOWERS]: flowers,
  [FENCE]: fence,
  [CROSSING]: crossing,
  [NAMES]: names,
  [SADDLE]: saddle,
  [COUSIN]: cousin,
  [DRIFTS]: drifts,
  [EMBERS]: embers,
  [MIST]: mist,
  [WINTERS]: winters,
  [GUIDE]: guide,
  [APPRENTICE]: apprentice,
  [PROMISE]: promise,
  [SOUP]: soup,
  [HELM]: helm,
  [SHORE]: shore,
  [DIVER]: diver,
  [VOYAGES]: voyages,
  [WITNESS]: witness,
  [ISLAND]: island,
  [MURAL]: mural,
  [DEPUTY]: deputy,
  [ARBOUR]: arbour,
  [COURTESY]: courtesy,
  [TONGUES]: tongues,
  [RESERVED]: reserved,
});
