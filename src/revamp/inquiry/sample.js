import { firstAttempt } from '../shell/active.js';

// An explicit reveal or the start of the first actual playback starts a
// sample. Do not create thousands of empty entries for unsampled answers.
export function observe(token, storage, now) {
  let clock = null,
    closed = false,
    playing = false,
    played = false;
  const get = () => (clock ??= firstAttempt(token, storage, now));
  return {
    preview(key) {
      if (!closed) get().preview(key);
    },
    pause() {
      clock?.pause();
      playing = false;
    },
    sound(on) {
      if (closed) return;
      if (on && !played) {
        if (!get().preview('first-play')) return;
        played = true;
        playing = true;
        clock.release();
        clock.sound(true);
      }
      if (!on && playing) {
        clock.sound(false);
        playing = false;
      }
    },
    finish() {
      clock?.finish();
      closed = true;
    },
  };
}
