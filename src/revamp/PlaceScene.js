import { deskLooks } from './inquiry/table.js';
import { extraEveningLooks } from './story/rooftops.js';
import { dressedWithMemories, updateMemories } from './art/memories/index.js';
import { refreshWardrobe, wardrobeFrame } from './character/world.js';
import { craft } from './art/craft/index.js';
import { dress, firstPlaces } from './art/firstLight.js';
import Phaser from 'phaser';
import { NativeGridWalker, GRID_DIRECTIONS } from '../game/systems/NativeGridWalker.js';
import { SQUARE, zoomFor, viewCentre } from './camera.js';
import { lightFor, currentHour } from './daylight.js';

// Door timing from docs/FEEL-GAPS.md: sixteen frames at sixty per second for each half.
export const DOOR_FADE_MS = 1000 * 16 / 60;
// People pause between 32 and 128 frames before their next wander step (Platinum, FEEL-GAPS).
const WANDER_PAUSE_MS = [1000 * 32 / 60, 1000 * 128 / 60];
const DIRECTION_COLUMN = { down: 0, left: 1, right: 2, up: 3 };
const VOID = 0x0e0a12;
const ROOT = `${import.meta.env.BASE_URL}revamp/places/`;
const CAST = `${import.meta.env.BASE_URL}assets/opening/people.png`;

const key = (x, y) => `${x},${y}`;
// A thing, person, door or look with `when: 'fact'` (or '!fact', or several joined by '&') exists only in that story state.
export const activeIn = (entry, facts) => {
  const w = entry?.when;
  if (!w) return true;
  return w.split('&').every((t) => (t.startsWith('!') ? !facts[t.slice(1)] : Boolean(facts[t])));
};
const facingSquare = ({ x, y, dir }) => ({ x: x + GRID_DIRECTIONS[dir][0], y: y + GRID_DIRECTIONS[dir][1] });

/**
 * Draws any rebuilt place from its place.json and walks the player through it.
 * The React shell talks to it through `bus` (an EventTarget): the scene sends
 * 'look', 'talk', 'door-missing' and 'place'; the shell calls freeze() and release().
 */
export class PlaceScene extends Phaser.Scene {
  constructor() { super('PlaceScene'); }

  init(data) {
    // Phaser reuses this instance after a door. Nothing in the shell
    // should interact with the previous room during the next preload.
    this.walker = null;
    this.place = null;
    this.placeId = data.placeId;
    this.arrival = data.position || null;
    this.bus = data.bus || this.registry.get('bus');
    this.playerRow = data.playerRow ?? this.registry.get('playerRow') ?? 0;
    this.reducedMotion = data.reducedMotion ?? this.registry.get('reducedMotion') ?? false;
    this.registry.set('bus', this.bus);
    this.registry.set('playerRow', this.playerRow);
    this.registry.set('reducedMotion', this.reducedMotion);
    this.frozen = false;
    this.leaving = false;
  }

  preload() {
    const id = this.placeId;
    if (!this.textures.exists('cast')) this.load.spritesheet('cast', CAST, { frameWidth: 16, frameHeight: 24 });
    if (!this.cache.json.exists(`place:${id}`)) this.load.json(`place:${id}`, `${ROOT}${id}/place.json`);
    if (!this.textures.exists(`ground:${id}`)) this.load.image(`ground:${id}`, `${ROOT}${id}/ground.png`);
    if (!this.textures.exists(`objects:${id}`)) this.load.image(`objects:${id}`, `${ROOT}${id}/objects.png`);
  }

