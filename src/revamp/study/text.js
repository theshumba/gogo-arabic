export function hash(text) {
  let h = 2166136261;
  for (let i = 0; i < text.length; i++) h = Math.imul(h ^ text.charCodeAt(i), 16777619);
  return h >>> 0;
}
export function mix(arr, seed) {
  const a = [...arr];
  let h = hash(String(seed)) || 1;
  for (let i = a.length - 1; i > 0; i--) {
    h ^= h << 13;
    h ^= h >>> 17;
    h ^= h << 5;
    const j = (h >>> 0) % (i + 1);
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
export function canonical(text, vowels = true) {
  const s = text
    .normalize('NFKC')
    .replace(/[\u200b-\u200f\u0640\u061c]/gu, '')
    .replace(/[^\p{Letter}\p{Number}\p{Mark}\s]/gu, ' ')
    .trim()
    .replace(/\s+/gu, ' ');
  return vowels ? s : s.replace(/[\u064b-\u0652\u0670]/gu, '');
}
export function compareWritten(answer, model) {
  if (!canonical(answer)) return 'empty';
  if (canonical(answer) === canonical(model)) return 'exact';
  if (canonical(answer, false) === canonical(model, false)) return 'letters';
  return 'different';
}
