import { it, expect, vi } from 'vitest';
import { render, screen, fireEvent, act, cleanup } from '@testing-library/react';
import SeaOfInkMoment from './SeaOfInkMoment.jsx';
import SeaOfInkConnectedMoment from './SeaOfInkConnectedMoment.jsx';
import { freshSeaOfInk, applySeaOfInkEvent } from '../../data/oasis/seaOfInk.js';
import { seaOfInkDemoPreset } from '../../data/oasis/seaOfInkDemo.js';
it('records a source model-end callback only after resolved playback and discards stale/unmounted playback', async () => {
  let resolve;
  const audio = { play: vi.fn(() => new Promise((r) => (resolve = r))), stop: vi.fn() },
    command = vi.fn(() => true),
    s = freshSeaOfInk();
  applySeaOfInkEvent(s, { type: 'start', variant: 'workshop-first', revision: 0 });
  const props = {
    moment: { id: 'seaOfInkNadia', map: 'seaOfInkDeparture' },
    state: s,
    opening: { profile: 'beginner' },
    demo: true,
    audio,
    command,
    onClose: vi.fn(),
  };
  const view = render(<SeaOfInkMoment {...props} />);
  fireEvent.click(screen.getByText('Hear Nadia'));
  expect(command).not.toHaveBeenCalled();
  view.rerender(<SeaOfInkMoment {...props} state={{ ...s, revision: s.revision + 1 }} />);
  await act(async () => resolve());
  expect(command).not.toHaveBeenCalled();
  fireEvent.click(screen.getByText('Hear Nadia'));
  view.unmount();
  await act(async () => resolve());
  expect(command).not.toHaveBeenCalled();
  expect(audio.stop).toHaveBeenCalled();
});
it('shows two heard-reading choices and two discovery interpretations rather than auto-selecting the answer', () => {
  cleanup();
  const s = seaOfInkDemoPreset('complete');
  s.readingModels = ['draft:siDraftReading', 'draft:siReadingWrong'];
  render(
    <SeaOfInkMoment
      moment={{ id: 'seaOfInk-draft-reading', map: 'seaOfInkDeparture' }}
      state={s}
      demo
      opening={{ profile: 'beginner' }}
      audio={{ play: vi.fn() }}
      command={vi.fn()}
    />
  );
  expect(screen.getByText('Keep heard account 1')).toBeTruthy();
  expect(screen.getByText('Keep heard account 2')).toBeTruthy();
  cleanup();
  s.readings = ['draft', 'proof', 'drying', 'edition'];
  s.returns = [
    'seaOfInkNadia',
    'seaOfInkMazin',
    'seaOfInkLina',
    'seaOfInkSalim',
    'seaOfInkHuda',
    'seaOfInkRana',
  ];
  s.discoveryModels = ['siDiscovery', 'siDiscoveryWrong'];
  render(
    <SeaOfInkMoment
      moment={{ id: 'seaOfInk-version-mark', map: 'seaOfInkArrival' }}
      state={s}
      demo
      opening={{ profile: 'beginner' }}
      audio={{ play: vi.fn() }}
      command={vi.fn()}
    />
  );
  expect(screen.getByText('Use heard explanation 2')).toBeTruthy();
  cleanup();
});
it('keeps unregistered normal connection closed, with no word/model/command effect', () => {
  const command = vi.fn(),
    audio = { play: vi.fn() };
  render(
    <SeaOfInkConnectedMoment
      moment={{ id: 'seaOfInkNadia', map: 'seaOfInkDeparture' }}
      snapshot={{ opening: { map: 'seaOfInkDeparture' }, oasisJourney: {} }}
      audio={audio}
      command={command}
    />
  );
  expect(screen.getByText(/genuinely completed eight-page/)).toBeTruthy();
  expect(command).not.toHaveBeenCalled();
  expect(audio.play).not.toHaveBeenCalled();
});
