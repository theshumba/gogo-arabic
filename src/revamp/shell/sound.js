import { generatedLine, generatedReplacement } from '../../services/elevenV4Audio.js';

const BASE = import.meta.env.BASE_URL;

let background = false;
export function speechInBackground(value) {
  background = value;
  if (value) stopWord();
}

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
    if (background || token !== generation) return false;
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
          (event) => {
            if (generation === token && current === audio) track(false,event?.type);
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

export function voiceFor(id, ar, speaker) {
  return (
    generatedLine(speaker, 'ar', ar) ||
    ['m4a', 'wav']
      .map((ext) => generatedReplacement('public/assets/opening/audio/' + id + '.' + ext))
      .find((clip) => clip && (!ar || clip.text === ar)) ||
    generatedLine('Arabic teacher', 'ar', ar) ||
    generatedLine('Arabic narrator', 'ar', ar)
  );
}

export async function playWord(id, ar, speaker, track) {
  stopWord();
  if (background || quiet()) return false;
  const token = generation;
  // Voice release policy: no development synthesiser or unregistered file fallback.
  const generated = voiceFor(id, ar, speaker);
  const files = generated ? [BASE + generated.file] : [];
  const ok = await playFiles(files, token, track);
  if (!ok && token === generation) window.dispatchEvent(new Event('gogo:missing-voice'));
  return ok;
}

export async function playPage(page) {
  if (page.word || background || quiet()) return;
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
}
