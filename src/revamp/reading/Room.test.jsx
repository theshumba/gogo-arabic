import { afterEach, beforeEach, expect, it, vi } from 'vitest';
import { render, screen, fireEvent, cleanup } from '@testing-library/react';
import { canonical } from '../study/text.js';
import { ladder } from './cases/ladder.js';
import Room from './Room.jsx';
import { record, loadLog, logKey, pageAt } from './log.js';
const opening = { facts: { errand: true } };
const click = (name) => fireEvent.click(screen.getByRole('button', { name }));
const line = (i) => ladder.letters[i];
const start = () => fireEvent.click(document.querySelector('[data-file="ladder"]'));
const read = () => {
  line(pageAt(loadLog(), ladder).f.turn).lines.forEach(() => click(/Open first note|Next note/));
};
const reply = (i) => fireEvent.click(document.querySelector('[data-pick="' + i + '"]'));
const send = () => click(/^Deliver message$/);
const type = (value) =>
  fireEvent.change(screen.getByRole('textbox', { name: 'Your message' }), { target: { value } });
beforeEach(() => {
  vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockReturnValue({ fillRect() {} });
  localStorage.removeItem(logKey);
  localStorage.setItem('gogo-revamp:sound-off', '1');
});
afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
  localStorage.removeItem(logKey);
  localStorage.removeItem('gogo-revamp:sound-off');
});
it('keeps a promised report, never the text, and reopens a hidden paper after a real decision', () => {
  const up = (entry) => render(<Room entry={entry} onClose={() => {}} opening={opening} />);
  let ui = up();
  start();
  read();
  reply(1);
  click('Show meanings');
  reply(0);
  expect(screen.queryByText('Try saying it privately')).toBeNull();
  click('Type');
  type('نَصٌّ خَاصٌّ');
  send();
  expect(localStorage.getItem(logKey)).not.toContain('نَصٌّ');
  ui.unmount();
  ui = up('ladder');
  expect(screen.queryByText('Write to Omar')).not.toBeNull();
  click('Word tray');
  const tray = () => Array.from(document.querySelectorAll('[data-chip]:not(:disabled)'));
  for (const w of canonical(line(0).report.ar).split(' ')) {
    const button = tray().find((b) => b.textContent === w);
    expect(button).toBeDefined();
    fireEvent.click(button);
  }
  send();
  click('Next message');
  for (let i = 1; i < ladder.find; i++) {
    read();
    reply(0);
    if (i === 1) click('Type');
    type(canonical(line(i).report.ar, false));
    send();
    click(i + 1 === ladder.find ? 'Finish the case' : 'Next message');
  }
  click(ladder.options[0][0]);
  expect(screen.getByText(ladder.options[0][1])).toBeTruthy();
  click('Unfold it');
  read();
  reply(0);
  type(line(7).report.ar);
  send();
  click('Finish the case');
  click('Read the account');
  expect(screen.queryByText(ladder.options[1][1])).toBeNull();
  click('Later');
  expect(screen.getByText(line(1).result)).toBeTruthy();
  const report = record(loadLog());
  expect(report).toMatchObject({
    arranged: 1,
    assisted: 1,
    readAlone: 7,
    written: 7,
    cases: 1,
    sent: 8,
  });
  ui.unmount();
  up('ladder');
  click('All papers');
  click('My record');
  expect(screen.getByText('8 messages delivered · 1 decision kept')).toBeTruthy();
}, 20000);

it('browses a stack of messages by street or Arabic subject without losing the spot on return', () => {
  render(
    <Room
      opening={{ facts: { errand: true, heardMumRoad: true, boundManuscript: true } }}
      onClose={() => {}}
    />
  );
  const title = (id) => document.querySelector('[data-file="' + id + '"]');
  const search = () => screen.getByRole('searchbox', { name: 'Find a case' });
  const enter = (text) => fireEvent.change(search(), { target: { value: text } });
  const district = () => screen.getByRole('combobox', { name: 'Choose a district' });
  fireEvent.change(district(), { target: { value: 'palace' } });
  expect(title('one-evening')).toBeTruthy();
  expect(title('ladder')).toBeNull();
  fireEvent.change(district(), { target: { value: 'oasis' } });
  click('Next cases');
  const next = document.querySelector('[data-file]').dataset.file;
  expect(next).not.toBe('ladder');
  fireEvent.click(title(next));
  click('All papers');
  expect(title(next)).toBeTruthy();
  expect(title('ladder')).toBeNull();
  click('Previous cases');
  expect(title('ladder')).toBeTruthy();
  enter('حمار ضال');
  expect(title('halter')).toBeTruthy();
  fireEvent.click(title('halter'));
  click(/Open first note/);
  click('All papers');
  expect(search().value).toBe('حمار ضال');
  click('Open');
  expect(title('halter').textContent).toBe('Carry on');
  enter("Khadija's table");
  expect(title('halter')).toBeNull();
  click('Show all');
  expect(district().value).toBe('all');
  expect(search().value).toBe('');
});
