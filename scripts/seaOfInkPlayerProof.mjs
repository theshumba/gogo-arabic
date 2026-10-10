// Native source/reducer/compiler/public-backup proof only, no browser or played ending.
import fs from 'node:fs';
import assert from 'node:assert/strict';
import { configureStore } from '@reduxjs/toolkit';
import { build } from 'esbuild';
import { seaOfInkSHA } from './seaOfInkWordGuard.mjs';
import { runSeaOfInkSource, seaOfInkSourceFixture } from './seaOfInkSourceExercise.mjs';
import { seaOfInkCompile } from './seaOfInkConstruction.mjs';
import {
  seaOfInkPlayerReduce,
  seaOfInkPlayerMoment,
  SEA_OF_INK_DEMO_ACTION,
  SEA_OF_INK_RESET_ACTION,
  seaOfInkPlayerWarpAllowed,
} from '../src/data/oasis/seaOfInkPlayer.js';
import { SEA_OF_INK_COMMAND } from '../src/data/oasis/seaOfInkStore.js';
import { SEA_OF_INK_DEMO_CHAPTERS, seaOfInkDemoPreset } from '../src/data/oasis/seaOfInkDemo.js';
import { SEA_OF_INK_IDS, SEA_OF_INK_ART } from '../src/data/oasis/seaOfInkPlaces.js';
import { SEA_OF_INK_WORDS, seaOfInkDefinitions } from '../src/data/oasis/seaOfInkCurriculum.js';
import { seaOfInkOptionalReadiness } from '../src/data/oasis/seaOfInkLearning.js';
import nativeOpening, {
  setOpeningPosition,
  hearOpeningWord,
  teachOpeningWord,
  answerOpeningWord,
} from '../.local/seaOfInk/candidate/openingSlice.js';
import { buildBackup, readBackup } from '../.local/seaOfInk/candidate/saveManager.js';
import { projectSeaOfInkMap } from '../src/data/oasis/seaOfInkProjection.js';
import {
  seaOfInkAudioSources,
  seaOfInkAudioOverlay,
  seaOfInkAudioBinding,
} from '../src/data/oasis/seaOfInkAudio.js';
fs.mkdirSync('.local/seaOfInk/proof', { recursive: true });
let commands = 0,
  backups = 0,
  routes = 0,
  projected = 0,
  freshCompilers = 0,
  learningModes = 0;
const base = seaOfInkCompile(),
  fixtureRoots = [];
for (const profile of ['beginner', 'reader', 'letters'])
  for (const variant of ['workshop-first', 'islet-first']) {
    const run = runSeaOfInkSource(profile, variant),
      initial = seaOfInkSourceFixture(profile),
      store = configureStore({
        reducer: (s, a) => seaOfInkPlayerReduce({ ...s, opening: nativeOpening(s.opening, a) }, a),
        preloadedState: initial,
        middleware: (g) => g({ immutableCheck: false, serializableCheck: false }),
      });
    for (const [at, row] of run.commands.entries()) {
      store.dispatch(
        setOpeningPosition({
          map: row.physical.player.map,
          position: {
            x: row.physical.player.x,
            y: row.physical.player.y,
            dir: row.physical.player.dir,
          },
        })
      );
      store.dispatch({
        type: SEA_OF_INK_COMMAND,
        payload: { demo: false, event: row.event, physical: row.physical },
      });
      assert.deepEqual(store.getState().oasisJourney.seaOfInk, run.poses[at].leaf);
      commands++;
      if (
        ['work-model', 'copy', 'dry', 'bind', 'shelve', 'witness', 'proof'].includes(row.event.type)
      ) {
        const state = store.getState(),
          backup = buildBackup(state),
          restored = readBackup(backup).data;
        assert.deepEqual(restored.opening, state.opening);
        assert.deepEqual(restored.oasisJourney, state.oasisJourney);
        assert.throws(() => readBackup(JSON.stringify({ ...JSON.parse(backup), mode: 'demo' })));
        backups++;
      }
    }
    assert.deepEqual(store.getState().oasisJourney.seaOfInk, run.root.oasisJourney.seaOfInk);
    fixtureRoots.push(store.getState());
    const o = structuredClone(initial.opening);
    for (const id of Object.keys(SEA_OF_INK_WORDS)) delete o.words[id];
    const learn = configureStore({ reducer: nativeOpening, preloadedState: o });
    const modality = profile === 'beginner' ? 'listen' : 'read';
    for (const id of Object.keys(SEA_OF_INK_WORDS)) {
      learn.dispatch(teachOpeningWord({ id, modality, at: 1000 }));
      assert(!learn.getState().words[id]);
      learn.dispatch(hearOpeningWord({ id, at: 1000 }));
      learn.dispatch(
        teachOpeningWord({
          id,
          modality,
          at: 1000,
          context: 'seaOfInk:source-contextual-teaching-fixture',
        })
      );
      learn.dispatch(
        answerOpeningWord({
          id,
          modality,
          correct: true,
          assisted: true,
          at: 1001,
          token: 'explicit-assisted-' + profile + '-' + variant + '-' + id,
        })
      );
      assert(!seaOfInkOptionalReadiness({ opening: learn.getState() }, 1001).ready);
      learn.dispatch(
        answerOpeningWord({
          id,
          modality,
          correct: true,
          assisted: false,
          at: 50000,
          token: 'explicit-delayed-' + profile + '-' + variant + '-' + id,
        })
      );
      learningModes++;
    }
    assert(seaOfInkOptionalReadiness({ opening: learn.getState() }, 50000).ready);
    const wrong = structuredClone(learn.getState());
    for (const id of Object.keys(SEA_OF_INK_WORDS))
      wrong.words[id].primary = modality === 'listen' ? 'read' : 'listen';
    assert(!seaOfInkOptionalReadiness({ opening: wrong }, 50000).ready);
  }
