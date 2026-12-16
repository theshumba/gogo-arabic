import { useEffect, useRef } from 'react';

const CONFIRM = ['Enter', 'Space', 'KeyZ'];
const BACK = ['Escape', 'KeyX'];

/**
 * One screen's keys, DS style: the arrow keys move between its buttons (marked data-nav),
 * Enter, Space or Z presses the lit one, Escape or X goes back. Taps and clicks work as normal.
 * The first lit button is the one marked data-nav-first, otherwise the first data-nav button.
 * onKey(event, element) may handle a key itself (a value picker) by returning true.
 */
export function useNavKeys(ref, { onBack, onKey, axis = 'both', active = true } = {}) {
  const opts = useRef({ onBack, onKey, axis });
  opts.current = { onBack, onKey, axis };

  useEffect(() => {
    if (!active) return undefined;
    const items = () => [...(ref.current?.querySelectorAll('[data-nav]') || [])].filter((el) => !el.disabled && !el.hidden && !el.closest('[hidden]'));
    const start = ref.current?.querySelector('[data-nav-first]') || items()[0];
    start?.focus({ preventScroll: true });

    const editor = (e) => e.target?.matches?.('input,textarea,select,audio,[contenteditable=true]');
    const onDown = (e) => {
      const list = items();
      const at = list.indexOf(document.activeElement);
      if (opts.current.onKey?.(e, at >= 0 ? list[at] : null)) return;
      if (editor(e) && e.code !== 'Escape') return;
      if (opts.current.axis === 'grid' && at >= 0 && ['ArrowUp', 'ArrowDown'].includes(e.code)) {
        e.preventDefault();
        const column = list.filter((el) => Math.abs(el.offsetLeft-list[at].offsetLeft) <= 1);
        const current = column.indexOf(list[at]);
        column[(current + (e.code === 'ArrowUp' ? -1 : 1) + column.length) % column.length].focus();
        return;
      }
      const vertical = opts.current.axis === 'vertical';
      const back = vertical ? ['ArrowUp'] : ['ArrowUp', 'ArrowLeft'];
      const ahead = vertical ? ['ArrowDown'] : ['ArrowDown', 'ArrowRight'];
      if (back.includes(e.code) && list.length) { e.preventDefault(); list[at <= 0 ? list.length - 1 : at - 1].focus(); return; }
      if (ahead.includes(e.code) && list.length) { e.preventDefault(); list[(at + 1) % list.length].focus(); return; }
      if (CONFIRM.includes(e.code)) {
        // Pressed by hand, never by a held key repeating, and never twice by the browser as well.
        e.preventDefault();
        if (!e.repeat) (at >= 0 ? list[at] : start)?.click();
        return;
      }
      if (BACK.includes(e.code) && opts.current.onBack) { e.preventDefault(); if (!e.repeat) opts.current.onBack(); }
    };
    const onUp = (e) => { if (!editor(e) && CONFIRM.includes(e.code)) e.preventDefault(); };
    window.addEventListener('keydown', onDown);
    window.addEventListener('keyup', onUp);
    return () => { window.removeEventListener('keydown', onDown); window.removeEventListener('keyup', onUp); };
  }, [ref, active]);
}
