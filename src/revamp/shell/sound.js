import { speakArabic, stopSpeech } from '../../services/ttsService.js';
import { generatedLine, generatedReplacement } from '../../services/elevenV4Audio.js';

const BASE = import.meta.env.BASE_URL;
const AUDIO = `${BASE}assets/opening/audio/`;
let current = null;
let generation = 0;

async function playFiles(files, token) {
  for (const file of files) {
    if (token !== generation) return false;
    const audio = new Audio(file);
    current = audio;
    try {
      await audio.play();
      if (token !== generation) audio.pause();
      return true;
    } catch {
      if (current === audio) current = null;
    }
  }
  return false;
}

export async function playWord(id, ar, speaker) {
  stopWord();
  const token = generation;
  const cast = generatedLine(speaker, 'ar', ar);
  const replacement = ['m4a', 'wav'].map(ext => generatedReplacement(`public/assets/opening/audio/${id}.${ext}`)).find(Boolean);
  const generated = cast || replacement;
  const files = [...(generated ? [BASE + generated.file] : []), ...['m4a', 'wav'].map(ext => `${AUDIO}${id}.${ext}`)];
  if (!await playFiles(files, token) && token === generation) speakArabic(ar).catch(() => {});
}

export async function playPage(page) {
  if (page.word) return;
  const language = page.ar ? 'ar' : 'en';
  const text = page.ar || page.en;
  const clip = generatedLine(page.voiceSpeaker || page.who, language, text);
  if (clip) {
    stopWord();
    await playFiles([BASE + clip.file], generation);
  } else if (page.sound) await playWord(page.sound, page.ar || '', page.who);
}

export function stopWord() {
  generation += 1;
  current?.pause();
  current = null;
  stopSpeech();
}
