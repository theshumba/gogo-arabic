// The shared game: places, movement, people, story, learning and save. Each variation only draws it.
import { SPACES, PEOPLE, WORDS, PHRASES, QUIZ, LETTERS, DISTRICT } from './data.js';
import { letterFor, lettersOf, unknownIn, progress, dueWords, now, ALL_KNOWN } from './learning.js';

const DIRS = { up: [0, -1], down: [0, 1], left: [-1, 0], right: [1, 0] };
const STEP = 16 / 60;          // Platinum: 16 frames per square
const TURN = 8 / 60;           // tap to turn in place
const BUMP = 32 / 60;          // walk on the spot after a wall bump
const ANG = { down: 0, up: Math.PI, right: Math.PI / 2, left: -Math.PI / 2 };
// Seconds before a learned word comes back as a review, and between reviews. ?quick shortens them for tests.
const QUICK = new URLSearchParams(location.search).has('quick');
const REVIEW_AFTER = QUICK ? 2 : 45, RETRY_AFTER = QUICK ? 2 : 30, REVIEW_GAP = QUICK ? 0.5 : 15;
const TRIAL_SECONDS_PER_WORD = 20;
const LETTER_INTRO = { bab: 'The door', zabib: 'Noor’s raisins', bayt: 'Home' };
const sleep = (s) => new Promise((r) => setTimeout(r, s * 1000));
const shuffle = (a) => a.map((v) => [Math.random(), v]).sort((p, q) => p[0] - q[0]).map((p) => p[1]);

export { ANG };
export class Game {
  constructor({ variant, movement = 'grid', renderer, ui, audio }) {
    Object.assign(this, { variant, movement, renderer, ui, audio });
    // A new key for the learning build, so saves from the earlier opening start fresh.
    this.key = `gogo-five-learning-${variant}`;
    this.keys = new Set();
    this.held = {};
    this.busy = false;
    this.path = null;
    this.time = 0;
    this.balloons = new Map();
    this.items = new Map();
    this.load();
  }

  // ------------------------------------------------------------ save
  // level: what Mum's sign found ('new' never seen the letters, 'letters' knows them, 'reads' reads well).
  // letters: letter → 'learned' or 'known'. strong: words remembered in a review. how: how each word was learned.
  fresh() {
    return { space: 'bedroom', x: 7, y: 3, dir: 'down', flags: {}, words: {}, carrying: null, npcPos: {}, level: null, letters: {}, strong: {}, how: {}, due: {} };
  }
  load() {
    try { this.save_ = { ...this.fresh(), ...JSON.parse(localStorage.getItem(this.key)) }; } catch { this.save_ = this.fresh(); }
    if (!SPACES[this.save_.space]) this.save_ = this.fresh();
  }
  save() {
    const p = this.player;
    Object.assign(this.save_, { space: this.spaceId, x: Math.round(p.x), y: Math.round(p.y), dir: p.dir, carrying: p.carrying });
    localStorage.setItem(this.key, JSON.stringify(this.save_));
  }
  get flags() { return this.save_.flags; }
  setFlag(f) { this.flags[f] = true; this.save(); }
  reset() { localStorage.removeItem(this.key); location.reload(); }

  // ------------------------------------------------------------ spaces
  async start() {
    const s = this.save_;
    this.player = { id: 'amal', look: 'amal', x: s.x, y: s.y, fx: s.x, fy: s.y, dir: s.dir, moving: false, t: 0, phase: 0, carrying: s.carrying, angle: ANG[s.dir] };
    this.enter(s.space, s.x, s.y, s.dir);
    this.bindInput();
    if (!(s.space === 'bedroom' && !this.flags.woke)) this.ui.fade(false);
    let last = performance.now();
    const loop = (now) => {
      const dt = Math.min(0.05, (now - last) / 1000); last = now;
      this.update(dt);
      this.renderer.draw(dt, this);
      requestAnimationFrame(loop);
    };
    requestAnimationFrame(loop);
    await this.onEnter(true);
  }

  enter(id, x, y, dir) {
    this.spaceId = id;
    this.space = SPACES[id];
    const sp = this.space;
    Object.assign(this.player, { x, y, fx: x, fy: y, dir, angle: ANG[dir], moving: false, t: 0 });
    this.path = null;
    this.lastCell = `${x},${y}`;
    this.npcs = sp.people.map((p) => {
      const saved = this.save_.npcPos[`${id}.${p.id}`];
      const n = { ...p, ...PEOPLE[p.id], angle: ANG[p.dir], x: saved ? saved[0] : p.x, y: saved ? saved[1] : p.y, moving: false, t: 0, phase: 0, wait: 1 + Math.random() * 2 };
      if (saved) { n.dir = saved[2]; n.angle = ANG[n.dir]; }
      n.fx = n.x; n.fy = n.y; return n;
    });
    this.solid = new Set();
    this.doors = new Map();
    this.cells = new Map();
    for (let yy = 0; yy < sp.h; yy++) for (let xx = 0; xx < sp.w; xx++) {
      const g = sp.ground[yy][xx];
      if (g === '#' || g === 'B' || g === '~') this.solid.add(`${xx},${yy}`);
    }
    for (const o of sp.objects) {
      const w = o.w || 1, h = o.h || 1;
      for (let yy = o.y; yy < o.y + h; yy++) for (let xx = o.x; xx < o.x + w; xx++) {
        const k = `${xx},${yy}`;
        if (o.solid !== false && !o.on && !o.ground) this.solid.add(k);
        const list = this.cells.get(k) || [];
        if (o.on) list.unshift(o); else list.push(o);
        this.cells.set(k, list);
      }
      for (const d of o.doors || []) this.doors.set(`${d.x},${d.y}`, d);
    }
    this.renderer.setSpace(sp, this);
    this.audio.ambience?.(!sp.interior);
    this.save();
  }

