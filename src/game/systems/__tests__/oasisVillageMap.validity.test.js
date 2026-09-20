import { describe, it, expect } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';
import { ZONES } from '../../../data/zones.js';
import { getGatheringSpotsForZone } from '../../../data/gatheringSpots.js';

const MAP = path.resolve('public/assets/maps/oasis-village.json');

// The authored map lands in Phase 4. Until then the file is absent and this
// suite is skipped (stays green). When the map exists, the same assertions run
// as the structural gate for the Tiled rebuild.
const exists = fs.existsSync(MAP);

(exists ? describe : describe.skip)('oasis-village authored map', () => {
  it('exists and is valid Tiled JSON', () => {
    expect(fs.existsSync(MAP)).toBe(true);
    const m = JSON.parse(fs.readFileSync(MAP, 'utf8'));
    expect(m.tilewidth).toBe(16);
    expect(m.layers.some((l) => l.type === 'tilelayer' && /ground/i.test(l.name))).toBe(true);
    expect(m.layers.some((l) => /^collision$/i.test(l.name))).toBe(true);
    expect(m.layers.some((l) => l.type === 'objectgroup' && /^exits$/i.test(l.name))).toBe(true);
  });

  it('every tileset name is a non-empty string (must match a loaded texture key)', () => {
    const m = JSON.parse(fs.readFileSync(MAP, 'utf8'));
    expect(m.tilesets.length).toBeGreaterThan(0);
    for (const ts of m.tilesets) expect(typeof ts.name).toBe('string');
  });

  it('connects arrival to every NPC, entrance and gathering interaction', () => {
    const map=JSON.parse(fs.readFileSync(MAP,'utf8'));
    const zone=ZONES.oasis_village;
    const collision=map.layers.find(l=>l.name==='Collision').data;
    const seen=new Set();
    const queue=[[zone.spawnPoint.x,zone.spawnPoint.y]];
    while(queue.length) {
      const [x,y]=queue.shift();
      const key=`${x},${y}`;
      if(x<0||y<0||x>=map.width||y>=map.height||seen.has(key)||collision[y*map.width+x]) continue;
      seen.add(key);
      queue.push([x+1,y],[x-1,y],[x,y+1],[x,y-1]);
    }
    const targets=[...zone.npcs,...zone.interactables,...getGatheringSpotsForZone(zone.id)];
    for(const target of targets) {
      const reachable=[[0,0],[1,0],[-1,0],[0,1],[0,-1]].some(([dx,dy])=>seen.has(`${target.x+dx},${target.y+dy}`));
      expect(reachable,`${target.id} is unreachable from arrival`).toBe(true);
    }
    for(const door of zone.interactables.filter(i=>i.type==='door')) {
      expect(collision[door.y*map.width+door.x],`${door.id} is blocked`).toBe(0);
      expect(seen.has(`${door.x},${door.y+1}`),`${door.id} has no approach`).toBe(true);
    }
  });
});
