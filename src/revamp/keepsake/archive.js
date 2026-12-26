// Save files are deliberately confined to this game. Never sweep localStorage, the legacy
// account or Redux persistence into a file. Device preferences stay on the device.
import { WORDS, freshOpeningLearning, reuseOpeningToolWord } from '../../data/opening/learning.js';
import { NATIVE_TRIALS } from '../../data/oasis/districtTrials.js';
import { restoreLog } from '../reading/storage.js';
import { restore as readKnots } from '../thread/journal.js';
import { isRoads } from '../threeRoads/archive.js';
import { isEpisodes } from '../episodes/archive.js';
import { isBalcony } from '../study/paths/archive.js';
import { isHands } from '../hands/archive.js';
import { isMumsRoad } from '../mumsRoad/archive.js';
import { isInquiry } from '../inquiry/progress.js';
import { isWriters } from '../writers/archive.js';
import { isCard } from '../bookshelf/campCard.js';
import { isThread } from '../bookshelf/blueThread.js';
import { isLongMarks } from '../bookshelf/longMarks.js';
import { isBookshelf } from '../bookshelf/progress.js';
import { isConversations } from '../conversations/progress.js';
import { isEvenings } from '../evenings/log.js';
import { isCorrespondence } from '../letters/correspondence.js';
import { BUILT_PLACES } from '../places.js';

