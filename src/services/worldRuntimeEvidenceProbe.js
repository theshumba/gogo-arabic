// Read-only, opt-in instrumentation for a copied evidence host, never a game engine.
export const WORLD_RUNTIME_EVIDENCE_VERSION = 1;
export function installWorldRuntimeEvidenceProbe(game, kind, getState, target = globalThis.window) {
  if (!target || !['native', 'campaign'].includes(kind)) throw Error('An explicit evidence host is required');
  const registry = target.__WORLD_RUNTIME_EVIDENCE__ ||= createWorldRuntimeEvidenceRegistry(target);
  return registry.attach(game, kind, getState);
}
export function createWorldRuntimeEvidenceRegistry(target, now = () => performance.now()) {
  const games = new Map(), seen = new WeakMap(), rows = []; let sequence = 0, dropped = 0;
  const emit = (type, value = {}) => {
    const row = { sequence: ++sequence, type, monotonicMs: now(), ...value };
    if (rows.length === 2048) { rows.shift(); dropped++; } rows.push(row);
    target.dispatchEvent?.(new CustomEvent('world-runtime-evidence', { detail: row })); return row;
  };
  const inspect = (game, kind) => {
    const scene = game.scene?.scenes?.find(s => s.sys?.settings?.key === (kind === 'native' ? 'OpeningScene' : 'WorldScene'));
    const loading = game.scene?.scenes?.some(s => s.load?.isLoading() || s.load?.list?.size || s.load?.inflight?.size || s.load?.queue?.size);
    const drawnGround = kind === 'native' ? Boolean(scene?.walker && scene?.map && scene?.groundArt?.visible && scene?.playerArt?.visible && scene.groundArt.texture?.key && scene.groundArt.texture.key !== '__MISSING') : Boolean(scene?.playerController?.getPlayer() && (scene.usingTiledMap ? Object.values(scene.currentTiledLayers || {}).some(layer => layer.visible && layer.layer?.data?.some(row => row.some(tile => tile.index > 0))) : scene.mapLoader?.groundSprites?.length));
    return { map: scene?.map?.id || scene?.currentZone || null, sceneActive: Boolean(scene?.sys?.isActive()), loading: Boolean(loading), drawnGround, canvasAttached: Boolean(game.canvas?.isConnected), rendererPresent: Boolean(game.renderer), loopRunning: Boolean(game.loop?.running), frame: game.loop?.frame || 0, deltaMs: game.loop?.delta ?? null, actualFps: game.loop?.actualFps ?? null };
  };
  const attach = (game, kind, getState) => {
    if (!game) return; if (seen.has(game)) return seen.get(game);
    const id = `${kind}-${sequence + 1}`, item = { game, kind, getState, id, lastDraw: null, lastMap: null, lastSample: -Infinity }; games.set(id, item); seen.set(game, id);
    emit('renderer-created', { id, kind, ...inspect(game, kind) });
    const draw = () => {
      const view = inspect(game, kind), at = now();
      // POST_RENDER is Phaser's actual completed draw event. No DOM-ready surrogate.
      if (view.drawnGround && view.sceneActive && !view.loading && view.canvasAttached && view.rendererPresent) {
        item.lastDraw = { ...view, monotonicMs: at, id, kind };
        if (view.map !== item.lastMap || at - item.lastSample >= 1000) { emit('drawn-ready', item.lastDraw); item.lastSample = at; item.lastMap = view.map; }
      }
    };
    game.events.on('postrender', draw);
    game.events.once('destroy', () => {
      emit('renderer-destroy-event', { id, kind, ...inspect(game, kind) });
      // Phaser emits DESTROY before synchronous canvas/renderer teardown finishes.
      queueMicrotask(() => {
        const view = inspect(game, kind); emit('renderer-teardown', { id, kind, ...view, finiteShutdown: !view.rendererPresent && !view.canvasAttached && !view.loopRunning });
        games.delete(id); game.events.off('postrender', draw);
      });
    }); return id;
  };
  const current = kind => [...games.values()].filter(g => g.kind === kind).at(-1);
  const nativeView = () => {
    const item = current('native'), scene = item?.game.scene?.getScene('OpeningScene'); if (!scene?.walker) return null;
    const camera = scene.cameras.main, bounds = item.game.canvas.getBoundingClientRect(), map = scene.map;
    const blocked = []; for (let y = 0; y < map.height; y++) for (let x = 0; x < map.width; x++) if (scene.walker.blocked(x, y)) blocked.push(`${x},${y}`);
    return JSON.parse(JSON.stringify({ id: item.id, lastDraw: item.lastDraw, map: { id: map.id, width: map.width, height: map.height, interactions: map.interactions }, position: scene.walker.position, motion: scene.walker.motion, path: scene.walker.path, frozen: scene.frozen, blocked, camera: { scrollX: camera.scrollX, scrollY: camera.scrollY, matrix: { a: camera.matrix.a, b: camera.matrix.b, c: camera.matrix.c, d: camera.matrix.d, e: camera.matrix.e, f: camera.matrix.f } }, bounds: { x: bounds.x, y: bounds.y, width: bounds.width, height: bounds.height }, scale: { width: scene.scale.width, height: scene.scale.height } }));
  };
  return Object.freeze({ version: WORLD_RUNTIME_EVIDENCE_VERSION, attach, snapshot: () => ({ rows: rows.map(r => ({ ...r })), dropped, active: [...games.values()].map(g => ({ id: g.id, kind: g.kind, ...inspect(g.game, g.kind), lastDraw: g.lastDraw })) }), nativeView, state: () => { const item = current('native') || current('campaign'); return item ? JSON.parse(JSON.stringify(item.getState())) : null; } });
}
