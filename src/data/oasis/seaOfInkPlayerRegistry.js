// Private source-copy bank only. Production appends seaOfInkDefinitions to its actual bank directly,
// then uses the shared NativeWord/learning registry. Never import this preparation registry there.
// Root's frozen Palace bank is an explicit future integration prerequisite, not currently registered.
import {
  PALACE_PLAYER_WORDS,
  PALACE_PLAYER_MAP_IDS,
  PALACE_PLAYER_TRIALS,
} from './palacePlayerIntegrationRegistry.js';
import { seaOfInkDefinitions } from './seaOfInkCurriculum.js';
import { SEA_OF_INK_IDS } from './seaOfInkPlaces.js';
const additions = seaOfInkDefinitions();
for (const [id, w] of Object.entries(additions)) {
  if (PALACE_PLAYER_WORDS[id] || Object.values(PALACE_PLAYER_WORDS).some((old) => old.ar === w.ar))
    throw Error('Sea of Ink canonical definition collision: ' + id);
}
export const SEA_OF_INK_PLAYER_WORDS = { ...PALACE_PLAYER_WORDS, ...additions },
  SEA_OF_INK_PLAYER_MAP_IDS = [...PALACE_PLAYER_MAP_IDS, ...Object.keys(SEA_OF_INK_IDS)],
  SEA_OF_INK_PLAYER_TRIALS = { ...PALACE_PLAYER_TRIALS };
