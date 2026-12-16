import { describe, it, expect } from 'vitest';
import {
  householdMilestones,
  noteMilestones,
  deskMilestones,
  routeMilestones,
  wildlifeMilestones,
} from './trades.js';
import { newFarm, step } from '../life/farm.js';
import { visit } from '../life/walk.js';
import { houseMenu, kitchenRound } from '../life/cooking.js';
import { joinHousehold } from '../household/ledger.js';
import { priceTag, ringUp, signFor, stock } from '../household/market.js';
import { readPractice } from '../careers/links.js';
import { fresh, careFor } from '../nature/field.js';
import { initial, move, sites, transit, effort, chart } from '../expedition/routes.js';
import { blank, record, taskKey } from '../study/progress.js';
import { rows } from '../study/shelf.js';

const memory = () => {
  const m = new Map();
  return { setItem: (k, v) => m.set(k, v), getItem: (k) => m.get(k) ?? null };
};
const perks = { gardenYield: 2, kitchenScraps: 1, travelDiscount: 1, surveyRange: 2 };
describe('A trade remembers work elsewhere', () => {
  it('offers the earned harvest exactly once and never earns experience by undoing', () => {
    const db = memory();
    const s = newFarm(),
      selected = 1;
    const amount = visit(s, 'Garden', selected, perks).label;
    const [next] = step(s, { type: 'care', i: selected, perks });
    expect(next.harvested.Carrot).toBe(5);
    expect(amount).toBe('Harvest 5');
    for (const farm of [s, next, s, next, next])
      noteMilestones(householdMilestones({ ...joinHousehold(), farm }), db);
    expect(readPractice(db).gardening).toBe(5);
    expect(readPractice(db).cooking).toBe(0);
  });
  it('pays the price on the ticket and puts scraps from hands-on cooking back into the garden', () => {
    const ordered = stock(joinHousehold(), 'crops', 'Carrot');
    const tray = ordered.market.trays[0];
    const sale = ringUp(ordered, 0, signFor(tray), 1);
    expect(sale.coins - ordered.coins).toBe(priceTag(tray) + 1);
    expect(sale.market.earned).toBe(priceTag(tray, 1));
    expect(householdMilestones(sale).trading).toBe(1);
    const farm = newFarm(),
      dish = houseMenu[0],
      round = kitchenRound(dish);
    farm.crops = { ...dish.ingredients };
    const [ready] = step(farm, {
      type: 'cook',
      recipe: dish.name,
      round: { ...round, done: round.order },
      perks,
    });
    expect(ready.compost - farm.compost).toBe(2);
    expect(householdMilestones({ farm: ready, market: sale.market }).cooking).toBe(1);
  });
  it('honours travel rules and refuses a label until the player identifies the landmark', () => {
    const s = { ...initial(), fares: 0 };
    const dest = sites.find((d) => d.id !== s.site && !transit(s, d, 1, perks).why);
    const act = { type: 'travel', site: dest.id, mode: 1 };
    expect(move(s, act)).toBe(s);
    const next = move(s, act, perks);
    expect(next.fares).toBe(0);
    expect(routeMilestones(next).riding).toBe(1);
    expect(
      transit(
        next,
        sites.find((d) => d.id !== s.site && d.id !== dest.id),
        7,
        perks
      ).why
    ).toBeTruthy();
    const pin = chart(dest)[0];
    expect(move(next, { type: 'survey', index: 0, answer: 'wrong' }, perks)).toBe(next);
    const result = move(next, { type: 'survey', index: 0, answer: pin.right }, perks);
    expect(routeMilestones(result).scouting).toBe(1);
    expect(effort(next, pin, perks)).toBeLessThanOrEqual(effort(next, pin));
  });
  it('needs real care and keeps independent recall separate from repetition and self reports', () => {
    const a = fresh();
    a.care[0].needs[1] = 1;
    const b = careFor(a, 1, 1);
    expect(wildlifeMilestones(b)).toEqual({ care: 2, fishing: 0 });
    expect(careFor(b, 1, 1)).toBe(b);
    let s = record(blank(), 'speak', rows[0], 3, [0, 0, 0], 5);
    s = record(s, 'read', rows[0], 1, [100, 0, 0], 1000);
    expect(deskMilestones(s).learning).toBe(0);
    const due = () => s.seen[taskKey('read', rows[0])][2];
    for (const grade of [2, 0, 2]) {
      s = record(s, 'read', rows[0], grade, [0, 0, 0], due() + 1);
      expect(deskMilestones(s).learning).toBe(1);
    }
  });
});
