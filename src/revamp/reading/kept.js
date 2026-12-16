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

// The grain jar starts Sami’s story while the original line of washing
// still opens Town. Its lasting detail belongs at the washing line.
const notices = new Map(books.map((b) => [b.place + '|' + (b.invitation || b.object), b]));
if (notices.size !== books.length || places.size !== books.length)
  throw Error('Two stories share a clue');
// Independent invitations only. An errand or a teacher's trial always comes
// first and the object still says its ordinary word, even in a fresh save.
export function caseAt(place, name, opening, storage) {
  const b = notices.get(place + '|' + name);
  if (!b || !opening || opening.trial?.status === 'active' || !unlocked(b, opening.facts)) return;
  const log = loadLog(storage);
  if (log.locked) return;
  const file = log.files[b.id];
  const verb = file?.chosen != null ? 'Read the account' : file ? 'Carry on with' : 'Investigate';
  return {
    id: 'reading',
    entry: b.id,
    label: file?.chosen != null ? verb : verb + ' · ' + b.title,
  };
}