  blocked(x, y, who) {
    const sp = this.space;
    if (x < 0 || y < 0 || x >= sp.w || y >= sp.h) return true;
    if (this.solid.has(`${x},${y}`)) return true;
    for (const n of this.npcs) {
      if (n === who) continue;
      if ((Math.round(n.x) === x && Math.round(n.y) === y) || (n.moving && n.tx === x && n.ty === y)) return true;
    }
    if (who !== this.player && this.player) {
      const p = this.player;
      if (Math.round(p.x) === x && Math.round(p.y) === y) return true;
      if (p.moving && p.tx === x && p.ty === y) return true;
    }
    return false;
  }
  objectAt(x, y) { return (this.cells.get(`${x},${y}`) || [])[0]; }
  npcAt(x, y) { return this.npcs.find((n) => Math.round(n.x) === x && Math.round(n.y) === y); }
  warpAt(x, y) { return (this.cells.get(`${x},${y}`) || []).find((o) => o.warp || o.exit); }

  // ------------------------------------------------------------ input
  bindInput() {
    const map = { ArrowUp: 'up', KeyW: 'up', ArrowDown: 'down', KeyS: 'down', ArrowLeft: 'left', KeyA: 'left', ArrowRight: 'right', KeyD: 'right' };
    addEventListener('keydown', (e) => {
      if (e.repeat && !map[e.code]) return;
      if (map[e.code]) { e.preventDefault(); if (!this.keys.has(map[e.code])) this.held[map[e.code]] = 0; this.keys.add(map[e.code]); this.path = null; }
      if (e.code === 'ShiftLeft' || e.code === 'ShiftRight') this.running = true;
      if (['KeyE', 'Space', 'Enter', 'KeyZ'].includes(e.code)) { e.preventDefault(); if (!this.ui.active && !this.busy) this.interact(); }
      if (e.code === 'Tab' || e.code === 'KeyB') { e.preventDefault(); if (!this.busy) this.ui.toggleBook(this); }
    });
    addEventListener('keyup', (e) => {
      if (map[e.code]) this.keys.delete(map[e.code]);
      if (e.code === 'ShiftLeft' || e.code === 'ShiftRight') this.running = false;
    });
    this.ui.onPad = (dir, down) => { if (down) { this.keys.add(dir); this.held[dir] = 0; this.path = null; } else this.keys.delete(dir); };
    this.ui.onA = () => { if (!this.ui.active && !this.busy) this.interact(); };
    this.renderer.canvas.addEventListener('pointerdown', (e) => {
      if (this.ui.active || this.busy) return;
      const c = this.renderer.screenToCell(e.clientX, e.clientY);
      if (c) this.walkTo(c.x, c.y);
    });
  }
  inputDir() {
    const order = ['up', 'down', 'left', 'right'];
    let best = null;
    for (const d of order) if (this.keys.has(d) && (best === null || this.held[d] < this.held[best])) best = d;
    return best;
  }

  // ------------------------------------------------------------ tap to walk
  walkTo(tx, ty) {
    const p = this.player, sp = this.space;
    const start = [Math.round(p.x), Math.round(p.y)];
    const target = `${tx},${ty}`;
    const interactive = this.npcAt(tx, ty) || (this.objectAt(tx, ty) && !this.objectAt(tx, ty).warp && !this.objectAt(tx, ty).exit) || this.doors.get(target) || sp.ground[ty]?.[tx] === '~';
    const goals = new Set();
    if (!this.blocked(tx, ty, p) && !this.doors.has(target)) goals.add(target);
    if (interactive || this.blocked(tx, ty, p)) for (const [dx, dy] of Object.values(DIRS)) {
      goals.add(`${tx + dx},${ty + dy}`);
      if (this.objectAt(tx + dx, ty + dy)?.counter) goals.add(`${tx + 2 * dx},${ty + 2 * dy}`);
    }
    const prev = new Map([[start.join(','), null]]);
    const q = [start];
    let found = null;
    while (q.length) {
      const [x, y] = q.shift();
      const k = `${x},${y}`;
      if (goals.has(k)) { found = k; break; }
      for (const [dx, dy] of Object.values(DIRS)) {
        const nx = x + dx, ny = y + dy, nk = `${nx},${ny}`;
        if (prev.has(nk) || this.blocked(nx, ny, p)) continue;
        const w = this.warpAt(nx, ny);
        if (w && !goals.has(nk)) continue;
        prev.set(nk, k); q.push([nx, ny]);
      }
    }
    if (!found) { if (interactive) this.faceAndAct(tx, ty); return; }
    const steps = [];
    for (let k = found; k && k !== start.join(','); k = prev.get(k)) steps.unshift(k.split(',').map(Number));
    this.path = { steps, then: interactive && found !== target ? [tx, ty] : null, door: this.doors.get(target) ? [tx, ty] : null };
  }
  faceAndAct(tx, ty) {
    const p = this.player;
    let dx = tx - Math.round(p.x), dy = ty - Math.round(p.y);
    const dist = Math.abs(dx) + Math.abs(dy);
    if (dist === 2 && (dx === 0 || dy === 0) && this.objectAt(Math.round(p.x) + Math.sign(dx), Math.round(p.y) + Math.sign(dy))?.counter) { dx = Math.sign(dx); dy = Math.sign(dy); }
    else if (dist !== 1) return;
    p.dir = dx > 0 ? 'right' : dx < 0 ? 'left' : dy > 0 ? 'down' : 'up';
    p.angle = ANG[p.dir];
    if (this.doors.get(`${tx},${ty}`)) this.tryDoor(tx, ty); else this.interact();
  }