  create() {
    const place = dressedWithMemories(craft(dress(this.cache.json.get(`place:${this.placeId}`))));
    this.pendingFace = this.pendingStand = this.queuedTap = this.tapTarget = null;
    this.place = place;
    this.baseSolid = place.solid.map(([x, y]) => key(x, y));
    this.cameras.main.setBackgroundColor(VOID);
    this.cameras.main.setRoundPixels(true);

    this.add.image(0, 0, `ground:${place.id}`).setOrigin(0).setDepth(-1e6);

    this.moving = [];
    this.shutters = [];
    place.objects.forEach((o, index) => {
      const texture = o.canvas ? `sun:${place.id}:${index}` : `objects:${place.id}`;
      if (o.canvas && !this.textures.exists(texture)) this.textures.addCanvas(texture, o.canvas);
      const atlas = this.textures.get(texture);
      const rects = o.frames || [o.frame];
      rects.forEach((rect, j) => { const name = `o${index}.${j}`; if (!atlas.has(name)) atlas.add(name, 0, ...rect); });
      const image = this.add.image(o.x, o.y, texture, `o${index}.0`).setOrigin(0).setDepth(o.depth);
      o.image = image;
      // Things that move (water, fire, cloth) cycle their frames; each starts at its own point.
      if (o.doorX != null) this.shutters.push({ x:o.doorX, image, index });
      else if (rects.length > 1) this.moving.push({ image, index, count: rects.length, ms: 1000 / (o.fps || 6), t: (o.x * 7 + o.y * 13) % 997 });
    });

    this.allPeople = place.people.map((p) => this.createPerson(p));
    this.applyFacts();
    let start = this.arrival || place.start;
    // A wandering neighbour may have returned to the square where a save was made.
    // Pick the nearest free square without moving the conversation or any collision.
    if (this.blocked(start.x,start.y,'player')) {
      const candidates=[];
      for(let y=0;y<place.height;y++)for(let x=0;x<place.width;x++){
        if (!this.blocked(x,y,'player') && !this.doors.has(key(x,y)))
          candidates.push({x,y,dir:start.dir});
      }
      const distance = p => Math.abs(start.x-p.x)+Math.abs(start.y-p.y);
      start=candidates.sort((a,b)=>distance(a)-distance(b))[0] || place.start;
    }
    this.walker = new NativeGridWalker({ ...start }, (x, y) => this.blocked(x, y, 'player'), (pos) => this.arrived(pos));
    this.player = this.add.sprite(0, 0, 'cast').setOrigin(0);
    refreshWardrobe(this);
    this.drawWalker(this.player, this.walker, this.playerRow);

    this.keys = this.input.keyboard.addKeys('UP,DOWN,LEFT,RIGHT,W,A,S,D,SHIFT,SPACE,ENTER,Z');
    this.input.keyboard.on('keydown', (event) => {
      if (['Space', 'Enter', 'KeyZ'].includes(event.code)) this.interact();
    });
    // React dialogue can disappear between pointerdown and touchend. Use the
    // browser's primary contact directly so a stale Phaser touch cannot swallow the next one.
    const canvas = this.game.canvas;
    const pointer = (e) => {
      if (!e.isPrimary || e.button !== 0) return;
      const rect = canvas.getBoundingClientRect(), cam = this.cameras.main;
      const world = cam.getWorldPoint((e.clientX - rect.left) * cam.width / rect.width,
        (e.clientY - rect.top) * cam.height / rect.height);
      this.tap(Math.floor(world.x / SQUARE), Math.floor(world.y / SQUARE));
    };
    canvas.addEventListener('pointerdown', pointer);
    this.events.once(Phaser.Scenes.Events.SHUTDOWN, () => canvas.removeEventListener('pointerdown', pointer));
    this.fit = () => this.fitCamera();
    this.scale.on('resize', this.fit);
    this.events.once(Phaser.Scenes.Events.SHUTDOWN, () => this.scale.off('resize', this.fit));
    this.fitCamera();
    if (!this.reducedMotion) this.cameras.main.fadeIn(DOOR_FADE_MS, 14, 10, 18);
    this.marker = this.add.graphics().setDepth(1e6);
    this.createLight(place);
    this.sound = this.registry.get('sound');
    this.lastBump = 0;
    this.emit('place', { id: place.id, label: place.label, labelAr: place.labelAr, position: { ...this.walker.position } });
  }

