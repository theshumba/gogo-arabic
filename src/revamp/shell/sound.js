import { speakArabic, stopSpeech } from '../../services/ttsService.js';

const AUDIO = `${import.meta.env.BASE_URL}assets/opening/audio/`;
let current = null;

// Sound first: play the word's recording if there is one, otherwise the browser's Arabic voice.
export async function playWord(id, ar) {
  stopWord();
  for (const ext of ['m4a', 'wav']) {
    const audio = new Audio(`${AUDIO}${id}.${ext}`);
    try {
      current = audio;
      await audio.play();
      return;
    } catch { /* try the next format, then speech */ }
  }
  speakArabic(ar).catch(() => {});
}

export function stopWord() {
  current?.pause();
  current = null;
  stopSpeech();
}