  // ------------------------------------------------------------ update
  update(dt) {
    this.time += dt;
    for (const d of this.keys) this.held[d] = (this.held[d] || 0) + dt;
    const p = this.player;
    if (this.movement === 'grid') this.updateGrid(p, dt); else this.updateFree(p, dt);
    for (const n of this.npcs) this.updateNpc(n, dt);
    for (const [k, b] of this.balloons) if (b.until && this.time > b.until) this.balloons.delete(k);
    const review = this.dueReview();
    if (review) this.run(() => this.review(review));
  }

  updateGrid(p, dt) {
    if (p.moving) {
      p.t += dt / p.dur;
      p.phase += dt / p.dur;
      if (p.t >= 1) {
        p.x = p.tx; p.y = p.ty; p.moving = false; p.t = 0;
        p.fx = p.x; p.fy = p.y;
        this.arrived();
      } else { p.fx = p.x + (p.tx - p.x) * p.t; p.fy = p.y + (p.ty - p.y) * p.t; }
      if (p.moving) return;
    }
    if (p.bump > 0) { p.bump -= dt; p.phase += dt / STEP; return; }
    if (this.busy || this.ui.active) { p.phase = 0; return; }
    let dir = this.inputDir();
    if (!dir && this.path) {
      const next = this.path.steps.shift();
      if (!next) {
        const { then, door } = this.path; this.path = null;
        if (door) this.faceAndAct(door[0], door[1]); else if (then) this.faceAndAct(then[0], then[1]);
        return;
      }
      const dx = next[0] - p.x, dy = next[1] - p.y;
      dir = dx > 0 ? 'right' : dx < 0 ? 'left' : dy > 0 ? 'down' : 'up';
      p.dir = dir;
      if (this.blocked(next[0], next[1], p)) { this.path = null; return; }
      return this.beginStep(p, dir);
    }
    if (!dir) { p.phase = 0; return; }
    if (p.dir !== dir && this.held[dir] < TURN) { p.dir = dir; p.angle = ANG[dir]; return; }
    p.dir = dir;
    this.beginStep(p, dir);
  }

  beginStep(p, dir) {
    p.angle = ANG[dir];
    const [dx, dy] = DIRS[dir];
    const nx = p.x + dx, ny = p.y + dy;
    if (this.doors.get(`${nx},${ny}`)) return this.tryDoor(nx, ny);
    if (this.blocked(nx, ny, p)) { p.bump = BUMP; this.audio.bump(); return; }
    p.tx = nx; p.ty = ny; p.moving = true; p.t = 0;
    p.dur = this.running ? STEP / 2 : STEP;
  }

  updateFree(p, dt) {
    if (this.busy || this.ui.active) { p.moving = false; return; }
    let vx = 0, vy = 0;
    if (this.keys.has('left')) vx -= 1; if (this.keys.has('right')) vx += 1;
    if (this.keys.has('up')) vy -= 1; if (this.keys.has('down')) vy += 1;
    if (!vx && !vy && this.path) {
      const next = this.path.steps[0];
      if (!next) {
        const { then, door } = this.path; this.path = null;
        if (door) this.faceAndAct(door[0], door[1]); else if (then) this.faceAndAct(then[0], then[1]);
        return;
      }
      const ex = next[0] - p.x, ey = next[1] - p.y, d = Math.hypot(ex, ey);
      if (d < 0.08) { p.x = next[0]; p.y = next[1]; this.path.steps.shift(); this.arrivedFree(); return; }
      vx = ex / d; vy = ey / d;
    }
    const len = Math.hypot(vx, vy);
    if (!len) { p.moving = false; p.fx = p.x; p.fy = p.y; return; }
    vx /= len; vy /= len;
    const speed = (this.running ? 2 : 1) / STEP;
    p.angle = Math.atan2(vx, vy);
    p.dir = Math.abs(vx) > Math.abs(vy) + 0.01 ? (vx > 0 ? 'right' : 'left') : (vy > 0 ? 'down' : 'up');
    const r = 0.3;
    const free = (x, y) => {
      for (const [cx, cy] of [[x - r, y - r], [x + r, y - r], [x - r, y + r], [x + r, y + r]]) {
        const gx = Math.round(cx), gy = Math.round(cy);
        if (this.blocked(gx, gy, p)) return false;
      }
      return true;
    };
    const step = Math.min(dt * speed, 0.2);
    const nx = p.x + vx * step, ny = p.y + vy * step;
    // a door is entered by walking into it (a tapped path only enters the door it was tapped on, at its end)
    const ahead = [Math.round(p.x + vx * 0.7), Math.round(p.y + vy * 0.7)];
    const door = this.doors.get(ahead.join(','));
    if (door && vy < -0.6 && !p.doorCool && !this.path) { p.doorCool = 0.8; return this.tryDoor(ahead[0], ahead[1]); }
    if (p.doorCool) p.doorCool = Math.max(0, p.doorCool - dt);
    let moved = false;
    if (free(nx, p.y)) { p.x = nx; moved = true; }
    if (free(p.x, ny)) { p.y = ny; moved = true; }
    if (!moved && !p.bumpCool) { this.audio.bump(); p.bumpCool = 0.5; }
    if (p.bumpCool) p.bumpCool = Math.max(0, p.bumpCool - dt);
    p.moving = moved;
    if (moved) p.phase += step;
    p.fx = p.x; p.fy = p.y;
    this.arrivedFree();
  }
  arrivedFree() {
    const p = this.player;
    const cx = Math.round(p.x), cy = Math.round(p.y);
    if (Math.abs(p.x - cx) < 0.35 && Math.abs(p.y - cy) < 0.35) {
      const k = `${cx},${cy}`;
      if (this.lastCell !== k) { this.lastCell = k; this.arrived(cx, cy); }
    } 
  }

