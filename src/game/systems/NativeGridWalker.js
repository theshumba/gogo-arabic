// Measured opening movement, applied to native 16 px placement grids.
export const GRID_FEEL = { stepMs: 1000 * 16 / 60, runMs: 1000 * 8 / 60, jumpMs: 1000 * 32 / 60, turnMs: 1000 * 8 / 60, bumpMs: 1000 * 32 / 60 };
export const GRID_DIRECTIONS = { down: [0, 1], left: [-1, 0], right: [1, 0], up: [0, -1] };

export class NativeGridWalker {
  constructor(position, blocked, arrived = () => {}, transition = () => null) {
    this.position = { ...position };
    this.blocked = blocked;
    this.arrived = arrived;
    this.transition = transition;
    this.motion = null;
    this.heldMs = 0;
    this.heldDirection = null;
    this.bumpMs = 0;
    this.path = [];
    // Pokémon alternates feet: one stride per square, left then right.
    this.strides = 0;
  }
  destination(from, direction) {
    const [dx, dy] = GRID_DIRECTIONS[direction];
    return this.transition(from, direction) || { x: from.x + dx, y: from.y + dy, kind: 'step' };
  }
  step(direction, running = false) {
    if (this.motion || !GRID_DIRECTIONS[direction]) return false;
    const { x, y } = this.position;
    const destination = this.destination(this.position, direction);
    this.position.dir = direction;
    if (this.blocked(destination.x, destination.y)) {
      if (this.bumpMs <= 0) { this.bumpMs = GRID_FEEL.bumpMs; this.bumped = (this.bumped || 0) + 1; }
      this.path = [];
      return false;
    }
    this.strides += 1;
    this.motion = { from: { x, y }, to: { x: destination.x, y: destination.y }, elapsed: 0, kind: destination.kind, running: Boolean(running && destination.kind !== 'jump'), duration: destination.kind === 'jump' ? GRID_FEEL.jumpMs : running ? GRID_FEEL.runMs : GRID_FEEL.stepMs };
    return true;
  }
  tick(delta, direction = null, running = false, canContinue = () => true) {
    let dt = Math.max(0, Math.min(delta, 50));
    let landed = false;
    if (this.motion) {
      const remaining = this.motion.duration - this.motion.elapsed;
      // Floating point rounding must not add a whole rendered frame to a step.
      if (dt + 1e-7 < remaining) { this.motion.elapsed += dt; return; }
      dt = Math.max(0, dt - remaining);
      const destination = this.motion.to, movement = { running: this.motion.running, kind: this.motion.kind };
      this.position = { ...this.position, ...destination };
      this.motion = null;
      this.arrived({ ...this.position }, movement);
      landed = true;
      // Landing can open a conversation, enter a door or replace this walker.
      if (!canContinue() || this.motion) return;
    }
    if (this.bumpMs > 0) { this.bumpMs = Math.max(0, this.bumpMs - dt); return; }
    if (direction !== this.heldDirection) {
      this.heldDirection = direction; this.heldMs = 0;
      this.turning = direction && this.position.dir !== direction;
      if (direction) this.position.dir = direction;
    }
    this.heldMs += dt;
    if (direction) {
      this.path = [];
      if (this.turning && this.heldMs + 1e-7 < GRID_FEEL.turnMs) return;
      this.step(direction, running);
    } else if (this.path.length) {
      const next = this.path.shift();
      const dx = next.x - this.position.x, dy = next.y - this.position.y;
      this.step(dx < 0 ? 'left' : dx > 0 ? 'right' : dy < 0 ? 'up' : 'down', running);
    }
    // Begin a held or queued step at the landing boundary, without a standing
    // frame between squares. Collision and arrival still run once per square.
    if (landed && this.motion) this.motion.elapsed = Math.min(dt, this.motion.duration);
  }
  // Walk frames per direction: 0 standing, 1 and 3 the two strides, 2 standing.
  // A step shows one stride for its first half, then stands (pokeemerald walk animation);
  // walking into a wall walks on the spot slowly for 32 frames, both feet once.
  get display() {
    if (!this.motion) {
      if (this.bumpMs <= 0) return { x: this.position.x, y: this.position.y, lift: 0, frame: 0 };
      const t = 1 - this.bumpMs / GRID_FEEL.bumpMs;
      return { x: this.position.x, y: this.position.y, lift: 0, frame: t < 0.25 ? 1 : t < 0.5 ? 0 : t < 0.75 ? 3 : 0 };
    }
    const ratio = this.motion.elapsed / this.motion.duration;
    const stride = this.strides % 2 ? 1 : 3;
    return { x: this.motion.from.x + (this.motion.to.x - this.motion.from.x) * ratio, y: this.motion.from.y + (this.motion.to.y - this.motion.from.y) * ratio, lift: this.motion.kind === 'jump' ? Math.round(Math.sin(Math.PI * ratio) * 6) : 0, frame: ratio < 0.5 ? stride : 0 };
  }
  // A tap follows collision-valid orthogonal squares, never a straight line through furniture.
  walkTo(target, width, height, avoid = () => false) {
    const start = `${this.position.x},${this.position.y}`, key = `${target.x},${target.y}`;
    const pending = [{ x: this.position.x, y: this.position.y }], previous = new Map([[start, null]]);
    for (let index = 0; index < pending.length; index++) {
      const current = pending[index];
      if (`${current.x},${current.y}` === key) break;
      for (const direction of Object.keys(GRID_DIRECTIONS)) {
        const point = this.destination(current, direction), id = `${point.x},${point.y}`;
        if (point.x < 0 || point.y < 0 || point.x >= width || point.y >= height || previous.has(id) || this.blocked(point.x, point.y) || avoid(point.x, point.y)) continue;
        previous.set(id, `${current.x},${current.y}`); pending.push(point);
      }
    }
    if (!previous.has(key)) return false;
    const path = [];
    for (let cursor = key; cursor && cursor !== start; cursor = previous.get(cursor)) { const [x, y] = cursor.split(',').map(Number); path.unshift({ x, y }); }
    this.path = path;
    return true;
  }
}