  // ---------------------------------------------------------------- story state
  /** Show, hide and block whatever depends on the story (called again after every story moment). */
  applyFacts() {
    // Skip a place that is closing (a door was taken while a story moment was ending).
    if (!this.place || !this.allPeople || this.sys.settings.status > Phaser.Scenes.RUNNING) return;
    const facts = this.registry.get('facts')?.() || {};
    const place = this.place;
    this.solid = new Set(this.baseSolid);
    for (const o of place.objects) {
      const on = activeIn(o, facts);
      o.image?.setVisible(on);
      if (on && o.solid) o.solid.forEach(([x, y]) => this.solid.add(key(x, y)));
    }
    updateMemories(place, facts, activeIn);
    this.doors = new Map(place.doors.filter((d) => activeIn(d, facts)).map((d) => [key(d.x, d.y), d]));
    // The walking visit returns to its own lane. It never unlocks the road through the Groves.
    if (place.id === 'spring' && !facts.grovesPassed) {
      for (const [k,d] of this.doors) if (d.to === 'palm-groves') this.doors.set(k,{...d,to:'village-corner',at:{x:4,y:12,dir:'up'}});
    }
    this.looks = place.looks.filter((l) => activeIn(l, facts));
    this.looks.push(...extraEveningLooks(place, facts));
    this.looks.push(...deskLooks(place, this.looks));
    for (const person of this.allPeople) person.sprite.setVisible(activeIn(person, facts));
    this.people = this.allPeople.filter((person) => activeIn(person, facts));
  }

  // ---------------------------------------------------------------- people
  createPerson(p) {
    const person = { ...p, sprite: this.add.sprite(0, 0, 'cast').setOrigin(0), pause: this.wanderPause() };
    person.walker = new NativeGridWalker({ x: p.x, y: p.y, dir: p.dir }, (x, y) => this.blocked(x, y, person));
    this.drawWalker(person.sprite, person.walker, p.row);
    return person;
  }

  wanderPause() { return Phaser.Math.Between(...WANDER_PAUSE_MS); }

  wander(person, delta) {
    if (!person.wander || person.talking || this.pendingFace?.person === person) { person.walker.tick(delta); return; }
    if (person.walker.motion) { person.walker.tick(delta); return; }
    person.pause -= delta;
    if (person.pause > 0) { person.walker.tick(delta); return; }
    person.pause = this.wanderPause();
    const [x0, y0, x1, y1] = person.wander;
    const dirs = Object.keys(GRID_DIRECTIONS);
    const dir = dirs[Phaser.Math.Between(0, 3)];
    const next = facingSquare({ ...person.walker.position, dir });
    if (next.x < x0 || next.x > x1 || next.y < y0 || next.y > y1) { person.walker.position.dir = dir; return; }
    // Take the next free step without crossing a route the player has already
    // chosen. The path was clear when tapped. Entering it here cancels the
    // walk at a narrow crossing even if the neighbour moves on immediately.
    if (this.walker?.path.some(p => p.x === next.x && p.y === next.y)) return;
    person.walker.step(dir);
    person.walker.tick(delta);
  }

  // ---------------------------------------------------------------- squares
  occupiedBy(x, y, except) {
    if (except !== 'player' && this.walker) {
      const p = this.walker.position, m = this.walker.motion;
      if ((p.x === x && p.y === y) || (m && m.to.x === x && m.to.y === y)) return 'player';
    }
    for (const person of this.people || []) {
      if (person === except) continue;
      const p = person.walker.position, m = person.walker.motion;
      if ((p.x === x && p.y === y) || (m && m.to.x === x && m.to.y === y)) return person;
    }
    return null;
  }

  blocked(x, y, who) {
    const { width, height } = this.place;
    if (x < 0 || y < 0 || x >= width || y >= height) return true;
    if (this.solid.has(key(x, y))) return true;
    // People never walk onto doors, so nobody stands in a doorway.
    if (who !== 'player' && this.doors.has(key(x, y))) return true;
    return Boolean(this.occupiedBy(x, y, who));
  }

  // ---------------------------------------------------------------- player
  arrived(position) {
    this.sound?.shot('step');
    this.emit('moved', { id: this.place.id, position: { ...position } });
    const door = this.doors.get(key(position.x, position.y));
    if (door) this.leave(door);
  }

