import { useEffect } from 'react';
import { buttonEdges } from '../expedition/fieldPad.js';

// The shoulder buttons always visit the previous or next usable control.
// Only on the street does the direction pad walk. It works as a menu cursor
// everywhere else, including the existing fitting room and delivery yard.
export function wardrobeControls(root) {
  const entries = () =>
    Array.from(
      root.querySelectorAll('button,select,input[type="range"],summary,canvas[tabindex]')
    ).filter((node) => !node.matches(':disabled') && node.getClientRects().length);
  function aim(node) {
    node?.focus({ preventScroll: true });
    node?.scrollIntoView({ block: 'nearest' });
  }
  function key(code) {
    root.dispatchEvent(
      new KeyboardEvent('keydown', { code, key: code, bubbles: true, cancelable: true })
    );
  }
  function press(intent) {
    if (!intent || !root.isConnected || document.hidden) return;
    const here = document.activeElement;
    const street = root.querySelector('.wc-street');
    const buttons = entries(),
      i = buttons.indexOf(here);
    const advance = (back) =>
      aim(buttons[i < 0 ? 0 : (i + (back ? -1 : 1) + buttons.length) % buttons.length]);
    if (intent === 'previous' || intent === 'next') {
      advance(intent === 'previous');
      return;
    }
    if (intent === 'back') {
      if (street && i >= 0 && here !== street) aim(street);
      else key('Escape');
      return;
    }
    if (intent === 'menu') {
      if (street && here !== street) aim(street);
      else advance(false);
      return;
    }
    const loom = root.querySelector('.wc-shuttle');
    if (loom) {
      if (intent === 'work' || (intent === 'accept' && here === loom)) {
        aim(loom);
        return;
      }
      if (intent.startsWith('Arrow') && (here === loom || i < 0)) {
        aim(loom);
        loom.dispatchEvent(
          new KeyboardEvent('keydown', {
            code: intent,
            key: intent,
            bubbles: true,
            cancelable: true,
          })
        );
        return;
      }
    }
    if (intent === 'work') {
      const primary = root.querySelector('[data-task]:not(:disabled)');
      if (primary) {
        aim(primary);
        if (!primary.closest('.wc-labels,.wc-options,.wc-list')) primary.click();
      } else advance(false);
      return;
    }
    if (intent === 'accept') {
      if (street && (here === street || i < 0)) {
        const primary = root.querySelector('[data-task]:not(:disabled)');
        if (primary?.closest('.wc-labels,.wc-options,.wc-list')) aim(primary);
        else if (primary) primary.click();
        else advance(false);
      } else if (i < 0) advance(false);
      else if (here.matches('input,select')) advance(false);
      else here.click();
      return;
    }
    if (!intent.startsWith('Arrow')) return;
    const back = intent === 'ArrowUp' || intent === 'ArrowLeft';
    if (street && (here === street || i < 0)) {
      aim(street);
      key(intent);
    } else if (
      i >= 0 &&
      here.matches('select,input') &&
      (intent === 'ArrowLeft' || intent === 'ArrowRight')
    ) {
      if (here.matches('select')) {
        const options = Array.from(here.options).filter((o) => !o.disabled);
        const place = options.indexOf(here.selectedOptions[0]);
        const option = options[(place + (back ? -1 : 1) + options.length) % options.length];
        if (option) {
          here.selectedIndex = option.index;
          here.dispatchEvent(new Event('change', { bubbles: true }));
        }
      } else {
        if (back) here.stepDown();
        else here.stepUp();
        here.dispatchEvent(new Event('input', { bubbles: true }));
      }
    } else advance(back);
  }
  return press;
}
export function useWardrobePad(root) {
  useEffect(() => {
    if (!root.current || !navigator.getGamepads) return;
    const press = wardrobeControls(root.current),
      read = buttonEdges();
    const interval = setInterval(() => {
      if (document.hidden) return;
      let pad;
      try {
        pad = Array.from(navigator.getGamepads()).find(Boolean);
      } catch {
        return;
      }
      press(read(pad, performance.now()));
    }, 55);
    return () => clearInterval(interval);
  }, [root]);
}
