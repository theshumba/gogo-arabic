import { it, expect, describe } from 'vitest';
import { canonical } from '../study/text.js';
import { blank, fresh, isEvenings } from './log.js';
import { checkReadings, notebook } from './seriesChecks.js';
import { seriesEvent } from './serial.js';
import {
  CARTS,
  DIMA_BOOK,
  DOORSTEP,
  HOURS,
  firstEpisode,
  cartLimit,
  canAskDima,
} from './serialLog.js';
import { composition } from './art/carts.js';
import { carts } from './tales/carts/index.js';
import { plates, landings, cartsInOrder } from './tales/carts/road.js';
import { pickup, parcels, sendBook } from './tales/carts/post.js';
const event = (log, type, value) => seriesEvent(log, { type, value }, carts, CARTS);
const file = (log) => log.series[CARTS];
describe('Dima on the library road', () => {
  it('names all forty carts across the actual 24 deliveries', () => {
    checkReadings(CARTS, carts, [
      ...plates,
      ...parcels.flatMap((p) => p.choices.map((c) => c.line)),
    ]);
    expect(plates).toHaveLength(40);
    expect(new Set(plates.map((p) => canonical(p.ar, false))).size).toBe(40);
    expect(carts.map((b) => b.start)).toEqual(cartsInOrder);
    expect(carts.map((b) => b.destination)).toEqual([
      3, 4, 5, 6, 7, 10, 11, 9, 15, 12, 13, 14, 18, 23, 17, 21, 26, 28, 30, 32, 34, 38, 36, 39,
    ]);
    expect(new Set(carts.flatMap((b) => [b.start, b.destination]))).toEqual(
      new Set(plates.map((p) => p.number))
    );
    for (const b of carts) {
      for (const day of [true, false]) {
        const painting = composition(b.number, day, 6);
        expect(painting.seats.map((a) => a.row)).toEqual([6, 37]);
        expect(painting.landmarks[0].name).toBe(landings[Math.floor((b.number - 1) / 4)]);
        expect(painting.landmarks[0].note).toBe('Cart ' + b.start);
      }
      expect(b.questions[2].answer).toBe(b.volume.ar);
      expect(b.questions[5].answer).toBe(plates[b.destination - 1].ar);
      expect(b.questions[5].evidence[1].line).toBe(b.clue);
    }
  });
  it('makes an outward and return visit to each stop with four original requests and addresses', () => {
    expect(parcels).toHaveLength(48);
    expect(new Set(parcels.map((p) => p.query.ar)).size).toBe(48);
    for (const [i, p] of parcels.entries()) {
      expect(p.back).toBe(i >= 24);
      expect(p.book.pages[p.page]).toBeTruthy();
      const group = i < 24 ? Math.floor(i / 4) : Math.floor((47 - i) / 4);
      expect(Math.floor((p.book.number - 1) / 4)).toBe(group);
      expect(p.choices.filter((c) => c.key === p.book.id)).toHaveLength(1);
      expect(new Set(p.choices.map((c) => canonical(c.line.ar, false))).size).toBe(4);
    }
    const addresses = parcels
      .slice(24)
      .map((p) => p.choices.find((c) => c.key === p.book.id).line.ar);
    expect(new Set(addresses).size).toBe(24);
  });
  it('resumes movement and transfer between both legs without changing the previous evenings', () => {
    let log = {
      ...blank(),
      series: {
        [DOORSTEP]: { ...firstEpisode(), guesses: '4', marks: '0101', sorted: 2 },
        [HOURS]: { ...firstEpisode(), step: 1, hand: 4 },
      },
    };
    const keep = notebook(log);
    const move = (type, value) => {
      log = keep(event(log, type, value));
    };
    move('begin');
    for (const b of carts) {
      move('read');
      expect(event(log, 'read')).toBe(log);
      for (const bad of [4, '1', -2, 44, 1.5, true, null, 0])
        expect(event(log, 'move', bad)).toBe(log);
      if (b.start === 40 || b.start === 1)
        expect(event(log, 'move', b.start === 40 ? 1 : -1)).toBe(log);
      move('deliver');
      expect(file(log).step).toBe(1);
      expect(file(log).corrections).toBe(b.number);
      if (b.number === 1) {
        move('move', 1);
        move('return');
        expect(file(log)).not.toHaveProperty('cart');
      }
      let at = b.start;
      while (at !== b.destination) {
        const delta = b.destination - at,
          by = Math.sign(delta) * (Math.abs(delta) >= 5 ? 5 : 1);
        at += by;
        move('move', by);
        expect(file(log).cart).toBe(at);
      }
      move('deliver');
      expect(file(log)).not.toHaveProperty('cart');
      expect(event(log, 'move', 1)).toBe(log);
      move('read');
      for (const q of b.questions) move('reply', canonical(q.answer, false));
      for (const row of b.recap ?? []) move('recap', row.ar);
      expect(pickup(file(log))).toBeNull();
      move('choose', b.number % 2);
      let task = pickup(file(log));
      while (task) {
        const i = file(log).sent ?? 0;
        expect(sendBook(log, i + 1, task.book.id)).toBe(log);
        expect(sendBook(log, i, task.choices.find((c) => c.key !== task.book.id).key)).toBe(log);
        log = keep(sendBook(log, i, task.book.id));
        expect(sendBook(log, i, task.book.id)).toBe(log);
        task = pickup(file(log));
      }
      expect(file(log).sent ?? 0).toBe(cartLimit(file(log)));
    }
    expect(file(log)).toMatchObject({ sent: 48, step: 0, corrections: 24 });
    expect(log.series[DOORSTEP].guesses).toBe('4');
    expect(log.series[HOURS].hand).toBe(4);
  });
  it('gates Dima by arrival or older notebooks and checks archive bounds', () => {
    const v = blank();
    expect(canAskDima(null, v)).toBe(false);
    expect(canAskDima({ facts: { metDima: true } }, v)).toBe(true);
    expect(canAskDima(null, { ...v, files: { [DIMA_BOOK]: fresh() } })).toBe(true);
    expect(canAskDima(null, event(v, 'begin'))).toBe(true);
    const check = (id, fields) =>
      isEvenings({ ...v, series: { [id]: { ...firstEpisode(), ...fields } } });
    for (const fields of [
      { cart: 1 },
      { step: 1, cart: 0 },
      { step: 1, cart: 41 },
      { step: 1, cart: '4' },
      { step: 2, cart: 4 },
      { sent: 1 },
      { marks: '1111', sent: 5 },
      { marks: '1'.repeat(23), sent: 21 },
      { marks: '1'.repeat(24), sent: 49 },
      { hand: 4 },
      { sorted: 0 },
    ]) {
      expect(check(CARTS, fields)).toBe(false);
    }
    for (const other of [HOURS, DOORSTEP])
      for (const fields of [{ sent: 0 }, { cart: 1, step: 1 }])
        expect(check(other, fields)).toBe(false);
  });
});
