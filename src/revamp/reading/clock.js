// No passive page timer. Sample each newly opened note until the next input,
// capped at 3.5 s. Count composition only between successive distinct edits.
// An interrupted or repeated attempt cannot start another sample.
export function inkClock(enabled, now = () => performance.now()) {
  let previous = null,
    reading = false,
    total = 0,
    last = null,
    closed = !enabled;
  function pause() {
    if (!closed && reading && previous != null)
      total += Math.max(0, Math.min(3500, now() - previous));
    previous = null;
    reading = false;
  }
  return {
    note() {
      if (!closed) {
        pause();
        reading = true;
        previous = now();
      }
    },
    edit(text) {
      if (closed || last === text) return;
      if (reading) pause();
      const t = now();
      if (previous != null && t >= previous && t - previous <= 1900) total += t - previous;
      previous = t;
      last = text;
    },
    pause,
    finish() {
      if (closed) return 0;
      pause();
      closed = true;
      return Math.floor(total);
    },
  };
}
