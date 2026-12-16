import { useEffect, useRef, useState } from 'react';
import { WORDS } from '../../../data/opening/learning.js';
import { useSettings } from '../../shell/settings.js';
import { studio, loomW, loomH } from './workshop.js';
import { labels, order, master, nextPull } from './loom.js';
import { knots } from './patterns.js';
import { CardWord } from '../delivery.jsx';

const directions = ['left', 'right'];
export function Room({ fit, project, board, row, choose, move }) {
  const ref = useRef(null),
    point = useRef(null),
    last = useRef(null);
  const still = useSettings().reducedMotion;
  useEffect(() => {
    const g = ref.current.getContext('2d');
    let phase = still ? 2 : 0;
    function paint() {
      studio(g, fit, project, board?.rows || knots(project), row ?? -1, phase);
    }
    // Move each thread in native pixels. Wrap its end around the far
    // edge so a linked pull reads as a continuous strip, even on a phone.
    const prior = last.current;
    last.current = board?.offsets;
    paint();
    if (still) return;
    let request;
    if (prior && board && prior !== board.offsets) {
      const shifts = board.offsets.map((v, k) => ((v - prior[k] + 13) % 9) - 4);
      if (shifts.some(Boolean)) {
        const copy = document.createElement('canvas');
        copy.width = 90;
        copy.height = 50;
        copy.getContext('2d').drawImage(ref.current, 63, 42, 90, 50, 0, 0, 90, 50);
        const start = performance.now();
        function slide(time) {
          const left = Math.max(0, 1 - (time - start) / 140);
          for (const [k, count] of shifts.entries()) {
            if (!count) continue;
            const at = (90 + Math.round(10 * count * left)) % 90;
            const y = 10 * k;
            g.drawImage(copy, at, y, 90 - at, 9, 63, 42 + y, 90 - at, 9);
            if (at) g.drawImage(copy, 0, y, at, 9, 153 - at, 42 + y, at, 9);
          }
          if (left > 0) request = requestAnimationFrame(slide);
        }
        slide(start);
      }
    }
    const timer = setInterval(() => {
      if (!document.hidden) {
        phase = (phase + 1) % 4;
        paint();
      }
    }, 540);
    return () => {
      clearInterval(timer);
      cancelAnimationFrame(request);
    };
  }, [still, fit, project, board, row]);
  const active = !!board && !board.full;
  useEffect(() => {
    if (active) {
      ref.current.focus({ preventScroll: true });
      ref.current.scrollIntoView?.({ block: 'nearest' });
    }
  }, [active]);
  const coords = (e) => {
    const r = ref.current.getBoundingClientRect();
    return [((e.clientX - r.left) * loomW) / r.width, ((e.clientY - r.top) * loomH) / r.height];
  };
  function start(e) {
    if (!active || !e.isPrimary) return;
    const [x, y] = coords(e);
    if (x < 49 || x >= 167 || y < 42 || y >= 92) return;
    point.current = [x, Math.floor((y - 42) / 10)];
    ref.current.setPointerCapture?.(e.pointerId);
    ref.current.focus({ preventScroll: true });
  }
  function end(e) {
    if (!active || !point.current || !e.isPrimary) return;
    const [origin, at] = point.current,
      [x] = coords(e);
    point.current = null;
    const shift = x - origin;
    if (Math.abs(shift) > 6) move(at, Math.sign(shift));
    else if (origin < 65 || origin > 151) move(at, origin < 65 ? -1 : 1);
    else choose(at);
  }
  function keys(e) {
    if (!active || !e.code.startsWith('Arrow')) return;
    e.preventDefault();
    e.stopPropagation();
    if (e.code === 'ArrowUp' || e.code === 'ArrowDown')
      choose((row + (e.code === 'ArrowUp' ? 4 : 1)) % 5);
    else move(row, e.code === 'ArrowRight' ? 1 : -1);
  }
  return (
    <canvas
      className={'wc-loom-art' + (active ? ' wc-shuttle' : '')}
      width={loomW}
      height={loomH}
      ref={ref}
      aria-label={
        active
          ? 'Weaving frame. Up and down choose a row, left and right slide it.'
          : 'A weaver beside a sample hanging over a wooden loom.'
      }
      tabIndex={active ? 0 : undefined}
      onKeyDown={keys}
      onPointerDown={start}
      onPointerUp={end}
      onPointerCancel={() => {
        point.current = null;
      }}
    />
  );
}
export function Reading({ a, send }) {
  const [show, gloss] = useState(false),
    [wrong, retry] = useState('');
  const first = useRef(null);
  useEffect(() => {
    first.current?.focus({ preventScroll: true });
  }, [a.labels]);
  const wanted = order(a)[a.labels],
    options = labels(a),
    back = master(a) && a.labels !== 1;
  function pick(word) {
    if (!send({ type: 'pick', word })) return;
    if (word === wanted) {
      retry('');
      gloss(false);
    } else retry(word);
  }
  function reveal() {
    if (show || send({ type: 'hint' })) gloss(!show);
  }
  return (
    <>
      <p aria-live="polite">
        {a.labels + 1} of 3 · {['Stall sign', 'At the loom', 'For the order'][a.labels]}
        <br />
        {back ? (
          'Read this tag'
        ) : (
          <>
            Find the Arabic for <strong>{WORDS[wanted].en}</strong>
          </>
        )}
      </p>
      {back && <CardWord id={wanted} reveal={show} />}
      <div className="wc-thread-labels wc-options">
        {options.map((word, i) => {
          const w = WORDS[word];
          return (
            <button
              key={word}
              ref={i === 0 ? first : undefined}
              data-task={i === 0 ? '' : undefined}
              onClick={() => pick(word)}
            >
              {back ? (
                w.en
              ) : (
                <bdi dir="rtl" lang="ar">
                  {w.ar}
                </bdi>
              )}
              {show &&
                (back ? (
                  <bdi dir="rtl" lang="ar">
                    {w.ar}
                  </bdi>
                ) : (
                  <small>
                    {w.tr} · {w.en}
                  </small>
                ))}
            </button>
          );
        })}
      </div>
      <div role="status">
        {wrong && (
          <>
            {back ? 'That choice has a different tag.' : 'That means ' + WORDS[wrong].en + '.'} Try
            again.
            <CardWord id={wrong} />
          </>
        )}
      </div>
      <div className="wc-line">
        <button onClick={reveal}>{show ? 'Hide meanings' : 'Show meanings'}</button>
        <small>Help is free. Your hem earns the same skill.</small>
      </div>
    </>
  );
}
const desc = (row) => [...row].map((k) => ['plain', 'square', 'slash'][k]).join(' ');
export function Ruler({ a, row, board, choose, move, send, bind }) {
  const [hint, tell] = useState(false);
  const next = nextPull(a);
  const button = useRef(null);
  useEffect(() => {
    if (board.full) {
      button.current?.focus({ preventScroll: true });
      button.current?.scrollIntoView?.({ block: 'nearest' });
    }
  }, [board.full]);
  if (board.full)
    return (
      <div className="wc-cloth-win">
        <h3 role="status">All five rows match</h3>
        <button data-task="" ref={button} className="wc-main" onClick={bind}>
          Bind this hem
        </button>
        <p>Your work stays on this device. Try the pattern on before you wear it.</p>
      </div>
    );
  return (
    <>
      <div className="wc-thread-rows" role="group" aria-label="Select a row">
        {board.done.map((ok, k) => (
          <button
            key={k}
            aria-pressed={row === k}
            aria-label={'Row ' + (k + 1) + (ok ? ' matched' : ' to weave')}
            onClick={() => choose(k)}
          >
            {k + 1}
            <small>{ok ? 'Set' : 'Slide'}</small>
          </button>
        ))}
      </div>
      <div className="wc-thread-pulls">
        {directions.map((d, i) => (
          <button key={d} onClick={() => move(row, i ? 1 : -1)}>
            Slide {d}
          </button>
        ))}
      </div>
      <div aria-live="polite" className="wc-thread-count">
        Row {row + 1} · {board.done[row] ? 'Matched' : 'Find the pattern above'} · {a.moves}{' '}
        {a.moves === 1 ? 'pull' : 'pulls'}
        <span className="wc-thread-read">
          Target {desc(board.wanted[row])}. Cloth {desc(board.rows[row])}.
        </span>
      </div>
      <div className="wc-line">
        <button disabled={!a.previous.length} onClick={() => send({ type: 'undo' })}>
          Undo pull
        </button>
        <button
          onClick={() => {
            if (hint || send({ type: 'hint' })) tell(!hint);
          }}
        >
          {hint ? 'Hide guide' : 'Guide me'}
        </button>
      </div>
      {hint && next && (
        <p role="status">
          Row {next.row + 1} needs {next.n} {next.n === 1 ? 'pull' : 'pulls'} to the{' '}
          {next.move < 0 ? 'left' : 'right'}.
        </p>
      )}
      <details>
        <summary>Read the stitches as words</summary>
        <p>
          <b>Goal</b> · {desc(board.wanted[row])}
        </p>
        <p>
          <b>Cloth</b> · {desc(board.rows[row])}
        </p>
      </details>
    </>
  );
}
