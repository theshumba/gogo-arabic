import { expect, it } from 'vitest';
import { catalogue, works } from './cases.js';
import { tokens } from './forms.js';
import { requests, readerQuestion } from './returnNotes.js';
import { eveningSlips, bundles } from './memorySlips.js';
import { proofs, wordInventory, roleName } from './proofs.js';
import { openTo, plainCopy, restore } from './studio.js';

it('keeps the entire guided story for the circle within twenty forms, including inflections', () => {
  const book = catalogue.get('PRO-08');
  const all = new Set(
    book.finalPages.flatMap((no) =>
      book.pages[no - 1].parts.flatMap((pair) => pair.flatMap((row) => tokens(row.ar)))
    )
  );
  expect(all.size).toBeLessThanOrEqual(20);
  const count = wordInventory(
    book,
    book.pages.map(() => [0, 1])
  );
  expect(count.size).toBeLessThanOrEqual(all.size);
  expect(count.get('أَيْنَ')).toBeGreaterThan(1);
  expect(roleName(book, 18, 0)).toBe('The visitor');
  expect(roleName(book, 8, 0)).toBe('The host');
  expect(roleName(book, 17, 1)).toBe('The host');
});

it('accepts only the writer’s own new opening, middle and closing slips, keeping the draft out of the booklet', () => {
  for (const book of works.filter((w) => w.form === 'project' && w.id !== 'PRO-01')) {
    const middle = book.finalPages.find((no) => no > 1 && no < 17) - 1;
    for (let n = 0; n < 16; n++) {
      const bound = book.pages.map(() => [0, 0]);
      [
        [6, 0],
        [17, 0],
        [middle, 0],
        [16, 1],
      ].forEach(([j, k], bit) => {
        bound[j][k] = (n >> bit) & 1;
      });
      const c = proofs(book, book.pages[18], bound, 18).cut;
      expect(new Set(c.rows.map((row) => row.ar)).size).toBe(4);
      const copy = plainCopy(
        restore({ v: 1, mode: 'read', work: book.id, cursor: 19, files: { [book.id]: { bound } } }),
        {},
        true
      );
      const lines = c.order.map((i) => c.rows[i].ar);
      expect(copy.startsWith(book.title + '\n\n' + lines[0])).toBe(true);
      expect(copy).toContain(lines[1]);
      expect(copy.trim().endsWith(lines[2])).toBe(true);
      expect(copy).not.toContain(c.sample[3].text.ar);
    }
  }
});

it('returns a different question when the writer changes their closing decision, with evidence from the bound pages only', () => {
  const projects = works.filter((w) => w.form === 'project');
  expect(projects.length).toBe(12);
  expect(Object.keys(requests)).toHaveLength(projects.length);
  for (const w of projects) {
    const { from, options } = requests[w.id];
    const bound = w.pages.map(() => [0, 0]);
    expect(readerQuestion(w, bound.slice(0, -1))).toBeNull();
    const first = readerQuestion(w, bound);
    bound[from[0]][from[1]] = 1;
    const second = readerQuestion(w, bound);
    expect(first.question.ar).not.toBe(second.question.ar);
    expect(first.answer).not.toBe(second.answer);
    for (const [page] of [from, ...options]) expect(w.finalPages).toContain(page + 1);
    for (const [page, k] of options) {
      bound[page][k] = 1;
      const live = readerQuestion(w, bound);
      expect(live.choices).toContain(w.pages[page].parts[k][1]);
      expect(live.choices).not.toContain(w.pages[page].parts[k][0]);
    }
  }
});
it('leaves all eight memory bundles closed until the binding and the conversation at home', () => {
  const w = catalogue.get('PRO-12');
  for (const boundManuscript of [true, false])
    for (const heardMumRoad of [true, false]) {
      expect(openTo(w, { facts: { errand: true, boundManuscript, heardMumRoad } })).toBe(
        boundManuscript && heardMumRoad
      );
    }
  expect(eveningSlips).toHaveLength(48);
  expect(new Set(eveningSlips.map((r) => r.ar)).size).toBe(48);
  expect(Object.values(bundles).flatMap((b) => b.rows)).toEqual(eveningSlips);
  for (const b of Object.values(bundles)) expect(b.rows).toHaveLength(6);
  const copy = w.finalPages.map((n) => w.pages[n - 1]);
  expect(copy.filter((p) => p.cut?.memory)).toHaveLength(8);
  expect(copy).not.toContain(w.pages[6]);
  expect(copy).not.toContain(w.pages[12]);
});
it('keeps the new commissions within the reached parts of the story', () => {
  for (const book of works.filter((w) => w.form === 'project' && w.requires)) {
    expect(openTo(book, { facts: { errand: true } })).toBe(false);
    expect(openTo(book, { facts: { errand: true, boundManuscript: true } })).toBe(true);
  }
});
