// The offline catalogue is for content counts and the harbour tracker.
// In the game, load the selected tale directly so one trip only opens one book.
import { WELL, CARAVAN } from '../serialLog.js';
import { caravan } from './caravan/index.js';
import { well } from './well/index.js';

export const serials = Object.freeze({ [WELL]: well, [CARAVAN]: caravan });