  leave(door) {
    if (!this.walker || this.leaving) return;
    this.leaving = true;
    this.walker.path = [];
    this.sound?.shot(door.kind === 'stairs' ? 'stairs' : 'door-open');
    const go = () => {
      if (!this.registry.get('places')?.includes(door.to)) {
        this.leaving = false;
        this.cameras.main.resetFX();
        this.emit('door-missing', { to: door.to });
        return;
      }
      this.scene.restart({ placeId: door.to, position: door.at, bus: this.bus });
    };
    if (this.reducedMotion) { go(); return; }
    this.cameras.main.once('camerafadeoutcomplete', go);
    this.cameras.main.fadeOut(DOOR_FADE_MS, 14, 10, 18);
  }

  heldDirection() {
    const k = this.keys;
    if (k.LEFT.isDown || k.A.isDown) return 'left';
    if (k.RIGHT.isDown || k.D.isDown) return 'right';
    if (k.UP.isDown || k.W.isDown) return 'up';
    if (k.DOWN.isDown || k.S.isDown) return 'down';
    return null;
  }

  interact() {
    if (!this.walker || this.frozen || this.leaving || this.walker.motion) return;
    const here = this.walker.position, ahead = facingSquare(here);
    const someone = this.occupiedBy(ahead.x, ahead.y, 'player');
    if (someone && someone !== 'player') { this.talkTo(someone); return; }
    // Across a counter, as in Pokémon shops: a solid square with someone just behind it.
    if (this.solid.has(key(ahead.x, ahead.y))) {
      const beyond = facingSquare({ ...ahead, dir: here.dir });
      const keeper = this.occupiedBy(beyond.x, beyond.y, 'player');
      if (keeper && keeper !== 'player' && /counter|stall/i.test(this.thingAt(ahead)?.kind || '')) { this.talkTo(keeper); return; }
    }
    // What you face comes first; what you stand on (flowers, shade, stepping stones) only if you face nothing.
    const look = this.looks.find((l) => l.squares.some(([x, y]) => x === ahead.x && y === ahead.y))
      || this.looks.find((l) => l.walkable && l.squares.some(([x, y]) => x === here.x && y === here.y));
    if (look) this.emit('look', look);
  }

  thingAt({ x, y }) {
    return this.place.objects.find((o) => {
      if (o.canvas || (o.image && !o.image.visible)) return false;
      const [, , w, h] = o.frame;
      return x * SQUARE >= o.x - 8 && x * SQUARE < o.x + w - 8 && y * SQUARE + 8 >= o.y && y * SQUARE + 8 < o.y + h;
    });
  }

  talkTo(person) {
    const opposite = { up: 'down', down: 'up', left: 'right', right: 'left' };
    person.walker.position.dir = opposite[this.walker.position.dir];
    person.talking = true;
    this.drawWalker(person.sprite, person.walker, person.row);
    this.emit('talk', { id: person.id, name: person.name, lines: person.talk, release: () => { person.talking = false; } });
  }

  // A tapped route never walks through a door on the way; only a tapped door is entered.
  passingDoor(target) {
    return (x, y) => this.doors.has(key(x, y)) && !(x === target.x && y === target.y);
  }

