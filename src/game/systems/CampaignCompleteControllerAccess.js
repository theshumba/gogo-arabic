// Input and presentation only. Native walker, work clocks and learning evidence remain authoritative.
export function campaignCompletePresentationDisplay(display, reducedMotion) {
  return display && reducedMotion ? { ...display, frame: 0, lift: 0, poseFrame: 0, nativeFrame: 0 } : display;
}

export function createCampaignCompleteControllerAccess(scene) {
  const plugin = scene.input.gamepad;
  const neutral = () => ({ direction: null, talkPressed: false });
  let focused = typeof document.hasFocus === 'function' ? document.hasFocus() : true;
  let selected = null, armed = false, priorA = false, priorB = false;
  let runOwned = false, pendingRunRelease = false, closed = false;
  const releaseRun = () => {
    if (!runOwned && !pendingRunRelease) return;
    pendingRunRelease = true;
    if (scene.worldEntryPending || scene.placeTransition?.blocksInput || scene.worldStreamingBusy || scene.worldStreamingDisposed || scene.postStoryLoading && !scene.map) return;
    scene.commandHandler({ command: 'walk' });
    runOwned = false; pendingRunRelease = false;
  };
  const reset = () => {
    selected = null; armed = false; priorA = false; priorB = false;
    releaseRun();
  };
  const blur = () => { focused = false; reset(); };
  const focus = () => { focused = true; reset(); };
  const visibility = () => reset();
  const disconnected = pad => { if (pad === selected) reset(); };
  window.addEventListener('blur', blur);
  window.addEventListener('focus', focus);
  document.addEventListener('visibilitychange', visibility);
  plugin?.on('disconnected', disconnected);
  const directionFor = pad => {
    if (pad.up) return 'up';
    if (pad.down) return 'down';
    if (pad.left) return 'left';
    if (pad.right) return 'right';
    const x = pad.leftStick?.x || 0, y = pad.leftStick?.y || 0;
    if (Math.max(Math.abs(x), Math.abs(y)) < 0.3) return null;
    return Math.abs(y) >= Math.abs(x) ? y < 0 ? 'up' : 'down' : x < 0 ? 'left' : 'right';
  };
  return {
    reset,
    sample() {
      if (closed) return neutral();
      if (pendingRunRelease) releaseRun();
      if (window.__GOGO_CAMPAIGN_CONTROLLER_MENU_V1__?.blocksWorld() || !focused || document.hidden || !scene.walker || scene.loadFailed || scene.frozen || scene.worldEntryPending || scene.placeTransition?.blocksInput || scene.worldStreamingBusy || scene.worldStreamingDisposed || scene.postStoryLoading) {
        reset(); return neutral();
      }
      const pads = plugin?.getAll().filter(pad => pad.connected) || [];
      const pad = selected && pads.includes(selected) ? selected : pads.find(pad => directionFor(pad) || pad.A || pad.B) || pads[0];
      if (!pad) { reset(); return neutral(); }
      if (pad !== selected) {
        releaseRun(); selected = pad; armed = false; priorA = false; priorB = false;
        pad.setAxisThreshold(0.3);
      }
      const direction = directionFor(pad), a = Boolean(pad.A), b = Boolean(pad.B);
      // A held button or stick after a freeze, reconnect or tab return must first return to neutral.
      if (!armed) { if (!direction && !a && !b) armed = true; return neutral(); }
      const talkPressed = a && !priorA;
      // B holds the existing run action. Only release a run started by this controller.
      if (b && !priorB && !scene.runToggle) {
        scene.commandHandler({ command: 'run' }); runOwned = Boolean(scene.runToggle);
      } else if (!b && priorB) releaseRun();
      priorA = a; priorB = b;
      return { direction, talkPressed };
    },
    destroy() {
      if (closed) return;
      reset(); closed = true;
      window.removeEventListener('blur', blur);
      window.removeEventListener('focus', focus);
      document.removeEventListener('visibilitychange', visibility);
      plugin?.off('disconnected', disconnected);
    },
  };
}
