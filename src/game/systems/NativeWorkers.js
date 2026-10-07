import { NativeGridWalker, GRID_DIRECTIONS } from './NativeGridWalker.js';
import { openingBlocked } from '../../data/opening/placements.js';

const occupies = (walker, x, y) => Boolean(walker && (walker.position.x === x && walker.position.y === y || walker.motion?.to.x === x && walker.motion?.to.y === y));
// A work cell and the next walking cell are reserved. Residents cannot swap through one another.
export class NativeWorkers {
  constructor(map, people, player, arrived = () => {}) {
    this.map = map; this.player = player; this.walkers = new Map(); this.goals = new Map();
    for (const person of people) {
      let point = { x: person.x, y: person.y, dir: person.dir };
      if (this.blocked(person.id, point.x, point.y)) {
        const queue = [point], seen = new Set(); let safe = null;
        for (let index = 0; index < queue.length && !safe; index++) {
          const candidate = queue[index], key = `${candidate.x},${candidate.y}`;
          if (seen.has(key) || candidate.x < 0 || candidate.y < 0 || candidate.x >= map.width || candidate.y >= map.height) continue;
          seen.add(key);
          if (!this.blocked(person.id, candidate.x, candidate.y)) safe = candidate;
          else for (const [dx, dy] of Object.values(GRID_DIRECTIONS)) queue.push({ x: candidate.x + dx, y: candidate.y + dy, dir: point.dir });
        }
        if (!safe) continue;
        point = safe;
      }
      this.walkers.set(person.id, new NativeGridWalker(point, (x, y) => this.blocked(person.id, x, y), (position) => arrived(person.id, position)));
    }
  }
  occupied(x, y) { return [...this.walkers.values()].some((walker) => occupies(walker, x, y)); }
  blocked(id, x, y) {
    return openingBlocked(this.map, x, y, false) || occupies(this.player(), x, y) || [...this.walkers].some(([other, walker]) => other !== id && occupies(walker, x, y));
  }
  tick(delta, goals) {
    for (const [id, walker] of this.walkers) {
      const goal = goals[id];
      if (goal && !walker.motion && !walker.path.length && (walker.position.x !== goal[0] || walker.position.y !== goal[1])) walker.walkTo({ x: goal[0], y: goal[1] }, this.map.width, this.map.height);
      walker.tick(delta);
      if (goal?.[2] && !walker.motion && !walker.path.length && walker.position.x === goal[0] && walker.position.y === goal[1] && walker.position.dir !== goal[2]) {
        walker.position.dir = goal[2]; walker.arrived({ ...walker.position });
      }
    }
  }
}
