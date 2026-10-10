// Caller supplies actual getOpeningMap/access guards, scene and source-cohort pack selector.
// Phaser does not await async preload(), so preparation happens before start/enter, never inside async preload.
export function createWorldContentPacksSceneGate({
  loader,
  selectManifest,
  canEnter,
  requiredSelection,
}) {
  let revision = 0,
    controller = null,
    held = null;
  const restore = () => {
    if (held && held.scene.map?.id === held.map) held.scene.frozen = held.wasFrozen;
    held = null;
  };
  return {
    cancel() {
      revision++;
      controller?.abort();
      loader.cancel();
      restore();
    },
    async enter(scene, id, position) {
      if (!canEnter(id)) throw Error('This journey is not ready');
      const epoch = ++revision;
      controller?.abort();
      restore();
      controller = new AbortController();
      const wasFrozen = scene.frozen,
        oldMap = scene.map?.id,
        oldPosition = scene.walker?.position && { ...scene.walker.position };
      held = { scene, map: oldMap, wasFrozen, epoch };
      scene.frozen = true;
      try {
        const m = await selectManifest(id),
          selection = requiredSelection(id),
          receipt = await loader.prepare(
            m,
            { ...selection, mapId: id },
            { signal: controller.signal }
          );
        if (
          epoch !== revision ||
          !canEnter(id) ||
          scene.map?.id !== oldMap ||
          JSON.stringify(scene.walker?.position) !== JSON.stringify(oldPosition)
        )
          throw Error('Journey changed while its pictures loaded');
        (scene.enterPrepared || scene.enter).call(scene, id, position);
        if (scene.map?.id !== id) throw Error('The new place could not open safely');
        loader.releaseExcept(receipt.keys);
        return receipt;
      } finally {
        if (held?.epoch === epoch) restore();
      }
    },
    async beforeStart(id, selection) {
      if (!canEnter(id)) throw Error('This journey is not ready');
      const m = await selectManifest(id),
        receipt = await loader.prepare(m, { ...selection, mapId: id });
      if (!canEnter(id)) throw Error('Journey changed before entering');
      return receipt;
    },
  };
}
