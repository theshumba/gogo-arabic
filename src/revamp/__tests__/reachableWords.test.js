import { describe, it, expect } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';
import { WORDS } from '../../data/opening/learning.js';
import { NATIVE_TRIALS } from '../../data/oasis/districtTrials.js';
import { GROVE_NUMBERS } from '../../data/oasis/groveCurriculum.js';
import { SPRING_COLOURS } from '../../data/oasis/springCurriculum.js';
import { BUILT_PLACES } from '../places.js';

// Every word a trial asks for must be findable (a thing to look at in a built place) or taught by a
// story moment. A word that is neither locks the trial forever, as the village trial once was.
const root = path.resolve(__dirname, '..', '..', '..');
const lookWords = new Set();
for (const id of BUILT_PLACES) {
  const place = JSON.parse(fs.readFileSync(path.join(root, 'public/revamp/places', id, 'place.json'), 'utf8'));
  for (const l of place.looks) if (l.word) lookWords.add(l.word);
}
const storyDir = path.resolve(__dirname, '..', 'story');
const storyText = fs.readdirSync(storyDir).map((f) => fs.readFileSync(path.join(storyDir, f), 'utf8')).join('\n');
// A hint map such as find: { musafir: 'in the tents' } teaches nothing (it once hid a word no one could
// find), so hint maps are left out before collecting the words the stories name.
const taughtText = storyText.replace(/find:\s*\{[^}]*\}/g, '');
const storyWords = new Set([...taughtText.matchAll(/'([A-Za-z_0-9]+)'/g)].map((m) => m[1]).filter((w) => WORDS[w]));
const known = new Set([...lookWords, ...storyWords, ...GROVE_NUMBERS, ...(SPRING_COLOURS || [])]);
const BUILT_TRIALS = ['village', 'groves', 'spring', 'souk', 'scholars', 'caravan', 'oasisMaster', 'libraryEntrance', 'binders', 'catalogue', 'script', 'observatory', 'archives', 'libraryMaster',
  'marketArrival', 'provisions', 'makers', 'exchange', 'evening', 'council', 'marketMaster',
  'farmVillage', 'canal', 'orchard', 'animalCare', 'farmWorkshops', 'harvest', 'farmlandMaster',
  'campWelcome', 'campHerds', 'campWeavers', 'campStories', 'campStars', 'campDeparture', 'campMaster',
  'mountainArrival', 'mountainHealer', 'mountainHearth', 'mountainWeather', 'mountainShelter', 'mountainPass', 'mountainMaster',
  'coastalArrival', 'coastalBoatyard', 'coastalTravel', 'coastalIslets', 'coastalDeliveries', 'coastalVoyage', 'coastalMaster',
  'palace_arrival', 'palace_chancery', 'palace_gallery', 'palace_gardens', 'palace_council', 'palace_audience', 'palaceMaster'];

describe('every trial word can be reached', () => {
  for (const key of BUILT_TRIALS) {
    it(key, () => {
      const missing = NATIVE_TRIALS[key].words.filter((w) => !known.has(w));
      expect(missing, `${key} words nobody can find or be taught`).toEqual([]);
    });
  }
});
