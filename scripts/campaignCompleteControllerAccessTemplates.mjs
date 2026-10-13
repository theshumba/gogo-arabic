export const campaignCompleteControllerAccessSource = `// Input and presentation only. Native walker, work clocks and learning evidence remain authoritative.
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
    if (scene.worldStreamingBusy || scene.worldStreamingDisposed || scene.postStoryLoading && !scene.map) return;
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
      if (!focused || document.hidden || !scene.walker || scene.loadFailed || scene.frozen || scene.worldStreamingBusy || scene.worldStreamingDisposed || scene.postStoryLoading) {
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
`;

function replaceOnce(source, before, after, label) {
  if (source.split(before).length !== 2) throw Error('The pinned source anchor changed: ' + label);
  return source.replace(before, after);
}

export function campaignCompleteControllerWorldSource(source) {
  return replaceOnce(source,
    "scale: { mode: Phaser.Scale.RESIZE, autoCenter: Phaser.Scale.NO_CENTER }, scene: [OpeningScene], audio: { noAudio: true }",
    "scale: { mode: Phaser.Scale.RESIZE, autoCenter: Phaser.Scale.NO_CENTER }, input: { gamepad: true }, scene: [OpeningScene], audio: { noAudio: true }",
    'Phaser game configuration');
}

export function campaignCompleteControllerSceneSource(source) {
  source = "import {createCampaignCompleteControllerAccess,campaignCompletePresentationDisplay} from '../systems/CampaignCompleteControllerAccess.js';\nimport {bedouinWeaversCarry} from '../../data/oasis/bedouinWeaversProjection.js';\nimport {bedouinHerdsCarry} from '../../data/oasis/bedouinHerdsProjection.js';\n" + source;
  const patches = [
    ["      if(this.worldStreamingDisposed)return;", "      if(this.worldStreamingDisposed)return;\n      if(command==='freeze'||command==='travel')this.controllerAccess?.reset();", 'freeze and travel input reset'],
    ["    EventBus.on(EVENTS.OPENING_COMMAND, this.commandHandler);", "    this.controllerAccess=createCampaignCompleteControllerAccess(this);\n    EventBus.on(EVENTS.OPENING_COMMAND, this.commandHandler);", 'scene controller attachment'],
    ["  drawPlayer() {", "  presentationDisplay(display) {\n    return campaignCompletePresentationDisplay(display, Boolean(store.getState().settings.reducedMotion || window.matchMedia('(prefers-reduced-motion: reduce)').matches));\n  }\n  drawPlayer() {", 'nonmutating presentation projector'],
    ["    const display = this.walker.display, direction = this.walker.position.dir;", "    const display = this.presentationDisplay(this.walker.display), direction = this.walker.position.dir;", 'player body and held grips'],
    ["const d=this.campWorkers?.display(person.id,this.map.id)||{x:person.x,y:person.y,dir:person.dir,frame:0};", "const d=this.presentationDisplay(this.campWorkers?.display(person.id,this.map.id)||{x:person.x,y:person.y,dir:person.dir,frame:0});", 'welcome bodies'],
    ["const person = this.map.people.find((item) => item.id === id), display = walker.display;", "const person = this.map.people.find((item) => item.id === id), display = this.presentationDisplay(walker.display);", 'ordinary worker bodies'],
    ["const d=this.animalWorkers.display(person.id,this.map.id);if(!d)continue;", "const d=this.presentationDisplay(this.animalWorkers.display(person.id,this.map.id));if(!d)continue;", 'animal worker bodies and grips'],
    ["const d=this.workshopWorkers.display(person.id,this.map.id);if(!d)continue;", "const d=this.presentationDisplay(this.workshopWorkers.display(person.id,this.map.id));if(!d)continue;", 'workshop worker bodies'],
    ["const d=this.harvestWorkers?.display(person.id,this.map.id);if(!d)continue;", "const d=this.presentationDisplay(this.harvestWorkers?.display(person.id,this.map.id));if(!d)continue;", 'harvest worker bodies and grips'],
    ["const grip=d.carryGrip;this.weaversCargoArt", "const grip=reduced?bedouinWeaversCarry(this.weaversWorkers.work(),d.dir,0).carryGrip:d.carryGrip;this.weaversCargoArt", 'weaver grip for media preference'],
    ["        const grip=d.carryGrip;", "        const grip=reduced?bedouinHerdsCarry(this.herdsWorkers.work(),d.dir,0).carryGrip:d.carryGrip;", 'herder grip for media preference'],
    ["  update(_time, delta) {", "  update(_time, delta) {\n    const controller=this.controllerAccess?.sample()||{direction:null,talkPressed:false};", 'sample and clear before early returns'],
    ["Math.floor(_time / (item.frameMs || 240)) % item.frames", "this.presentationDisplay({frame:Math.floor(_time / (item.frameMs || 240)) % item.frames}).frame", 'registered animation presentation'],
    ["    const running = store.getState().oasisJourney.road.introduced", "    if (!direction) direction=controller.direction;\n    const running = store.getState().oasisJourney.road.introduced", 'controller movement through native tick'],
    ["setFrame(Math.floor(_time / 100) % sprite.frames)", "setFrame(this.presentationDisplay({frame:Math.floor(_time / 100) % sprite.frames}).frame)", 'legacy sprite animation presentation'],
    ["if (Phaser.Input.Keyboard.JustDown(this.keys.SPACE)) this.talk();", "if (Phaser.Input.Keyboard.JustDown(this.keys.SPACE) || controller.talkPressed) this.talk();", 'single existing talk consequence'],
    ["    if(this.campaignStreamingShutdown)return;this.campaignStreamingShutdown=true;", "    if(this.campaignStreamingShutdown)return;this.campaignStreamingShutdown=true;\n    this.controllerAccess?.destroy();this.controllerAccess=null;", 'controller listener disposal'],
  ];
  for (const [before, after, label] of patches) source = replaceOnce(source, before, after, label);
  return source;
}

export function campaignCompleteCarryPresentationSource(file, source) {
  if (file.endsWith('palaceEndingSceneBridge.js')) return replaceOnce(source, 'const d=w.display;', 'const d=scene.presentationDisplay(w.display);', file);
  if (file.endsWith('focusJourneysIntegration.js')) return replaceOnce(source, 'const d=scene.walker.display,dir=', 'const d=scene.presentationDisplay(scene.walker.display),dir=', file);
  if (file.endsWith('gardenOfHarmonyRenderer.js')) return replaceOnce(source, 'scene.walker.display?.frame||0', 'scene.presentationDisplay(scene.walker.display)?.frame||0', file);
  return replaceOnce(source, '...scene.walker.display,', '...scene.presentationDisplay(scene.walker.display),', file);
}
