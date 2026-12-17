import { describe, it, expect, vi } from 'vitest';
import { createFieldArt } from './trailArt.js';

describe('Pictures in the field guide', () => {
  const files = { tree: 'birch.png', lamb: 'sheep.png' };
  it('shares images across rooms and retries just the picture which missed its first load', async () => {
    let offline = true;
    const read = vi.fn(async (path) => {
      if (path === files.lamb && offline) {
        offline = false;
        throw new Error('503');
      }
      return { path };
    });
    const visit = createFieldArt(files, read);
    const [one, two] = await Promise.all([visit(), visit()]);
    expect(read.mock.calls).toEqual([[files.tree], [files.lamb], [files.lamb]]);
    expect(one.lamb.path).toBe(files.lamb);
    expect(two.lamb).toBe(one.lamb);
    expect((await visit()).tree).toBe(one.tree);
    expect(read).toHaveBeenCalledTimes(3);
  });
  it('keeps all other artwork after two misses and repairs the gap on the next visit', async () => {
    let offline = true;
    const read = vi.fn(async (path) => {
      if (offline && path === files.lamb) throw new Error('bad image');
      return { path };
    });
    const standIn = {};
    const visit = createFieldArt(files, read, () => standIn);
    const first = await visit();
    expect(first.tree.path).toBe(files.tree);
    expect(first.lamb).toBe(standIn);
    expect(read).toHaveBeenCalledTimes(3);
    offline = false;
    const next = await visit();
    expect(next.tree).toBe(first.tree);
    expect(next.lamb.path).toBe(files.lamb);
    expect(read).toHaveBeenCalledTimes(4);
  });
});
