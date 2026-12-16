// The shelf stays on this device when New Game starts. Each write commits in one transaction.
import { encode, decode, details } from './archive.js';
const shelves = ['one', 'two', 'three', 'before'];
function openShelf() {
  return new Promise((resolve, reject) => {
    const req = indexedDB.open('gogo-journey-shelf', 1);
    req.onupgradeneeded = () => req.result.createObjectStore('saves', { keyPath: 'slot' });
    req.onerror = () => reject(req.error);
    req.onsuccess = () => resolve(req.result);
  });
}
async function withShelf(mode, action) {
  const db = await openShelf();
  try {
    return await new Promise((resolve, reject) => {
      const t = db.transaction('saves', mode);
      const req = action(t.objectStore('saves'));
      t.oncomplete = () => resolve(req.result);
      t.onabort = t.onerror = () => reject(t.error || new Error('Journey shelf unavailable'));
    });
  } finally {
    db.close();
  }
}
export async function slots() {
  const rows = await withShelf('readonly', (s) => s.getAll());
  return shelves.map((slot) => ({ slot, card: rows.find((r) => r.slot === slot)?.card || null }));
}
export async function keep(slot, journey) {
  if (!shelves.includes(slot)) throw new Error('Unknown shelf');
  const content = await encode(journey);
  const card = details(journey);
  await withShelf('readwrite', (s) => s.put({ slot, content, card }));
  return card;
}
export async function take(slot) {
  const result = await withShelf('readonly', (s) => s.get(slot));
  return decode(result?.content);
}
