import Phaser from 'phaser';
import { OPENING_PLACEMENTS, getOpeningMap, openingBlocked } from '../../data/opening/placements.js';
import { NativeGridWalker, GRID_DIRECTIONS } from '../systems/NativeGridWalker.js';
import { store } from '../../store/store.js';
import { DEMO_OPENING_DEFAULT, setDemoOpeningPosition } from '../../store/slices/demoSlice.js';
import { EventBus } from '../../utils/eventBus.js';
import { EVENTS } from '../../utils/eventBusTypes.js';
import { LETTERS } from '../../../experiments/five/shared/data.js';
import { letterFor } from '../../../experiments/five/shared/learning.js';
import { IS_DEMO } from '../../services/playMode.js';
import { setOpeningPosition } from '../../store/slices/openingSlice.js';
import { freshOpeningLearning, nextOpeningLetter, openingDueWords } from '../../data/opening/learning.js';

const directionRows = { down: 0, left: 1, right: 2, up: 3 };
const assetRoot = `${import.meta.env.BASE_URL}assets/opening/`;
export class OpeningScene extends Phaser.Scene {
  constructor() { super('OpeningScene'); }
  preload() {
    this.loadFailed = false;
    this.load.on('loaderror', (file) => { this.loadFailed = true; EventBus.emit(EVENTS.OPENING_LOAD_FAILED, { message: `Opening art could not load: ${file.key}. Your saved progress is unchanged.` }); });
    for (const id of Object.keys(OPENING_PLACEMENTS.assets)) {
      const used = Object.values(OPENING_PLACEMENTS.maps).some((map) => map.sprites.some((sprite) => sprite.asset === id));
      if (!used && !['people', 'bread'].includes(id)) continue;
      const path = `${assetRoot}${id}.png`;
      if (id === 'people' || id === 'oven') this.load.spritesheet(`opening:${id}`, path, { frameWidth: id === 'people' ? 16 : 32, frameHeight: id === 'people' ? 24 : 48 });
      else this.load.image(`opening:${id}`, path);
    }
    for (const id of Object.keys(OPENING_PLACEMENTS.maps)) this.load.image(`opening:ground:${id}`, `${assetRoot}ground-${id}.png`);
  }
  create() {
    if (this.loadFailed) return;
    this.frozen = false; this.displays = []; this.nextInteraction = null;
    this.keys = this.input.keyboard.addKeys('UP,DOWN,LEFT,RIGHT,W,A,S,D,SPACE');
    this.input.on('pointerdown', (pointer) => this.tap(Math.floor(pointer.worldX / 16), Math.floor(pointer.worldY / 16)));
    this.commandHandler = ({ command, map, position }) => {
      if (command === 'close') { this.frozen = false; this.lastInteraction = null; this.refreshFacts(); }
      if (command === 'freeze') { this.frozen = true; this.walker.path = []; }
      if (command === 'talk') this.talk();
      if (command === 'travel' && OPENING_PLACEMENTS.maps[map]) this.enter(map, position || OPENING_PLACEMENTS.maps[map].start);
    };
    EventBus.on(EVENTS.OPENING_COMMAND, this.commandHandler);
    this.resizeHandler = () => this.fitCamera();
    this.scale.on('resize', this.resizeHandler);
    this.events.once(Phaser.Scenes.Events.SHUTDOWN, this.shutdown, this);
    const saved = this.openingSave;
    this.enter(OPENING_PLACEMENTS.maps[saved.map] ? saved.map : 'bedroom', saved.position);
  }
  refreshFacts() {
    const facts = this.openingSave.facts || {};
    if (this.factStamp !== JSON.stringify(facts)) this.enter(this.map.id, this.walker.position);
  }
  enter(id, position) {
    const facts = this.openingSave.facts || {};
    const map = getOpeningMap(id, facts);
    let point = { ...position, dir: directionRows[position?.dir] === undefined ? 'down' : position.dir };
    if (openingBlocked(map, point.x, point.y)) {
      const queue = [map.start], seen = new Set();
      point = null;
      for (let index = 0; index < queue.length && !point; index++) {
        const candidate = queue[index], key = `${candidate.x},${candidate.y}`;
        if (seen.has(key) || candidate.x < 0 || candidate.y < 0 || candidate.x >= map.width || candidate.y >= map.height) continue;
        seen.add(key);
        if (!openingBlocked(map, candidate.x, candidate.y)) point = { ...candidate, dir: 'down' };
        else for (const [dx, dy] of Object.values(GRID_DIRECTIONS)) queue.push({ x: candidate.x + dx, y: candidate.y + dy });
      }
      if (!point) { EventBus.emit(EVENTS.OPENING_LOAD_FAILED, { message: 'This opening place has no safe arrival. Your previous place is still saved.' }); return; }
    }
    for (const display of this.displays) display.destroy();
    this.displays = []; this.map = map; this.frozen = false; this.nextInteraction = null;
    this.factStamp = JSON.stringify(facts);
    this.displays.push(this.add.image(0, 0, `opening:ground:${id}`).setOrigin(0).setDepth(-100));
    for (const item of map.sprites) {
      const sprite = this.add.image(item.x, item.y, `opening:${item.asset}`, 0).setOrigin(0).setDepth(item.depth);
      this.displays.push(sprite);
    }
    for (const person of map.people) this.displays.push(this.add.image(person.xPx, person.yPx, 'opening:people', person.frame).setOrigin(0).setDepth(person.depth));
    this.walker = new NativeGridWalker(point, (x, y) => openingBlocked(this.map, x, y), (arrived) => this.arrived(arrived));
    this.playerArt = this.add.image(point.x * 16, point.y * 16 - 8, 'opening:people', directionRows[point.dir] * 4).setOrigin(0);
    this.breadArt = this.add.image(0, 0, 'opening:bread').setOrigin(0).setVisible(Boolean(facts.bread && !facts.delivered));
    this.displays.push(this.playerArt, this.breadArt);
    this.fitCamera(); this.drawPlayer();
    this.savePosition(id, point);
    EventBus.emit(EVENTS.OPENING_READY, { map: id, name: map.name });
  }
  fitCamera() {
    if (!this.map) return;
    const zoom = Math.max(2, Math.min(4, Math.floor(Math.min(this.scale.width / 320, this.scale.height / 192))));
    this.cameras.main.setBackgroundColor(OPENING_PLACEMENTS.palette.void).setZoom(zoom).setRoundPixels(true);
    this.drawPlayer();
  }
  drawPlayer() {
    if (!this.walker || !this.playerArt) return;
    const display = this.walker.display, direction = this.walker.position.dir;
    const x = Math.round(display.x * 16), y = Math.round(display.y * 16) - 8;
    this.playerArt.setPosition(x, y).setFrame(directionRows[direction] * 4 + display.frame).setDepth(y + 24);
    const grip = OPENING_PLACEMENTS.breadGrips[direction][display.frame];
    this.breadArt.setPosition(x + grip.x, y + grip.y).setDepth(this.playerArt.depth + (grip.layer === 'front' ? 1 : -1));
    const camera = this.cameras.main, visibleWidth = this.scale.width / camera.zoom, visibleHeight = this.scale.height / camera.zoom;
    const focusX = this.map.width * 16 < visibleWidth ? this.map.width * 8 : Phaser.Math.Clamp(x + 8, visibleWidth / 2, this.map.width * 16 - visibleWidth / 2);
    const focusY = this.map.height * 16 < visibleHeight ? this.map.height * 8 : Phaser.Math.Clamp(y + 16, visibleHeight / 2, this.map.height * 16 - visibleHeight / 2);
    camera.centerOn(focusX, focusY);
  }
  arrived(position) {
    this.savePosition(this.map.id, position);
    const portal = this.map.interactions.find((item) => item.warp && !item.locked && position.x === item.x && position.y === item.y);
    if (portal) { this.portal(portal); return; }
    if (!this.walker.path.length && this.nextInteraction) {
      const target = this.nextInteraction; this.nextInteraction = null; this.interact(target);
    }
  }
  targetAt(x, y) {
    const person = this.map.people.find((item) => item.x === x && item.y === y);
    if (person) return { ...person, kind: 'person', bounds: { x, y, width: 1, height: 1 } };
    const items = this.map.interactions.filter((item) => x >= item.bounds.x && y >= item.bounds.y && x < item.bounds.x + item.bounds.width && y < item.bounds.y + item.bounds.height);
    return items.find((item) => item.warp) || items.find((item) => item.kind === 'door') || items.find((item) => item.on) || items.find((item) => item.word || item.sign || item.teach) || items[0];
  }
  interact(target) {
    if (this.frozen || this.walker.motion || !target) return;
    if (target.warp && !target.locked) { this.portal(target); return; }
    this.frozen = true;
    this.lastInteraction = target;
    EventBus.emit(EVENTS.OPENING_INTERACT, { ...target, map: this.map.id });
  }
  portal(target) {
    if (!IS_DEMO) {
      const opening = this.openingSave;
      const emit = (extra) => { this.frozen = true; EventBus.emit(EVENTS.OPENING_INTERACT, { ...target, map: this.map.id, ...extra }); };
      if (this.map.id === 'bedroom' && !opening.profile) { emit({ profileQuestion: true, deferredWarp: true }); return; }
      if (target.gate && !opening.facts.errand) { emit({ gateMessage: 'Go and see Mum before leaving for the bakery.' }); return; }
      const word = nextOpeningLetter(opening, 'bab') ? 'bab' : target.warp.to === 'downstairs' && nextOpeningLetter(opening, 'bayt') ? 'bayt' : null;
      const step = word && nextOpeningLetter(opening, word);
      if (step && !target.kind.startsWith('stairs')) { emit({ word, deferredWarp: true, letterIndex: LETTERS.indexOf(step) }); return; }
      this.enter(target.warp.to, { x: target.warp.x, y: target.warp.y, dir: target.warp.dir }); return;
    }
    const demo = store.getState().demo;
    const introduced = Object.fromEntries(LETTERS.filter((step) => demo.completedChecks[`opening:letter:${step.letter}`]).map((step) => [step.letter, true]));
    const word = letterFor('bab', introduced) ? 'bab' : target.warp.to === 'downstairs' && letterFor('bayt', introduced) ? 'bayt' : null;
    const step = demo.profile === 'beginner' && word ? letterFor(word, introduced) : null;
    if (step && !target.kind.startsWith('stairs')) {
      this.frozen = true;
      EventBus.emit(EVENTS.OPENING_INTERACT, { ...target, map: this.map.id, word, deferredWarp: true, demoLetter: LETTERS.indexOf(step) });
    } else this.enter(target.warp.to, { x: target.warp.x, y: target.warp.y, dir: target.warp.dir });
  }
  tap(x, y) {
    if (this.frozen || this.walker.motion) return;
    const target = this.targetAt(x, y);
    const position = this.walker.position;
    if (!openingBlocked(this.map, x, y)) {
      this.nextInteraction = target && (target.warp || target.word || target.teach || target.sign) ? target : null;
      if (!this.walker.walkTo({ x, y }, this.map.width, this.map.height)) this.nextInteraction = null;
      if (!this.walker.path.length && this.nextInteraction) { const item = this.nextInteraction; this.nextInteraction = null; this.interact(item); }
      return;
    }
    if (!target) return;
    const candidates = [];
    for (let tx = target.bounds.x; tx < target.bounds.x + target.bounds.width; tx++) for (let ty = target.bounds.y; ty < target.bounds.y + target.bounds.height; ty++) {
      for (const [dx, dy] of Object.values(GRID_DIRECTIONS)) if (!openingBlocked(this.map, tx + dx, ty + dy)) candidates.push({ x: tx + dx, y: ty + dy });
    }
    candidates.sort((a, b) => Math.abs(a.x - position.x) + Math.abs(a.y - position.y) - Math.abs(b.x - position.x) - Math.abs(b.y - position.y));
    for (const candidate of candidates) if (this.walker.walkTo(candidate, this.map.width, this.map.height)) {
      this.nextInteraction = target;
      if (!this.walker.path.length) { this.nextInteraction = null; this.interact(target); }
      return;
    }
  }
  talk() {
    if (this.frozen || this.walker.motion) return;
    const { x, y, dir } = this.walker.position, [dx, dy] = GRID_DIRECTIONS[dir];
    const target = this.targetAt(x + dx, y + dy);
    if (target) this.interact(target);
  }
  update(_time, delta) {
    if (!this.walker || this.loadFailed || this.frozen) return;
    let direction = null;
    if (this.keys.UP.isDown || this.keys.W.isDown) direction = 'up';
    else if (this.keys.DOWN.isDown || this.keys.S.isDown) direction = 'down';
    else if (this.keys.LEFT.isDown || this.keys.A.isDown) direction = 'left';
    else if (this.keys.RIGHT.isDown || this.keys.D.isDown) direction = 'right';
    this.walker.tick(delta, direction); this.drawPlayer();
    if (Phaser.Input.Keyboard.JustDown(this.keys.SPACE)) this.talk();
    if (!IS_DEMO && !this.frozen && !this.walker.motion && !this.walker.path.length && Date.now() >= (this.nextReviewAt || 0)) {
      const id = openingDueWords(this.openingSave)[0];
      if (id) { this.nextReviewAt = Date.now() + 15000; this.interact({ id: `review:${id}`, word: id, review: true, map: this.map.id }); }
    }
  }
  get openingSave() { return IS_DEMO ? store.getState().demo.opening || DEMO_OPENING_DEFAULT : store.getState().opening || freshOpeningLearning(); }
  savePosition(map, position) { store.dispatch((IS_DEMO ? setDemoOpeningPosition : setOpeningPosition)({ map, position })); }
  shutdown() {
    EventBus.off(EVENTS.OPENING_COMMAND, this.commandHandler);
    this.scale.off('resize', this.resizeHandler);
  }
}
