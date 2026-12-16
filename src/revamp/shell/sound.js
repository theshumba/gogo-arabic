import { openingClip } from '../../services/openingAudio.js';
import { stopSpeech } from '../../services/ttsService.js';
import { generatedLine, generatedReplacement } from '../../services/elevenV4Audio.js';

const BASE = import.meta.env.BASE_URL;
const AUDIO = `${BASE}assets/opening/audio/`;
let current = null;
let generation = 0;
export function quiet() {
  try {
    return localStorage.getItem('gogo-revamp:sound-off') === '1';
  } catch {
    return false;
  }
}

async function playFiles(files, token, track) {
  for (const file of files) {
    if (token !== generation) return false;
    const audio = new Audio(file);
    current = audio;
    if (track) {
      audio.onplaying = () => {
        if (generation === token) track(true);
      };
      audio.onpause =
        audio.onwaiting =
        audio.onended =
        audio.onerror =
          () => {
            if (generation === token && current === audio) track(false);
          };
    }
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

export async function playWord(id, ar, speaker, track) {
  stopWord();
  if (quiet()) return false;
  const token = generation;
  const cast = generatedLine(speaker, 'ar', ar);
  const file = openingClip(id, ar);
  const generated = cast || (file && generatedReplacement('public/assets/opening/audio/' + file));
  const files = [...(generated ? [BASE + generated.file] : []), ...(file ? [AUDIO + file] : [])];
  const ok = await playFiles(files, token, track);
  if (!ok && token === generation) window.dispatchEvent(new Event('gogo:missing-voice'));
  return ok;
}

export async function playPage(page) {
  if (page.word || quiet()) return;
  const language = page.ar ? 'ar' : 'en';
  const text = page.ar || page.en;
  const clip = generatedLine(page.voiceSpeaker || page.who, language, text);
  if (clip) {
    stopWord();
    const token = generation;
    if (!(await playFiles([BASE + clip.file], token)) && token === generation && page.sound) {
      await playWord(page.sound, page.ar || '');
    }
  } else if (page.sound) await playWord(page.sound, page.ar || '', page.who);
}

export function stopWord() {
  generation += 1;
  current?.pause();
  current = null;
  stopSpeech();
}
