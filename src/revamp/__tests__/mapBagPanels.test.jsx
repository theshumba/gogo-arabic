import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { PANELS, panelFor } from '../shell/panels/index.js';

const map = panelFor('map'), bag = panelFor('bag');
const opening = (facts) => ({ facts, words: {} });

describe('the map and bag menu screens', () => {
  it('join the menu with their English and Arabic labels', () => {
    expect(PANELS).toContain(map);
    expect(PANELS).toContain(bag);
    expect([map.label, map.ar, bag.label, bag.ar]).toEqual(['Map', 'خَرِيطَةٌ', 'Bag', 'حَقِيبَةٌ']);
  });

  it('unlock the map at the Library and the bag at the first thing carried', () => {
    expect(map.unlocked(opening({ roadOpen: true, caravanPassed: true }))).toBe(false);
    expect(map.unlocked(opening({ oasisMasterPassed: true }))).toBe(true);
    expect(bag.unlocked(opening({ errand: true }))).toBe(false);
    expect(bag.unlocked(opening({ errand: true, bread: true }))).toBe(true);
    expect(bag.unlocked(opening({ errand: true, bread: true, delivered: true }))).toBe(true);
  });

  it('names reached worlds only and lists the chosen world with its finished districts', () => {
    const onClose = vi.fn();
    const facts = { oasisMasterPassed: true, roadOpen: true, grovesPassed: true, libraryEntrancePassed: true };
    render(<map.Panel opening={opening(facts)} placeId="binders-yard" onClose={onClose} />);
    expect(screen.getAllByText('الْمَكْتَبَةُ الْقَدِيمَةُ').length).toBeGreaterThan(0);
    expect(screen.queryByText('سُوقُ الصَّحْرَاءِ')).toBeNull();
    expect(screen.getByText('1 of 6 districts finished')).toBeInTheDocument();
    expect(screen.getByText('here')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /Oasis Village: show its districts/ }));
    expect(screen.getByText('2 of 6 districts finished')).toBeInTheDocument();
    fireEvent.keyDown(window, { code: 'Escape' });
    fireEvent.click(screen.getByRole('button', { name: 'Back' }));
    expect(onClose).toHaveBeenCalledTimes(2);
  });

  it('shows what is carried, with the Arabic word and who it is for', () => {
    const onClose = vi.fn();
    render(<bag.Panel opening={opening({ copy_a: true, copy_b: true, copy_c: true, given_c: true })} onClose={onClose} />);
    expect(screen.getAllByText('The dictionary').length).toBeGreaterThan(0);
    expect(screen.getByText('The story book')).toBeInTheDocument();
    expect(screen.queryByText('The magazine')).toBeNull();
    expect(screen.getAllByText('مُعْجَمٌ').length).toBeGreaterThan(0);
    expect(screen.getByText('For Nadim, reading in the Catalogue hall.')).toBeInTheDocument();
    fireEvent.click(screen.getByText('The story book'));
    expect(screen.getByText('For Sahar, reading in the Catalogue hall.')).toBeInTheDocument();
    fireEvent.keyDown(window, { code: 'KeyX' });
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it('says so when the bag is empty', () => {
    render(<bag.Panel opening={opening({ bread: true, delivered: true })} onClose={() => {}} />);
    expect(screen.getByText(/Nothing to carry right now/)).toBeInTheDocument();
  });
});
