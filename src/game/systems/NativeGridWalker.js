// Measured opening movement, applied to native 16 px placement grids.
export const GRID_FEEL = { stepMs: 1000 * 16 / 60, turnMs: 1000 * 8 / 60, bumpMs: 1000 * 32 / 60 };
export const GRID_DIRECTIONS = { down: [0, 1], left: [-1, 0], right: [1, 0], up: [0, -1] };

export class NativeGridWalker {
  constructor(position, blocked, arrived = () => {}) {
    this.position = { ...position };
    this.blocked = blocked;
    this.arrived = arrived;
    this.motion = null;
    this.heldMs = 0;
    this.heldDirection = null;
    this.bumpMs = 0;
    this.path = [];
  }
  step(direction) {
    if (this.motion || !GRID_DIRECTIONS[direction]) return false;
    const [dx, dy] = GRID_DIRECTIONS[direction];
    const { x, y } = this.position;
    this.position.dir = direction;
    if (this.blocked(x + dx, y + dy)) { this.bumpMs = GRID_FEEL.bumpMs; this.path = []; return false; }
    this.motion = { from: { x, y }, to: { x: x + dx, y: y + dy }, elapsed: 0 };
    return true;
  }
  tick(delta, direction = null) {
    const dt = Math.max(0, Math.min(delta, 50));
    if (this.motion) {
      this.motion.elapsed = Math.min(GRID_FEEL.stepMs, this.motion.elapsed + dt);
      if (this.motion.elapsed >= GRID_FEEL.stepMs) {
        const destination = this.motion.to;
        this.position = { ...this.position, ...destination };
        this.motion = null;
        this.arrived({ ...this.position });
      }
      return;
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
      if (this.turning && this.heldMs < GRID_FEEL.turnMs) return;
      this.step(direction);
    } else if (this.path.length) {
      const next = this.path.shift();
      const dx = next.x - this.position.x, dy = next.y - this.position.y;
      this.step(dx < 0 ? 'left' : dx > 0 ? 'right' : dy < 0 ? 'up' : 'down');
    }
  }
  get display() {
    if (!this.motion) return { x: this.position.x, y: this.position.y, frame: this.bumpMs > 0 ? 1 : 0 };
    const ratio = this.motion.elapsed / GRID_FEEL.stepMs;
    return { x: this.motion.from.x + (this.motion.to.x - this.motion.from.x) * ratio, y: this.motion.from.y + (this.motion.to.y - this.motion.from.y) * ratio, frame: Math.floor(ratio * 4) % 4 };
  }
  // A tap follows collision-valid orthogonal squares, never a straight line through furniture.
  walkTo(target, width, height) {
    const start = `${this.position.x},${this.position.y}`, key = `${target.x},${target.y}`;
    const pending = [{ x: this.position.x, y: this.position.y }], previous = new Map([[start, null]]);
    for (let index = 0; index < pending.length; index++) {
      const current = pending[index];
      if (`${current.x},${current.y}` === key) break;
      for (const [dx, dy] of Object.values(GRID_DIRECTIONS)) {
        const point = { x: current.x + dx, y: current.y + dy }, id = `${point.x},${point.y}`;
        if (point.x < 0 || point.y < 0 || point.x >= width || point.y >= height || previous.has(id) || this.blocked(point.x, point.y)) continue;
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
