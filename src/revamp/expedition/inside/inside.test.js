import { it, expect } from 'vitest';
import { initial, sites, worlds, move, siteFor } from '../routes.js';
import { country, pathTo } from '../country.js';
import { field, mapBenefits } from '../fieldProgress.js';
import { insideMove, context, explore, ticket } from './visit.js';
import { room, home, route, sides, tile, wagonPlan, point } from './rooms.js';
import { mapCopies } from './benefits.js';
import { cargo, arabic, dirs, pointerHint, nextPush, pushOn, rotate } from './puzzles.js';
import { findFor } from './findings.js';
import { folio } from './atlas.js';

const visit = (st, act, id, value) =>
  insideMove(st, { type: 'room', site: st.site, room: st.below?.room, act, id, value });
const entered = (n = 0, source = initial()) => {
  const pin = country(siteFor(source.site)).pins.find((p) => p.id === n);
  return visit(
    { ...source, field: { ...field(source), location: { site: source.site, x: pin.x, y: pin.y } } },
    'enter',
    n
  );
};
function approach(st, id) {
  const { at, board } = explore(st),
    target = board.get(id);
  const line = route(board, at, target);
  if (!line) throw Error(board.name + ' has no route to ' + id);
  const end = line.at(-1);
  return end ? visit(st, 'walk', null, tile(end.x, end.y)) : st;
}
function use(st, act, id, value) {
  const there = approach(st, id),
    next = visit(there, act, id, value);
  if (next === there) throw Error(there.site + ' · ' + there.below.room + ' · ' + act + ' · ' + id);
  return next;
}

