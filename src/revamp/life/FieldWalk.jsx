import { useEffect, useRef, useState } from 'react';
import { Line } from '../thread/Reading.jsx';
import { useSettings } from '../shell/settings.js';
import { loadArt, paintBoard } from './paint.js';
import { plotLabels } from './catalog.js';
import { tiles, walks, today, inBounds, distance } from './fieldMarks.js';
import { activeFields } from './seasonWork.js';
import {
  request,
  sample,
  locationWords,
  coordinates,
  changeLine,
  help,
  finishLabel,
  titles,
  lineOk,
  bestNext,
  reached,
  bedName,
} from './fieldPaths.js';
import { leafStudy, pathArt } from './pathArt.js';
import './fieldWalk.css';

const dirs = { ArrowUp: -5, ArrowDown: 5, ArrowLeft: -1, ArrowRight: 1 };
const arDigits = '٠١٢٣٤٥';
function RouteMap({ farm, p, line, spot, move }) {
  const ref = useRef(null),
    touch = useRef(null),
    zone = useRef(null);
  const [source, setSource] = useState(null);
  const { reducedMotion } = useSettings();
  const head = line.at(-1);
  useEffect(() => {
    let live = true;
    const base = document.createElement('canvas');
    loadArt().then((art) => {
      if (!live) return;
      paintBoard(base, farm, p.place, null, art, true);
      setSource(base);
    });
    return () => {
      live = false;
    };
  }, [farm, p.place]);
  useEffect(() => {
    if (!source) return;
    const canvas = ref.current,
      g = canvas?.getContext('2d');
    if (!g) return;
    const paint = (n) => {
      g.drawImage(source, 0, 0);
      pathArt(g, farm, p, line, spot, n);
    };
    paint(0);
    if (
      reducedMotion ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
      line.length < 2
    )
      return;
    let frame,
      prev = -100;
    const tick = (now) => {
      if (!document.hidden && now - prev >= 112) {
        prev = now;
        paint(Math.floor(now / 115) % 12);
      }
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [source, farm, p, line, spot, reducedMotion]);
  const locate = (e) => {
    const rect = zone.current.getBoundingClientRect();
    const col = Math.floor(((e.clientX - rect.left) * 5) / rect.width),
      row = Math.floor(((e.clientY - rect.top) * 4) / rect.height);
    if (col >= 0 && col < 5 && row >= 0 && row < 4) return row * 5 + col;
  };
  const point = (e) => {
    const drag = touch.current;
    if (!drag || drag.id !== e.pointerId) return;
    const i = locate(e);
    if (i == null || i === drag.at) return;
    const a = drag.at;
    drag.at = i;
    // A quick sweep may skip a whole cell on a narrow phone. Only infer straight segments.
    if (
      a != null &&
      distance(a, i) > 1 &&
      (a % 5 === i % 5 || Math.floor(a / 5) === Math.floor(i / 5))
    ) {
      const stride = Math.sign(i - a) * (a % 5 === i % 5 ? 5 : 1);
      for (let k = a + stride; k !== i; k += stride) move(k);
    }
    move(i);
  };
  const press = (e) => {
    if (p.done || (e.isPrimary === false && e.pointerType !== 'mouse') || e.button !== 0) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    touch.current = { id: e.pointerId };
    point(e);
  };
  const key = (e) => {
    if (e.altKey || e.metaKey || e.ctrlKey || p.done) return;
    if (e.key === 'Backspace') {
      e.preventDefault();
      move(line.at(-2) ?? head);
      return;
    }
    if (!Object.hasOwn(dirs, e.key)) return;
    e.preventDefault();
    e.stopPropagation();
    const to = head + dirs[e.key];
    if (!inBounds(to) || distance(head, to) !== 1) return;
    move(to);
    zone.current.children[to]?.focus({ preventScroll: true });
  };
  return (
    <div className="hs-grove-board" dir="ltr">
      <div className="hs-grove-cols" aria-hidden="true">
        {tiles.slice(1, 6).map((i) => (
          <span key={i}>
            {i} · {arDigits[i]}
          </span>
        ))}
      </div>
      <div className="hs-grove-rows" aria-hidden="true">
        {tiles.slice(1, 5).map((i) => (
          <span key={i}>
            {i}
            <br />
            {arDigits[i]}
          </span>
        ))}
      </div>
      <div className="hs-grove-field">
        <canvas width="240" height="208" ref={ref} aria-hidden="true" />
        <div
          ref={zone}
          role="group"
          aria-label={titles[p.kind] + ' in ' + plotLabels[p.place]}
          className="hs-grove-grid"
          onPointerDown={press}
          onPointerMove={point}
          onPointerUp={() => {
            touch.current = null;
          }}
          onLostPointerCapture={() => {
            touch.current = null;
          }}
          onPointerCancel={() => {
            touch.current = null;
          }}
          onKeyDown={key}
        >
          {tiles.map((i) => {
            const title = coordinates(i) + ' · ' + bedName(farm[p.place][i]);
            return (
              <button
                type="button"
                key={i}
                aria-pressed={line.includes(i)}
                tabIndex={i === head ? 0 : -1}
                aria-current={head === i ? 'step' : undefined}
                title={title}
                aria-label={
                  title + (spot === i ? ' · Look here' : '') + (i === p.start ? ' · Start' : '')
                }
                onClick={(e) => {
                  if (!e.detail && !p.done) move(i);
                }}
              />
            );
          })}
        </div>
      </div>
    </div>
  );
}
function Leaf({ n }) {
  const ref = useRef(null);
  useEffect(() => {
    const g = ref.current?.getContext('2d');
    if (g) leafStudy(g, n);
  }, [n]);
  return <canvas width="76" height="50" ref={ref} aria-hidden="true" />;
}
function Inspect({ p, leaf, choose }) {
  const s = sample(p);
  return (
    <div className="hs-leaves">
      <b>Which leaf did the keeper describe?</b>
      <div>
        {s.choices.map(({ n, name }) => (
          <button
            className="hs-leaf"
            type="button"
            aria-label={name}
            key={n}
            aria-pressed={leaf === n}
            onClick={() => choose(n)}
          >
            <Leaf n={n} />
            <span>{name}</span>
          </button>
        ))}
      </div>
      {leaf != null && (
        <p role="status">
          {leaf === s.correct
            ? s.note
            : 'That leaf has a different mark. Look at the edge and the middle.'}
        </p>
      )}
    </div>
  );
}
function Walk({ farm, p, act, finish }) {
  const [line, draw] = useState(() => p.done || [p.start]);
  const [meaning, explain] = useState(false),
    [spot, show] = useState(null);
  const [why, say] = useState(''),
    [leaf, choose] = useState(null);
  const route = useRef(line);
  const tip = line.at(-1),
    hit = lineOk(p, line),
    check = p.kind === 'patrol' && hit;
  const witness = check ? sample(p) : null;
  const stage = p.via != null && line.includes(p.via) ? 1 : 0;
  const clues = check ? [[witness.ar, witness.en]] : [locationWords(p)[stage]];
  const notice = useRef(null);
  const beds = reached(farm, p, line),
    want = p.via != null && !line.includes(p.via) ? p.via : p.end;
  function go(i) {
    if (p.done) return;
    const [next, msg] = changeLine(p, route.current, i);
    say(msg);
    if (next === route.current) return;
    route.current = next;
    draw(next);
    choose(null);
    show(null);
  }
  function hint() {
    const n = bestNext(p, line);
    if (n != null) {
      show(n);
      say('One step to ' + coordinates(n) + '.');
    } else {
      say('The path is boxed in. Step back or begin again.');
      show(null);
    }
  }
  function send() {
    act({ type: 'fieldPath', kind: p.kind, path: line, day: p.day, place: p.place, leaf });
  }
  useEffect(() => {
    if (!hit || p.done) return;
    const node = notice.current;
    if (node && node.getBoundingClientRect().top > window.innerHeight - 120)
      node.scrollIntoView({ block: 'center', behavior: 'instant' });
  }, [hit, p.done]);
  const full = p.done || hit;
  return (
    <div className="hs-field-walk">
      <div className="hs-line-task">
        <div className="hs-line-top">
          <strong>
            {p.done
              ? 'Done for today'
              : check
                ? 'One leaf'
                : hit
                  ? 'There it is'
                  : p.via != null
                    ? stage
                      ? '2 · Find the crop'
                      : '1 · Find flowers'
                    : titles[p.kind]}
          </strong>
          {!p.done && (
            <button type="button" onClick={() => explain(!meaning)} aria-pressed={meaning}>
              {meaning ? 'Hide meaning' : 'Show meaning'}
            </button>
          )}
        </div>
        {p.done ? (
          <p>
            {p.kind === 'water'
              ? 'Your channel will run on the next rest. It supports fruit branches and leaves growing beds wet tomorrow.'
              : p.kind === 'bloom'
                ? 'Bees can now reach the crops after the flowers. Orchard trees benefit in their season.'
                : sample(p).note + ' No new pests can settle on this path tonight.'}
          </p>
        ) : (
          clues.map(([ar, en, n]) => (
            <div
              className="hs-line-ar"
              aria-live="polite"
              data-hit={n != null && line.includes(n)}
              key={ar}
            >
              <Line ar={ar} />
              {meaning && <p>{en}</p>}
            </div>
          ))
        )}
      </div>
      <RouteMap {...{ farm, p, line, spot }} move={go} />
      <div className="hs-line-actions" ref={notice}>
        <div className="hs-line-caption" aria-live="polite">
          <strong>
            {bedName(farm[p.place][tip])} · {coordinates(tip)}
          </strong>
          <span>
            {p.done
              ? line.length === 2
                ? '1 step'
                : line.length - 1 + ' steps'
              : p.limit - line.length === 1
                ? '1 step left'
                : p.limit - line.length + ' steps left'}
          </span>
        </div>
        {why && <p role="status">{why}</p>}
        {check && !p.done && <Inspect {...{ p, leaf, choose }} />}
        {p.done ? (
          <button className="hs-primary" onClick={() => finish(p.end)}>
            Visit {bedName(farm[p.place][p.end])}
          </button>
        ) : full ? (
          <button
            className="hs-primary"
            disabled={!!witness && leaf !== witness.correct}
            onClick={send}
          >
            {finishLabel[p.kind]}
          </button>
        ) : (
          <>
            <p>{help[p.kind]}</p>
            <div className="hs-row">
              <button
                type="button"
                onClick={() => {
                  show(want);
                  say('Look for the gold corners at ' + coordinates(want) + '.');
                }}
              >
                Mark the spot
              </button>
              <button type="button" onClick={hint}>
                Hint for one step
              </button>
            </div>
          </>
        )}
        {!p.done && (
          <div className="hs-row">
            <button type="button" disabled={line.length === 1} onClick={() => go(line.at(-2))}>
              Step back
            </button>
            <button type="button" disabled={line.length === 1} onClick={() => go(p.start)}>
              Start again
            </button>
          </div>
        )}
        <small>
          {beds.length > 0
            ? 'On your line · ' + beds.map((i) => bedName(farm[p.place][i])).join(' · ')
            : 'Only beds on your line benefit.'}
        </small>
        {!p.done && !hit && (
          <small>
            Tap or drag one square at a time from the marker. Turn at any square. Arrow keys move.
            Backspace undoes a step.
          </small>
        )}
      </div>
    </div>
  );
}
export function FieldWalk({ farm, place, act, navigate, index, focusName }) {
  const [kind, select] = useState(walks.includes(focusName) ? focusName : 'water');
  const p = request(farm, place, kind);
  const done = today(farm, place);
  const finish = (i) => navigate(place, 'Collect', i);
  const key = [kind, p.day, p.start, p.via, p.end, p.limit, !!p.done].join('/');
  return (
    <section className="hs-walk-route" aria-label="Walk the rows">
      <div className="hs-line-top">
        <button type="button" onClick={() => finish(index)}>
          Back to beds
        </button>
        <select
          aria-label="Walk in"
          value={place}
          onChange={(e) => navigate(e.target.value, 'Rounds', null, kind)}
        >
          {activeFields.map((n) => (
            <option value={n} key={n}>
              {plotLabels[n]}
            </option>
          ))}
        </select>
      </div>
      <div role="group" aria-label="Choose a round" className="hs-line-menu">
        {walks.map((k) => (
          <button type="button" aria-pressed={k === kind} key={k} onClick={() => select(k)}>
            {titles[k]}
            {done[k] && <small> · Done</small>}
          </button>
        ))}
      </div>
      {p.missing ? (
        <div className="hs-field-card">
          <p>{p.missing}</p>
          <div className="hs-row">
            <button className="hs-primary" onClick={() => navigate(place, 'Plant', null, p.supply)}>
              Find {p.supply.toLowerCase()}
            </button>
            <button onClick={() => finish(index)}>See plots</button>
          </div>
        </div>
      ) : (
        <Walk key={key} {...{ farm, p, act, finish }} />
      )}
    </section>
  );
}
