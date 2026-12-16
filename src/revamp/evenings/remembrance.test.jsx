import { afterEach, describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent, cleanup } from '@testing-library/react';
import { books } from './catalogue.js';
import { neighbours } from './tales/neighbours.js';
import { blank, fresh, loadLog, logKey, isEvenings } from './log.js';
import Evenings from './Evenings.jsx';

vi.mock('./art/return.js', () => ({ composition: () => ({ seats: [] }), scene: () => null }));
vi.mock('./art/court.js', () => ({ composition: () => ({ seats: [] }), scene: () => null }));
vi.mock('./art/harbour.js', () => ({ composition: () => ({ seats: [] }), scene: () => null }));
vi.mock('./art/peaks.js', () => ({ composition: () => ({ seats: [] }), scene: () => null }));
vi.mock('./art/canvas.js', () => ({ composition: () => ({ seats: [] }), scene: () => null }));
vi.mock('./art/green.js', () => ({ composition: () => ({ seats: [] }), scene: () => null }));
vi.mock('./art/yard.js', () => ({ composition: () => ({ seats: [] }), scene: () => null }));
vi.mock('./art/gallery.js', () => ({ composition: () => ({ seats: [] }), scene: () => null }));
vi.mock('./art/twilight.js', () => ({
  composition: () => ({ seats: [] }),
  scene: () => null,
  paint: () => null,
  castArt: async () => null,
}));
afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});
function fixture(rows) {
  const log = blank();
  for (const [n, ending] of rows) {
    const id = books[n - 1].id;
    log.files[id] = { ...fresh(), page: 8, turn: 6, ending };
    log.current = id;
  }
  const store = new Map([[logKey, JSON.stringify(log)]]);
  vi.stubGlobal('localStorage', {
    getItem: (key) => store.get(key) ?? null,
    setItem: (key, value) => store.set(key, value),
  });
}
describe('a return to a story', () => {
  it('preserves a listener’s choice in both directions after the other half is told', () => {
    fixture([
      [1, 1],
      [13, 0],
    ]);
    const id = books[0].id;
    render(<Evenings entry={id} onClose={() => {}} />);
    const first = screen.getByRole('button', { name: 'Stories' }),
      last = screen.getByRole('button', { name: /Revisit/ });
    last.focus();
    fireEvent.keyDown(last, { key: 'Tab', code: 'Tab' });
    expect(document.activeElement).toBe(first);
    fireEvent.keyDown(first, { key: 'Tab', code: 'Tab', shiftKey: true });
    expect(document.activeElement).toBe(last);
    const a = neighbours[id],
      b = neighbours[a.sibling];
    expect(screen.getByText(a.news[0].ar)).toBeTruthy();
    expect(screen.queryByText(a.news[0].en)).toBeNull();
    fireEvent.click(screen.getByRole('button', { name: 'Meaning' }));
    expect(screen.getByText(a.news[0].en)).toBeTruthy();
    fireEvent.click(screen.getByRole('button', { name: /Revisit/ }));
    expect(screen.getByText(b.news[1].ar)).toBeTruthy();
    expect(loadLog().current).toBe(a.sibling);
  });
  it('leaves the second story in its location and accepts a first street entry exactly once', () => {
    fixture([[5, 0]]);
    const first = render(<Evenings entry={books[4].id} onClose={() => {}} />);
    expect(screen.getByText(/Find the thread inside/)).toBeTruthy();
    expect(screen.queryByRole('button', { name: /Next door/ })).toBeNull();
    first.unmount();
    const entry = books[17].id;
    const second = render(<Evenings entry={entry} onClose={() => {}} />);
    expect(loadLog().files[entry]).toEqual(fresh());
    fireEvent.click(screen.getByRole('button', { name: 'Next line' }));
    second.unmount();
    render(<Evenings entry={entry} onClose={() => {}} />);
    expect(loadLog().files[entry].page).toBe(1);
    expect(screen.getByText('Hassan · 2 of 8')).toBeTruthy();
  });
});
describe('the Library at dawn', () => {
  it('earns the Library, remembers the last citation and keeps the Oasis invitation available', () => {
    fixture([]);
    const id = 'EVE-LIB-15',
      book = books.find((b) => b.id === id);
    const renderAt = (placeId) =>
      render(
        <Evenings
          placeId={placeId}
          opening={{ facts: { errand: true } }}
          entry={id}
          onClose={() => {}}
        />
      );
    const locked = renderAt('bedroom');
    expect(screen.queryByText(book.title)).toBeNull();
    locked.unmount();
    let v = renderAt('library-welcome');
    const hit = (name) => fireEvent.click(screen.getByRole('button', { name }));
    for (let i = 0; i < 7; i++) hit('Next line');
    hit('Open your notebook');
    for (const turn of book.turns) {
      hit('Type instead');
      const input = screen.getByRole('textbox');
      fireEvent.change(input, { target: { value: turn.ar } });
      hit('Keep this line');
    }
    const wrong = book.proof.options.find((i) => i !== book.proof.page);
    hit(new RegExp('Line ' + (wrong + 1)));
    expect(screen.getByRole('status')).toBeTruthy();
    expect(loadLog().files[id].proven).toBeUndefined();
    hit('Key words');
    hit(new RegExp('Line ' + (book.proof.page + 1)));
    expect(loadLog().files[id].proven).toBe(true);
    v.unmount();
    v = renderAt('bedroom');
    expect(screen.getByText(/One last entry/)).toBeTruthy();
    hit(book.endings[1].ar);
    expect(loadLog().files[id].ending).toBe(1);
    hit('Another evening');
    hit('Choose a story');
    hit(/^Oasis · 0\/24/);
    expect(screen.getByRole('button', { name: 'Sit with Jaddah' })).toBeTruthy();
    v.unmount();
  });
});
describe('a Marketplace witness', () => {
  it('allows a report to be reconsidered, holds onto the right one and reopens the old shelf', () => {
    fixture([]);
    const id = 'EVE-MKT-19',
      book = books.find((b) => b.id === id);
    const old = loadLog();
    old.files[id] = { ...fresh(), page: 8, turn: 6 };
    localStorage.setItem(logKey, JSON.stringify(old));
    const hit = (name) => fireEvent.click(screen.getByRole('button', { name }));
    render(<Evenings entry={id} placeId="evening-square" onClose={() => {}} />);
    expect(document.querySelector('.ev-request').textContent).toBe(book.proof.note.question);
    hit(new RegExp('Report ' + (book.proof.options.indexOf(1) + 1)));
    const correct = book.proof.options.indexOf(book.proof.right) + 1;
    {
      expect(screen.getByRole('status')).toBeTruthy();
      hit('Read the source');
      expect(screen.getByText(book.pages[book.proof.page].ar)).toBeTruthy();
      hit(new RegExp('Report ' + correct));
    }
    expect(loadLog().files[id].proven).toBe(true);
    hit(book.endings[0].ar);
    hit('Your retelling');
    expect(screen.getByText(book.proof.note.claims[0].ar)).toBeTruthy();
    expect(loadLog().files[id].ending).toBe(0);
    hit('Another evening');
    hit('Choose a story');
    hit(/^Oasis ·/);
    expect(screen.getByRole('button', { name: 'Sit with Jaddah' })).toBeTruthy();
  });
});
describe('A field notebook', () => {
  it('keeps a partly ordered sequence on return and accepts ten words after a one-word heading', () => {
    fixture([]);
    const id = 'EVE-FRM-13',
      book = books.find((b) => b.id === id);
    const old = loadLog();
    old.files[id] = { ...fresh(), page: 8, turn: 6 };
    localStorage.setItem(logKey, JSON.stringify(old));
    const hit = (name) => fireEvent.click(screen.getByRole('button', { name }));
    const card = (n) =>
      fireEvent.click(document.querySelectorAll('.ev-cards button')[book.proof.options.indexOf(n)]);
    const show = () => render(<Evenings entry={id} placeId="farm-square" onClose={() => {}} />);
    const v = show();
    hit(book.words[2].ar);
    expect(screen.getByRole('status').textContent).toContain('hat');
    hit(book.words[1].ar);
    expect(screen.getByText('قَشٌّ')).toBeTruthy();
    card(0);
    card(2);
    v.unmount();
    show();
    expect(loadLog().files[id].slate).toBe('02');
    card(1);
    hit('Check the order');
    expect(loadLog().files[id].slate).toBe('0');
    expect(screen.getByRole('status').textContent).toContain('Where did it fall?');
    card(1);
    card(2);
    expect(screen.getByText(/10 of 10 words/)).toBeTruthy();
    hit('Check the order');
    expect(loadLog().files[id].proven).toBe(true);
    expect(loadLog().files[id].slate).toBe('');
    hit(book.endings[1].ar);
    hit('Your retelling');
    expect(screen.getByText(book.proof.note.sequence.map((x) => x.ar).join(' '))).toBeTruthy();
    expect(loadLog().files[id].ending).toBe(1);
  });
});

