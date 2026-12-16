import { describe, it, expect, vi, beforeEach } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';
import { render, screen, fireEvent, act } from '@testing-library/react';
import { NATIVE_TRIALS } from '../../data/oasis/districtTrials.js';
import { WORDS } from '../../data/opening/learning.js';
import { MANUSCRIPT_PAGES, manuscriptSlots, pagesEarned, earnedPageStep, pageSeen, markPageSeen, pageForTalk } from '../story/manuscript.js';
import { journeyNumbers, nextStep, anyLearned } from '../shell/journey.js';
import { PANELS, panelFor } from '../shell/panels/index.js';
import { storyFor } from '../story/opening.js';
import { Moment } from '../shell/Moment.jsx';

vi.mock('howler', () => ({ Howl: class { play() {} }, Howler: { mute() {} } }));

const read = (file) => fs.readFileSync(path.resolve(process.cwd(), 'src/revamp/story', file), 'utf8');
// The text box types its line out; a press shows it whole, as a player would.
const lineShown = (text) => { fireEvent.keyDown(window, { code: 'Space' }); return screen.queryByText(text); };
const factsUpTo = (count) => Object.fromEntries(MANUSCRIPT_PAGES.slice(0, count).map((p) => [p.fact, true]));

describe('the manuscript pages', () => {
  it('are eight, in story order, one per master challenge', () => {
    expect(MANUSCRIPT_PAGES.map((p) => p.id)).toEqual(['oasis', 'library', 'market', 'farmland', 'camp', 'mountain', 'coast', 'palace']);
    expect(MANUSCRIPT_PAGES.map((p) => p.who)).toEqual(['Nabil', 'Ilyas', 'Tahir', 'Akram', 'Sufyan', 'Adila', 'Maryam', 'Rashida']);
    for (const p of MANUSCRIPT_PAGES) expect(NATIVE_TRIALS[p.trial].fact).toBe(p.fact);
    expect(MANUSCRIPT_PAGES.at(-1).fact).toBe('royalMasterPassed');
    // Each world's first district opens when the page before it is earned.
    MANUSCRIPT_PAGES.slice(1).forEach((p, i) => {
      const gate = Object.values(NATIVE_TRIALS).find((t) => t.gate === MANUSCRIPT_PAGES[i].fact);
      expect(gate, `${p.world} opens after ${MANUSCRIPT_PAGES[i].world}`).toBeTruthy();
    });
  });

  it('take names, lines and roads word for word from each master\'s story file', () => {
    const district = read('district.js');
    for (const p of MANUSCRIPT_PAGES) {
      const text = read(p.file);
      expect(text).toContain(`'${p.whoAr}'`);
      expect(text).toContain(`'${p.who}'`);
      expect(text).toContain(p.next);
      const fromTemplate = text.includes(`world: '${p.short.toLowerCase()}'`) && district.includes('Every word of the ${world}.') && p.line === `Every word of the ${p.short.toLowerCase()}.`;
      expect(text.includes(p.line) || fromTemplate, `${p.who}: ${p.line}`).toBe(true);
      expect(storyFor('talk', p.place, p.talk), `${p.who} speaks in ${p.place}`).toBeTruthy();
      expect(pageForTalk(p.place, p.talk)).toBe(p);
    }
  });

  it('turn facts into earned, reached and quiet slots', () => {
    const states = (count) => manuscriptSlots({ facts: factsUpTo(count) }).map((s) => s.state);
    expect(states(0)).toEqual(['reached', 'ahead', 'ahead', 'ahead', 'ahead', 'ahead', 'ahead', 'ahead']);
    expect(states(1)).toEqual(['earned', 'reached', 'ahead', 'ahead', 'ahead', 'ahead', 'ahead', 'ahead']);
    expect(states(4)).toEqual(['earned', 'earned', 'earned', 'earned', 'reached', 'ahead', 'ahead', 'ahead']);
    expect(states(8)).toEqual(Array(8).fill('earned'));
    expect([0, 1, 4, 8].map((c) => pagesEarned({ facts: factsUpTo(c) }))).toEqual([0, 1, 4, 8]);
    expect(pagesEarned(undefined)).toBe(0);
  });

  it('arrive once, only when a master challenge has just been passed', () => {
    const passed = (district, facts) => ({ trial: { status: 'passed', district }, facts });
    expect(earnedPageStep(passed('harvest', { harvestPassed: true }))).toEqual([]);
    expect(earnedPageStep({ trial: { status: 'not-yet', district: 'farmlandMaster' }, facts: {} })).toEqual([]);
    expect(earnedPageStep(passed('farmlandMaster', { farmlandMasterPassed: true }))).toEqual([{ kind: 'pageEarned', page: 'farmland' }]);
    markPageSeen('farmland');
    expect(pageSeen('farmland')).toBe(true);
    expect(earnedPageStep(passed('farmlandMaster', { farmlandMasterPassed: true }))).toEqual([]);
  });
});