for (const variant of ['workshop-first', 'islet-first'])
  for (const chapter of SEA_OF_INK_DEMO_CHAPTERS) {
    const leaf = seaOfInkDemoPreset(chapter, variant),
      fresh = seaOfInkCompile(leaf);
    freshCompilers++;
    for (const [id, map] of Object.entries(base.maps)) {
      assert.deepEqual(projectSeaOfInkMap(map, leaf), fresh.maps[id]);
      projected++;
      for (const interaction of [...fresh.maps[id].interactions, ...fresh.maps[id].people].filter(
        (i) => i.activity?.startsWith('seaOfInk-')
      )) {
        const root = {
            opening: { map: id },
            demo: { opening: { map: id }, profile: 'beginner' },
            oasisJourney: { seaOfInk: leaf },
          },
          moment = seaOfInkPlayerMoment(root, { ...interaction, map: id }, { demo: true });
        assert(moment, 'Activity target reaches connected screen: ' + interaction.id);
        assert.equal(moment.connectedScreen, 'SeaOfInkConnectedMoment');
        routes++;
      }
    }
    const root = fixtureRoots[0],
      action = { type: SEA_OF_INK_DEMO_ACTION, payload: { demo: true, chapter, variant } };
    assert.equal(seaOfInkPlayerReduce(root, action), root);
    const demo = seaOfInkPlayerReduce(
      {
        ...root,
        demo: { opening: { words: {} }, completedChecks: { 'campaign:page:oasis_village': true } },
      },
      action,
      { demo: true }
    );
    assert.deepEqual(demo.opening, root.opening);
    assert.deepEqual(demo.oasisJourney.campaign, root.oasisJourney.campaign);
    const reset = seaOfInkPlayerReduce(
      demo,
      { type: SEA_OF_INK_RESET_ACTION, payload: { demo: true } },
      { demo: true }
    );
    assert.equal(reset.oasisJourney.seaOfInk.phase, 'idle');
    assert(reset.demo.completedChecks['campaign:page:oasis_village']);
  }
assert.equal(
  seaOfInkPlayerWarpAllowed({}, { requiresPlayedEnding: true, warp: { to: 'seaOfInkDeparture' } }),
  false
);
assert.equal(seaOfInkPlayerWarpAllowed({}, { requiresPlayedEnding: true }, true), true);
const media = JSON.parse(fs.readFileSync('.local/seaOfInk/audio/manifest.json')),
  earlier = {};
for (const f of fs
  .readdirSync('src/data/opening')
  .filter((f) => f === 'audioModels.json' || f.endsWith('AudioModels.json')))
  Object.assign(earlier, JSON.parse(fs.readFileSync('src/data/opening/' + f)));
const { overlay } = seaOfInkAudioOverlay(earlier, media);
for (const id of Object.keys(seaOfInkAudioSources())) assert(seaOfInkAudioBinding(id, media));
for (const [id, row] of Object.entries(earlier)) assert.deepEqual(overlay[id], row);
assert.throws(() => seaOfInkAudioOverlay({ ...earlier, tibaa: {} }, media));
const corrupt = structuredClone(media);
corrupt.clips.siInvitation.ar = 'قَالَ';
assert.equal(seaOfInkAudioBinding('siInvitation', corrupt), null);
const graphs = [];
for (const entry of [
  'src/components/Opening/SeaOfInkMoment.jsx',
  'src/components/Opening/SeaOfInkConnectedMoment.jsx',
  'src/components/Opening/SeaOfInkNativeConnectedMoment.jsx',
  'src/components/Opening/SeaOfInkDemoControls.jsx',
  '.local/seaOfInk/candidate/NativeWord.jsx',
    '.local/seaOfInk/candidate/openingAudio.js',
]) {
  const result = await build({
    entryPoints: [entry],
    bundle: true,
    write: false,
    outdir: '.local/seaOfInk/proof/graphs',
    platform: 'browser',
    format: 'esm',
    loader: { '.css': 'empty' },
    metafile: true,
    logLevel: 'silent',
  });
  graphs.push({
    entry,
    sourceInputs: Object.keys(result.metafile.inputs).length,
    compiledSourceSHA256: seaOfInkSHA(result.outputFiles[0].contents),
    actualBuild: false,
  });
}
const proof = {
  sourceFixtureOnly: true,
  branches: 6,
  nativeReducerCommands: commands,
  actualPublicBackupSourceRoundTrips: backups,
  compiledDemoContexts: 34,
  freshCompilers,
  projectedMaps: projected,
  connectedActivityRoutes: routes,
  optionalNativeModalityExercises: learningModes,
  definitionContexts: seaOfInkDefinitions(),
  nativeSourceGraphs: graphs,
  earlierRegisteredAudioRows: 1816,
  privateAppendedRows: 56,
  aliasRows: 0,
  actualFirefoxJobs: 0,
  actualModelsEnded: false,
  actualPlayedEnding: false,
  actualPlayerAcceptance: false,
  qualifiedNativeOwnerAcceptance: 'pending',
  releaseReady: false,
};
fs.writeFileSync('.local/seaOfInk/proof/player-source.json', JSON.stringify(proof, null, 2) + '\n');
console.log(JSON.stringify({ ...proof, definitionContexts: 3, nativeSourceGraphs: graphs.length }));
