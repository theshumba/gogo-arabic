import { it, expect, vi, beforeEach, afterEach } from 'vitest';
import { render, screen, fireEvent, cleanup } from '@testing-library/react';
import { writeSettings } from '../../shell/settings.js';
import { WORDS } from '../../../data/opening/learning.js';
import Character from '../Character.jsx';
import { defaultCharacter, writeCharacter, readCharacter } from '../profile.js';
import { order } from './loom.js';
import { visit } from './friends.js';
import { makers } from './makers.js';
const tab = (label) => fireEvent.click(screen.getByText(label).closest('button'));
const word = (id) =>
  fireEvent.click(
    document.querySelector('.wc-thread-labels') &&
      Array.from(document.querySelectorAll('.wc-thread-labels bdi')).find(
        (n) => n.textContent === WORDS[id].ar
      )
  );
beforeEach(() => {
  writeSettings({ reducedMotion: true });
  localStorage.setItem('gogo-revamp:sound-off', '1');
  writeCharacter(defaultCharacter());
});
afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});
it('weaves by keyboard, signs the pattern in person and keeps a draft separate from the outfit', () => {
  const onClose = vi.fn();
  const renderPanel = () => render(<Character onClose={onClose} />);
  const first = renderPanel();
  tab('Loom');
  tab(makers[0].jobs[0].task);
  const list = order(readCharacter().sewing.active);
  word(list[0]);
  first.unmount();
  renderPanel();
  tab('Resume weaving');
  word(list[1]);
  word(list[2]);
  fireEvent.keyDown(document.querySelector('.wc-shuttle'), { code: 'ArrowRight' });
  tab('Bind this hem');
  expect(readCharacter().sewing.records[0].best).toEqual([1, 0]);
  tab('Try the full look');
  expect(readCharacter().fit.signature).toBe(0);
  tab('Harbour');
  tab('Start commission');
  tab('Greet');
  word(visit({ ...readCharacter(), fit: { signature: 1 } }, 0).word);
  expect(readCharacter().work.seals).toBe(1);
  expect(screen.getByText(/Samir signed/)).toBeTruthy();
  tab('Pause');
  tab('Wear and greet');
  expect(readCharacter()).toMatchObject({
    fit: { signature: 1, gesture: 20 },
    enabled: true,
    wave: 1,
  });
  expect(onClose).toHaveBeenCalledOnce();
});
it('does not overwrite a second tab or grant work after a failed save', () => {
  render(<Character onClose={vi.fn()} />);
  tab('Loom');
  const write = vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
    throw Error('quota');
  });
  tab(makers[0].jobs[1].task);
  expect(readCharacter().sewing.active).toBeNull();
  expect(screen.getByRole('status')).toHaveTextContent('could not save');
  write.mockRestore();
  writeCharacter({ ...defaultCharacter(), origin: 3 });
  tab(makers[0].jobs[1].task);
  expect(screen.getByRole('status')).toHaveTextContent('Another window');
  expect(readCharacter().origin).toBe(3);
});