describe('the page-earned moment', () => {
  beforeEach(() => localStorage.clear());
  it('shows the page, then carries on with Space like any other step', () => {
    const done = vi.fn();
    vi.useFakeTimers();
    render(<Moment steps={[{ kind: 'pageEarned', page: 'camp' }, { kind: 'line', who: 'Sufyan', en: 'Every word of the camp. This fifth manuscript page is yours.' }]} onDone={done} />);
    expect(screen.getByRole('dialog', { name: 'Manuscript page earned' })).toBeTruthy();
    expect(screen.getByText(/Sufyan hands you the fifth page/)).toBeTruthy();
    expect(pageSeen('camp')).toBe(true);
    fireEvent.keyDown(window, { code: 'Space' }); // finishes the arrival
    expect(screen.queryByText(/This fifth manuscript page is yours/)).toBeNull();
    fireEvent.keyDown(window, { code: 'Space' }); // carries on
    expect(screen.queryByRole('dialog', { name: 'Manuscript page earned' })).toBeNull();
    expect(lineShown(/This fifth manuscript page is yours/)).toBeTruthy();
    expect(done).not.toHaveBeenCalled();
    vi.useRealTimers();
  });

  it('carries on with a tap once the page has settled', () => {
    vi.useFakeTimers();
    render(<Moment steps={[{ kind: 'pageEarned', page: 'coast' }, { kind: 'line', en: 'Your seventh manuscript page.' }]} onDone={() => {}} />);
    act(() => { vi.advanceTimersByTime(1000); });
    fireEvent.pointerDown(screen.getByRole('dialog', { name: 'Manuscript page earned' }));
    expect(lineShown(/Your seventh manuscript page/)).toBeTruthy();
    vi.useRealTimers();
  });
});

describe('your journey', () => {
  const learned = (at) => ({ heardAt: at, taughtAt: at, primary: 'read', modalities: { read: { taughtAt: at, card: {} } } });
  const ids = Object.keys(WORDS).slice(0, 5);
  const save = {
    profile: 'reader',
    words: { [ids[0]]: learned(1), [ids[1]]: learned(2), [ids[2]]: { heardAt: 3, modalities: {} }, [ids[3]]: { modalities: {} }, notAWord: learned(4) },
    facts: { roadOpen: true, grovesPassed: true, springPassed: true, oasisMasterPassed: true, libraryEntrancePassed: true, metHuda: true },
  };

  it('counts only what the save holds', () => {
    const n = journeyNumbers(save, 10);
    expect(n).toMatchObject({ heard: 3, learned: 2, trialsPassed: 4, trialsTotal: 48, pages: 1, pagesTotal: 8, profile: 'reader' });
    expect(n.next.id).toBe('library');
    expect(journeyNumbers(undefined)).toMatchObject({ heard: 0, learned: 0, trialsPassed: 0, pages: 0, due: 0, profile: 'beginner' });
    expect(journeyNumbers({ ...save, profile: null }).profile).toBe('beginner');
  });

  it('names one next step from the same numbers', () => {
    expect(nextStep({ due: 3, next: MANUSCRIPT_PAGES[1] })).toMatch(/^3 words are ready to review/);
    expect(nextStep({ due: 1, next: null })).toMatch(/^1 word is ready/);
    expect(nextStep({ due: 0, next: MANUSCRIPT_PAGES[1] })).toMatch(/Ilyas sets the challenge once every word of the Library is strong/);
    expect(nextStep({ due: 0, next: null })).toMatch(/The manuscript is whole/);
  });

  it('joins the menu after the first learned word, the manuscript after the first page', () => {
    expect(PANELS.map((p) => p.id)).toEqual(expect.arrayContaining(['manuscript', 'journey']));
    const journey = panelFor('journey'), book = panelFor('manuscript');
    expect(journey.unlocked({ words: { [ids[2]]: { heardAt: 3, modalities: {} } }, facts: {} })).toBe(false);
    expect(journey.unlocked(save)).toBe(true);
    expect(anyLearned(undefined)).toBe(false);
    expect(book.unlocked({ facts: {} })).toBe(false);
    expect(book.unlocked({ facts: { oasisMasterPassed: true } })).toBe(true);
    expect(book.label).toBe('Manuscript');
    expect(book.ar).toBe('مَخْطُوطَةٌ');
  });
});