it('gives each family a find and every site a navigable room network', () => {
  const templates = new Set(),
    finds = new Set();
  for (const site of sites) {
    const w = worlds[site.world],
      find = findFor(w);
    if (find?.length !== 3) throw Error(w.type);
    finds.add(find[0]);
    const plan = wagonPlan(site);
    const q = context({ ...initial(), site: site.id, turn: site.v });
    for (let n = 0; n < 6; n++) {
      for (const flow of n === 3 ? [0, 1, 2] : [0]) {
        const b = room(site, n, { ...q, flow });
        const key = n + ':' + w.c + ':' + flow + ':' + [...b.blocked].join(',');
        if (templates.has(key)) continue;
        templates.add(key);
        for (const arrival of [home(), ...(n ? [sides[0]] : []), ...(n !== 5 ? [sides[1]] : [])])
          if (!pathTo(b, arrival, home()))
            throw Error(b.name + ' · bad door ' + JSON.stringify(arrival));
        const occupied = new Set();
        for (const o of b.things) {
          if (o.solid)
            for (let x = o.x; x < o.x + o.w; x++)
              for (let y = o.y; y < o.y + o.h; y++) {
                if (occupied.has(tile(x, y)))
                  throw Error(b.name + ' · overlap ' + o.kind + ' at ' + x + ',' + y);
                occupied.add(tile(x, y));
              }
          if (o.id && !route(b, home(), o)) throw Error(b.name + ' · ' + o.id);
        }
        if (n === 1 && !b.clear(point(plan.goal).x, point(plan.goal).y))
          throw Error('Cart landing blocked');
      }
    }
  }
  expect(finds.size).toBe(64);
  expect(templates.size).toBeGreaterThan(300);
});
it('keeps the three shipping labels unambiguous, with course words for every clue', () => {
  for (const site of sites) {
    for (let port = 0; port < 3; port++) {
      const { words, request, packed } = cargo(site, port, site.v % 3),
        target = packed[request];
      if (!words.every(arabic)) throw Error(site.id);
      const matching = (a, b) =>
        packed.filter((p) =>
          a && b
            ? p.large === target.large && p.hue === target.hue
            : a
              ? p.large === target.large
              : p.hue === target.hue
        ).length;
      if (matching(true, true) !== 1 || matching(true, false) !== 2 || matching(false, true) !== 2)
        throw Error(site.id);
    }
  }
  expect(dirs.every(arabic)).toBe(true);
});
it('finds a legal route for every cart design from its starting position', () => {
  const patterns = new Set();
  for (const site of sites) {
    const plan = wagonPlan(site),
      key = JSON.stringify(plan);
    if (patterns.has(key)) continue;
    patterns.add(key);
    let at = home(),
      wagon = plan.start;
    for (let i = 0; i < 20 && wagon !== plan.goal; i++) {
      const b = room(site, 1, { wagon }),
        hint = nextPush(b, at);
      if (!hint || !pathTo(b, at, hint) || pushOn(b, hint, wagon) !== hint.cell)
        throw Error(site.id);
      at = point(wagon);
      wagon = hint.cell;
    }
    expect(wagon).toBe(plan.goal);
  }
  expect(patterns.size).toBe(48);
});
it('can align every bearing and repair both forms of each map without unbounded searching', () => {
  const modes = new Set();
  for (const site of sites)
    for (const choice of [1, 2]) {
      const q = { ...context({ ...initial(), site: site.id, turn: site.v + choice }), choice };
      for (let i = 0; i < 12 && !q.aligned; i++) {
        const turn = pointerHint(q);
        if (turn === undefined) break;
        q.angles = rotate(q.angles, turn, q.handed);
      }
      if (pointerHint(q) !== undefined) throw Error(site.id + ' pointer');
      let plate = folio(q);
      modes.add(plate.mode);
      if (!plate.layers.every(arabic) || plate.solved) throw Error(site.id + ' labels');
      for (let i = 0; i < 8 && !plate.solved; i++) {
        q.plate = plate.remaining ^ plate.links[plate.hint];
        plate = folio(q);
      }
      if (!plate.solved || plate.visible !== plate.target) throw Error(site.id + ' plate');
    }
  expect(modes.size).toBe(7);
});
it('requires physical proximity, protects a saved weather slip and tolerates stale arrival cells', () => {
  const st = initial();
  expect(visit(st, 'enter', 4)).toBe(st);
  const arrived = entered();
  expect(visit(arrived, 'walk', null, -1)).toBe(arrived);
  expect(visit(arrived, 'read', 'counter')).toBe(arrived);
  const filed = use(arrived, 'read', 'counter');
  const paid = use({ ...filed, samples: 1 }, 'supply', 'counter', 1);
  expect(context(paid).need).toBe(2);
  expect(paid.samples).toBe(0);
  expect(visit(paid, 'supply', 'counter', 2)).toBe(paid);
  const tomorrow = move(paid, { type: 'rest' });
  expect(context(tomorrow).weather).toEqual(context(paid).weather);
  const wrong = { ...filed, below: { ...filed.below, x: 0, y: 0, room: 5 } };
  expect(explore(wrong).board.n).toBe(4);
  expect(explore(wrong).at).toEqual(home());
  expect(ticket({ ...wrong, site: sites.at(-1).id })).toBe(null);
  expect(
    context({
      ...wrong,
      interiors: { [wrong.site]: { angles: {}, flow: 88, wagon: NaN, sequence: -1 } },
    }).marks
  ).toBe(0);
});
it.each([1, 2])(
  'resolves the adjoining rooms, revisit, map and one-time rewards on route %i',
  (choice) => {
    const original = initial();
    let st = entered(0, { ...original, supplies: 1 });
    st = use(st, 'read', 'note');
    const requested = context(st).shipment.request;
    const bad = 'parcel' + ((requested + 1) % 3);
    st = approach(st, bad);
    expect(visit(st, 'match', bad)).toBe(st);
    st = use(st, 'match', 'parcel' + requested);
    expect(visit(st, 'match', 'parcel' + requested)).toBe(st);
    expect(st.fares).toBe(original.fares + 1);
    st = use(st, 'tag', 'mark');
    st = use(st, 'door', 'right');
    for (let i = 0; i < 20 && !context(st).moved; i++) {
      const { board, at } = explore(st);
      const hint = nextPush(board, at);
      st = visit(st, 'walk', null, tile(hint.x, hint.y));
      st = visit(st, 'push', 'wagon');
    }
    expect(context(st).moved).toBe(true);
    expect(field(st).spares).toBe(1);
    st = use(st, 'tag', 'mark');
    st = use(st, 'door', 'right');
    for (let i = 0; i < 12 && !context(st).aligned; i++) {
      const id = 'wheel' + pointerHint(context(st));
      st = use(st, 'rotate', id);
    }
    expect(context(st).aligned).toBe(true);
    expect(st.supplies).toBe(6);
    st = use(st, 'door', 'right');
    const first = context(st).first,
      second = first === 'west' ? 'east' : 'west';
    st = approach(st, second);
    expect(visit(st, 'switch', second)).toBe(st);
    st = use(st, 'switch', first);
    st = use(st, 'switch', second);
    st = use(st, 'release', 'release');
    expect(st.health[0]).toBe(4);
    st = use(st, 'door', 'right');
    const order = context(st).sealOrder;
    st = use(st, 'seal', 'seal' + order[0]);
    st = use(st, 'seal', 'seal' + order[2]);
    expect(context(st).sequence).toBe(0);
    for (const index of order) st = use(st, 'seal', 'seal' + index);
    expect(context(st).open).toBe(true);
    st = use(st, 'share', 'case', choice);
    expect(context(st).hidden).toBe(false);
    st = use(st, 'tag', 'mark');
    st = use(st, 'door', 'passage');
    st = JSON.parse(JSON.stringify(st));
    expect(ticket(st).room).toBe(5);
    st = approach(st, 'map');
    expect(visit(st, 'pin', 'map', choice)).toBe(st);
    for (let i = 0; i < 8 && !context(st).folio.solved; i++) {
      st = use(st, 'turn', 'map', context(st).folio.hint);
    }
    st = use(st, 'pin', 'map', choice);
    expect(visit(st, 'pin', 'map', choice)).toBe(st);
    expect(mapBenefits(st)[choice === 1 ? 'replenish' : 'scout']).toBe(true);
    expect(
      mapBenefits({ ...st, site: worlds[1].sites[0].id })[choice === 1 ? 'replenish' : 'scout']
    ).toBe(false);
    st = use(st, 'door', 'exit');
    expect(ticket(st)).toBe(null);
    expect(context(st).due).toBe(false);
    st = entered(4, move(st, { type: 'rest' }));
    expect(context(st).due).toBe(true);
    st = use(st, 'return', 'case');
    expect(visit(st, 'return', 'case')).toBe(st);
    expect(mapCopies(st).permit).toBe(true);
    expect(context({ ...st, site: worlds[0].sites[1].id }).need).toBe(2);
    expect(st.done).toEqual(original.done);
    expect(st.visited).toEqual(original.visited);
    expect(st.turn).toBe(1);
  }
);
it('uses real exits at the base of the five rooms and preserves the original fast return', () => {
  let st = entered();
  const original = field(st).location;
  const surface = country(siteFor(st.site));
  for (let n = 0; n < 5; n++) {
    if (n) st = use(st, 'door', 'right');
    const exit = use(st, 'door', 'exit');
    const { x, y } = surface.pins[n];
    expect(field(exit).location).toEqual({ site: st.site, x, y });
    expect(field(visit(st, 'leave')).location).toEqual(original);
  }
});
it('reads actual weather, bearings, sluices and seal orders on six margin slips', async () => {
  const { margin } = await import('./puzzles.js');
  let st = entered();
  st = use(st, 'read', 'counter');
  for (let n = 1; n <= 4; n++) {
    st = use(st, 'door', 'right');
    const options = margin(context(st), n);
    expect(options.choices.every((id) => !!arabic(id))).toBe(true);
    st = approach(st, 'note');
    expect(
      visit(
        st,
        'read',
        'note',
        options.choices.find((v) => v !== options.answer)
      )
    ).toBe(st);
    st = use(st, 'read', 'note', options.answer);
    expect(visit(st, 'read', 'note', options.answer)).toBe(st);
  }
  expect(st.samples).toBe(1);
  const record = st.interiors[st.site];
  st = {
    ...st,
    interiors: {
      [st.site]: {
        ...record,
        choice: 2,
        flow: 3,
        angles: context(st).target,
        permit: true,
        tags: 7,
        sequence: 3,
      },
    },
  };
  st = use(st, 'door', 'passage');
  st = use(st, 'read', 'note', margin(context(st), 5).answer);
  expect(field(st).spares).toBe(1);
  expect(visit(st, 'read', 'note', 'hadiqa')).toBe(st);
});