  // Tap: walk there along open squares. Tapping a person or a thing walks next to it, then faces it and acts.
  tap(x, y) {
    if (!this.walker || this.frozen || this.leaving) return;
    // Mid-step, a route would be planned from the square being left: wait for the step to land.
    if (this.walker.motion) {
      // Finish only the step in progress, never the rest of a superseded walk.
      this.walker.path = [];
      this.pendingStand = this.pendingFace = null;
      this.queuedTap = { x, y };
      return;
    }
    this.queuedTap = null;
    this.pendingStand = this.tapTarget = null;
    this.walker.path = [];
    // A fingertip lands just as often on a lintel as a threshold.
    const below = this.doors.get(key(x, y + 1));
    if (below && this.solid.has(key(x, y)) && ['door', 'stairs', 'cave'].includes(below.kind)) y++;
    if (this.placeId === 'bedroom' && x === 9 && y === 3) x = 8;
    const target = this.occupiedBy(x, y, 'player');
    // A walker can already be part way to the next tile. Meet there, then
    // keep that person waiting while we approach rather than chasing the old tile.
    if (target?.walker?.motion) ({x,y} = target.walker.motion.to);
    this.pendingFace = null;
    const thing = this.looks.find((l) => l.squares.some(([sx, sy]) => sx === x && sy === y));
    if ((target && target !== 'player') || (thing && !thing.walkable) || this.solid.has(key(x, y))) {
      const sidesOf = (u, v) => Object.entries(GRID_DIRECTIONS).map(([dir, [dx, dy]]) => ({ x: u - dx, y: v - dy, dir }));
      // Someone behind a counter or stall: stand at the counter's far side and talk across it.
      const across = target && target !== 'player'
        ? Object.entries(GRID_DIRECTIONS).map(([dir, [dx, dy]]) => ({ x: x - 2 * dx, y: y - 2 * dy, dir, mid: { x: x - dx, y: y - dy } }))
          .filter((s) => this.solid.has(key(s.mid.x, s.mid.y)) && /counter|stall/i.test(this.thingAt(s.mid)?.kind || ''))
        : [];
      const here = (s) => s.x === this.walker.position.x && s.y === this.walker.position.y;
      const reach = (s) => !this.doors.has(key(s.x, s.y)) && !this.blocked(s.x, s.y, 'player') && this.walker.walkTo(s, this.place.width, this.place.height, this.passingDoor(s));
      const distance = s => Math.abs(s.x-this.walker.position.x)+Math.abs(s.y-this.walker.position.y);
      const approach = (where) => where.sort((a,b)=>distance(a)-distance(b)).find(s=>here(s)||reach(s));
      let best = approach([...sidesOf(x, y), ...across]);
      // Prefer the part actually tapped. An inner shelf or the far corner of a
      // broad stall may be sealed in, while its visible front is within reach.
      // Never change a person, cross a door or redirect to another field.
      const look = !(target && target !== 'player') && thing && !thing.walkable ? thing : null;
      if (!best && look && look.squares.length > 1) {
        const front = new Set(look.squares.map(([u,v]) => key(u,v)));
        const seen = new Set([key(x,y)]), parts = [[x,y]];
        for (const [u,v] of parts) {
          for (const [dx,dy] of Object.values(GRID_DIRECTIONS)) {
            const a = u + dx, b = v + dy, cell = key(a,b);
            if (seen.has(cell) || !front.has(cell)) continue;
            seen.add(cell);
            if (this.doors.has(cell) || this.occupiedBy(a,b,'player')) continue;
            if (this.looks.find(l => l.squares.some(([i,j]) => i === a && j === b)) !== look) continue;
            parts.push([a,b]);
          }
        }
        best = approach(parts.slice(1).flatMap(([u,v]) => sidesOf(u,v)));
      }
      if (best) { this.pendingFace = { ...best, person: target, act: Boolean((target && target !== 'player') || thing), look }; this.tapTarget = { x:best.x, y:best.y }; }
      return;
    }
    this.pendingFace = null;
    this.tapTarget = this.walker.walkTo({ x, y }, this.place.width, this.place.height, this.passingDoor({ x, y })) ? { x, y } : null;
    // Something you stand on (flowers, shade, the road): walk onto it, then look at it.
    if (this.tapTarget && thing?.walkable) this.pendingStand = { x, y, look: thing };
  }

