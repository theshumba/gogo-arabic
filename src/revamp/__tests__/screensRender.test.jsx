import { describe, it, expect, beforeEach, vi } from 'vitest';
import { render, screen, fireEvent, act } from '@testing-library/react';
import { Title } from '../shell/Title.jsx';
import { Moment } from '../shell/Moment.jsx';
import { PauseMenu } from '../shell/PauseMenu.jsx';
import { freshOpeningLearning } from '../../data/opening/learning.js';
import { writeSettings, reloadSettings } from '../shell/settings.js';
import { writePlace } from '../shell/save.js';

describe('title screen', () => {
  beforeEach(() => { localStorage.clear(); reloadSettings(); });

  it('offers no Continue on a fresh save, and New game goes straight on', () => {
    const onNewGame = vi.fn();
    render(<Title opening={freshOpeningLearning()} onContinue={vi.fn()} onNewGame={onNewGame} onSettings={vi.fn()} />);
    expect(screen.queryByRole('button', { name: /Continue/ })).toBe(null);
    expect(screen.getByLabelText('Word of the day')).toHaveTextContent('book');
    fireEvent.click(screen.getByRole('button', { name: /New game/ }));
    expect(onNewGame).toHaveBeenCalledTimes(1);
  });

  it('asks once before a new game over a save, and Keep my journey keeps it', async () => {
    writePlace('bedroom', null);
    vi.stubGlobal('fetch', vi.fn(async () => ({ ok: true, json: async () => ({ label: 'Your room', labelAr: 'غُرْفَتِي' }) })));
    const onNewGame = vi.fn();
    render(<Title opening={freshOpeningLearning()} onContinue={vi.fn()} onNewGame={onNewGame} onSettings={vi.fn()} />);
    // The place name arrives from its place.json (timers are faked here, so flush the promises by hand).
    await act(async () => { for (let i = 0; i < 6; i += 1) await Promise.resolve(); });
    expect(screen.getByRole('button', { name: /Continue/ })).toHaveTextContent('Your room');
    vi.unstubAllGlobals();
    fireEvent.click(screen.getByRole('button', { name: /New game/ }));
    expect(onNewGame).not.toHaveBeenCalled();
    fireEvent.click(screen.getByRole('button', { name: /Keep my journey/ }));
    expect(screen.queryByRole('dialog', { name: /Start a new game/ })).toBe(null);
    fireEvent.click(screen.getByRole('button', { name: /New game/ }));
    fireEvent.click(screen.getByRole('button', { name: /Start again/ }));
    expect(onNewGame).toHaveBeenCalledTimes(1);
  });
});

describe('pause menu', () => {
  it('keeps the menu item roles and labels the play-throughs look for', () => {
    render(<PauseMenu items={[{ id: 'words', label: 'Word book' }, { id: 'review', label: 'Review (2)' }, { id: 'settings', label: 'Settings' }, { id: 'quit', label: 'Save and quit to title' }]} onPick={vi.fn()} onClose={vi.fn()} />);
    expect(screen.getAllByRole('menuitem').map((b) => b.textContent)).toEqual(['ContinueEsc', 'Word book', 'Review (2)', 'Settings', 'Save and quit to title']);
  });
});

describe('a trial question', () => {
  const ask = [{ kind: 'ask', who: 'Shaykh Tariq', en: 'Ready?', options: [{ key: 'go', label: 'Yes' }, { key: 'calm', label: 'Yes, with no timer' }, { key: 'later', label: 'Not yet' }] }];
  const labels = () => [...document.querySelectorAll('.choice')].map((b) => b.textContent);

  it('offers the calm way first, lit, when calm trials are on (the default)', () => {
    localStorage.clear(); reloadSettings();
    render(<Moment steps={ask} onDone={vi.fn()} />);
    expect(labels()).toEqual(['Yes, with no timer', 'Yes, with a timer', 'Not yet']);
    expect(document.querySelector('.choice.on')).toHaveTextContent('Yes, with no timer');
  });

  it('keeps the story\'s own order when calm trials are off', () => {
    writeSettings({ calmTrials: false });
    render(<Moment steps={ask} onDone={vi.fn()} />);
    expect(labels()).toEqual(['Yes', 'Yes, with no timer', 'Not yet']);
    expect(document.querySelector('.choice.on')).toBe(null);
  });
});
