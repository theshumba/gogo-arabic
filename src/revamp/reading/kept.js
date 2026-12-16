import { books, unlocked } from './bindings.js';
import { loadLog } from './storage.js';
const places = new Map(
  books.filter((b) => b.place && b.object).map((b) => [b.place + '|' + b.object, b])
);
// Inspecting the original object still teaches its word first. A choice in
// the reading room adds a memory only if this save has actually made it.
export function memoryAt(place, name, facts, storage) {
  const book = places.get(place + '|' + name);
  if (!book || !unlocked(book, facts)) return null;
  const f = loadLog(storage).files[book.id];
  if (f?.chosen == null) return null;
  return { en: book.options[f.chosen][2], book: book.id };
}