  // Light: the whole place is tinted by the hour; lamps, ovens and fires glow when it is dark.
  createLight(place) {
    const w = place.width * SQUARE, h = place.height * SQUARE;
    this.shade = this.add.rectangle(-w, -h, w * 3, h * 3, 0xffffff).setOrigin(0).setDepth(2e6).setBlendMode(Phaser.BlendModes.MULTIPLY);
    if (!this.textures.exists('glow')) {
      // A soft warm light that fades to nothing at its edge (no hard disc).
      const tex = this.textures.createCanvas('glow', 64, 64), ctx = tex.getContext();
      const grad = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
      grad.addColorStop(0, 'rgba(255, 196, 120, 1)'); grad.addColorStop(0.35, 'rgba(255, 170, 90, 0.55)');
      grad.addColorStop(0.7, 'rgba(255, 150, 70, 0.15)'); grad.addColorStop(1, 'rgba(255, 140, 60, 0)');
      ctx.fillStyle = grad; ctx.fillRect(0, 0, 64, 64); tex.refresh();
    }
    const warm = /lantern|lamp|light|oven|hearth|fire|brazier/i;
    this.glows = place.objects.filter((o) => o.lightAt || (!o.canvas && warm.test(`${o.kind} ${o.name}`))).map((o) => {
      const [, , fw, fh] = o.frame || o.frames[0];
      const fire = /oven|hearth|fire|brazier/i.test(`${o.kind} ${o.name}`);
      const r = fire ? 34 : 26;
      const [dx,dy] = o.lightAt || [fw / 2, fh * (fire ? 0.7 : 0.35)];
      const g = this.add.image(o.x + dx, o.y + dy, 'glow').setDisplaySize(r * 2, r * 2)
        .setDepth(2e6 + 1).setBlendMode(Phaser.BlendModes.ADD).setAlpha(0);
      return { g, fire, source: o.image, seed: o.x * 31 + o.y };
    });
    this.lightClock = 0;
    this.applyLight(0);
  }

  applyLight(time) {
    const { colour, glow } = lightFor(firstPlaces.includes(this.placeId) && !this.registry.get('facts')?.().delivered ? 9 : currentHour(), this.place.outdoor);
    this.shade.setFillStyle(colour, 1);
    this.shade.setVisible(colour !== 0xffffff);
    for (const l of this.glows) {
      l.g.setVisible(l.source.visible);
      const flicker = l.fire && !this.reducedMotion ? 0.85 + 0.15 * Math.sin(time / 90 + l.seed) : 1;
      l.g.setAlpha(glow * (l.fire ? 0.75 : 0.6) * flicker);
    }
  }

  // Approved still 22: a square on the tapped spot and small dots along the way there.
  drawMarker() {
    const g = this.marker;
    g.clear();
    if (!this.tapTarget || this.frozen) return;
    if (!this.walker.motion && !this.walker.path.length && !this.pendingFace) { this.tapTarget = null; return; }
    g.lineStyle(1, 0xfff8e8, 1);
    g.strokeRect(this.tapTarget.x * SQUARE + 0.5, this.tapTarget.y * SQUARE + 0.5, SQUARE - 1, SQUARE - 1);
    g.fillStyle(0xfff8e8, 1);
    for (const step of this.walker.path.slice(0, -1)) g.fillRect(step.x * SQUARE + 7, step.y * SQUARE + 7, 2, 2);
  }

  // ---------------------------------------------------------------- drawing and camera
  drawWalker(sprite, walker, row) {
    const d = walker.display;
    sprite.setPosition(Math.round(d.x * SQUARE), Math.round(d.y * SQUARE - 8 - d.lift));
    const frame = row * 16 + DIRECTION_COLUMN[walker.position.dir || 'down'] * 4 + d.frame;
    sprite.setFrame(sprite === this.player ? wardrobeFrame(this, walker, frame) : frame);
    sprite.setDepth(Math.round(d.y * SQUARE + SQUARE));
  }

  fitCamera() {
    const cam = this.cameras.main, { width, height } = this.scale;
    this.zoom = zoomFor(width, height);
    cam.setSize(width, height);
    cam.setZoom(this.zoom);
    this.follow();
  }

  // While a text box is open, the view is the part of the screen above it, so the box
  // never covers the player or the person they are talking to (Look Bible rule 4).
  setInset(px) {
    const next = Math.max(0, px || 0);
    if (next !== this.inset) this.easeUntil = this.time.now + 250;
    this.inset = next;
  }

