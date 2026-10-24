import { describe, it, expect } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';
import { ITEMS, carried, bagUnlocked } from '../bag.js';
import { WORDS } from '../../data/opening/learning.js';
import { WORLDS as PLAY_WORLDS } from '../../../scripts/revamp/worlds.mjs';

const ids = (facts) => carried(facts).map((i) => i.id);

describe('the bag', () => {
  it('is empty and locked at the start', () => {
    expect(ids({})).toEqual([]);
    expect(bagUnlocked({})).toBe(false);
    expect(bagUnlocked(undefined)).toBe(false);
  });

  it('carries the bread from Fatima until Mum has it, and stays unlocked after', () => {
    expect(ids({ errand: true, bread: true })).toEqual(['bread']);
    expect(bagUnlocked({ errand: true, bread: true })).toBe(true);
    expect(ids({ errand: true, bread: true, delivered: true })).toEqual([]);
    expect(bagUnlocked({ errand: true, bread: true, delivered: true })).toBe(true);
  });

  it('carries the Oasis finds until they are given back', () => {
    const road = { bread: true, delivered: true, roadOpen: true };
    expect(ids({ ...road, foundBag: true })).toEqual(['hassans-bag']);
    expect(ids({ ...road, foundBag: true, returnedBag: true, foundRing: true })).toEqual(['jaddahs-ring']);
    expect(ids({ ...road, foundBag: true, foundRing: true, returnedRing: true, metHassanSouk: true })).toEqual(['hassans-bag', 'price-card']);
    expect(ids({ ...road, metHassanSouk: true, price_asal: true, price_qumash: true, price_sabun: true, priceCard: true })).toEqual([]);
  });

  it('counts the prices on the card and says where the pages go next', () => {
    expect(carried({ metHassanSouk: true, price_asal: true })[0].text).toMatch(/1 of 3 prices/);
    expect(carried({ gotPages: true })[0].text).toMatch(/Muna/);
    expect(carried({ gotPages: true, driedPages: true })[0].text).toMatch(/Farid/);
    expect(ids({ gotPages: true, driedPages: true, boundBook: true })).toEqual(['rafiqs-book']);
    expect(ids({ boundBook: true, bindersReady: true })).toEqual([]);
  });

  it('carries the three catalogue copies at once, and the notes until every learner has one', () => {
    expect(ids({ copy_a: true, copy_b: true, copy_c: true })).toEqual(['dictionary', 'story-book', 'magazine']);
    expect(ids({ copy_a: true, copy_b: true, copy_c: true, given_b: true })).toEqual(['dictionary', 'magazine']);
    expect(carried({ notesWritten: true, note_wafa: true })[0]).toMatchObject({ id: 'practice-notes', count: 2 });
    expect(ids({ notesWritten: true, note_salim: true, note_wafa: true, note_hamid: true })).toEqual([]);
  });

  it('follows the district errands of the later worlds step by step', () => {
    expect(ids({ 'step:farmWorkshops:1': true })).toEqual(['flour']);
    expect(ids({ 'step:farmWorkshops:1': true, 'step:farmWorkshops:2': true })).toEqual(['flour', 'bread-tray']);
    expect(ids({ 'step:farmWorkshops:1': true, 'step:farmWorkshops:2': true, 'step:farmWorkshops:3': true })).toEqual([]);
    expect(ids({ 'step:coastalArrival:2': true, 'step:coastalArrival:3': true, 'step:coastalArrival:4': true })).toEqual(['second-crate']);
    expect(ids({ 'step:coastalDeliveries:4': true, 'step:coastalDeliveries:1': true })).toEqual(['packet']);
    expect(ids({ 'step:coastalDeliveries:1': true, coastalDeliveriesReady: true })).toEqual([]);
    expect(ids({ 'step:palace_arrival:3': true, 'step:palace_arrival:4': true })).toEqual(['door-petition']);
  });

  it('shows an Arabic word only when it already exists in the word list', () => {
    for (const item of ITEMS) {
      if (item.word) expect(WORDS[item.word]?.ar, item.id).toMatch(/[\u064B-\u0652]/);
      expect(item.line({}).length, item.id).toBeGreaterThan(10);
    }
    expect(new Set(ITEMS.map((i) => i.id)).size).toBe(ITEMS.length);
  });

  it('has a drawn 16x16 icon for every item', () => {
    for (const icon of new Set(ITEMS.map((i) => i.icon))) {
      const png = fs.readFileSync(path.resolve('public/assets/revamp/ui/items', `${icon}.png`));
      expect([png.readUInt32BE(16), png.readUInt32BE(20)], icon).toEqual([16, 16]);
    }
  });

  it('uses facts the story really sets', () => {
    const story = ['src/store/slices/openingSlice.js', ...fs.readdirSync('src/revamp/story').map((f) => `src/revamp/story/${f}`)]
      .map((f) => fs.readFileSync(path.resolve(f), 'utf8')).join('\n');
    const facts = ITEMS.flatMap((i) => [i.from, ...[i.until].flat()]);
    for (const fact of facts.filter((f) => !f.startsWith('step:'))) {
      const base = fact.replace(/_[a-z]+$/, '');
      const ready = fact.endsWith('Ready') && (story.includes(`facts.${fact}=true`) || story.includes(`readyPayload: '${fact.slice(0, -5)}'`));
      expect(ready || story.includes(`'${fact}'`) || story.includes(`${base}_\${`) || story.includes(`\`${base}_`), fact).toBe(true);
    }
  });

  it('hands each errand item over at the step where the story says so', () => {
    const errands = Object.fromEntries(Object.values(PLAY_WORLDS).flatMap((w) => w.errands.map(([trial, , , steps]) => [trial, steps])));
    const who = (fact) => { const [, trial, n] = fact.split(':'); return errands[trial]?.[Number(n) - 1]?.[2]; };
    const expected = {
      'weight-note': ['iman', 'nawal'], 'fava-beans': ['harun', 'sanaa'], carrots: ['zubayr', 'samah'], flour: ['marwan', 'sadiq2'],
      'bread-tray': ['imran', 'sadiq2'], 'harvest-portion': ['hamza', 'maimuna'], 'water-bag': ['anis', 'triangle group'],
      'council-message': ['nuha', 'hafsa'], 'badrs-message': ['badr', 'ruqayya'], 'first-crate': ['basma', 'salwa'],
      'second-crate': ['fadil', 'huda'], 'book-petition': ['ruwayda', 'saleh'], 'door-petition': ['ruwayda', 'hiba'],
    };
    for (const [id, [giver, taker]] of Object.entries(expected)) {
      const item = ITEMS.find((i) => i.id === id);
      expect([who(item.from), who(item.until)], id).toEqual([giver, taker]);
    }
    expect(who(ITEMS.find((i) => i.id === 'packet').from)).toBe('alya');
  });
});
