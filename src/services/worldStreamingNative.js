// Read actual Phaser Texture/Frame objects after loader COMPLETE. Missing-texture fallback is not readiness.
export function worldStreamingNativeTextures(textures, selection) {
  for (const a of selection.assets) {
    if (!textures.exists(a.key)) throw Error('Native texture is missing: ' + a.key);
    const t = textures.get(a.key),
      src = t?.source?.[0];
    if (!src || src.width !== a.width || src.height !== a.height || t.key !== a.key)
      throw Error('Native dimensions/source changed: ' + a.key);
    if (a.frameWidth) {
      const count = (a.width / a.frameWidth) * (a.height / a.frameHeight);
      for (let i = 0; i < count; i++) {
        const f = t.frames?.[String(i)];
        if (!f || f.cutWidth !== a.frameWidth || f.cutHeight !== a.frameHeight)
          throw Error('Native frame is missing or changed: ' + a.key + ':' + i);
      }
    } else if (!t.frames?.__BASE) throw Error('Native base frame is missing: ' + a.key);
  }
  return {
    nativeTexturesReady: true,
    actualCastRows: selection.nativePeopleAtlas.rows.slice(),
    keys: selection.keys.slice(),
  };
}
export function worldStreamingNativeScene(scene, selection) {
  worldStreamingNativeTextures(scene.textures, selection);
  if (
    scene.map?.id !== selection.map ||
    !scene.walker ||
    !scene.playerArt ||
    !scene.groundArt ||
    scene.loadFailed
  )
    throw Error('Native place did not become usable');
  const p = scene.walker.position;
  if (
    !Number.isInteger(p?.x) ||
    !Number.isInteger(p?.y) ||
    p.x < 0 ||
    p.y < 0 ||
    p.x >= scene.map.width ||
    p.y >= scene.map.height
  )
    throw Error('Native arrival is outside the place');
  const keys = new Set(selection.keys);
  for (const d of scene.displays || []) {
    if (d.destroyed || !d.scene) throw Error('Native display was destroyed during handover');
    if (!d.texture) continue; // Graphics labels remain supported, not substituted for missing pictures.
    if (!keys.has(d.texture.key) || d.texture.key === '__MISSING')
      throw Error('Drawn media is outside the prepared closure: ' + d.texture.key);
    if (!d.frame || !d.texture.frames?.[d.frame.name]) throw Error('Drawn native frame is missing');
  }
  if (
    scene.groundArt.texture?.key !==
    'opening:ground:' + selection.map + (scene.map.groundState === 'wet' ? ':wet' : '')
  )
    throw Error('Native ground differs from the projected place');
  return { map: selection.map, position: { ...p }, nativeSceneReady: true, loaderReady: true };
}
