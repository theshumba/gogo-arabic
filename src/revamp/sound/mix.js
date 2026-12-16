// A quiet link silences this visit only. Toggling the actual switch still
// changes the player's device preference, even with storage blocked.
const key = 'gogo-revamp:sound-off';
export function preference(search) {
  let override = new URLSearchParams(search).has('quiet') ? true : undefined;
  return {
    quiet() {
      if (override != null) return override;
      try {
        return globalThis.localStorage.getItem(key) === '1';
      } catch {
        return false;
      }
    },
    set(value) {
      override = Boolean(value);
      try {
        globalThis.localStorage.setItem(key, value ? '1' : '0');
      } catch {
        /* The switch remains effective in this tab. */
      }
    },
  };
}
export const preferenceHere = preference(globalThis.location?.search);
export const quiet = preferenceHere.quiet;

let speaker = null;
export function speaking(audio) {
  speaker = audio;
}
export function resting(audio) {
  if (speaker === audio) speaker = null;
}
// Begin lowering the water as the recording loads. Also soften short effects.
// Keep the sound of the place present between the words of a single sentence.
export const underSpeech = () => (speaker != null ? 0.16 : 1);
