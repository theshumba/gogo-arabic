import { useEffect, useRef } from 'react';
import { frameLength } from '../court.js';
import { advanceRun, command } from './contest.js';
import { course } from './coast.js';

const arrows = {
  ArrowRight: 0,
  ArrowDown: 1,
  ArrowLeft: 2,
  ArrowUp: 3,
  KeyD: 0,
  KeyS: 1,
  KeyA: 2,
  KeyW: 3,
};
const padDirs = [15, 13, 14, 12];
export const rates = [frameLength * 3, frameLength * 2, frameLength];
export const pace = ['Slow', 'Cruise', 'Full pace'];
export function useHelm(s, set, paused, pause, go) {
  const g = s.active,
    automatic = s.clock === 2,
    live = s.clock !== 0 && !paused;
  const held = useRef(null),
    queued = useRef(null),
    inputs = useRef();
  const change = (fn) =>
    set((old) => (old.active && !old.active.finished ? { ...old, active: fn(old.active) } : old));
  const clear = () => {
    held.current = null;
    queued.current = null;
  };
  const step = (action) => change((game) => advanceRun(game, action));
  const order = (kind, arg) => change((game) => command(game, kind, arg));
  const direct = (dir) => {
    if (!live) {
      step({ dir });
      return;
    }
    if (!automatic) {
      held.current = dir;
      queued.current = dir;
    }
  };
  const release = (dir) => {
    if (held.current === dir) held.current = null;
  };
  const point = (n) => {
    clear();
    if (!course(g.district).open.has(n)) {
      change((game) => ({
        ...game,
        notice: 'A bank is in the way. Choose open ground or a numbered post.',
      }));
      return;
    }
    if (automatic && live) pause(true);
    change((game) => {
      const target = command(game, 'target', n);
      return s.clock === 0 ? advanceRun(target) : target;
    });
  };
  const stay = () => {
    clear();
    if (!live) {
      step({ hold: true });
      return;
    }
    if (automatic) pause(true);
    order('target', null);
  };
  const flip = () => {
    clear();
    if (s.clock === 0) step(g.target === null ? { guide: true } : {});
    else pause(!paused);
  };
  inputs.current = { g, order, step, direct, release, clear, flip, go, live, pause };
  useEffect(() => {
    if (!live) {
      clear();
      return;
    }
    const id = setInterval(() => {
      const dir = queued.current ?? held.current;
      queued.current = null;
      inputs.current.step(automatic ? { guide: true } : dir == null ? {} : { dir });
    }, rates[s.speed]);
    return () => clearInterval(id);
  }, [live, automatic, s.speed]);
  useEffect(() => {
    function down(e) {
      if (
        e.target?.matches?.('select,input,textarea,[contenteditable=true]') ||
        e.altKey ||
        e.metaKey ||
        e.ctrlKey
      )
        return;
      const c = inputs.current;
      const skill = ['Digit1', 'Digit2', 'Digit3', 'Digit4'].indexOf(e.code);
      if (e.code in arrows) {
        e.preventDefault();
        if (!e.repeat) c.direct(arrows[e.code]);
        return;
      }
      if (e.repeat) return;
      if (skill !== -1) c.order('skill', skill);
      else if (e.code === 'KeyE') c.order('rig');
      else if (e.code === 'KeyQ') c.order('pilot', (c.g.pilot + 1) % c.g.size);
      else if (e.code === 'KeyR') c.go('Signal');
      else if (e.code === 'KeyC') c.go('Crossing');
      else if (e.code === 'KeyP') c.flip();
      else if (e.code === 'KeyG' && !c.live) c.step({ guide: true });
      else if (e.code === 'Space' && !e.target?.matches?.('button,summary')) c.flip();
      else return;
      e.preventDefault();
    }
    function up(e) {
      if (e.code in arrows) inputs.current.release(arrows[e.code]);
    }
    function stop() {
      inputs.current.clear();
      inputs.current.pause(true);
    }
    function hidden() {
      if (document.hidden) stop();
    }
    let token,
      last = [];
    function sample() {
      const c = inputs.current;
      let pad;
      try {
        pad = navigator.getGamepads?.()?.[0];
      } catch {
        return;
      }
      if (pad && !document.hidden) {
        const pressed = (i) => !!pad.buttons[i]?.pressed;
        const analog = [pad.axes[0], pad.axes[1], -pad.axes[0], -pad.axes[1]];
        const keys = [
          ...padDirs.map((v, i) => pressed(v) || analog[i] > 0.65),
          ...[0, 1, 2, 3, 4, 5, 8, 9].map(pressed),
        ];
        for (let i = 0; i < 4; i++) {
          if (keys[i] && !last[i]) c.direct(i);
          if (!keys[i] && last[i]) c.release(i);
        }
        for (let i = 4; i < keys.length; i++) {
          if (!keys[i] || last[i]) continue;
          if (i <= 7) c.order('skill', i - 4);
          if (i === 8) c.order('pilot', (c.g.pilot + 1) % c.g.size);
          if (i === 9) c.order('rig');
          if (i === 10) c.go('Signal');
          if (i === 11) c.flip();
        }
        last = keys;
      } else if (last.length) {
        last = [];
        stop();
      }
      token = requestAnimationFrame(sample);
    }
    token = requestAnimationFrame(sample);
    window.addEventListener('keydown', down);
    window.addEventListener('keyup', up);
    window.addEventListener('blur', stop);
    document.addEventListener('visibilitychange', hidden);
    return () => {
      window.removeEventListener('keydown', down);
      window.removeEventListener('keyup', up);
      window.removeEventListener('blur', stop);
      document.removeEventListener('visibilitychange', hidden);
      cancelAnimationFrame(token);
    };
  }, []);
  return { step, order, point, direct, release, live, flip, stay };
}
