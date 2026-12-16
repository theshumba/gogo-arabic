import { it, expect, afterEach, vi } from 'vitest';
import { render, screen, fireEvent, cleanup, act } from '@testing-library/react';
import { WORDS } from '../../../data/opening/learning.js';
import Reserve from '../Reserve.jsx';
import { writeSettings, reloadSettings } from '../../shell/settings.js';
import { loadField } from '../field.js';
import { onMat, resumed, record, target } from './league.js';
import { sign } from './journey.js';
const press = (name) => fireEvent.click(screen.getByRole('button', { name }));
const read = () => resumed(loadField());
const key = (code) => fireEvent.keyDown(window, { code });
async function mount() {
  let app;
  await act(async () => {
    app = render(<Reserve entry="league" onClose={() => {}} />);
  });
  return app;
}
function setup() {
  const map = new Map([['gogo-revamp:sound-off', '1']]);
  vi.stubGlobal('localStorage', {
    getItem: (k) => map.get(k) ?? null,
    setItem: (k, v) => map.set(k, v),
  });
  vi.stubGlobal(
    'Image',
    class {
      async decode() {
        throw Error('Pictures disabled');
      }
    }
  );
  writeSettings({ reducedMotion: true });
}
afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
  reloadSettings();
});
it('finishes a job in the panel, reviews its record and follows fresh compass clues without pictures or audio', async () => {
  setup();
  const app = await mount();
  press('Walk with Moss');
  key('KeyZ');
  expect(onMat(read())).toBe(true);
  const stamp = () => {
    let r = read(),
      word = sign(r.id, target(r));
    press(new RegExp(WORDS[word].ar));
  };
  stamp();
  app.unmount();
  await mount();
  press('Pause walk');
  press('Resume walk');
  for (let i = 0; i < 20 && read(); i++) {
    const r = read();
    if (onMat(r)) stamp();
    else if (!r.energy) key('KeyR');
    else press('Walk to ' + (target(r) + 1));
  }
  expect(record(loadField(), 0, 0)?.plays).toBe(1);
  press('Atlas');
  expect(screen.getByLabelText('Album route')).toBeTruthy();
  press('Back to jobs');
  press('Frog watch');
  press('Start wildlife watch');
  for (let n = 0; n < 100 && read(); n++) {
    const r = read();
    if (onMat(r)) stamp();
    else key('KeyZ');
  }
  expect(record(loadField(), 0, 8)?.extra).toBe(true);
});
it('plays a camel handoff without treading on the crossing', async () => {
  setup();
  await mount();
  fireEvent.change(screen.getByLabelText('League place'), { target: { value: '6' } });
  fireEvent.change(screen.getByLabelText('League job'), { target: { value: '4' } });
  press('Walk with Pebble');
  for (let i = 0; i < 60 && read(); i++) {
    const r = read();
    expect(r.recall).toBeFalsy();
    if (onMat(r)) {
      if ((r.leg === 0 && !r.held) || (r.leg === 1 && r.held)) key('KeyF');
      else press(new RegExp(WORDS[sign(r.id, target(r))].ar));
    } else if (!r.energy && !r.held) key('KeyR');
    else key('KeyZ');
  }
  expect(record(loadField(), 6, 4)?.extra).toBe(true);
});
it('takes a cared-for paddock adult to a signal lesson, saves a route and earns a free rest', async () => {
  setup();
  const app = await mount();
  press('Paddock');
  for (const name of [
    'Bring feed',
    'Fill bathing pool',
    'Line nests',
    'Mend the fence',
    'Next care day',
    'Bring feed',
    'Fill bathing pool',
    'Line nests',
  ])
    press(name);
  fireEvent.click(screen.getByText(/Family tree and signal school/));
  press('Take Puddle to school');
  press('Learn 2');
  press('Guide');
  key('KeyZ');
  expect(loadField().reserve.circuit.school.route.length).toBe(1);
  app.unmount();
  await mount();
  press('Guide');
  for (let i = 0; i < 32 && !loadField().pastures[0].herd[0].signals?.[1]; i++) key('KeyZ');
  expect(loadField().pastures[0].herd[0].signals[1].best).toBe(7);
  press('Return to jobs');
  press('Walk with Puddle');
  key('ArrowUp');
  press('Rest here · +0');
  expect(read().rests).toBe(1);
});
it('restores an aquarium puzzle and lets a visitor label and frame a catch without changing its record', async () => {
  setup();
  const sample = {
    count: 1,
    best: 91,
    trophy: true,
    last: { tide: 'Rising', score: 90, weather: 'shams', rig: 1 },
  };
  localStorage.setItem(
    'gogo-revamp:field-guide-v1',
    JSON.stringify({ ...loadField(), guide: { 0: sample }, tank: [0] })
  );
  const app = await mount();
  press('Museum');
  press('Projection room');
  press('Focus this plate');
  press('Guide');
  key('KeyZ');
  app.unmount();
  await mount();
  press('Gallery');
  press('Guide');
  for (let n = 0; n < 35 && !screen.queryByText(/Caption the plate/); n++) key('KeyZ');
  press(new RegExp(WORDS.shams.ar));
  expect(loadField().guide[0]).toEqual(sample);
  expect(loadField().reserve.circuit.glass.shots[0][0][1]).toBe(1);
});