  updateNpc(n, dt) {
    if (n.moving) {
      n.t += dt / n.dur; n.phase += dt / n.dur;
      if (n.t >= 1) { n.x = n.tx; n.y = n.ty; n.moving = false; n.fx = n.x; n.fy = n.y; if (n.done) { const d = n.done; n.done = null; d(); } }
      else { n.fx = n.x + (n.tx - n.x) * n.t; n.fy = n.y + (n.ty - n.y) * n.t; }
      return;
    }
    n.phase = 0;
    if (!n.wander || n.talking || this.busy) return;
    n.wait -= dt;
    if (n.wait > 0) return;
    n.wait = (32 + Math.random() * 96) / 60;
    const dirs = Object.keys(DIRS);
    const dir = dirs[Math.floor(Math.random() * 4)];
    const [dx, dy] = DIRS[dir];
    const nx = n.x + dx, ny = n.y + dy, w = n.wander;
    n.dir = dir; n.angle = ANG[dir];
    if (Math.random() < 0.3) return;
    if (nx < w.x0 || nx > w.x1 || ny < w.y0 || ny > w.y1 || this.blocked(nx, ny, n)) return;
    n.tx = nx; n.ty = ny; n.moving = true; n.t = 0; n.dur = STEP * 1.2;
  }
  moveNpc(n, steps) {
    return steps.reduce((pr, [x, y]) => pr.then(() => new Promise((res) => {
      const dx = x - n.x, dy = y - n.y;
      n.dir = dx > 0 ? 'right' : dx < 0 ? 'left' : dy > 0 ? 'down' : 'up';
      n.angle = ANG[n.dir];
      n.tx = x; n.ty = y; n.moving = true; n.t = 0; n.dur = STEP * 1.2; n.done = res;
    })), Promise.resolve());
  }
  face(n, target) {
    const dx = Math.round(target.x) - Math.round(n.x), dy = Math.round(target.y) - Math.round(n.y);
    n.dir = Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? 'right' : 'left') : (dy > 0 ? 'down' : 'up');
    n.angle = ANG[n.dir];
  }

  // ------------------------------------------------------------ arriving, warps, doors
  arrived(cx, cy) {
    const p = this.player;
    const x = cx ?? p.x, y = cy ?? p.y;
    const w = this.warpAt(x, y);
    if (!w || this.busy) return;
    if (w.exit) return this.finish();
    if (w.gate && !this.flags[w.gate]) {
      this.run(async () => { await this.ui.say(null, 'Mum is calling you. Go and see her first.'); });
      return;
    }
    const go = () => this.warp(w.warp.to, w.warp.x, w.warp.y, w.warp.dir, w.kind.startsWith('stairs') ? 'stairs' : 'door');
    // Nobody leaves their room without Mum's sign quietly finding their level.
    if (this.spaceId === 'bedroom' && !this.save_.level) {
      Promise.resolve(this.run(async () => { await this.ui.say(null, 'On your way out, you notice the sign Mum painted for your wall.'); await STORY.levelQuestion(this); })).then(go);
      return;
    }
    go();
  }
  tryDoor(x, y) {
    const d = this.doors.get(`${x},${y}`);
    const p = this.player;
    if (d.locked) return this.run(async () => { this.audio.bump(); await this.ui.say(null, d.locked); await this.learnLook('bab'); });
    if (this.player.dir !== 'up') { p.dir = 'up'; }
    this.warp(d.to, d.ax, d.ay, d.dir, 'door');
  }
  async warp(to, x, y, dir, sound) {
    if (this.busy) return;
    this.busy = true;
    this.audio[sound]();
    await this.ui.fade(true);
    this.enter(to, x, y, dir);
    await sleep(0.05);
    await this.ui.fade(false);
    this.busy = false;
    await this.onEnter(false);
    // Walking through a door, or into your own home, can light a letter.
    if (sound === 'door') await this.run(async () => { if (!(await this.maybeLetter('bab'))) if (to === 'downstairs') await this.maybeLetter('bayt'); });
  }

  async run(fn) {
    if (this.busy) return;
    this.busy = true;
    try { await fn(); } finally { this.busy = false; this.save(); }
  }

  // ------------------------------------------------------------ looking and talking
  facing() {
    const p = this.player;
    const [dx, dy] = DIRS[p.dir];
    return [Math.round(p.x) + dx, Math.round(p.y) + dy];
  }
  interact() {
    const [x, y] = this.facing();
    let n = this.npcAt(x, y);
    const o = this.objectAt(x, y);
    if (!n && o && o.counter) { const [dx, dy] = DIRS[this.player.dir]; n = this.npcAt(x + dx, y + dy); }
    if (n) return this.run(() => this.talk(n));
    if (this.doors.get(`${x},${y}`)) {
      const d = this.doors.get(`${x},${y}`);
      return this.run(async () => { await this.ui.say(null, d.locked || 'A wooden door.'); await this.learnLook('bab'); });
    }
    if (o && !o.warp && !o.exit) return this.run(() => this.look(o));
    if (this.space.ground[y]?.[x] === '~') {
      const pond = this.space.objects.find((q) => q.kind === 'pond');
      if (pond) return this.run(() => this.look(pond));
    }
  }
  heard(id) { return !!this.save_.words[id]; }
  learned(id) { return this.save_.words[id] === 'learned'; }
  knows(letter) { return !!this.save_.letters[letter]; }
  async learnLook(id) {
    const first = !this.heard(id);
    if (first) { this.save_.words[id] = 'heard'; this.save(); }
    const learnable = DISTRICT.words.includes(id) && !this.learned(id);
    const v = await this.ui.wordCard(WORDS[id], { first, id, icon: this.renderer.icon(WORDS[id].icon), audio: this.audio, game: this, learnable });
    await this.maybeLetter(id);
    if (v === 'learn') await this.learnWord(id);
  }
  async look(o) {
    if (o.sign) return STORY.sign(this);
    if (o.teach && !this.learned(o.teach)) { await this.ui.say(null, `${o.look} Fatima can tell you what they are called.`); return; }
    if (o.teach) { await this.ui.say(null, `${o.look} ${WORDS[o.teach].ar}`, { audio: o.teach }); return; }
    await this.ui.say(null, o.look);
    if (o.word) await this.learnLook(o.word);
  }

  async talk(n) {
    const p = this.player;
    this.face(n, p);
    n.talking = true;
    try { await (STORY[n.id] || STORY.default)(this, n); } finally { n.talking = false; this.save(); }
  }
  // ------------------------------------------------------------ learning
  // A letter lights up only when it is the one letter in this word the player does not know yet.
  async maybeLetter(id) {
    if (this.save_.level !== 'new') return false;
    const step = letterFor(id, this.save_.letters);
    if (!step) return false;
    if (!this.heard(id)) this.save_.words[id] = 'heard';
    await this.ui.letterCard({ word: WORDS[id], wordId: id, step, intro: `${LETTER_INTRO[id] || 'Look'} · a new letter` });
    this.save_.letters[step.letter] = 'learned';
    this.save();
    this.audio.learned();
    this.ui.refresh();
    await this.ui.toast(`${step.letter} · ${step.name} · learned`, 'Your letters are in your word book.');
    if (!unknownIn(PHRASES.bayti.ar, this.save_.letters).length && !this.flags.readSign && !this.flags.signHint) {
      this.setFlag('signHint');
      this.ui.hint('Mum’s sign in your room only uses letters you know now.');
    }
    return true;
  }

  // See, hear, choose, say: the four steps that turn a heard word into a learned one.
  async learnWord(id) {
    const w = WORDS[id], mode = this.save_.level === 'new' ? 'listen' : 'read';
    await this.ui.teachCard(w, { icon: this.renderer.icon(w.icon), audio: this.audio, id });
    for (;;) {
      const v = await this.quiz(id, mode, { title: 'Choose' });
      if (v === id) { this.audio.correct(); break; }
      this.audio.gentle();
      await this.ui.say(null, `That is ${WORDS[v].ar}, ${WORDS[v].en}. Have another go.`);
    }
    await this.ui.speakCard({ ar: w.ar, tr: w.tr, en: w.en, id });
    this.markLearned(id, mode);
    this.audio.learned();
    const pr = progress(this.save_);
    await this.ui.toast(`${w.ar} · ${w.en} · learned`, `${pr.learned} of ${pr.total} village words`);
  }
  markLearned(id, mode) {
    Object.assign(this.save_.words, { [id]: 'learned' });
    Object.assign(this.save_.how, { [id]: mode });
    Object.assign(this.save_.due, { [id]: now() + REVIEW_AFTER });
    this.save();
    this.ui.refresh();
  }

  // Three choices: the word and two others the player has met, each with its own picture.
  choicesFor(id, given) {
    const pool = [...new Set(given || [...DISTRICT.words, ...Object.keys(WORDS)])].filter((w) => w !== id && WORDS[w].icon !== WORDS[id].icon);
    const met = pool.filter((w) => this.heard(w));
    const from = given || met.length < 2 ? pool : met;
    return shuffle([id, ...shuffle(from).slice(0, 2)]);
  }
  quiz(id, mode, extra = {}) {
    const ids = this.choicesFor(id, extra.choices);
    if (mode === 'read') {
      return this.ui.ask({ mode, id, prompt: 'Which word is this?', icon: this.renderer.icon(WORDS[id].icon), options: ids.map((w) => ({ value: w, ar: WORDS[w].ar })), ...extra });
    }
    return this.ui.ask({ mode, id, prompt: extra.prompt || 'Listen, then choose', options: ids.map((w) => ({ value: w, icon: this.renderer.icon(WORDS[w].icon), label: WORDS[w].en })), ...extra });
  }

  // Words about to fade come back as one question, then the player walks on.
  dueReview() {
    const p = this.player;
    if (this.busy || this.ui.active || p.moving || p.bump > 0 || this.path || this.time < (this.nextReviewAt || 0)) return null;
    if (this.time < (this.nextReviewCheck || 0)) return null;
    this.nextReviewCheck = this.time + 0.5;
    return dueWords(this.save_)[0] || null;
  }
  async review(id) {
    const s = this.save_, w = WORDS[id];
    const v = await this.quiz(id, s.how[id] === 'read' ? 'read' : 'listen', { title: 'Do you remember?' });
    if (v === id) {
      this.audio.correct();
      Object.assign(s.strong, { [id]: true });
      delete s.due[id];
      this.ui.toast(`${w.ar} · strong`, 'Remembered.');
    } else {
      this.audio.gentle();
      Object.assign(s.due, { [id]: now() + RETRY_AFTER });
      await this.ui.say(null, `That one was ${w.ar}, ${w.en}. It will come back soon.`, { audio: id });
    }
    this.nextReviewAt = this.time + REVIEW_GAP;
    this.save();
  }

  // Every village word, asked the way it was learned. Passing needs every one right.
  async runTrial(calm) {
    const s = this.save_, words = shuffle(DISTRICT.words);
    const until = calm ? null : performance.now() + words.length * TRIAL_SECONDS_PER_WORD * 1000;
    const missed = [];
    for (const [i, id] of words.entries()) {
      const mode = s.how[id] === 'read' ? 'read' : 'listen';
      const head = { left: `Word ${i + 1} of ${words.length}`, mid: `Mistakes: ${missed.length}`, until, bar: i / words.length };
      const v = await this.quiz(id, mode, { title: DISTRICT.trial, head, note: `Asked the way you learned it: by ${mode === 'read' ? 'reading' : 'listening'}.` });
      if (v === 'timeout') { missed.push(...words.slice(i)); break; }
      if (v === id) this.audio.correct(); else { this.audio.gentle(); missed.push(id); }
    }
    for (const id of missed) { delete s.strong[id]; s.due[id] = now() + RETRY_AFTER; }
    this.save();
    return { passed: !missed.length, missed, knew: words.length - missed.length, total: words.length };
  }

  balloon(id, kind, secs = 1.6) { this.balloons.set(id, { kind, until: secs ? this.time + secs : 0 }); }
  persistNpc(n) { this.save_.npcPos[`${this.spaceId}.${n.id}`] = [n.x, n.y, n.dir]; this.save(); }

  async onEnter(first) {
    const f = this.flags;
    if (this.spaceId === 'bedroom' && !f.woke) return this.run(() => STORY.opening(this));
    if (this.spaceId === 'downstairs' && !f.metMum) return this.run(() => STORY.umm(this, this.npcs.find((n) => n.id === 'umm')));
    if (this.spaceId === 'village' && !f.seenVillage) {
      this.setFlag('seenVillage');
      this.ui.banner(PHRASES.village.ar, 'Palm Village');
      this.audio.say('village');
    }
    if (this.spaceId === 'bakery' && !f.greetedFatima) this.balloon('fatima', '!', 2);
  }

  async finish() {
    if (this.busy) return;
    this.busy = true;
    await this.ui.fade(true);
    const words = this.save_.words;
    await this.ui.endCard({
      heard: Object.keys(words).length, learned: Object.values(words).filter((v) => v === 'learned').length,
      letters: Object.values(this.save_.letters).filter((v) => v === 'learned').length,
      variant: this.renderer.title, onAgain: () => this.reset(),
    });
  }

  // derived balloons for people
  npcBalloon(n) {
    const b = this.balloons.get(n.id);
    if (b) return b.kind;
    const f = this.flags;
    if (n.id === 'tariq' && !f.tariqOpen) return f.gaveBread ? '!' : '...';
    if (n.id === 'umm' && this.player.carrying === 'bread') return '!';
    if (n.id === 'noor' && letterFor('zabib', this.save_.letters) && this.save_.level === 'new') return '!';
    if (n.id === 'hassan' && Math.floor(this.time / 3) % 3 === 0) return '!';
    if (n.id === 'jaddah' && Math.floor(this.time / 4) % 2 === 0) return '...';
    return null;
  }
}

