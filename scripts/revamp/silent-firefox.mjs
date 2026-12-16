// For disposable playthroughs only. Keep decode, pause, error and ended events
// real, but send neither browser media nor the game's Web Audio mix to speakers.
import { firefox as engine } from 'playwright';

export function muteTestOutput() {
  const play = HTMLMediaElement.prototype.play;
  HTMLMediaElement.prototype.play = function (...args) {
    this.muted = true;
    return play.apply(this, args);
  };
  const connect = AudioNode.prototype.connect;
  const sinks = new WeakMap();
  AudioNode.prototype.connect = function (dest, ...args) {
    if (!(dest instanceof AudioDestinationNode) || !(this.context instanceof AudioContext))
      return connect.call(this, dest, ...args);
    if (!sinks.has(dest)) {
      const silence = this.context.createGain();
      silence.gain.value = 0;
      connect.call(silence, dest);
      sinks.set(dest, silence);
    }
    connect.call(this, sinks.get(dest), ...args);
    return dest;
  };
  const disconnect = AudioNode.prototype.disconnect;
  AudioNode.prototype.disconnect = function (...args) {
    if (args.length && sinks.has(args[0])) args[0] = sinks.get(args[0]);
    return disconnect.apply(this, args);
  };
}
export const firefox = {
  async launch(options = {}) {
    const browser = await engine.launch({
      ...options,
      firefoxUserPrefs: { ...options.firefoxUserPrefs, 'media.volume_scale': '0.0' },
    });
    return {
      async newPage(opts) {
        const p = await browser.newPage(opts);
        await p.addInitScript(muteTestOutput);
        return p;
      },
      async newContext(opts) {
        const c = await browser.newContext(opts);
        await c.addInitScript(muteTestOutput);
        return c;
      },
      close: () => browser.close(),
    };
  },
};
