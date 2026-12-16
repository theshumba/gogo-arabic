// One seat per visit. Record only the side and how the reply was made.
// Never include a learner's words, draft notes, recordings or keystrokes.
export const conversationsKey = 'gogo-revamp:conversations-v1';
const valid =
  /^(DEB-(00[1-9]|0[1-9]\d|100)|TEA-(0[1-9]|[1-3]\d|4[0-8])|MED-(0[1-9]|[12]\d|3[0-6])|TAL-(OAS|LIB|MKT|FRM|CMP|MTN|CST|PAL)-[1-8])$/;
export const validTopic = (id) => typeof id === 'string' && id.length <= 9 && valid.test(id);
const object = (o) => o && typeof o === 'object' && !Array.isArray(o);
const token = (n) => Number.isInteger(n) && n >= 0 && n < 8;
const path = (p) =>
  Array.isArray(p) && (p.length === 1 || p.length === 2) && Array.from(p).every(token);
export function isConversations(raw) {
  if (
    !object(raw) ||
    !Object.hasOwn(raw, 'seats') ||
    !Object.hasOwn(raw, 'last') ||
    Object.keys(raw).length !== 2 ||
    !object(raw.seats)
  )
    return false;
  if (raw.last !== null && (!validTopic(raw.last) || !Object.hasOwn(raw.seats, raw.last)))
    return false;
  const keys = Object.keys(raw.seats);
  return keys.length <= 248 && keys.every((k) => validTopic(k) && path(raw.seats[k]));
}
export function cleanConversations(raw) {
  const seats = {};
  if (object(raw?.seats))
    for (const [id, p] of Object.entries(raw.seats))
      if (validTopic(id) && path(p)) seats[id] = p.slice();
  return { last: validTopic(raw?.last) && Object.hasOwn(seats, raw.last) ? raw.last : null, seats };
}
export function readConversations(store) {
  try {
    return cleanConversations(
      JSON.parse((store ?? globalThis.localStorage).getItem(conversationsKey))
    );
  } catch {
    return cleanConversations(null);
  }
}
export function recordSeat(book, id, mark, store) {
  if (!isConversations(book) || !validTopic(id) || !token(mark)) return null;
  const before = book.seats[id] || [];
  if (before.length === 2) return null;
  try {
    const storage = store ?? globalThis.localStorage;
    const existing = storage.getItem(conversationsKey);
    const now = existing === null ? cleanConversations(null) : JSON.parse(existing);
    if (!isConversations(now) || JSON.stringify(now.seats[id] || []) !== JSON.stringify(before))
      return null;
    const next = { last: id, seats: { ...now.seats, [id]: [...before, mark] } };
    storage.setItem(conversationsKey, JSON.stringify(next));
    return next;
  } catch {
    return null;
  }
}
