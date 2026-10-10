import fs from 'node:fs/promises';
import path from 'node:path';
import assert from 'node:assert/strict';
import { fileURLToPath } from 'node:url';
import { baghdadSHA } from './baghdad-shared-proposal.mjs';
import { BAGHDAD_CAMPAIGN_PAGES, freshBaghdad, validateBaghdad, baghdadAvailable } from '../src/data/oasis/baghdad.js';
import { BAGHDAD_WORDS, BAGHDAD_STUDIES } from '../src/data/oasis/baghdadCurriculum.js';
import { BAGHDAD_IDS, BAGHDAD_ART } from '../src/data/oasis/baghdadPlaces.js';
import { baghdadAudioSources } from '../src/data/oasis/baghdadAudio.js';
import { baghdadModality } from '../src/data/oasis/baghdadLearning.js';
const root = import.meta.url.startsWith('file:') ? path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..') : process.cwd();
const privateRoot = path.join(root, '.local/complete-game-evidence');
export const BAGHDAD_BROWSER_LIMITS = 'Future disposable Firefox pointer journeys with actual media ends and persisted saves. No fabricated predecessor, clock override, ended callback fixture, production generation, build or publication. Automated assisted selections and familiar writing are not human listening, speaking, transfer, Arabic or owner acceptance.';
export function validateBaghdadPredecessor(prior, result, profile, stateBytes, backupBytes) {
  assert(['beginner', 'letters', 'reader'].includes(profile));
  assert.equal(result.browser, 'Firefox'); assert.equal(result.mode, 'normal'); assert.equal(result.profile, profile);
  assert.deepEqual(result.errors, []); assert.equal(result.actualEightPageEnding, true);
  assert.equal(result.predecessorFixture, false); assert.equal(result.endingStateSHA256, baghdadSHA(stateBytes)); assert.equal(result.publicBackupSHA256, baghdadSHA(backupBytes));
  assert.equal(prior.opening?.profile, profile, 'Retain the genuine predecessor learner profile');
  assert(baghdadAvailable(prior), 'The real eight distinct pages and completed ending must already exist');
  assert.deepEqual(result.pagesObserved, BAGHDAD_CAMPAIGN_PAGES);
  assert.notEqual(prior.opening.trial?.status, 'active');
  assert.deepEqual(validateBaghdad(prior.oasisJourney.baghdad), freshBaghdad(), 'The predecessor must precede any Baghdad work');
  const backup = JSON.parse(backupBytes.toString('utf8')); assert.equal(backup.format, 'gogo-arabic-save'); assert.equal(backup.mode, 'normal');
  const decoded = JSON.parse(Buffer.from(backup.data, 'base64').toString('utf8'));
  assert.deepEqual(decoded.oasisJourney, prior.oasisJourney); assert.deepEqual(decoded.opening, prior.opening);
  const reused = [...new Set(Object.values(BAGHDAD_STUDIES).flatMap(s => s.words))].filter(id => !BAGHDAD_WORDS[id]);
  for (const id of reused) {
    assert(prior.opening.words[id]?.taughtAt && prior.opening.words[id]?.modalities?.[baghdadModality(prior.opening, id)]?.taughtAt, 'The genuine predecessor must already have contextual word ' + id);
  }
  return prior;
}
async function withinPrivate(name) {
  const real = await fs.realpath(path.resolve(name)), base = await fs.realpath(privateRoot);
  assert(real.startsWith(base + path.sep), 'Use a private disposable evidence path'); return real;
}
export async function baghdadPreflight(profile, predecessorDir) {
  assert(predecessorDir, 'Set GOGO_BAGHDAD_PREDECESSOR to a completed actual eight-page ending evidence directory. Nothing is fabricated.');
  const dir = await withinPrivate(predecessorDir);
  const statePath = await withinPrivate(path.join(dir, 'ending-state.json')), backupPath = await withinPrivate(path.join(dir, 'actual-eight-page-ending-backup.json'));
  const [stateBytes, backupBytes, resultBytes, exit] = await Promise.all([fs.readFile(statePath), fs.readFile(backupPath), fs.readFile(await withinPrivate(path.join(dir, 'result.json'))), fs.readFile(await withinPrivate(path.join(dir, 'exit-code.txt')), 'utf8')]);
  assert.equal(exit.trim(), '0'); const result = JSON.parse(resultBytes), prior = validateBaghdadPredecessor(JSON.parse(stateBytes), result, profile, stateBytes, backupBytes);
  assert.equal(result.pageEvidence?.length, 8, 'Require each actual predecessor page receipt');
  for (const [i, e] of result.pageEvidence.entries()) {
    assert.equal(e.world, BAGHDAD_CAMPAIGN_PAGES[i]);
    const [bytes, receiptBytes] = await Promise.all([fs.readFile(await withinPrivate(e.statePath)), fs.readFile(await withinPrivate(e.resultPath))]);
    assert.equal((await fs.readFile(await withinPrivate(e.exitPath),'utf8')).trim(),'0');
    assert.equal(baghdadSHA(bytes), e.stateSHA256); assert.equal(baghdadSHA(receiptBytes), e.resultSHA256);
    const state = JSON.parse(bytes), receipt = JSON.parse(receiptBytes);
    assert.equal(state.opening?.profile, profile); assert.deepEqual(state.oasisJourney?.campaign?.pages,BAGHDAD_CAMPAIGN_PAGES.slice(0,i+1));
    assert.equal(receipt.browser, 'Firefox'); assert.equal(receipt.mode, 'normal'); assert.equal(receipt.profile, profile); assert.deepEqual(receipt.errors, []);
  }
  return { prior, backupBytes, dir, statePath, stateSHA256: baghdadSHA(stateBytes), backupSHA256: baghdadSHA(backupBytes), resultSHA256: baghdadSHA(resultBytes) };
}
export async function baghdadRuntimePreflight() {
  const registration = {'src/data/oasis/journey.js':'baghdad:validateBaghdad', 'src/store/slices/oasisJourneySlice.js':'baghdadEvent', 'src/components/Opening/OpeningWorld.jsx':'BaghdadConnectedMoment', 'src/data/opening/placements.js':'BAGHDAD_SPACES', 'src/game/scenes/OpeningScene.js':'baghdadAvailable', 'src/services/openingAudio.js':'baghdadAudioModels'};
  const hashes = {};
  for (const [file, marker] of Object.entries(registration)) { const bytes = await fs.readFile(path.join(root, file)); assert(bytes.toString().includes(marker), 'Shared runtime not registered: ' + file); hashes[file] = baghdadSHA(bytes); }
  const manifestPath = 'src/data/opening/baghdadAudioModels.json', manifestBytes = await fs.readFile(path.join(root, manifestPath)), manifest = JSON.parse(manifestBytes);
  hashes[manifestPath] = baghdadSHA(manifestBytes);
  for (const [id, source] of Object.entries(baghdadAudioSources())) {
    assert.equal(manifest[id]?.ar, source.ar, 'Registered exact model ' + id); assert.equal(manifest[id]?.nativeHumanRecording,false); assert.equal(manifest[id]?.generatedForBaghdad,true); assert.equal(manifest[id]?.review, 'pending-native-review');
    assert(/^[a-zA-Z0-9_-]+\.wav$/.test(manifest[id].file), 'Confine audio to a registered WAV basename');
    const name = 'public/assets/opening/audio/' + manifest[id].file, bytes = await fs.readFile(path.join(root, name));
    assert(bytes.length > 44 && bytes.toString('ascii', 0, 4) === 'RIFF'); assert.equal(baghdadSHA(bytes),manifest[id].sha256,'Exact registered clip bytes '+id); hashes[name] = baghdadSHA(bytes);
  }
  for (const key of [...Object.keys(BAGHDAD_ART), ...Object.keys(BAGHDAD_IDS).map(id => 'ground-' + id), 'people', ...Object.keys(BAGHDAD_WORDS).map(id => 'word-' + id)]) {
    const name = 'public/assets/opening/' + key + '.png'; hashes[name] = baghdadSHA(await fs.readFile(path.join(root, name)));
  }
  const owned=JSON.parse(await fs.readFile(path.join(root,'docs/complete-game/baghdad-owned-files.json'),'utf8'));
  for(const name of owned.files.filter(name=>name.startsWith('src/')||name.startsWith('scripts/')))hashes[name]=baghdadSHA(await fs.readFile(path.join(root,name)));
  const sw = await fs.readFile(path.join(root, 'dist/sw.js'));  hashes['dist/sw.js'] = baghdadSHA(sw);
  return hashes;
}
export function assertBaghdadEarlierPreserved(final, prior) {
  for (const [id, value] of Object.entries(prior.oasisJourney)) if (id !== 'baghdad') assert.deepEqual(final.oasisJourney[id], value, 'Earlier story/page/ending ' + id);
  for (const key of ['letters', 'facts', 'trial', 'trialHistory', 'exchanges', 'requests']) assert.deepEqual(final.opening[key], prior.opening[key], 'Earlier learning ' + key);
  for (const [id, value] of Object.entries(prior.opening.words)) assert.deepEqual(final.opening.words[id], value, 'Earlier exact word ' + id);
}