Game.WORDS = WORDS;

// ------------------------------------------------------------ the story
const W = WORDS, P = PHRASES;
async function sayRetry(g, speaker, prompt, options, wrongLine) {
  for (;;) {
    const v = await g.ui.choose(prompt, shuffle(options), g.audio);
    if (v === true) return;
    await g.ui.say(speaker, typeof wrongLine === 'function' ? wrongLine(v) : wrongLine);
  }
}
async function listenFor(g, speaker, prompt, id, wrong) {
  for (;;) {
    const v = await g.quiz(id, 'listen', { prompt, choices: QUIZ });
    if (v === id) { g.audio.correct(); return; }
    g.audio.gentle();
    await g.ui.say(speaker, wrong(v));
  }
}
const sayIt = (g, id) => g.ui.speakCard({ ...P[id], id });
const canReadSign = (g) => g.save_.level === 'new' && !g.flags.readSign && !unknownIn(P.bayti.ar, g.save_.letters).length;

// Fatima spells the first word: each of its letters lights up in turn, then the player reads it alone.
async function spell(g, wordId) {
  const steps = LETTERS.filter((s) => s.word === wordId && !g.knows(s.letter));
  for (const [i, step] of steps.entries()) {
    await g.ui.letterCard({ word: W[wordId], wordId, step, intro: `Fatima spells it · letter ${i + 1} of ${steps.length}` });
    g.save_.letters[step.letter] = 'learned';
    g.save();
  }
  g.audio.learned();
  g.ui.refresh();
  await g.ui.readCard({ ...W[wordId], id: wordId, title: 'You read your first word', sub: 'Every letter in it is one you know now.' });
}

