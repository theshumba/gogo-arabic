import { useEffect, useRef } from 'react';

const mapping = {
  KeyW: 'up',
  KeyA: 'left',
  KeyS: 'down',
  KeyD: 'right',
  ArrowUp: 'up',
  ArrowDown: 'down',
  ArrowLeft: 'left',
  ArrowRight: 'right',
  KeyZ: 'tap',
  KeyX: 'press',
  KeyC: 'guard',
  Space: 'dash',
  KeyR: 'rest',
  Digit1: 'crew0',
  Digit2: 'crew1',
  Digit3: 'crew2',
  Digit4: 'crew3',
  KeyF: 'lead',
  KeyK: 'compare',
  KeyQ: 'relay',
  KeyH: 'hint',
  KeyI: 'inspect',
  KeyE: 'travel',
  KeyV: 'alternate',
  KeyP: 'pause',
  Escape: 'escape',
};
export const buttons = [
  'primary',
  'secondary',
  'guard',
  'dash',
  'crew0',
  'crew1',
  'crew2',
  'crew3',
  'rest',
  'pause',
  'lead',
  'relay',
  'up',
  'down',
  'left',
  'right',
];
const moves = new Set(['up', 'down', 'left', 'right']);
export function padAction(pad) {
  if (!pad) return '';
  for (let i = 0; i < buttons.length; i++) if (pad.buttons?.[i]?.pressed) return buttons[i];
  const [x = 0, y = 0] = pad.axes ?? [];
  if (Math.max(Math.abs(x), Math.abs(y)) < 0.55) return '';
  return Math.abs(x) > Math.abs(y) ? (x > 0 ? 'right' : 'left') : y > 0 ? 'down' : 'up';
}
export function repeat() {
  let previous = null,
    after = 0;
  return (value, t) => {
    const send =
      previous !== null && value && (previous !== value || (moves.has(value) && t >= after));
    if (previous !== value) after = t + 330;
    else if (send) after = t + 255;
    previous = value;
    return send ? value : null;
  };
}
function useController(awake, perform) {
  const handler = useRef(null);
  handler.current = perform;
  useEffect(() => {
    if (!awake || typeof navigator.getGamepads !== 'function') return;
    let frame;
    const sample = repeat();
    function check(t) {
      let pad;
      try {
        pad = Array.from(navigator.getGamepads()).find(Boolean);
      } catch {
        return;
      }
      const action = sample(padAction(pad), t);
      if (action) handler.current(action);
      frame = requestAnimationFrame(check);
    }
    frame = requestAnimationFrame(check);
    return () => cancelAnimationFrame(frame);
  }, [awake]);
}
export function useDeckInput(action) {
  const ref = useRef(null);
  ref.current = action;
  useController(true, (a) => ref.current(a, true));
  useEffect(() => {
    let previous = 0;
    function key(e) {
      if (!mapping[e.code] || e.ctrlKey || e.metaKey || e.altKey || e.target?.tagName === 'SELECT')
        return;
      const a = mapping[e.code];
      if (e.repeat && (!moves.has(a) || e.timeStamp - previous < 210)) {
        e.preventDefault();
        return;
      }
      if (ref.current(a, false) !== false) {
        e.preventDefault();
        if (moves.has(a)) previous = e.timeStamp;
      }
    }
    function blur() {
      ref.current('blur');
    }
    function visibility() {
      if (document.hidden) blur();
    }
    window.addEventListener('keydown', key);
    window.addEventListener('blur', blur);
    document.addEventListener('visibilitychange', visibility);
    return () => {
      window.removeEventListener('keydown', key);
      window.removeEventListener('blur', blur);
      document.removeEventListener('visibilitychange', visibility);
    };
  }, []);
}
export function menuAction(node, a) {
  if (!node) return;
  const elements = [
    ...node.querySelectorAll('button:enabled,select:enabled,summary,input:enabled'),
  ].filter((n) => n.getClientRects().length > 0);
  if (!elements.length) return;
  const index = elements.indexOf(document.activeElement),
    current = elements[index];
  if (a === 'left' || a === 'right') {
    const step = a === 'left' ? -1 : 1;
    if (current?.tagName === 'SELECT') {
      const size = current.options.length;
      current.selectedIndex = (current.selectedIndex + size + step) % size;
      current.dispatchEvent(new Event('change', { bubbles: true }));
      return;
    }
    if (current?.type === 'range') {
      if (step === 1) current.stepUp();
      else current.stepDown();
      current.dispatchEvent(new Event('input', { bubbles: true }));
      return;
    }
  }
  if (current && a === 'primary') {
    if (current.tagName !== 'SELECT') current.click();
    return;
  }
  if (a !== 'primary' && !moves.has(a)) return;
  const n = elements.length;
  const next = elements[index < 0 ? 0 : (index + n + (a === 'up' || a === 'left' ? -1 : 1)) % n];
  next.focus({ preventScroll: true });
  next.scrollIntoView({ block: 'nearest' });
}
export function useMenuPad(ref, enabled, close) {
  useController(enabled, (a) => {
    if (a === 'secondary') close();
    else menuAction(ref.current, a);
  });
}
