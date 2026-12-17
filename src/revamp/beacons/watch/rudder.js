import { useEffect, useRef } from 'react';

const keys = ['ArrowRight', 'ArrowDown', 'ArrowLeft', 'ArrowUp', 'KeyD', 'KeyS', 'KeyA', 'KeyW'];
const pad = [15, 13, 14, 12, 0, 1, 2, 3];
export function useRudder(actions) {
  const state = useRef(actions);
  state.current = actions;
  useEffect(() => {
    const key = (e) => {
      if (e.ctrlKey || e.altKey || e.metaKey || e.target?.matches?.('input,textarea,select'))
        return;
      const d = keys.indexOf(e.code);
      const n =
        d >= 0
          ? d % 4
          : e.code === 'KeyE'
            ? 4
            : e.code === 'KeyZ'
              ? 5
              : e.code === 'KeyH'
                ? 6
                : e.code === 'KeyP'
                  ? 7
                  : -1;
      if (n < 0 || !state.current.ready) return;
      e.preventDefault();
      if (!e.repeat) state.current.order(n);
    };
    const pause = () => state.current.pause();
    let down = -1;
    const interval = setInterval(() => {
      if (document.hidden || !document.hasFocus() || !state.current.ready) return;
      let p;
      try {
        p = Array.from(navigator.getGamepads?.() || []).find(Boolean);
      } catch {
        return;
      }
      if (!p) return;
      let d = pad.findIndex((i) => p.buttons?.[i]?.pressed);
      if (d < 0 && Math.abs(p.axes?.[0]) > 0.68) d = p.axes[0] > 0 ? 0 : 2;
      if (d < 0 && Math.abs(p.axes?.[1]) > 0.68) d = p.axes[1] > 0 ? 1 : 3;
      if (d >= 0 && d !== down) state.current.order(d);
      down = d;
    }, 65);
    window.addEventListener('keydown', key);
    document.addEventListener('visibilitychange', pause);
    window.addEventListener('blur', pause);
    return () => {
      clearInterval(interval);
      window.removeEventListener('keydown', key);
      document.removeEventListener('visibilitychange', pause);
      window.removeEventListener('blur', pause);
    };
  }, []);
}
