// Private copies of actual root-prepared native source. No shared source application.
import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import { seaOfInkSHA } from './seaOfInkWordGuard.mjs';
const root = process.cwd(),
  out = '.local/seaOfInk/candidate',
  base = JSON.parse(fs.readFileSync('.local/palacePlayerIntegration/candidate-source.json')),
  receipts = [];
fs.mkdirSync(out, { recursive: true });
const names = [
  'learning.js',
  'openingSlice.js',
  'NativeWord.jsx',
  'OpeningLesson.jsx',
  'DemoCheckActionsNormal.jsx',
  'saveManager.js',
  'questionChoices.js',
  'openingAudio.js',
];
for (const name of names) {
  const original = '.local/palacePlayerIntegration/candidate/' + name,
    row =
      base.receipts.find((r) => r.candidate === original) ||
      (name === 'openingAudio.js'
        ? { candidateSHA256: '06ce09ec0651646d3d7c6d9373b85e3dd8704f8bb85161c2fa217359af13e554' }
        : null);
  assert(row, 'Guarded root candidate ' + name);
  const bytes = fs.readFileSync(original);
  assert.equal(seaOfInkSHA(bytes), row.candidateSHA256, original);
  let source = bytes.toString('utf8');
  if (name === 'learning.js')
    source = source
      .replace('PALACE_PLAYER_WORDS as WORDS', 'SEA_OF_INK_PLAYER_WORDS as WORDS')
      .replace(
        'src/data/oasis/palacePlayerIntegrationRegistry.js',
        'src/data/oasis/seaOfInkPlayerRegistry.js'
      );
  if (name === 'openingSlice.js')
    source = source
      .replaceAll('PALACE_PLAYER_TRIALS', 'SEA_OF_INK_PLAYER_TRIALS')
      .replaceAll('PALACE_PLAYER_MAP_IDS', 'SEA_OF_INK_PLAYER_MAP_IDS')
      .replaceAll(
        'src/data/oasis/palacePlayerIntegrationRegistry.js',
        'src/data/oasis/seaOfInkPlayerRegistry.js'
      );
  if (name === 'openingAudio.js') {
    source =
      "import{SEA_OF_INK_MEDIA_BINDINGS}from'" +
      root +
      "/src/data/oasis/seaOfInkMediaBindings.js';\n" +
      source;
    const anchor = '// Existing generated Majed clips.';
    assert(source.includes(anchor));
    source = source
      .replace(
        anchor,
        "for(const[id,row]of Object.entries(SEA_OF_INK_MEDIA_BINDINGS.clips)){if(manifest[id])throw Error('Sea of Ink audio ID collision: '+id);manifest[id]=row;}\n" +
          anchor
      )
      .replace('    stop,', '    stop,\n    registeredModels(){return manifest;},');
    const bank = '.local/palacePlayerIntegration/candidate/palaceAudioRegistry.json',
      bytes = fs.readFileSync(bank);
    assert.equal(
      seaOfInkSHA(bytes),
      '2625c184bf53eaaa1ece9e50c94e02b08d877a4e1acef543301bf91f80e66b2e',
      bank
    );
    fs.writeFileSync(out + '/palaceAudioRegistry.json', bytes);
    receipts.push({
      original: bank,
      originalSHA256: seaOfInkSHA(bytes),
      candidate: out + '/palaceAudioRegistry.json',
      candidateSHA256: seaOfInkSHA(bytes),
      sourceOnly: true,
      scope: 'Retained qualified Palace audio rows, exact copy, not registered or played.',
    });
  }
  if (name === 'saveManager.js') {
    source = source
      .replace(
        'palacePlayerValidateJourney as validateOasisJourney',
        'seaOfInkValidateJourney as validateOasisJourney'
      )
      .replace(
        'src/data/oasis/palacePlayerIntegrationStore.js',
        'src/data/oasis/seaOfInkIntegration.js'
      );
    const anchor = '  if (state.oasisLife !== undefined)';
    assert(source.includes(anchor));
    source = source.replace(
      anchor,
      "  validateSeaOfInkRoot(state,{demo:PLAY_MODE==='demo'});\n" + anchor
    );
    source =
      "import{validateSeaOfInkRoot}from'" + root + "/src/data/oasis/seaOfInkSave.js';\n" + source;
  }
  const target = out + '/' + name;
  fs.writeFileSync(target, source);
  receipts.push({
    original,
    originalSHA256: row.candidateSHA256,
    candidate: target,
    candidateSHA256: seaOfInkSHA(source),
    sourceOnly: true,
    scope:
      'Exact native source import rebind, optional three-word/map append, source save root contract; no production application.',
  });
}
const proof = {
  sourceOnly: true,
  actualBuild: false,
  sharedWrites: 0,
  baseReceipt: '.local/palacePlayerIntegration/candidate-source.json',
  baseReceiptSHA256: seaOfInkSHA(
    fs.readFileSync('.local/palacePlayerIntegration/candidate-source.json')
  ),
  receipts,
};
fs.writeFileSync('.local/seaOfInk/candidate-source.json', JSON.stringify(proof, null, 2) + '\n');
console.log(
  JSON.stringify({ privateNativeCandidates: receipts.length, sharedWrites: 0, actualBuild: false })
);