describe('By the fire', () => {
  it('reopens at the second account and remembers all three as well as the private answer', () => {
    fixture([]);
    const id = 'EVE-CMP-20',
      book = books.find((b) => b.id === id),
      { note, right } = book.proof;
    const old = loadLog();
    old.files[id] = { ...fresh(), page: 8, turn: 6 };
    localStorage.setItem(logKey, JSON.stringify(old));
    const show = () => render(<Evenings entry={id} placeId="camp-arrival" onClose={() => {}} />);
    const hit = (name) => fireEvent.click(screen.getByRole('button', { name }));
    const pick = (i) => hit(note.voices[i].role);
    const view = show();
    expect(document.querySelector('.ev-room').textContent).not.toContain('Rania');
    expect(document.querySelector('.ev-before [lang=ar]').textContent).toBe(
      note.voices[right[0]].ar
    );
    pick(right[1]);
    expect(screen.getByRole('status').textContent).toContain(note.voices[right[0]].hint);
    hit('Read the source');
    expect(screen.getByText(book.pages[note.voices[right[0]].page].ar)).toBeTruthy();
    pick(right[0]);
    view.unmount();
    show();
    expect(loadLog().files[id].slate).toBe('0');
    expect(document.querySelector('.ev-before [lang=ar]').textContent).toBe(
      note.voices[right[1]].ar
    );
    pick(right[1]);
    pick(right[2]);
    expect(loadLog().files[id].proven).toBe(true);
    hit(book.endings[1].ar);
    hit('Your retelling');
    for (const v of note.voices)
      expect(document.querySelector('.ev-before').textContent).toContain(v.ar);
    expect(loadLog().files[id].ending).toBe(1);
  });
});
describe('Seven terraces', () => {
  it('carries the last accurate paraphrase forward across a pause and explains a changed message', () => {
    fixture([]);
    const id = 'EVE-MTN-20',
      book = books.find((b) => b.id === id),
      { note, quote } = book.proof;
    const old = loadLog();
    old.files[id] = { ...fresh(), page: 8, turn: 6 };
    localStorage.setItem(logKey, JSON.stringify(old));
    const show = () => render(<Evenings entry={id} placeId="rest-house" onClose={() => {}} />);
    const hit = (name) => fireEvent.click(screen.getByRole('button', { name }));
    const call = () => document.querySelector('.ev-before [lang=ar]').textContent;
    const [one, two, three] = note.path;
    const view = show();
    expect(call()).toBe(quote);
    hit(one.choices[1 - one.right].ar);
    expect(screen.getByRole('status').textContent).toContain(one.hint);
    hit(one.ar);
    expect(call()).toBe(one.ar);
    view.unmount();
    show();
    expect(call()).toBe(one.ar);
    hit(two.ar);
    expect(loadLog().files[id].slate).toBe('01');
    hit(three.ar);
    expect(loadLog().files[id].proven).toBe(true);
    hit(book.endings[0].ar);
    hit('Your retelling');
    for (const v of note.path)
      expect(document.querySelector('.ev-before').textContent).toContain(v.ar);
  });
});
describe('Quay register', () => {
  const hit = (name) => fireEvent.click(screen.getByRole('button', { name }));
  function prepare(id, part) {
    fixture([]);
    const old = loadLog();
    old.files[id] = { ...fresh(), ...part };
    localStorage.setItem(logKey, JSON.stringify(old));
    return (facts = {}) =>
      render(<Evenings opening={{ facts }} entry={id} placeId="harbour-quay" onClose={() => {}} />);
  }
  it('holds the last page until the Palace and remembers Shakir on a later visit', () => {
    const id = 'EVE-CST-09',
      show = prepare(id, { page: 7 });
    const view = show();
    expect(screen.queryByText('Retell to Shakir')).toBeNull();
    hit('Keep for Shakir at the Palace');
    expect(loadLog().files[id].page).toBe(7);
    view.unmount();
    const palace = show({ coastalMasterPassed: true });
    expect(screen.getByText('Retell to Salwa')).toBeTruthy();
    hit('Retell to Shakir');
    expect(loadLog().files[id].audience).toBe('Shakir');
    palace.unmount();
    const saved = loadLog();
    saved.files[id] = { ...saved.files[id], turn: 6, proven: true };
    expect(isEvenings(saved)).toBe(true);
    localStorage.setItem(logKey, JSON.stringify(saved));
    show();
    hit('أَيْنَ أَرْسُمُ الْبَيْتَ ذَا الْكُمَّيْنِ؟');
    expect(screen.getByRole('status').textContent).toContain('Palace register');
    expect(loadLog().files[id].ending).toBe(0);
    saved.files['EVE-CST-01'] = saved.files[id];
    expect(isEvenings(saved)).toBe(false);
  });
  it.each([
    [0, 'Lubaba'],
    [1, 'Hani'],
  ])(
    'keeps the rehearsal private, files slips across a pause and sends ending %i to %s',
    (which, who) => {
      const id = 'EVE-CST-22',
        show = prepare(id, { page: 8, turn: 6 }),
        book = books.find((b) => b.id === id),
        { note, right } = book.proof;
      const choose = (i) => hit(note.trays[i].ar);
      const view = show();
      expect(document.querySelector('.ev-before [lang=ar]').textContent).toBe(note.manifest[0].ar);
      choose((right[0] + 1) % 3);
      expect(screen.getByRole('status').textContent).toContain(note.manifest[0].hint);
      right.slice(0, 3).forEach(choose);
      expect(loadLog().files[id].slate).toBe('012');
      view.unmount();
      show();
      expect(document.querySelector('.ev-before [lang=ar]').textContent).toBe(note.manifest[3].ar);
      choose(right[3]);
      expect(loadLog().files[id].proven).toBe(true);
      hit(book.endings[which].ar);
      expect(screen.getByText(who)).toBeTruthy();
      hit('Your retelling');
      for (const slip of note.manifest)
        expect(document.querySelector('.ev-before').textContent).toContain(slip.ar);
      expect(loadLog().files[id].ending).toBe(which);
    }
  );
});
describe('Above the line', () => {
  it('finds and replaces each slip, restores even between those two actions, and only shares the approved part of Afaf’s account', () => {
    fixture([]);
    const id = 'EVE-PAL-19',
      book = books.find((b) => b.id === id),
      { note } = book.proof;
    const old = loadLog();
    old.files[id] = { ...fresh(), page: 8, turn: 6 };
    localStorage.setItem(logKey, JSON.stringify(old));
    const show = () =>
      render(<Evenings entry={id} placeId="consultation-court" onClose={() => {}} />);
    const hit = (name) => fireEvent.click(screen.getByRole('button', { name }));
    let view = show();
    for (const [i, line] of note.edits.entries()) {
      expect(document.querySelector('.ev-before [lang=ar]').textContent).toBe(line.draft.ar);
      hit(line.original[(line.part + 1) % 3]);
      expect(screen.getByRole('status').textContent).toContain(line.hint);
      hit('Read the source');
      expect(screen.getByText(book.pages[line.page].ar)).toBeTruthy();
      hit(line.original[line.part]);
      view.unmount();
      view = show();
      expect(loadLog().files[id].slate).toBe('01234'.slice(0, i * 2 + 1));
      expect(document.querySelector('.ev-before mark').textContent).toBe(line.original[line.part]);
      hit(line.choices[(line.right + 1) % 3].ar);
      expect(screen.getByRole('status').textContent).toContain(line.hint);
      hit(line.choices[line.right].ar);
    }
    expect(loadLog().files[id].proven).toBe(true);
    hit(book.endings[0].ar);
    hit('Your retelling');
    const noteText = document.querySelector('.ev-before').textContent;
    for (const line of note.edits) expect(noteText).toContain(line.ar);
    expect(noteText).not.toContain('سِتَّ مَرَّاتٍ');
    expect(document.querySelectorAll('.ev-before del')).toHaveLength(3);
    expect(loadLog().files[id].ending).toBe(0);
  });
});

