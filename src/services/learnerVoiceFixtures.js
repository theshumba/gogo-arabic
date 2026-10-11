// Silent source fixtures only. No actual device permission, recording, decoding or playback.
import { Blob } from 'node:buffer';
import { vi } from 'vitest';
import { learnerVoiceController } from './learnerVoiceController.js';
export const learnerVoiceFixtureModel = id => ({ id, file: id + '.wav', ar: 'fixture', source: 'explicit-source-fixture', binding: 'fixture:' + id });
export function learnerVoiceFixture({ mode = 'normal', media, recorderFault, bytes = 4 } = {}) {
  let clock = 10, timer = 0; const timers = new Map(), recorders = [], players = [], updates = [];
  const track = { stop: vi.fn(), onended: null }, stream = { getTracks: () => [track] }, model = learnerVoiceFixtureModel('one');
  const env = {
    getUserMedia: vi.fn(media || (async () => stream)),
    createRecorder: vi.fn(() => {
      if (recorderFault) throw Error('Unsupported fixture recorder');
      const r = { mimeType: 'audio/ogg;codecs=opus', state: 'inactive',
        start: vi.fn(() => { r.state = 'recording'; }), stop: vi.fn(() => {
          r.state = 'inactive'; const end = r.onstop;
          r.ondataavailable?.({ data: new Blob([new Uint8Array(bytes)], { type: r.mimeType }) });
          end?.();
        }) }; recorders.push(r); return r;
    }),
    createPlayer: vi.fn(() => { const p = { play: vi.fn(async () => {}), pause: vi.fn() }; players.push(p); return p; }),
    blob: (parts,type) => new Blob(parts,{type}), createURL: vi.fn(() => 'blob:silent-source-fixture'), revokeURL: vi.fn(),
    now: () => clock, wallNow: () => 1770000000000, setTimeout: (fn,ms) => { timers.set(++timer,{fn,ms}); return timer; },
    clearTimeout: id => timers.delete(id),
  };
  const audio = { play: vi.fn(async () => {}), stop: vi.fn() }, onRecorded = vi.fn();
  const c = learnerVoiceController({mode,id:'one',model,audio,env,onRecorded,onChange:s=>updates.push(s)});
  return { c, env, audio, track, stream, model, timers, recorders, players, updates, onRecorded,
    advance: ms => { clock += ms; },
    async capture() { await c.record(true); clock += 400; c.stop(); await new Promise(r=>setTimeout(r,0)); return c.getClip(); },
  };
}
