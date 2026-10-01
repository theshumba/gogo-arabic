import Phaser from 'phaser';
import { act, advanceTown, objective, isOpen, workerGoals, hourOf, dayOf } from './simulation.js';
import { makeGrid, pathTo, walkable, tileKey, nearestFreeTile } from './navigation.js';
import { WORLD_COLOURS as C } from './theme.js';
const BASE = `${import.meta.env.BASE_URL}assets/living-world/`;
const DIRECTIONS = { down: 0, left: 3, right: 6, up: 9 };
export class CourtyardScene extends Phaser.Scene {
  constructor({ state, ui, save }) {
    super('LivingCourtyard');
    this.town = state;
    this.ui = ui;
    this.save = save;
    this.minuteMs = 0;
    this.lightMs = 0;
    this.path = [];
    this.pausedForDialogue = false;
    this.pendingStation = null;
  }
  preload() {
    this.load.json('courtyard', `${BASE}world.json`);
    this.load.json('courtyard-words', `${BASE}words.json`);
    this.load.once('filecomplete-json-courtyard', (_key, _type, world) => {
      for (const [key, t] of Object.entries(world.textures)) {
        if (t.frames)
          this.load.spritesheet(`lw-${key}`, `${BASE}${key}.png`, {
            frameWidth: t.frameWidth,
            frameHeight: t.frameHeight,
          });
        else this.load.image(`lw-${key}`, `${BASE}${key}.png`);
      }
    });
    this.load.on('loaderror', (file) =>
      this.ui.error(`Could not load ${file.key}. Run the courtyard launcher to rebuild its art.`)
    );
  }
  create() {
    // Art is added to the active queue when the world manifest finishes loading.
    this.world = this.cache.json.get('courtyard');
    this.grid = makeGrid(this.world);
    if (!this.textures.exists('lw-ground')) {
      this.ui.error('The courtyard art could not be loaded. Reopen the courtyard launcher.');
      return;
    }
    this.add.image(0, 0, 'lw-ground').setOrigin(0).setDepth(-100);
    this.add.image(0, 0, 'lw-shadows').setOrigin(0).setDepth(-99);
    this.props = [];
    this.attachments = [];
    for (const p of this.world.props) {
      const sprite = this.add.image(p.x, p.y, `lw-${p.key}`, 0).setOrigin(0).setDepth(p.depth);
      this.props.push({ ...p, sprite });
      for (const a of p.attachments || []) {
        const item = this.add.image(a.x, a.y, `lw-${a.key}`).setOrigin(0).setDepth(a.depth);
        this.attachments.push({ ...a, sprite: item });
      }
    }
    this.waterMotion = this.add.graphics().setDepth(-90);
    this.marker = this.add.graphics().setDepth(-80);
    this.player = this.makeActor(
      'player',
      walkable(this.grid, this.town.player) ? this.town.player : this.world.spawn
    );
    this.people = [];
    for (const a of this.world.actors) {
      const occupied = new Set([this.player, ...this.people].map((person) => tileKey(person.tile)));
      const tile = nearestFreeTile(this.grid, a.tile, occupied);
      this.people.push({ ...this.makeActor(a.id, tile), name: a.name });
    }
    this.cameras.main.setBounds(0, 0, this.world.width, this.world.height);
    this.cameras.main.startFollow(this.player.sprite, true, 1, 1);
    this.cameras.main.roundPixels = true;
    this.lightTexture = this.textures.createCanvas(
      'courtyard-light',
      this.world.width,
      this.world.height
    );
    this.add
      .image(0, 0, 'courtyard-light')
      .setOrigin(0)
      .setBlendMode(Phaser.BlendModes.MULTIPLY)
      .setDepth(10000);
    this.keys = this.input.keyboard.addKeys('UP,DOWN,LEFT,RIGHT,W,A,S,D,SPACE,E');
    this.input.on('pointerdown', (pointer) => {
      if (this.pausedForDialogue) return;
      const at = [Math.floor(pointer.worldX / 16), Math.floor(pointer.worldY / 16)];
      let station = this.world.stations.find(
        (s) => Math.abs(s.tile[0] - at[0]) + Math.abs(s.tile[1] - at[1]) <= 1
      );
      // Buildings and counters are also tappable; route to their clear interaction square.
      if (!station) {
        const prop = [...this.props]
          .sort((a, b) => b.depth - a.depth)
          .find(
            (p) =>
              pointer.worldX >= p.x &&
              pointer.worldX < p.x + p.w &&
              pointer.worldY >= p.y &&
              pointer.worldY < p.y + p.h
          );
        const map = {
          well: 'well',
          oven: 'bakery',
          worktable: 'bakery',
          counter: 'counter',
          market: 'market',
          rest: 'rest',
          'bakery-building': 'bakery',
        };
        if (prop && map[prop.role])
          station = this.world.stations.find((s) => s.id === map[prop.role]);
      }
      const actor = this.people.find(
        (a) =>
          Math.abs(a.sprite.x - pointer.worldX) < 10 &&
          Math.abs(a.sprite.y - 10 - pointer.worldY) < 16
      );
      if (actor)
        station = this.world.stations.find(
          (s) => s.id === { yasmin: 'bakery', omar: 'store', hassan: 'market' }[actor.id]
        );
      this.walkTo(station ? this.stationTile(station) : at, station?.id);
    });
    this.ui.connect(this);
    this.ready = true;
    this.refresh();
    this.events.once('shutdown', () => {
      this.save(this.town);
      this.ui.disconnect();
    });
  }
  makeActor(id, tile) {
    const sprite = this.add
      .image(tile[0] * 16 + 8, tile[1] * 16 + 16, `lw-${id}`, 0)
      .setOrigin(0.5, 1)
      .setDepth(tile[1] * 16 + 16);
    const shade = this.add
      .ellipse(sprite.x, sprite.y - 1, 12, 4, C.shadow, 0.18)
      .setDepth(sprite.y - 1);
    const carried = this.add
      .image(sprite.x, sprite.y - 3, 'lw-carried-water')
      .setOrigin(0.5, 1)
      .setVisible(false);
    return {
      id,
      sprite,
      shade,
      carried,
      tile: [...tile],
      from: [...tile],
      target: null,
      elapsed: 0,
      direction: 'down',
      path: [],
    };
  }
  stationTile(station) {
    const id = { bakery: 'yasmin', store: 'omar', market: 'hassan' }[station.id];
    return id ? this.people.find((a) => a.id === id).tile : station.tile;
  }
  walkTo(target, stationId = null) {
    const start = this.player.target || this.player.tile;
    const routeGrid = {
      ...this.grid,
      blocked: new Set([
        ...this.grid.blocked,
        ...this.people.flatMap((a) => [tileKey(a.tile), tileKey(a.target || a.tile)]),
      ]),
    };
    if (!walkable(this.grid, target)) {
      this.ui.notice('That place is solid. Tap a clear path beside it.');
      return;
    }
    if (stationId) {
      const options = [
        target,
        [target[0] - 1, target[1]],
        [target[0] + 1, target[1]],
        [target[0], target[1] - 1],
        [target[0], target[1] + 1],
      ]
        .filter(
          (p) =>
            walkable(this.grid, p) &&
            !this.people.some((a) => tileKey(a.target || a.tile) === tileKey(p))
        )
        .map((p) => ({ p, path: pathTo(routeGrid, start, p) }))
        .filter((o) => o.path.length || tileKey(o.p) === tileKey(start))
        .sort((a, b) => a.path.length - b.path.length);
      if (!options.length) return;
      target = options[0].p;
    }
    this.path = pathTo(routeGrid, start, target);
    this.pendingStation = stationId;
    if (!this.path.length && tileKey(start) !== tileKey(target)) {
      this.pendingStation = null;
      return;
    }
    this.marker.clear();
    this.marker.lineStyle(1, C.marker, 0.8);
    this.marker.strokeRect(target[0] * 16 + 2, target[1] * 16 + 3, 12, 11);
  }
  moveActor(actor, target, delta) {
    if (!actor.target && target && walkable(this.grid, target)) {
      actor.from = [...actor.tile];
      actor.target = [...target];
      actor.elapsed = 0;
      actor.direction =
        target[0] > actor.tile[0]
          ? 'right'
          : target[0] < actor.tile[0]
            ? 'left'
            : target[1] > actor.tile[1]
              ? 'down'
              : 'up';
    }
    if (!actor.target) {
      actor.sprite.setFrame(DIRECTIONS[actor.direction]);
      return false;
    }
    actor.elapsed += delta;
    const p = Math.min(1, actor.elapsed / 270);
    actor.sprite.setPosition(
      Math.round((actor.from[0] + (actor.target[0] - actor.from[0]) * p) * 16 + 8),
      Math.round((actor.from[1] + (actor.target[1] - actor.from[1]) * p) * 16 + 16)
    );
    actor.sprite.setFrame(DIRECTIONS[actor.direction] + (p < 0.5 ? 1 : 2));
    actor.sprite.setDepth(actor.sprite.y);
    actor.shade.setPosition(actor.sprite.x, actor.sprite.y - 1).setDepth(actor.sprite.y - 1);
    if (p >= 1) {
      actor.tile = actor.target;
      actor.target = null;
      actor.sprite.setFrame(DIRECTIONS[actor.direction]);
      return true;
    }
    return false;
  }
  update(time, delta) {
    if (!this.ready || this.pausedForDialogue || document.hidden) return;
    delta = Math.min(delta, 100);
    this.minuteMs += delta;
    this.lightMs += delta;
    if (this.minuteMs >= 1000) {
      const minutes = Math.floor(this.minuteMs / 1000);
      this.minuteMs %= 1000;
      this.town = advanceTown(this.town, minutes);
      this.refresh();
      this.save(this.town);
    }
    let step = null;
    if (!this.player.target) {
      const k = this.keys;
      let direction = null;
      if (k.LEFT.isDown || k.A.isDown) direction = [-1, 0];
      else if (k.RIGHT.isDown || k.D.isDown) direction = [1, 0];
      else if (k.UP.isDown || k.W.isDown) direction = [0, -1];
      else if (k.DOWN.isDown || k.S.isDown) direction = [0, 1];
      if (direction) {
        this.path = [];
        this.pendingStation = null;
        this.marker.clear();
        this.player.direction =
          direction[0] < 0 ? 'left' : direction[0] > 0 ? 'right' : direction[1] < 0 ? 'up' : 'down';
        const next = [this.player.tile[0] + direction[0], this.player.tile[1] + direction[1]];
        if (walkable(this.grid, next)) step = next;
      } else if (this.path.length) step = this.path.shift();
    }
    if (
      step &&
      this.people.some(
        (a) => tileKey(a.tile) === tileKey(step) || tileKey(a.target || a.tile) === tileKey(step)
      )
    ) {
      step = null;
      this.path = [];
    }
    if (this.moveActor(this.player, step, delta)) {
      this.town.player = [...this.player.tile];
      this.refreshNearby();
    }
    const goals = workerGoals(this.town, this.world);
    for (const actor of this.people) {
      let next = null;
      if (!actor.target && tileKey(actor.tile) !== tileKey(goals[actor.id])) {
        const occupied = [this.player, ...this.people.filter((a) => a !== actor)].flatMap((a) => [
          tileKey(a.tile),
          tileKey(a.target || a.tile),
        ]);
        const grid = { ...this.grid, blocked: new Set([...this.grid.blocked, ...occupied]) };
        next = pathTo(grid, actor.tile, goals[actor.id])[0];
      }
      this.moveActor(actor, next, delta);
      const resting =
        !isOpen(this.town) && !actor.target && tileKey(actor.tile) === tileKey(goals[actor.id]);
      actor.sprite.setVisible(!resting);
      actor.shade.setVisible(!resting);
    }
    // Attachments follow every movement frame, not the slower scenery animation clock.
    this.updateCarriedItems();
    if (this.pendingStation && !this.player.target && !this.path.length) {
      const id = this.pendingStation;
      this.pendingStation = null;
      this.marker.clear();
      const station = this.world.stations.find((s) => s.id === id);
      // Workers can move during the journey. Follow their current square once more.
      if (this.distanceTo(station) <= 1) this.interact(id);
      else this.walkTo(this.stationTile(station), id);
    }
    if (
      Phaser.Input.Keyboard.JustDown(this.keys.SPACE) ||
      Phaser.Input.Keyboard.JustDown(this.keys.E)
    )
      this.interact();
    if (this.lightMs >= 120) {
      this.lightMs = 0;
      this.renderLight(time);
      this.animatePlace(time);
      this.refreshNearby();
    }
  }
  distanceTo(s) {
    const at = this.stationTile(s);
    return Math.abs(at[0] - this.player.tile[0]) + Math.abs(at[1] - this.player.tile[1]);
  }
  nearest() {
    return [...this.world.stations].sort((a, b) => this.distanceTo(a) - this.distanceTo(b))[0];
  }
  refreshNearby() {
    const s = this.nearest();
    this.ui.nearby(s && this.distanceTo(s) <= 1 ? s : null);
  }
  interact(id) {
    if (this.pausedForDialogue || this.player.target) return;
    const station = id ? this.world.stations.find((s) => s.id === id) : this.nearest();
    if (!station || this.distanceTo(station) > 1) return;
    this.path = [];
    this.pendingStation = null;
    this.marker.clear();
    const names = {
      well: 'The courtyard well',
      bakery: 'Yasmin · baker',
      counter: 'Fresh from the oven',
      market: 'Hassan · neighbour',
      store: 'Omar · gardener',
      rest: 'A quiet moment',
    };
    if (station.id === 'rest') {
      this.showDialogue(names.rest, 'Sit with a cup of tea while life continues around you.', [
        { label: 'Rest for an hour', action: 'rest-hour' },
        { label: 'Stay until morning', action: 'rest-dawn' },
      ]);
      return;
    }
    const action = {
      well: 'water',
      bakery: 'supply',
      counter: 'collect',
      market: 'deliver',
      store: 'repair',
    }[station.id];
    const result = act(this.town, action);
    this.town = result.state;
    this.refresh();
    this.save(this.town);
    this.showDialogue(names[station.id], result.message, [], result.word);
  }
  showDialogue(title, message, choices = [], word = null) {
    this.pausedForDialogue = true;
    this.ui.dialogue({
      title,
      message,
      choices,
      word: word ? this.cache.json.get('courtyard-words')[word] : null,
      choose: (action) => {
        const r = act(this.town, action);
        this.town = r.state;
        this.refresh();
        this.save(this.town);
        this.ui.dialogueMessage(r.message);
      },
      close: () => {
        this.pausedForDialogue = false;
        this.input.keyboard.resetKeys();
      },
    });
  }
  refresh() {
    for (const a of this.attachments) {
      const visible =
        a.condition === 'bread'
          ? this.town.stock.bread > 0
          : a.condition === 'delivery'
            ? this.town.lastDeliveryDay === dayOf(this.town)
            : a.condition === 'mixing'
              ? this.town.phase === 'mixing'
              : true;
      a.sprite.setVisible(visible);
    }
    this.ui.state(this.town, objective(this.town));
    this.refreshNearby();
    this.renderLight(this.time.now);
    this.animatePlace(this.time.now);
    this.updateCarriedItems();
  }
  updateCarriedItems() {
    for (const actor of [this.player, ...this.people]) {
      let item = null;
      if (actor.id === 'player')
        item = this.town.bag.bread ? 'bread' : this.town.bag.water ? 'carried-water' : null;
      if (actor.id === 'yasmin' && this.town.phase === 'cooling') item = 'bread';
      actor.carried.setVisible(!!item && actor.sprite.visible);
      if (item) {
        const side = actor.direction === 'left' ? -5 : actor.direction === 'right' ? 5 : 0;
        actor.carried
          .setTexture(`lw-${item}`)
          .setFlipX(actor.direction === 'left')
          .setPosition(actor.sprite.x + side, actor.sprite.y - 3)
          .setDepth(actor.sprite.y + (actor.direction === 'up' ? -0.5 : 0.5));
      }
    }
  }
  animatePlace(time) {
    for (const p of this.props) {
      const t = this.world.textures[p.key];
      if (p.role === 'oven') {
        p.sprite.setTexture(
          this.town.phase === 'baking' ? 'lw-bread-oven' : 'lw-oven-cold',
          this.town.phase === 'baking' ? Math.floor(time / 140) % t.frames : 0
        );
      } else if (t.frames) p.sprite.setFrame(Math.floor(time / 140) % t.frames);
    }
    this.waterMotion.clear();
    if (this.town.channelRepaired) {
      this.waterMotion.fillStyle(Number.parseInt(this.world.palette.water.slice(1), 16), 1);
      this.waterMotion.fillRect(378, 255, 7, 93);
      this.waterMotion.lineStyle(1, C.water, 0.8);
      for (let y = 257; y < 345; y += 18) {
        const yy = y + (Math.floor(time / 200) % 14);
        this.waterMotion.lineBetween(379, yy, 383, yy);
      }
    }
  }
  renderLight(time) {
    if (!this.lightTexture) return;
    const ctx = this.lightTexture.context,
      h = hourOf(this.town),
      m = this.town.minute % 1440;
    const night = h < 6 || h >= 20;
    let ambient = C.day;
    if (night) ambient = C.night;
    else if (h >= 18) {
      const t = (m - 1080) / 120;
      ambient = C.day.map((c, i) => Math.round(c + (C.night[i] - c) * t));
    } else if (h < 7) {
      const t = (m - 360) / 60;
      ambient = C.dusk.map((c, i) => Math.round(c + (C.day[i] - c) * t));
    }
    ctx.fillStyle = `rgb(${ambient.join(',')})`;
    ctx.fillRect(0, 0, this.world.width, this.world.height);
    const darkness = 1 - ambient[0] / 255;
    for (const l of this.world.lights) {
      const active = l.oven ? this.town.phase === 'baking' : darkness > 0.02;
      if (!active) continue;
      const radius = l.radius + (l.oven ? Math.sin(time / 140) * 2 : 0),
        colour = l.oven ? C.ovenlight : C.lamplight;
      const gradient = ctx.createRadialGradient(l.x, l.y, 2, l.x, l.y, radius);
      gradient.addColorStop(0, `rgba(${colour.join(',')},${l.oven ? 0.8 : 1})`);
      gradient.addColorStop(0.35, `rgba(${colour.join(',')},.65)`);
      gradient.addColorStop(1, `rgba(${colour.join(',')},0)`);
      ctx.fillStyle = gradient;
      ctx.fillRect(l.x - radius, l.y - radius, radius * 2, radius * 2);
    }
    this.lightTexture.refresh();
  }
}
