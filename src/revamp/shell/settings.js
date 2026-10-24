import { useSyncExternalStore } from 'react';

// Settings that really change the game, kept on this device under one key. Sound on or off
// stays where SoundScape already keeps it (gogo-revamp:sound-off).
export const SETTINGS_KEY = 'gogo-revamp:settings';

// Text speed from docs/FEEL-GAPS.md: Platinum offers 8, 4 or 1 frames per letter. Arabic always
// appears word by word, never letter by letter; the fast setting keeps the measured 8 frames per word.
export const TEXT_SPEEDS = {
  slow: { label: 'Slow', letterFrames: 8, wordFrames: 24 },
  middle: { label: 'Middle', letterFrames: 4, wordFrames: 16 },
  fast: { label: 'Fast', letterFrames: 1, wordFrames: 8 },
};
export const TEXT_SPEED_ORDER = ['slow', 'middle', 'fast'];

const systemReducedMotion = () => {
  try { return typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches; } catch { return false; }
};

export function defaultSettings() {
  return { textSpeed: 'fast', calmTrials: true, largeText: false, reducedMotion: systemReducedMotion() };
}

// Anything unknown or of the wrong type falls back to the default, so a damaged save never breaks the game.
export function cleanSettings(raw) {
  const base = defaultSettings();
  const value = raw && typeof raw === 'object' ? raw : {};
  return {
    textSpeed: TEXT_SPEEDS[value.textSpeed] ? value.textSpeed : base.textSpeed,
    calmTrials: typeof value.calmTrials === 'boolean' ? value.calmTrials : base.calmTrials,
    largeText: typeof value.largeText === 'boolean' ? value.largeText : base.largeText,
    reducedMotion: typeof value.reducedMotion === 'boolean' ? value.reducedMotion : base.reducedMotion,
  };
}

export function readSettings(storage = globalThis.localStorage) {
  try { return cleanSettings(JSON.parse(storage?.getItem(SETTINGS_KEY) || 'null')); } catch { return defaultSettings(); }
}

let current = null;
const listeners = new Set();

export function getSettings() {
  if (!current) current = readSettings();
  return current;
}

export function writeSettings(change, storage = globalThis.localStorage) {
  current = cleanSettings({ ...getSettings(), ...change });
  try { storage?.setItem(SETTINGS_KEY, JSON.stringify(current)); } catch { /* not remembered this time */ }
  listeners.forEach((fn) => fn());
  return current;
}

// Tests and a new device start from what is stored.
export function reloadSettings(storage = globalThis.localStorage) {
  current = readSettings(storage);
  listeners.forEach((fn) => fn());
  return current;
}

const subscribe = (fn) => { listeners.add(fn); return () => listeners.delete(fn); };
export const useSettings = () => useSyncExternalStore(subscribe, getSettings, getSettings);

export const textTiming = (settings = getSettings()) => {
  const speed = TEXT_SPEEDS[settings.textSpeed] || TEXT_SPEEDS.fast;
  return { letterMs: (1000 * speed.letterFrames) / 60, wordMs: (1000 * speed.wordFrames) / 60 };
};

// A trial question (options 'go', 'calm', 'later'): with calm trials on, the way without a timer
// comes first and "Yes" says plainly that it has a timer. Nothing else is reordered.
export function trialOptions(options, calmFirst) {
  if (!calmFirst || !Array.isArray(options)) return options;
  const go = options.find((o) => o.key === 'go');
  const calm = options.find((o) => o.key === 'calm');
  if (!go || !calm) return options;
  const rest = options.filter((o) => o !== go && o !== calm);
  return [calm, { ...go, label: 'Yes, with a timer' }, ...rest];
}