describe('Home after the manuscript', () => {
  const hit = (name) => fireEvent.click(screen.getByRole('button', { name }));
  it('keeps the return off the early shelf and honours a separately restored discovery', () => {
    fixture([]);
    const id = 'EVE-HOM-17';
    const show = () => render(<Evenings entry={id} placeId="bedroom" onClose={() => {}} />);
    const early = show();
    hit('Choose a story');
    expect(screen.queryByText('The mouse')).toBeNull();
    expect(loadLog().files[id]).toBeUndefined();
    early.unmount();
    const log = loadLog();
    log.files[id] = { ...fresh(), page: 4 };
    localStorage.setItem(logKey, JSON.stringify(log));
    show();
    expect(screen.getByText('The mouse')).toBeTruthy();
    expect(screen.getByText('Mum · 5 of 8')).toBeTruthy();
  });
  it.each(['EVE-HOM-20', 'EVE-HOM-24'])(
    'leaves %s in the notebook after an interruption and implication choices',
    (id) => {
      fixture([]);
      const book = books.find((b) => b.id === id);
      const log = loadLog();
      log.files[id] = { ...fresh(), page: 8, turn: 6 };
      localStorage.setItem(logKey, JSON.stringify(log));
      const show = () =>
        render(
          <Evenings
            entry={id}
            placeId="downstairs"
            opening={{ facts: { heardMumRoad: true } }}
            onClose={() => {}}
          />
        );
      let view = show();
      for (const [i, step] of book.proof.note.path.entries()) {
        expect(document.querySelector('.ev-before [lang=ar]').textContent).toEqual(
          book.pages[step.page].ar
        );
        hit(step.choices[1 - step.right].ar);
        expect(screen.getByRole('status').textContent).toContain(step.hint);
        hit('Read the source');
        expect(screen.getByText(book.pages[step.page === 7 ? 6 : step.page + 1].ar)).toBeTruthy();
        hit(step.ar);
        if (i === 0) {
          view.unmount();
          view = show();
          expect(loadLog().files[id].slate).toEqual('0');
        }
      }
      expect(screen.getByText(/One last entry/)).toBeTruthy();
      hit(book.endings[1].ar);
      hit('Your retelling');
      for (const line of book.proof.note.path)
        expect(document.querySelector('.ev-before').textContent).toContain(line.ar);
      expect(loadLog().files[id].ending).toBe(1);
    }
  );
});
