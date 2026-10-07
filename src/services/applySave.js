import { PLAY_MODE, IS_DEMO, modeURL } from './playMode.js';
import { freshOpeningLearning } from '../data/opening/learning.js';
import { store, persistor } from '../store/store.js';
import { loadSave } from '../store/loadSave.js';
import { freshOasisLife } from '../data/oasis/life.js';
import { freshVillageLife } from '../data/oasis/villageLife.js';
import { freshOasisJourney } from '../data/oasis/journey.js';

/**
 * Puts a loaded save into the live game, writes it to storage, then restarts the game screen so
 * Phaser rebuilds the world from the loaded state instead of the old one.
 * @param {object} data - decoded, migrated slice data from a slot or backup file
 */
export async function applySave(data) {
  const opening = data.opening || freshOpeningLearning();
  store.dispatch(loadSave({ ...data, opening, oasisLife: data.oasisLife || freshOasisLife(), villageLife: data.villageLife || freshVillageLife(), oasisJourney: data.oasisJourney || freshOasisJourney() }));
  await persistor.flush();
  const destination = opening.started && (!opening.facts.roadOpen || data.oasisLife?.town) && !IS_DEMO ? 'opening' : IS_DEMO && data.demo?.opening && data.oasisLife?.town ? 'opening' : 'game';
  window.location.assign(modeURL(PLAY_MODE, destination));
}

/**
 * Asks the browser not to clear this game's storage when the disk gets full.
 * Browsers may say no; the game works either way.
 */
export async function requestPersistentStorage() {
  try {
    if (navigator.storage?.persist && !(await navigator.storage.persisted())) {
      await navigator.storage.persist();
    }
  } catch {
    // Unsupported or refused: saves still work, they are just not protected from eviction.
  }
}
