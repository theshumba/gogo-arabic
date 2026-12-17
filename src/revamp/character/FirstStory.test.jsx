import { it, expect, vi, beforeEach, afterEach } from 'vitest';
import { render, screen, cleanup, fireEvent } from '@testing-library/react';
import { PHRASES } from '../../../experiments/five/shared/data.js';
import { writeSettings } from '../shell/settings.js';
import { pageVoice, voiceFor } from '../shell/sound.js';
import {
  defaultCharacter,
  key,
  decode,
  origins,
  chooseOrigin,
  readCharacter,
  writeCharacter,
} from './profile.js';
import { introductions, replySpeaker } from './reply.js';
import { chapter, childhood, remember, recollections } from './yesterday.js';
import { gestures } from './tailor.js';
import { cards } from './thread/patterns.js';
import FirstStory from './FirstStory.jsx';
import Character from './Character.jsx';

const select = (label, value) =>
  fireEvent.change(screen.getByLabelText(label), { target: { value: String(value) } });
const tap = (text) => fireEvent.click(screen.getByText(text).closest('button'));
beforeEach(() => {
  writeSettings({ reducedMotion: true });
  localStorage.setItem('gogo-revamp:sound-off', '1');
  writeCharacter(defaultCharacter(3));
});
afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

it('keeps a different trace and harbour reply for each memory, even after the player visits other families', () => {
  expect(origins).toHaveLength(24);
  expect(recollections).toHaveLength(origins.length);
  expect(cards).toHaveLength(origins.length);
  const distinct = new Set();
  let p = { ...defaultCharacter(), enabled: true };
  for (const [id, { place, name, paths }] of recollections.entries()) {
    p = chooseOrigin(p, id);
    expect(chapter(p)).toBeUndefined();
    expect(paths).toHaveLength(2);
    for (const [n, path] of paths.entries()) {
      expect(gestures[path.gesture]).toBeTruthy();
      const next = decode(remember(p, n));
      expect(next.fit.gesture).toBe(path.gesture);
      expect(chapter(next)).toBe(path);
      expect(childhood(place, name, () => next)).toEqual({
        ar: path.ar,
        en: path.trace,
        who: 'A memory',
      });
      expect(childhood(place, name, () => ({ ...next, enabled: false }))).toBeNull();
      expect(childhood(place, name, () => chooseOrigin(next, (id + 1) % 24))).toBeNull();
      distinct.add(path.trace);
      distinct.add(path.reply);
    }
    p = remember(p, id % 2);
  }
  expect(distinct.size).toBe(96);
  expect(writeCharacter(p)).toBe(true);
  for (const [i, r] of recollections.entries())
    expect(chapter(chooseOrigin(readCharacter(), i))).toBe(r.paths[i % 2]);
  const read = vi.fn();
  expect(childhood('elsewhere', 'crate', read)).toBeNull();
  expect(read).not.toHaveBeenCalled();
});
it('leaves pre-story saves and invalid choices on the original voice with no new memories', () => {
  const before = readCharacter();
  for (const history of [undefined, '1', '0'.repeat(25), '3'.repeat(24), {}]) {
    const next = decode({ ...before, history, reader: 9 });
    expect(next.history).toBe('0'.repeat(24));
    expect(next.reader).toBe(0);
    expect(remember(next, 2)).toBe(next);
    expect(remember(next, '0')).toBe(next);
  }
});
it('previews a family, returns to its memory and leaves a previous journey untouched even when a design is kept', () => {
  const original = localStorage.getItem(key);
  const apply = vi.fn(),
    back = vi.fn();
  render(<FirstStory preset={2} onClose={back} apply={apply} />);
  tap('Try family clothes');
  tap('I shared the load.');
  fireEvent.click(screen.getByLabelText('Next family'));
  select('Family', 0);
  expect(screen.getByText('I shared the load.').closest('button')).toHaveAttribute(
    'aria-pressed',
    'true'
  );
  tap('Fit');
  select('Voice for my replies', 1);
  expect(screen.queryByText(/^Hear /)).toBeNull();
  select('Greeting', 14);
  tap('Keep story');
  expect(apply).toHaveBeenCalledWith(
    expect.objectContaining({
      origin: 0,
      reader: 1,
      enabled: true,
      history: '2' + '0'.repeat(23),
      fit: expect.objectContaining({ gesture: 14 }),
    })
  );
  fireEvent.keyDown(screen.getByRole('dialog'), { key: 'Escape' });
  expect(back).toHaveBeenCalledOnce();
  expect(localStorage.getItem(key)).toBe(original);
});
it('changes the same memory in the wardrobe after the journey has begun', () => {
  const onClose = vi.fn();
  render(<Character onClose={onClose} />);
  tap('Origins');
  tap('I fetched a rope.');
  expect(chapter(readCharacter())).toBeUndefined();
  tap('Fit');
  select('Voice for my replies', 2);
  tap('Wear outfit');
  expect(readCharacter().reader).toBe(2);
  expect(chapter(readCharacter())).toBe(recollections[0].paths[0]);
  expect(onClose).toHaveBeenCalledOnce();
});
it('offers six pairs of exact recordings, including the two replay aliases, without touching vocabulary or another speaker', () => {
  const takes = new Set();
  for (const id of introductions) {
    const ar = PHRASES[id].ar;
    const other = voiceFor(id, ar, 'Arabic teacher');
    const player = voiceFor(id, ar, 'Player');
    takes.add(other.file);
    takes.add(player.file);
    const page = { ar, who: 'Player', sound: id };
    const replay = { ...page, sound: { wantWater: 'maa', wantBread: 'khubz' }[id] || id };
    for (const [reader, take] of [
      [0, player],
      [1, other],
      [2, null],
    ]) {
      writeCharacter({ ...defaultCharacter(), enabled: true, reader });
      expect(pageVoice(page)).toEqual(take);
      expect(pageVoice(replay)).toEqual(take);
      expect(pageVoice({ ...replay, voiceSpeaker: 'Arabic teacher' })).toEqual(other);
    }
  }
  expect(takes.size).toBe(12);
  expect(replySpeaker('khubz', 'خُبْزٌ', 2)).toBe('Player');
  expect(replySpeaker('maa', 'مَاءٌ', 2)).toBe('Player');
  expect(replySpeaker('salam', PHRASES.shukran.ar, 2)).toBe('Player');
});
