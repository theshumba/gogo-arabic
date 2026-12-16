// Local inventory and explicit planning assumptions. Does not read a save or time a learner.
import fs from 'node:fs';
import { NATIVE_TRIALS } from '../../src/data/oasis/districtTrials.js';
import { WORDS } from '../../src/data/opening/learning.js';
import { PROFESSION_DEPTH_PATHS } from '../../src/data/oasis/professionDepthDefinitions.js';
import { professionDepthConversation } from '../../src/data/oasis/professionDepthDialogue.js';
import { targetSeconds } from '../../src/revamp/shell/active.js';

const load = (file) => JSON.parse(fs.readFileSync('src/data/opening/' + file));
const voices = load('elevenV4Audio.json');
const words = [...new Set(Object.values(NATIVE_TRIALS).flatMap((t) => t.words))];
const keys = new Set(words.map((id) => WORDS[id].ar.normalize('NFC')));
const absent = [],
  noPicture = [],
  generated = [];
for (const id of words) {
  const ar = WORDS[id].ar;
  const byName = (speaker) => voices.clips[voices.lookups[JSON.stringify([speaker, 'ar', ar])]];
  const clip =
    byName('Narrator') ||
    ['m4a', 'wav']
      .map(
        (ext) => voices.clips[voices.replacements['public/assets/opening/audio/' + id + '.' + ext]]
      )
      .find((c) => c?.text === ar) ||
    byName('Arabic teacher') ||
    byName('Arabic narrator');
  if (clip && fs.existsSync('public/' + clip.file)) generated.push(id);
  else absent.push(id);
  if (!fs.existsSync('public/assets/opening/word-' + id + '.png')) noPicture.push(id);
}
console.log({
  trialIds: words.length,
  distinctWrittenForms: keys.size,
  v4: generated.length,
  unavailableV4: absent.length,
  missingPictures: noPicture.length,
});
if (process.argv.includes('--list')) console.log({ absent, noPicture });
const orders = new Set();
for (const path of Object.values(PROFESSION_DEPTH_PATHS)) {
  for (const i of path.jobs.keys())
    for (const part of ['request', 'clarify', 'offer']) {
      orders.add(professionDepthConversation(path.id, i, part).ar.normalize('NFC'));
    }
}
// Planning scenario only. A single presentation per distinct form across district and master
// challenges, plus one per distinct commission text after the story. Discard duplicate prices.
// No credit for the outbound route itself, repeat visits, prompts, hints, movement or effects.
const all = new Set([...keys, ...orders]);
console.log({ distinctCommissionTexts: orders.size, uniqueCombined: all.size });
for (const [route, detours] of [
  ['direct', 0],
  ['explorer', 1],
  ['quiet', 0],
]) {
  // For a beginner playing through the manuscript and all six trades. One optional
  // reservation decision in the exploring scenario, with no credit for the wrong bank.
  const projected = keys.size * 3 + (all.size - keys.size) * 6 + detours * 3;
  const learnerTimed = 0;
  console.log({
    route,
    illustrativeSeconds: projected,
    illustrativeGap: Math.max(0, targetSeconds - projected),
    learnerTimedSeconds: learnerTimed,
    unverifiedSeconds: targetSeconds - learnerTimed,
  });
}
