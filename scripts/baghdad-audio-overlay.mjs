import { readFileSync, writeFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import assert from 'node:assert/strict';
import { baghdadAudioOverlay } from '../src/data/oasis/baghdadAudio.js';
import { BAGHDAD_CONVERSATION_WORDS } from '../src/data/oasis/baghdadLearning.js';
import { BAGHDAD_WORDS } from '../src/data/oasis/baghdadCurriculum.js';
const out = '.local/complete-game-evidence/baghdad/audio', sha = b => createHash('sha256').update(b).digest('hex');
const manifests = ['audioModels', 'mountainHealerAudioModels', 'mountainHearthAudioModels', 'mountainWeatherAudioModels', 'mountainShelterAudioModels', 'mountainPassAudioModels'].map(id => 'src/data/opening/' + id + '.json');
const earlier = Object.assign({}, ...manifests.map(path => JSON.parse(readFileSync(path))));
const reused = [...new Set(Object.values(BAGHDAD_CONVERSATION_WORDS).flat())].filter(id => !Object.hasOwn(BAGHDAD_WORDS, id));
const guards = Object.fromEntries([...manifests, 'src/data/oasis/roadCurriculum.js', ...reused.map(id => { assert(earlier[id], 'Existing word has no established model: ' + id); return 'public/assets/opening/audio/' + earlier[id].file; })].map(path => [path, sha(readFileSync(path))]));
const privateManifest = JSON.parse(readFileSync(out + '/manifest.json')), overlay = baghdadAudioOverlay(earlier, privateManifest);
for (const [id, row] of Object.entries(earlier)) assert.deepEqual(overlay[id], row, 'An existing model changed: ' + id);
for (const [id, clip] of Object.entries(privateManifest.clips)) { assert.equal(sha(readFileSync(out + '/' + clip.file)), clip.sha256, id + ': private audio hash differs'); assert.equal(sha(readFileSync(out + '/' + id + '.decoded.wav')), clip.decodedSha256, id + ': private decoded hash differs'); }
const after = Object.fromEntries(Object.keys(guards).map(path => [path, sha(readFileSync(path))])); assert.deepEqual(after, guards);
writeFileSync(out + '/overlay.json', JSON.stringify({ sourceOnly: true, productionImports: 0, nativeHumanRecording: false, nativeReview: 'pending', earlierRowsPreserved: Object.keys(earlier).length, contextualReusedWords: reused, guardedSourceAndMedia: guards, protectedChanged: [], overlay }, null, 2) + '\n');
process.stdout.write(JSON.stringify({ privateModels: Object.keys(privateManifest.clips).length, earlierModelsPreserved: Object.keys(earlier).length, contextualReusedWords: reused.length, byteGuards: Object.keys(guards).length, protectedChanged: [], productionImports: 0 }) + '\n');