  follow() {
    const cam = this.cameras.main, d = this.walker.display;
    const centre = viewCentre({ x: d.x * SQUARE + 8, y: d.y * SQUARE + 4 },
      { width: this.place.width * SQUARE, height: this.place.height * SQUARE },
      { width: cam.width / this.zoom, height: cam.height / this.zoom }, this.zoom);
    let cy = centre.y;
    const inset = (this.inset || 0) / this.zoom;
    if (inset > 0) {
      // Fit the player into the strip above the box: the top of the view follows the
      // player within the place, and the box covers only what lies below it.
      const full = cam.height / this.zoom, above = full - inset, h = this.place.height * SQUARE, py = d.y * SQUARE + 4;
      const top = h <= above ? (h - above) / 2 : Math.min(Math.max(py - above / 2, 0), h - above);
      cy = Math.max(cy, top + full / 2);
    }
    // Walking stays locked to the player; only the lift for a text box glides.
    if (this.easeUntil && this.time.now < this.easeUntil && this.camY != null) cy = this.camY + (cy - this.camY) * 0.25;
    this.camY = cy;
    cam.centerOn(centre.x, Math.round(cy * this.zoom) / this.zoom);
  }

  update(_time, delta) {
    const busy = this.frozen || this.leaving;
    const direction = busy ? null : this.heldDirection();
    this.walker.tick(delta, direction, Boolean(this.keys.SHIFT.isDown), () => !this.frozen && !this.leaving);
    for(const door of this.shutters){
      const {x,y}=this.walker.display;
      const d=Math.abs(x-door.x)+Math.abs(y-5);
      const frame=this.reducedMotion ? (d<1 ? 4 : 0) : Math.max(0,Math.round(4*(1-d)));
      door.image.setFrame('o'+door.index+'.'+frame);
    }
    // A neighbour may be halfway into the spot next to us. Let them finish
    // their step before the conversation turns them to face the player.
    if (this.pendingFace && !this.pendingFace.person?.walker?.motion &&
        !this.walker.motion && !this.walker.path.length && !busy) {
      const { dir, act, x, y, look } = this.pendingFace;
      if (this.walker.position.x === x && this.walker.position.y === y) {
        this.walker.position.dir = dir;
        this.pendingFace = null;
        if (look) {
          if (this.looks.includes(look) && !this.frozen && !this.leaving) this.emit('look', look);
        } else if (act) this.interact();
      } else this.pendingFace = null;
    }
    if (this.queuedTap && !this.walker.motion && !busy) { const { x, y } = this.queuedTap; this.tap(x, y); }
    if (this.pendingStand && !this.walker.motion && !this.walker.path.length && !busy) {
      const { x, y, look } = this.pendingStand;
      this.pendingStand = null;
      // An explicit tap on flowers is still a request for flowers when a
      // neighbour happens to be standing on the far side of the patch.
      if (this.walker.position.x === x && this.walker.position.y === y &&
          !this.leaving && !this.frozen && this.looks.includes(look)) this.emit('look', look);
    }
    for (const person of this.people) {
      if (this.frozen) person.walker.tick(delta); else this.wander(person, delta);
      this.drawWalker(person.sprite, person.walker, person.row);
    }
    if (!this.reducedMotion) {
      for (const m of this.moving) {
        m.t += delta;
        m.image.setFrame(`o${m.index}.${Math.floor(m.t / m.ms) % m.count}`);
      }
    }
    this.drawWalker(this.player, this.walker, this.playerRow);
    this.drawMarker();
    if (this.walker.bumped && this.walker.bumped !== this.lastBump) { this.lastBump = this.walker.bumped; this.sound?.shot('bump'); }
    this.lightClock += delta;
    this.applyLight(this.lightClock);
    const d = this.walker.display;
    this.sound?.update(this.place, { x: d.x, y: d.y }, currentHour(), delta);
    this.follow();
  }

  // ---------------------------------------------------------------- shell link
  emit(type, detail) { this.bus?.dispatchEvent(new CustomEvent(type, { detail })); }
  freeze() {
    if (!this.walker) return;
    this.frozen = true;
    this.walker.path = [];
    this.pendingStand = this.pendingFace = this.queuedTap = this.tapTarget = null;
    // Phaser captures Space, WASD and the arrows globally. A letter, a
    // shop search or a native select needs those keys while the world rests.
    this.input.keyboard.disableGlobalCapture();
  }
  release() {
    if (!this.walker) return;
    refreshWardrobe(this);
    // A decision made on paper can be visible before the next step.
    updateMemories(this.place, this.registry.get('facts')?.() || {}, activeIn);
    this.input.keyboard.enableGlobalCapture();
    this.frozen = false;
  }
}
