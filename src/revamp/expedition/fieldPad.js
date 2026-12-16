// Standard Gamepad layout. Reading a controller never starts an activity:
// the player must release any button they were holding when the room opened.
const directions = ['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'];
const actions = ['accept', 'back', 'work', 'menu', 'previous', 'next'];
const command = (pad) => {
  if (!pad || pad.connected === false) return '';
  for (let i = 0; i < 6; i++) if (pad.buttons?.[i]?.pressed) return actions[i];
  for (let i = 0; i < 4; i++) if (pad.buttons?.[12 + i]?.pressed) return directions[i];
  const [x = 0, y = 0] = pad.axes || [];
  if (Math.max(Math.abs(x), Math.abs(y)) < 0.58) return '';
  return Math.abs(x) > Math.abs(y)
    ? x > 0
      ? 'ArrowRight'
      : 'ArrowLeft'
    : y > 0
      ? 'ArrowDown'
      : 'ArrowUp';
};

export function buttonEdges() {
  let previous = null,
    repeatAt = 0;
  return (pad, time) => {
    if (!pad || pad.connected === false) {
      previous = null;
      return null;
    }
    const next = command(pad);
    if (previous === null) {
      if (!next) previous = '';
      return null;
    }
    const changed = next !== previous;
    previous = next;
    if (!next || (!changed && (!directions.includes(next) || time < repeatAt))) return null;
    repeatAt = time + (changed ? 340 : 260);
    return next;
  };
}

export function fieldControls(root) {
  let browsing = false,
    picker = null;
  const controls = () =>
    Array.from(root.querySelectorAll('button,select,summary')).filter(
      (node) =>
        !node.closest('.ex-pad,[hidden]') &&
        !node.matches(':disabled') &&
        node.getClientRects().length
    );
  function focus(item) {
    item?.focus({ preventScroll: true });
    item?.scrollIntoView({ block: 'nearest' });
  }
  function clear() {
    if (picker) {
      picker.el.selectedIndex = picker.start;
      picker = null;
    }
  }
  function walk() {
    clear();
    browsing = false;
    root.focus({ preventScroll: true });
    root.querySelector('canvas')?.scrollIntoView({ block: 'nearest' });
  }
  function press(code) {
    const key = code === 'KeyE' ? 'e' : code;
    root.dispatchEvent(
      new KeyboardEvent('keydown', { code, key, bubbles: true, cancelable: true })
    );
  }
  function advance(back = false) {
    clear();
    const list = controls(),
      current = list.indexOf(document.activeElement);
    if (!list.length) return;
    focus(list[current === -1 ? 0 : (current + (back ? -1 : 1) + list.length) % list.length]);
    browsing = true;
  }
  function input(intent) {
    if (!intent || !root.isConnected || document.hidden) return;
    const here = document.activeElement;
    if (intent === 'back') {
      if (browsing) walk();
      else press('Escape');
      return;
    }
    if (intent === 'menu') {
      if (browsing) walk();
      else {
        const list = controls();
        focus(
          list.find((el) => el.closest('.ef-tabs')) ||
            list.find((el) => el.tagName === 'SELECT') ||
            list[0]
        );
        browsing = true;
      }
      return;
    }
    if (intent === 'work') {
      clear();
      const list = controls();
      focus(
        list.find((el) => el.closest('.er-door')) ||
          list.find((el) => el.closest('.ef-card') && el.matches('.primary,.ef-option')) ||
          list.find((el) => el.closest('.ef-card')) ||
          list[0]
      );
      browsing = true;
      return;
    }
    if (intent === 'previous' || intent === 'next') {
      advance(intent === 'previous');
      return;
    }
    if (!browsing) {
      if (intent === 'accept') {
        press('KeyE');
        browsing = controls().includes(document.activeElement);
      } else if (directions.includes(intent)) press(intent);
      return;
    }
    if (!controls().includes(here)) {
      advance();
      return;
    }
    const back = ['ArrowLeft', 'ArrowUp'].includes(intent);
    if (here.tagName === 'SELECT' && (intent === 'ArrowLeft' || intent === 'ArrowRight')) {
      if (!picker || picker.el !== here) picker = { el: here, start: here.selectedIndex };
      const m = here.options.length;
      for (let k = 1; k <= m; k++) {
        const index = (here.selectedIndex + (back ? -k : k) + 2 * m) % m;
        if (!here.options[index].disabled) {
          here.selectedIndex = index;
          break;
        }
      }
      return;
    }
    if (intent === 'accept') {
      if (here.tagName === 'SELECT') {
        picker = null;
        if (here.value) here.dispatchEvent(new Event('change', { bubbles: true }));
      } else here.click();
      browsing = root.contains(document.activeElement) && root !== document.activeElement;
      return;
    }
    advance(back);
  }
  return { input, clear };
}

// One subscription per visible field or room. No poll runs until a controller
// is present. Disconnects, hidden tabs and failed permissions leave no loop.
export function connectFieldPad(root) {
  if (!root || typeof navigator.getGamepads !== 'function') return;
  const handler = fieldControls(root);
  let step = buttonEdges(),
    raf = 0;
  function sample(time) {
    raf = 0;
    if (document.hidden || !root.isConnected) return;
    let pad;
    try {
      pad = Array.from(navigator.getGamepads()).find((p) => p && p.connected !== false);
    } catch {
      return;
    }
    if (!pad) {
      root.removeAttribute('data-gamepad');
      step = buttonEdges();
      return;
    }
    if (!root.hasAttribute('data-gamepad')) root.setAttribute('data-gamepad', 'active');
    handler.input(step(pad, time));
    raf = requestAnimationFrame(sample);
  }
  function start() {
    if (!raf && !document.hidden) {
      step = buttonEdges();
      raf = requestAnimationFrame(sample);
    }
  }
  window.addEventListener('gamepadconnected', start);
  document.addEventListener('visibilitychange', start);
  start();
  return () => {
    window.removeEventListener('gamepadconnected', start);
    document.removeEventListener('visibilitychange', start);
    cancelAnimationFrame(raf);
    handler.clear();
    root.removeAttribute('data-gamepad');
  };
}