const STORY = {
  async opening(g) {
    await g.ui.fade(false, 1.2);
    await g.ui.say('Mum, from downstairs', 'Amal! Breakfast is ready. Come down!');
    g.ui.hint(g.renderer.touch ? 'Walk with the pad or tap the ground. Tap anything to look at it.' : 'Walk with the arrow keys. Face anything and press E to look at it.');
    g.setFlag('woke');
  },

  // Mum's painted sign quietly finds the player's level, then becomes the first sentence they read alone.
  async levelQuestion(g) {
    const level = await g.ui.choose('A sign Mum painted for your wall. Can you read it?', [
      { value: 'reads', label: 'Yes, "my home"' }, { value: 'letters', label: 'Some letters' }, { value: 'new', label: 'Not yet' },
    ], g.audio, { big: P.bayti.ar });
    g.save_.level = level;
    if (level !== 'new') g.save_.letters = { ...ALL_KNOWN, ...g.save_.letters };
    g.save();
    if (level === 'reads') return g.ui.say(null, `${P.bayti.ar}: my home. Mum will be pleased.`, { audio: 'bayti' });
    if (level === 'letters') return g.ui.say(null, 'The shapes are familiar. You will be reading it properly soon.');
    return g.ui.say(null, 'Not yet. Soon you will read it, one letter at a time.');
  },
  async sign(g) {
    const s = g.save_;
    if (!s.level) return STORY.levelQuestion(g);
    if (s.level !== 'new' || g.flags.readSign) return g.ui.say(null, `${P.bayti.ar}: my home. Mum painted it for your wall.`, { audio: 'bayti' });
    if (unknownIn(P.bayti.ar, s.letters).length) {
      const spotted = lettersOf(P.bayti.ar).filter((l) => g.knows(l));
      return g.ui.say(null, `${P.bayti.ar}. ${spotted.length ? `You can already spot ${spotted.join(' and ')}.` : 'Not yet.'} Soon you will read all of it.`);
    }
    g.setFlag('readSign');
    g.audio.learned();
    return g.ui.readCard({ ...P.bayti, id: 'bayti', title: 'You read Mum’s sign', sub: `${W.bayt.ar} is house. The ي on the end makes it “my”.` });
  },

  async umm(g, n) {
    const f = g.flags;
    const p = g.player;
    g.face(n, p);
    if (!f.metMum) {
      g.balloon('umm', '!', 1.2);
      await sleep(0.6);
      await g.ui.say('Mum', `${P.sabah.ar}, Amal!`, { audio: 'sabah' });
      await sayRetry(g, 'Mum', 'Say good morning back', [
        { value: true, ar: P.sabahReply.ar, tr: P.sabahReply.tr, audio: 'sabahReply' },
        { value: false, ar: P.shukran.ar, tr: P.shukran.tr, audio: 'shukran' },
      ], `Mum smiles. “When someone says ${P.sabah.ar}, we answer ${P.sabahReply.ar}.”`);
      g.audio.correct();
      await sayIt(g, 'sabahReply');
      await g.ui.say('Mum', `${P.sabahReply.ar}! You remembered.`, { audio: 'sabahReply' });
      g.setFlag('metMum');
      await g.ui.say('Mum', `We have ${W.tamr.ar} and ${W.maa.ar}, but there is no bread left.`);
      await g.ui.say('Mum', 'Will you go to Fatima’s bakery and bring some home? It is the big house with the oven outside.');
      g.setFlag('gotErrand');
      g.ui.hint('The front door is the mat at the bottom of the room.');
      return;
    }
    if (p.carrying === 'bread') {
      p.carrying = null;
      g.balloon('umm', 'heart', 2.2);
      await g.ui.say('Amal', '(You hand Mum the warm bread.)');
      await g.ui.say('Mum', `${P.shukran.ar}, Amal! It is still warm.`, { audio: 'shukran' });
      g.setFlag('gaveBread');
      if (g.save_.level === 'new' && letterFor('zabib', g.save_.letters)) await g.ui.say('Mum', 'Noor was asking for you. Her stall is right by our door.');
      else if (canReadSign(g)) await g.ui.say('Mum', 'Have you looked at the sign I painted for your room? I think you can read it now.');
      await g.ui.say('Mum', 'And Shaykh Tariq was asking for you. He is waiting by the north road.');
      return;
    }
    if (canReadSign(g)) return g.ui.say('Mum', 'Have you looked at the sign I painted for your room? I think you can read it now.');
    if (f.gaveBread) return g.ui.say('Mum', 'Go on, Shaykh Tariq is waiting by the north road.');
    return g.ui.say('Mum', 'Fatima’s bakery is across the village, along the path past the well.');
  },
  async fatima(g, n) {
    const f = g.flags, p = g.player;
    if (!f.greetedFatima) {
      await g.ui.say('Fatima', `${P.salam.ar}, Amal!`, { audio: 'salam' });
      await sayRetry(g, 'Fatima', 'Answer her greeting', [
        { value: true, ar: P.salamReply.ar, tr: P.salamReply.tr, audio: 'salamReply' },
        { value: false, ar: P.sabahReply.ar, tr: P.sabahReply.tr, audio: 'sabahReply' },
      ], `Fatima laughs kindly. “To ${P.salam.ar} we answer ${P.salamReply.ar}.”`);
      g.audio.correct();
      g.setFlag('greetedFatima');
    }
    if (!g.learned('khubz')) {
      const level = g.save_.level || 'new';
      await g.ui.say('Fatima', 'Your mother sent you? Then I know exactly what you need.');
      g.items.set('fatima', 'bread');
      await g.ui.say('Fatima', '(Fatima holds up a round, warm loaf.)');
      if (level === 'reads') {
        // Reads well: the same moment as a sentence, answered in Arabic.
        await g.ui.say('Fatima', P.hadhaKhubz.ar, { audio: 'hadhaKhubz', en: P.hadhaKhubz.en });
        g.items.delete('fatima');
        await sayRetry(g, 'Fatima', 'Answer Fatima', [
          { value: true, ar: P.shukranJazilan.ar, tr: P.shukranJazilan.tr, audio: 'shukranJazilan' },
          { value: false, ar: P.wantWater.ar, tr: P.wantWater.tr, audio: 'wantWater' },
        ], `Fatima laughs. “${W.maa.ar}? You have plenty at home. This is bread, fresh from the oven.”`);
        g.audio.correct();
      } else {
        await g.ui.teachCard(W.khubz, { icon: g.renderer.icon('bread'), audio: g.audio, id: 'khubz' });
        g.items.delete('fatima');
        if (level === 'letters') {
          // Knows the letters: she asks what you want, and you pick the written word.
          await g.ui.say('Fatima', P.maadha.ar, { audio: 'maadha', en: P.maadha.en });
          await sayRetry(g, 'Fatima', P.maadha.ar, [{ value: true, ar: W.khubz.ar }, { value: false, ar: W.maa.ar }],
            `Fatima smiles. “${W.maa.ar} is water. You came for ${W.khubz.ar}.”`);
          g.audio.correct();
        } else {
          await g.ui.say('Fatima', `Now listen. Which one is ${W.khubz.ar}?`);
          await listenFor(g, 'Fatima', `Which one is ${W.khubz.ar}?`, 'khubz', (v) => `That is ${W[v].ar}, ${W[v].en}. Listen once more.`);
          await g.ui.say('Fatima', 'Yes! Now you ask me for it.');
          await sayRetry(g, 'Fatima', 'Ask Fatima for bread', [
            { value: true, ar: P.wantBread.ar, tr: P.wantBread.tr, en: P.wantBread.en, audio: 'wantBread' },
            { value: false, ar: P.wantWater.ar, tr: P.wantWater.tr, en: P.wantWater.en, audio: 'wantWater' },
          ], `Fatima tilts her head. “${W.maa.ar}? That is water. You wanted bread: ${W.khubz.ar}.”`);
          g.audio.correct();
          await sayIt(g, 'wantBread');
        }
      }
      await g.ui.say('Fatima', `${P.tafaddali.ar}!`, { audio: 'tafaddali' });
      g.markLearned('khubz', level === 'new' ? 'listen' : 'read');
      p.carrying = 'bread';
      g.setFlag('hasBread');
      g.audio.learned();
      await g.ui.toast(`${W.khubz.ar} · bread · learned`, 'It is in your word book.');
      if (level === 'new') {
        await g.ui.say('Fatima', `Before you go: shall I show you how ${W.khubz.ar} is written? Three letters, one at a time.`);
        await spell(g, 'khubz');
      }
      await g.ui.say('Fatima', 'Take it straight home while it is warm.');
      return;
    }
    if (p.carrying === 'bread') return g.ui.say('Fatima', 'Off you go, before it gets cold!');
    if (!g.learned('daqiq')) {
      // The flour sacks are behind her counter, so she shows you them.
      await g.ui.say('Fatima', `Every loaf starts as ${W.daqiq.ar}: flour, from those sacks behind me.`, { audio: 'daqiq' });
      return g.learnLook('daqiq');
    }
    return g.ui.say('Fatima', 'Come back tomorrow. I will show you how we make it.');
  },
  async tariq(g, n) {
    const f = g.flags, p = g.player;
    if (f.tariqOpen) return g.ui.say('Shaykh Tariq', 'The road is open. The Oasis is to the north.');
    if (!f.gaveBread) {
      await g.ui.say('Shaykh Tariq', `${P.salam.ar}, little one.`, { audio: 'salam' });
      if (p.carrying === 'bread') return g.ui.say('Shaykh Tariq', 'I can smell that bread from here. Take it home first.');
      return g.ui.say('Shaykh Tariq', 'This road goes north to the Oasis. Not today: your mother is waiting for her bread.');
    }
    const pr = progress(g.save_);
    g.ui.showProgress({ title: DISTRICT.trial, ...pr });
    try {
      if (!f.metTrial) {
        await g.ui.say('Shaykh Tariq', 'Your mother tells me you were a great help this morning.');
        g.setFlag('metTrial');
      }
      await g.ui.say('Shaykh Tariq', P.tariqTrial.ar, { audio: 'tariqTrial', en: P.tariqTrial.en });
      if (!pr.ready) {
        if (pr.learned < pr.total) {
          await g.ui.say('Shaykh Tariq', `You have learned ${pr.learned} of the ${pr.total}. Everything in the village has a name: look at it, then learn it.`);
          g.ui.hint('Look at anything, then press Learn it on its card. Your word book shows what is left.');
          return;
        }
        return g.ui.say('Shaykh Tariq', 'You know them all. Now let them settle: answer them as they come back to you, then return to me.');
      }
      const how = await g.ui.choose('Shaykh Tariq’s trial: every village word, asked the way you learned it.', [
        { value: 'timed', label: 'Start, with plenty of time' }, { value: 'calm', label: 'Start in calm mode, with no timer' }, { value: 'later', label: 'Not yet' },
      ], g.audio);
      if (how === 'later') return g.ui.say('Shaykh Tariq', 'Take your time. I will be here.');
      g.ui.hideProgress();
      const result = await g.runTrial(how === 'calm');
      await g.ui.resultCard({ ...result, words: W });
      if (!result.passed) return g.ui.say('Shaykh Tariq', 'Not yet, and that is no shame. Practise those as they come back to you, then come and find me.');
      await g.ui.say('Shaykh Tariq', 'Every word. Well done.');
      await g.ui.say('Shaykh Tariq', 'The Oasis road is open to you. Go carefully, and greet everyone you meet.');
      await g.moveNpc(n, [[11, 2], [10, 2]]);
      n.dir = 'right'; n.angle = ANG.right;
      g.persistNpc(n);
      g.setFlag('tariqOpen');
    } finally { g.ui.hideProgress(); }
  },
  async noor(g) {
    if (g.save_.level === 'new' && letterFor('zabib', g.save_.letters)) {
      await g.ui.say('Noor', `Bread from Fatima? Then you need something sweet with it. Look at my raisins: ${W.zabib.ar}.`, { audio: 'zabib' });
      return g.learnLook('zabib');
    }
    return g.ui.say('Noor', 'Bells, pots, cloth and raisins! Everything except bread. For bread you want Fatima.');
  },
  hassan: (g) => g.ui.say('Hassan', `Have you seen the fish in the ${W.birka.ar}? Look closely at the water.`),
  layla: (g) => g.ui.say('Layla', 'I am counting the palm trees! I got to nine. Or ten.'),
  jaddah: (g) => g.ui.say('Jaddah Salma', 'When I was your age, this well was the only water for miles around.'),
  default: (g) => g.ui.say(null, '...'),
};
