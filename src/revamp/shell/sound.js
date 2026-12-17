import { readCharacter } from '../character/profile.js';
import { replySpeaker } from '../character/reply.js';
import { quiet, speaking, resting } from '../sound/mix.js';
export { quiet };
import { generatedLine, generatedReplacement } from '../../services/elevenV4Audio.js';

const BASE = import.meta.env.BASE_URL;

let background = false;
export function speechInBackground(value) {
  background = value;
  if (value) stopWord();
}

let current = null;
let generation = 0;
async function playFiles(files, token, track) {
  for (const file of files) {
    if (background || token !== generation) return false;
    const audio = new Audio(file);
    current = audio;
    speaking(audio);
    audio.onplaying = () => {
      if (token === generation && current === audio) {
        speaking(audio);
        track?.(true);
      } else audio.pause();
    };
    audio.onpause =
      audio.onwaiting =
      audio.onended =
      audio.onerror =
        (event) => {
          resting(audio);
          if (token === generation && current === audio) track?.(false, event?.type);
        };
    try {
      await audio.play();
      if (token !== generation) {
        resting(audio);
        audio.pause();
        return false;
      }
      return true;
    } catch {
      resting(audio);
      if (current === audio) current = null;
    }
  }
  return false;
}

// Hold this text and its old audio together until a language review.
const held = (clip) => clip?.file === 'assets/voices/v4/0301d305338420231d8a7b55.mp3';
export function voiceFor(id, ar, speaker) {
  const take =
    generatedLine(speaker, 'ar', ar) ||
    ['m4a', 'wav']
      .map((ext) => generatedReplacement('public/assets/opening/audio/' + id + '.' + ext))
      .find((clip) => clip && (!ar || clip.text === ar)) ||
    generatedLine('Arabic teacher', 'ar', ar) ||
    generatedLine('Arabic narrator', 'ar', ar);
  return held(take) ? null : take;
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

export function pageVoice(page) {
  if (page.word) return voiceFor(page.wordId, page.word.ar);
  const speaker = page.voiceSpeaker || page.who;
  const who = speaker === 'Player' ? replySpeaker(page.sound,page.ar,readCharacter().reader) : speaker;
  if (who === null) return null;
  const take =
    generatedLine(who, page.ar ? 'ar' : 'en', page.ar || page.en) ||
    (page.sound ? voiceFor(page.sound, page.ar || '', who) : null);
  return held(take) ? null : take;
}

export async function playPage(page) {
  if (page.word || background || quiet()) return;
  const clip = pageVoice(page);
  if (clip) {
    stopWord();
    const token = generation;
    if (!(await playFiles([BASE + clip.file], token)) && token === generation) {
      window.dispatchEvent(new Event('gogo:missing-voice'));
    }
  }
}

export function stopWord() {
  generation += 1;
  resting(current);
  current?.pause();
  current = null;
}
