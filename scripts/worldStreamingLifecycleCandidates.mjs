// Private second revision; every earlier candidate/receipt is retained. No applicator.
import fs from 'node:fs/promises';
import crypto from 'node:crypto';
import assert from 'node:assert/strict';
import { transform } from 'esbuild';
import { worldStreamingReplace } from './worldStreamingCandidates.mjs';
const sha = (b) => crypto.createHash('sha256').update(b).digest('hex');
export async function worldStreamingLifecycleCandidates() {
  const native = JSON.parse(
    await fs.readFile('.local/worldStreaming/worldStreaming-candidates.json')
  );
  const legacy = JSON.parse(
    await fs.readFile('.local/worldStreaming/worldStreaming-legacy-candidates.json')
  );
  const previous = [...native.receipts, ...legacy.receipts];
  for (const row of previous) {
    assert.equal(
      sha(await fs.readFile(row.sharedSource)),
      row.beforeSHA256,
      'Shared source drift: ' + row.sharedSource
    );
    assert.equal(
      sha(await fs.readFile(row.privateCandidate)),
      row.afterSHA256,
      'Earlier private candidate drift'
    );
  }
  const original = await fs.readFile('src/game/PhaserGame.jsx', 'utf8');
  let game = original;
  game = worldStreamingReplace(
    game,
    '{ onSceneReady, onCanvasRectChange }',
    '{ onSceneReady, onCanvasRectChange, worldStreamingOptions }'
  );
  const start = game.indexOf('    const game = new Phaser.Game(config);'),
    end = game.indexOf('    // When WorldScene is ready', start);
  assert(start > 0 && end > start);
  game =
    game.slice(0, start) +
    `    if(typeof worldStreamingOptions?.stopMedia!=='function')throw Error('Owned media stop binding is required');
    let disposed=false,cleanupCanvasRect=()=>{},ownedOverlay=null;
    const hosts=new WeakMap();
    const life=createWorldStreamingLifecycle({
      createGame(){
        const host=createWorldStreamingLegacyHost(worldStreamingOptions);
        const instance=new Phaser.Game({...config,callbacks:{...config.callbacks,preBoot(game){config.callbacks?.preBoot?.(game);game.registry.set('worldStreamingLegacyHost',host);}}});
        hosts.set(instance,host);return instance;
      },
      disposeGame:instance=>worldStreamingDisposeLegacyGame(instance,hosts.get(instance)),
      stopMedia:()=>worldStreamingOptions.stopMedia(),
      onFailure:error=>worldStreamingOptions.onFailure?.(error),
      onGame(instance){
        cleanupCanvasRect();cleanupCanvasRect=()=>{};
        if(ownedOverlay){ownedOverlay.destroy();if(window.__PERF_OVERLAY__===ownedOverlay)delete window.__PERF_OVERLAY__;ownedOverlay=null;}
        const old=gameRef.current;gameRef.current=instance;
        if(import.meta.env.DEV){if(instance){window.__PHASER_GAME__=instance;window.__GOGO_STORE__=store;}else if(window.__PHASER_GAME__===old)delete window.__PHASER_GAME__;}
        if(instance)cleanupCanvasRect=subscribeToCanvasRect(instance,rect=>onCanvasRectChangeRef.current?.(rect));
      }
    });

` +
    game.slice(end);
  game = worldStreamingReplace(
    game,
    '    EventBus.once(EVENTS.SCENE_READY, async () => {',
    `    const actualSceneReady=async (actualScene) => {
      const game=gameRef.current;
      if(disposed||!game||actualScene!==game.scene.getScene('WorldScene'))return;`
  );
  game = worldStreamingReplace(
    game,
    '          const overlay = new PerfOverlay(worldScene);',
    `          if(disposed||gameRef.current!==game||worldScene.worldStreamingDisposed)return;
          if(ownedOverlay)return;
          const overlay = new PerfOverlay(worldScene);ownedOverlay=overlay;`
  );
  const readyEnd = game.indexOf('    });\n\n    return () => {'),
    effectEnd = game.indexOf('  }, []);', readyEnd);
  assert(readyEnd > 0 && effectEnd > readyEnd);
  game =
    game.slice(0, readyEnd) +
    `    };
    EventBus.on(EVENTS.SCENE_READY,actualSceneReady);
    return ()=>{disposed=true;EventBus.off(EVENTS.SCENE_READY,actualSceneReady);life.dispose();};
` +
    game.slice(effectEnd);
  game =
    "import {createWorldStreamingLifecycle,worldStreamingDisposeLegacyGame} from '../services/worldStreamingLifecycle.js';\nimport {createWorldStreamingLegacyHost} from '../services/worldStreamingLegacyHost.js';\n" +
    game;
  const dir = '.local/worldStreaming/candidate/worldStreaming-v2';
  await fs.mkdir(dir, { recursive: true });
  const rows = [];
  for (const row of previous) {
    let text = await fs.readFile(row.privateCandidate, 'utf8');
    const name = row.privateCandidate.split('/').at(-1).replace('.partial.', '.lifecycle.');
    if (row.sharedSource === 'src/game/PhaserGame.jsx') text = game;
    if (row.sharedSource === 'src/game/scenes/BootScene.js')
      text = worldStreamingReplace(
        text,
        '    this.loadFailed = false;',
        `    this.loadFailed = false;
    const host=this.registry.get('worldStreamingLegacyHost');
    if(!host||!host.canEnter(host.destination,host.context()))throw Error('Legacy journey is not ready');`
      );
    if (row.sharedSource === 'src/components/Opening/OpeningWorld.jsx') {
      text = text.replace(
        "if(status.phase==='failed')setError(status.message);",
        "if(status.phase==='failed'||status.phase==='recovery-failed')setError(status.message);"
      );
      text = worldStreamingReplace(
        text,
        '      disposeGame:worldStreamingDisposeOpeningGame,',
        `      disposeGame:worldStreamingDisposeOpeningGame,
      onFailure:error=>{setReady(false);setError(error.message);},`
      );
    }
    if (row.sharedSource === 'src/game/scenes/OpeningScene.js')
      text = worldStreamingReplace(
        text,
        "message: error.message + '. Your last usable place is retained.'",
        'message: error.message'
      );
    await transform(text, {
      loader: name.endsWith('jsx') ? 'jsx' : 'js',
      target: 'es2022',
      format: 'esm',
    });
    const file = dir + '/' + name;
    await fs.writeFile(file, text);
    rows.push({
      sharedSource: row.sharedSource,
      beforeSHA256: row.beforeSHA256,
      privateCandidate: file,
      afterSHA256: sha(text),
      syntaxTransform: true,
      applied: false,
    });
  }
  const receipt = {
    schema: 2,
    sourceOnly: true,
    sharedWrites: 0,
    actualBuild: false,
    actualBrowser: false,
    receipts: rows,
    predecessors: [
      {
        file: '.local/worldStreaming/worldStreaming-candidates.json',
        sha256: sha(await fs.readFile('.local/worldStreaming/worldStreaming-candidates.json')),
      },
      {
        file: '.local/worldStreaming/worldStreaming-legacy-candidates.json',
        sha256: sha(
          await fs.readFile('.local/worldStreaming/worldStreaming-legacy-candidates.json')
        ),
      },
    ],
    exactLimits: [
      'Host commit must be synchronous and atomic, with no ready observer throwing after acknowledged save effects.',
      'Native/legacy renderers share one actual DESTROY handover barrier. Unsupported legacy interior/battle/appearance transitions block application until finite scene bindings exist.',
      'Actual Firefox memory, renderer costs, offline/fault journeys and native/human/owner acceptance remain pending.',
      'The old full atlas and frozen Boatyard before guards are preserved; any new atlas must form an explicit separately verified source cohort.',
    ],
  };
  await fs.writeFile(
    '.local/worldStreaming/worldStreaming-lifecycle-candidates.json',
    JSON.stringify(receipt, null, 2) + '\n'
  );
  console.log(
    JSON.stringify({
      privateGuardedCandidates: rows.length,
      previousCandidatesRetained: true,
      syntaxOnly: true,
      sharedWrites: 0,
      actualBrowser: false,
    })
  );
  return receipt;
}
if (process.argv[1] === new URL(import.meta.url).pathname)
  await worldStreamingLifecycleCandidates();
