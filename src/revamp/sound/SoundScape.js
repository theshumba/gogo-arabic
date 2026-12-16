import { preferenceHere, underSpeech } from './mix.js';
import { stopWord } from '../shell/sound.js';
import { Howl, Howler } from 'howler';

// Sound effects and ambience only, never music (project rule). Files are built by
// scripts/revamp/build-sfx.sh from CC0 sources.
const ROOT = `${import.meta.env.BASE_URL}revamp/sfx/`;
const VARIANTS = { step: 5 };
const LEVELS = { step: 0.35, bump: 0.6, 'door-open': 0.6, 'door-close': 0.5, stairs: 0.6, 'book-open': 0.5, page: 0.45, 'word-added': 0.5, goat: 0.4 };
const LOOP_LEVELS = { fire: 0.55, water: 0.45, hens: 0.35, 'birds-day': 0.3, 'birds-dusk': 0.3, night: 0.3 };


// Outdoor background by time of day: birds by day, evening birds at dusk, insects at night.
export function outdoorAmbience(hour) {
  if (hour >= 6 && hour < 17) return 'birds-day';
  if (hour >= 17 && hour < 20) return 'birds-dusk';
  return 'night';
}

// How loud a sound is at the player: full at the source, fading to nothing at its radius.
export function falloff(player, source) {
  const d = Math.hypot(player.x - source.x, player.y - source.y);
  return Math.max(0, 1 - d / source.radius) ** 1.5 * (source.volume ?? 1);
}

export class SoundScape {
  constructor() {
    this.shots = new Map();
    this.loops = new Map();
    this.muted = preferenceHere.quiet();
    this.background = false;
    Howler.mute(this.muted);
  }

  setMuted(muted) {
    this.muted = muted;
    Howler.mute(muted || this.background);
    preferenceHere.set(muted);
    if (muted) stopWord();
  }

  setBackground(value) {
    this.background = value;
    Howler.mute(this.muted || value);
  }

  shot(name) {
    if (this.muted || this.background) return;
    const count = VARIANTS[name] || 0;
    const file = count ? `${name}-${Math.floor(Math.random() * count)}` : name;
    if (!this.shots.has(file)) this.shots.set(file, new Howl({ src: [`${ROOT}${file}.m4a`], volume: LEVELS[name] ?? 0.5, preload: true }));
    const sound = this.shots.get(file);
    sound.volume((LEVELS[name] ?? 0.5) * underSpeech());
    sound.play();
  }

  loop(name) {
    if (!this.loops.has(name)) {
      const howl = new Howl({ src: [`${ROOT}${name}.m4a`], loop: true, volume: 0, preload: true });
      this.loops.set(name, { howl, id: null, target: 0, level: 0 });
    }
    return this.loops.get(name);
  }

  // Called every frame with the place and the player's square: sets each loop's target
  // volume, then eases towards it so nothing jumps when you walk or change rooms.
  update(place, player, hour, delta) {
    const targets = new Map();
    const want = (name, v) => targets.set(name, Math.max(targets.get(name) || 0, v));
    if (place) {
      for (const s of place.sounds || []) want(s.name, falloff(player, s));
      for (const name of place.ambience || []) want(name, 1);
      if (place.outdoor) want(outdoorAmbience(hour), 1);
    }
    for (const name of targets.keys()) this.loop(name);
    const gain = underSpeech();
    const ease = Math.min(1, delta / (gain < 1 ? 42 : 400));
    for (const [name, entry] of this.loops) {
      entry.target = (targets.get(name) || 0) * (LOOP_LEVELS[name] ?? 0.4) * gain;
      entry.level += (entry.target - entry.level) * ease;
      if (entry.level > 0.003 && entry.id === null) entry.id = entry.howl.play();
      if (entry.id !== null) entry.howl.volume(entry.level, entry.id);
      if (entry.level <= 0.003 && entry.target === 0 && entry.id !== null) { entry.howl.stop(entry.id); entry.id = null; }
    }
  }

  stopAll() {
    for (const entry of this.loops.values()) { entry.howl.stop(); entry.id = null; entry.level = 0; }
  }
}
