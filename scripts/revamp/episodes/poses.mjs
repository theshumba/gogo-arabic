// Paint the active stage, replies and end on the actual 320 x 192 surface.
// Exercises four routes per story. Nothing is exported and no browser starts.
import assert from 'node:assert/strict';
import { build } from 'esbuild';
import { art, surface } from '../life/blockArt.mjs';
import { step, page } from '../../../src/revamp/episodes/walk.js';
import { empty, ids, isEpisodes } from '../../../src/revamp/episodes/archive.js';
import { sceneState, targets } from '../../../src/revamp/episodes/actions.js';
const chapter = Number(process.env.GOGO_STORY ?? 0);
const source = ['oasis', 'library', 'market', 'farm', 'camp', 'mountain', 'coast', 'palace'][
  chapter
];
const result = await build({
  entryPoints: ['src/revamp/episodes/art/' + source + '.js'],
  bundle: true,
  write: false,
  platform: 'node',
  format: 'esm',
  define: { 'import.meta.env.BASE_URL': '"/"' },
});
const { paint } = await import(
  'data:text/javascript;base64,' + Buffer.from(result.outputFiles[0].contents).toString('base64')
);
let count = 0,
  different = 0;
const scenes = new Set();
for (const id of ids.slice(7 * chapter, 7 * (chapter + 1)))
  for (const branch of [0, 1, 2, 3]) {
    let data = { ...empty(), active: id };
    let guard = 0;
    while (data) {
      assert(++guard < 66);
      const { story, route, stage, at, action, turn, answers } = page(data);
      const s = sceneState(story, route, at, stage);
      const name = id + ' ' + route + ' stage ' + stage;
      const key = JSON.stringify(s);
      if (!scenes.has(key)) {
        scenes.add(key);
        const g = surface(320, 192);
        const objects = paint(g, art.people, { ...s, look: 0 }, 3);
        assert(!g.clips, name + ' clipped');
        assert(
          objects.some((t) => t.name === 'Traveller'),
          name + ' missing traveller'
        );
        different++;
      }
      count++;
      if (!turn) break;
      const working = action && !action.ready;
      for (const [i, [x, y, w, h]] of targets(id, at, s, action).entries()) {
        assert(working ? action.items[i] : answers[i], name + ' has no action ' + i);
        assert(x >= 0 && y >= 0 && x + w <= 320 && y + h <= 192, name + ' unreachable target ' + i);
      }
      let next;
      if (working) {
        const index = action.mask
          ? action.items.findIndex((_, i) => !(stage & (1 << i)))
          : action.choose
            ? Math.min(branch, action.items.length - 1)
            : action.next;
        next = step(data, 'item', index);
      } else if (turn.kind === 'talk') {
        const options = answers.flatMap((a, i) => (a.ok ? [i] : []));
        next = step(data, 'talk', options[Math.min(branch, options.length - 1)]);
      } else next = step(data, turn.kind, turn.text[0]);
      assert(next !== data && isEpisodes(next), name + ' advance');
      data = next;
    }
  }
assert(different > 0);
console.log(source, count + ' visits', different + ' distinct scene states painted');
if (chapter === 7) {
  const { openDesk, answer } = await import('../../../src/revamp/episodes/lamp.js');
  const { choices } = await import('../../../src/revamp/episodes/archive.js');
  const lamp = await build({
    entryPoints: ['src/revamp/episodes/art/lamp.js'],
    bundle: true,
    write: false,
    platform: 'node',
    format: 'esm',
    define: { 'import.meta.env.BASE_URL': '"/"' },
  });
  const artUrl =
    'data:text/javascript;base64,' + Buffer.from(lamp.outputFiles[0].contents).toString('base64');
  const { paint: stitch, knobs, patches } = await import(artUrl);
  let pages = 0;
  function check(s, desk) {
    const view = openDesk(s, desk),
      g = surface(320, 192);
    const objects = stitch(g, art.people, { ...view, look: 0 }, 5);
    assert(!g.clips, 'stitch overflow');
    if (view.showing?.response) assert(objects.some((v) => v.name === view.showing.response.badge));
    pages++;
  }
  for (const [x, y, w, h] of [...knobs, ...patches])
    assert(x >= 0 && x + w <= 320 && y >= 0 && y + h <= 192);
  check(empty(), {});
  for (const which of [0, 1]) {
    let s = empty();
    for (const [i, id] of ids.entries()) {
      const desk = { world: Math.floor(i / 7), index: i % 7 };
      s = {
        ...s,
        records: { ...s.records, [id]: { route: '0'.repeat(choices[id].length), stage: 0 } },
      };
      check(s, {});
      check(s, desk);
      s = answer(s, { facts: { boundManuscript: true } }, id, which);
      check(s, desk);
      check(s, {});
    }
  }
  console.log(pages + ' lamp visits, 112 replies painted on cloth');
}