const prefix = 'gogo-revamp:';
const tag = 'gogo-arabic-journey';
const version = 1;
export const maxBytes = 16 * 1024 * 1024;
export const portable = [
  'place',
  'look',
  'last-seen',
  'active-arabic-v1',
  'journey-pinned',
  'pages-seen',
  'post-v1',
  'correspondence-v1',
  'evenings-v1',
  'conversations-v1',
  'bookshelf-v1',
  'long-readings-v1',
  'blue-thread-v1',
  'camp-seat-v1',
  'writers-v1',
  'inquiry-v1',
  'hands-v1',
  'balcony-v1',
  'episodes-v1',
  'three-roads-v1',
  'mums-road-v1',
  'beacons-v1',
  'lantern-coast-v1',
  'careers-v1',
  'practice-v1',
  'expeditions-v1',
  'field-guide-v1',
  'homestead-v1',
  'town-v1',
  'vault-v1',
  'household-v1',
  'current-activity',
  'placement-v1',
  'character-v1',
  'journal-v1',
  'learning-v1',
  'library-v1',
  'projects-v1',
  'district-life-v1',
  'workshop-v1',
  'league-v1',
  'calendar-v1',
  'trails-v1',
  'campaign-v1',
  'challenges-v1',
];
const record = (x) => x !== null && typeof x === 'object' && !Array.isArray(x);
const list = Array.isArray;
function valid(ok, message = 'That file is incomplete or from another game.') {
  if (!ok) throw new Error(message);
}
function safeTree(obj, depth = 0) {
  valid(depth < 50);
  if (obj !== null && typeof obj === 'object') {
    for (const k of Object.keys(obj)) {
      valid(!['__proto__', 'constructor', 'prototype'].includes(k));
      safeTree(obj[k], depth + 1);
    }
  }
}
export function checkOpening(raw) {
  valid(
    record(raw) && raw.version === 1 && record(raw.words) && record(raw.facts) && list(raw.attempts)
  );
  const s = reuseOpeningToolWord({ ...freshOpeningLearning(), ...raw });
  valid(record(s.letters) && record(s.exchanges) && list(s.requests) && list(s.trialHistory));
  valid(!s.profile || ['reader', 'beginner', 'letters'].includes(s.profile));
  for (const [id, w] of Object.entries(s.words)) {
    valid(record(w));
    // Older opening experiments may contain words out of this edition's vocabulary.
    if (w.taughtAt && Object.hasOwn(WORDS, id)) valid(record(w.modalities));
  }
  const t = s.trial;
  if (t?.status === 'active') {
    const district = NATIVE_TRIALS[t.district || 'village'];
    valid(
      district &&
        list(t.words) &&
        t.words.length === district.words.length &&
        Number.isInteger(t.index) &&
        t.index >= 0 &&
        t.index < t.words.length &&
        list(t.missed)
    );
    valid(district.words.every((k) => t.words.includes(k)));
  }
  return s;
}
function checkField(key, value) {
  valid(portable.includes(key) && typeof value === 'string');
  if (['look', 'journey-pinned', 'current-activity', 'last-seen'].includes(key)) {
    valid(value.length <= 180);
    return;
  }
  const data = JSON.parse(value);
  safeTree(data);
  if (key === 'camp-seat-v1') {
    valid(isCard(data) && String(data) === value);
    return;
  }
  if (key === 'blue-thread-v1') {
    valid(value.length <= 144 && isThread(data));
    return;
  }
  if (key === 'pages-seen') {
    valid(list(data) && data.every((p) => typeof p === 'string'));
    return;
  }
  valid(record(data));
  if (key === 'evenings-v1') valid(value.length <= 512 * 1024 && isEvenings(data));
  if (key === 'three-roads-v1') valid(value.length <= 16 * 1024 && isRoads(data));
  if (key === 'episodes-v1') valid(value.length <= 8192 && isEpisodes(data));
  if (key === 'balcony-v1') valid(value.length <= 4096 && isBalcony(data));
  if (key === 'hands-v1') valid(value.length <= 4096 && isHands(data));
  if (key === 'mums-road-v1') valid(value.length <= 16 * 1024 && isMumsRoad(data));
  if (key === 'inquiry-v1') valid(value.length <= 128 * 1024 && isInquiry(data));
  if (key === 'writers-v1') valid(value.length <= 128 * 1024 && isWriters(data));
  if (key === 'long-readings-v1') valid(value.length <= 65536 && isLongMarks(data));
  if (key === 'bookshelf-v1') valid(value.length <= 8192 && isBookshelf(data));
  if (key === 'conversations-v1') valid(value.length <= 8192 && isConversations(data));
  if (key === 'correspondence-v1') valid(value.length <= 8192 && isCorrespondence(data));
  if (key === 'place') {
    const p = data.position;
    valid(
      BUILT_PLACES.includes(data.id) &&
        (!p ||
          (Number.isInteger(p.x) &&
            Number.isInteger(p.y) &&
            ['up', 'down', 'left', 'right'].includes(p.dir)))
    );
  }
  if (key === 'household-v1') {
    valid(
      data.v === 1 &&
        Number.isSafeInteger(data.rev) &&
        data.rev >= 0 &&
        Number.isSafeInteger(data.day) &&
        data.day >= 1 &&
        Number.isSafeInteger(data.coins) &&
        data.coins >= 0
    );
    valid(record(data.farm) && record(data.town) && record(data.market) && list(data.market.trays));
    checkField('homestead-v1', JSON.stringify(data.farm));
    checkField('town-v1', JSON.stringify(data.town));
  }
  if (key === 'homestead-v1')
    valid(
      record(data.crops) &&
        record(data.dishes) &&
        data.day > 0 &&
        record(data.Garden) &&
        record(data.Home)
    );
  if (key === 'town-v1') valid(list(data.inventory) && record(data.friends));
  if (key === 'field-guide-v1') valid(record(data.guide) && list(data.tank) && list(data.care));
  if (key === 'expeditions-v1')
    valid(record(data.visited) && record(data.done) && record(data.health));
  if (key === 'beacons-v1') valid(record(data.results) && Number.isInteger(data.runner));
  if (key === 'lantern-coast-v1')
    valid(
      data.version === 1 &&
        data.clubJoined === true &&
        list(data.areas) &&
        data.areas.length === 18 &&
        list(data.picks) &&
        data.picks.length === 5 &&
        (data.active === null || record(data.active))
    );
  if (key === 'journal-v1') readKnots(data);
  if (key === 'library-v1') restoreLog(data);
  if (key === 'vault-v1') valid(record(data.bests) && Number.isInteger(data.course));
  if (key === 'practice-v1')
    for (const values of [data.units, data.seen]) {
      valid(
        record(values) && Object.values(values).every((n) => Number.isSafeInteger(n) && n >= 0)
      );
    }
  if (key === 'careers-v1') valid(record(data.books));
}
export function snapshot(opening, storage = globalThis.localStorage) {
  const fields = {};
  for (const suffix of portable) {
    const value = storage.getItem(prefix + suffix);
    if (value !== null) {
      checkField(suffix, value);
      fields[suffix] = value;
    }
  }
  // Import backups may contain a second learner's earlier experiment.
  const story = JSON.parse(JSON.stringify(opening));
  delete story.importBackup;
  delete story._persist;
  safeTree(story);
  return { game: tag, version, created: Date.now(), opening: checkOpening(story), fields };
}
function verify(save) {
  valid(save?.game === tag);
  valid(
    save.version === version,
    'This journey is from a different release. Open it in the version that saved it.'
  );
  valid(
    record(save.fields) &&
      Number.isSafeInteger(save.created) &&
      Number.isFinite(new Date(save.created).getTime())
  );
  safeTree(save);
  const opening = checkOpening(save.opening);
  for (const [suffix, value] of Object.entries(save.fields)) checkField(suffix, value);
  return { ...save, opening };
}
async function digest(body) {
  const data = new TextEncoder().encode(body);
  valid(
    data.byteLength <= maxBytes,
    'This save is too large. Your current journey has not changed.'
  );
  const bytes = await crypto.subtle.digest('SHA-256', data);
  return Array.from(new Uint8Array(bytes), (x) => x.toString(16).padStart(2, '0')).join('');
}
// Keep the tactical simulation out of a beginner’s title screen. A coast
// file still needs its full rules checked before it can replace another save.
async function checkCrossing({ fields }) {
  const raw = fields['lantern-coast-v1'];
  if (raw == null) return;
  const { readCoast } = await import('../beacons/straits/logbook.js');
  valid(
    !readCoast(0, 1, { getItem: () => raw }).failed,
    'The Lantern Coast log is incomplete. Choose another journey file.'
  );
}
export async function encode(save) {
  verify(save);
  await checkCrossing(save);
  const body = JSON.stringify(save);
  const content = JSON.stringify({ journey: save, checksum: await digest(body) });
  valid(new TextEncoder().encode(content).length <= maxBytes, 'This save is too large to move.');
  return content;
}
export async function decode(content) {
  valid(typeof content === 'string' && content.length <= maxBytes);
  let parsed;
  try {
    parsed = JSON.parse(content);
  } catch {
    throw new Error('That file could not be read. Choose a GoGo journey file.');
  }
  valid(record(parsed?.journey) && typeof parsed.checksum === 'string');
  const save = verify(parsed.journey);
  valid(
    parsed.checksum === (await digest(JSON.stringify(parsed.journey))),
    'The file changed or was damaged. Please use another copy.'
  );
  await checkCrossing(save);
  return save;
}
function replaceFields(fields, storage) {
  for (const name of portable) if (!Object.hasOwn(fields, name)) storage.removeItem(prefix + name);
  for (const [k, v] of Object.entries(fields)) storage.setItem(prefix + k, v);
}
// Called from the title only, with the current journey already archived. Restore interleaving
// activity writes last. Keep a snapshot until the browser acknowledges the new record.
export function restore(save, previous, commit, storage = globalThis.localStorage) {
  const incoming = verify(save);
  const prior = verify(previous);
  const main = prefix + 'story-v1';
  const before = storage.getItem(main);
  try {
    replaceFields(incoming.fields, storage);
    // Also write this in the development world. Its Redux backing store is separate.
    storage.setItem(main, JSON.stringify(incoming.opening));
    commit(incoming.opening);
  } catch {
    storage.removeItem(main);
    for (const suffix of portable) storage.removeItem(prefix + suffix);
    replaceFields(prior.fields, storage);
    if (before !== null) storage.setItem(main, before);
    throw new Error(
      'The browser could not fit that journey. Your previous save is still in place.'
    );
  }
}
export function details(save) {
  const place = JSON.parse(save.fields.place || '{}').id || 'bedroom';
  const n = Object.values(save.opening.words).filter((w) => w?.heardAt).length;
  return {
    place,
    words: n,
    when: new Date(save.created).toLocaleString('en-GB', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    }),
  };
}
