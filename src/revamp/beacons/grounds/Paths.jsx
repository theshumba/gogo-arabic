import { useMemo, useRef, useState, useEffect } from 'react';
import { paint as ink } from '../../art/craft/pixel.js';
import { paint, loadArt } from '../courtArt.js';
import { tick } from '../arena.js';
import { xy, tile, lanes, camps, siteAt } from '../court.js';
import { decoders } from '../circuit/signals.js';
import { secondSeat } from '../circuit/rules.js';
import { routeCall } from './phrases.js';
import { nameCell, pitchOf, isPlayable } from './maps.js';
import { footing } from './feet.js';

// A rehearsal is one simulated order, then no further input. It plans
// around today's formation, moving gates and stops. Only committing the
// order advances the actual game. Holding a key can always interrupt it.
export function routePreview(start, to, via = null, seat = 0) {
  let g = start;
  const path = [g.people[seat].pos],
    lane = lanes.findIndex((l) => l.cell === to);
  const reached = () =>
    lane >= 0 ? siteAt(g.people[seat].pos) === lane : g.people[seat].pos === to;
  const order = via == null ? { goal: to } : { goal: via, after: to };
  const issue = seat
    ? Object.fromEntries(Object.entries(order).map(([k, v]) => ['two_' + k, v]))
    : order;
  while (
    (!reached() || (via != null && !path.includes(via))) &&
    g.tick - start.tick < 30 &&
    g.tick < 180
  ) {
    g = tick(g, g === start ? issue : {});
    const p = g.people[seat];
    if (p.via != null) path.push(p.via);
    if (p.pos !== path.at(-1)) path.push(p.pos);
  }
  return { start, g, path, done: reached() && (via == null || path.includes(via)), order };
}
export function SightLine({ start, path, via = null, onTap, seat = 0 }) {
  const ref = useRef(null);
  const [images, setImages] = useState(null);
  useEffect(() => {
    let active = true;
    loadArt()
      .then((a) => {
        if (active) setImages(a);
      })
      .catch(() => {
        if (active) setImages(false);
      });
    return () => {
      active = false;
    };
  }, []);
  useEffect(() => {
    if (!images || !ref.current) return;
    paint(ref.current, images, start, 0, 1, seat);
    const ctx = ref.current.getContext('2d');
    for (let i = 1; i < path.length; i++) {
      const [a, b] = xy(path[i - 1]),
        [x, y] = xy(path[i]);
      for (let k = 1; k <= 4; k++) {
        const dx = a * 16 + 8 + (x - a) * 4 * k,
          dy = b * 16 + 8 + (y - b) * 4 * k;
        ctx.fillStyle = ink.ink;
        ctx.fillRect(dx - 2, dy - 2, 4, 4);
        ctx.fillStyle = ink.ivory;
        ctx.fillRect(dx - 1, dy - 1, 2, 2);
      }
    }
    if (via != null) {
      const [x, y] = xy(via);
      for (let a = 0; a < 2; a++) {
        ctx.fillStyle = a ? ink.gilt : ink.ink;
        const pos = [x * 16 + a, y * 16 + a],
          size = 16 - a * 2;
        for (const i of [0, size - 2]) {
          ctx.fillRect(pos[0] + i, pos[1], 2, size);
          ctx.fillRect(pos[0], pos[1] + i, size, 2);
        }
      }
    }
  }, [images, path, start, via, seat]);
  return (
    <>
      <canvas
        ref={ref}
        width="400"
        height="240"
        className="ba-pitch"
        aria-label="Tap an open square to rehearse a run."
        onClick={(e) => {
          const r = e.currentTarget.getBoundingClientRect();
          const cell = tile(
            Math.floor((25 * (e.clientX - r.left)) / r.width),
            Math.floor((15 * (e.clientY - r.top)) / r.height)
          );
          if (isPlayable(pitchOf(start), cell)) onTap(cell);
        }}
      />
      {images === false && <p role="alert">Picture unavailable. You can use the route buttons.</p>}
    </>
  );
}
export function PlanRun({ g, p, send, back }) {
  const [lane, choose] = useState(g.hot);
  const [via, waypoint] = useState(null);
  const seat = p === g.people[0] ? 0 : secondSeat(g.config);
  const m = pitchOf(g);
  const target = lanes[lane].cell;
  const preview = useMemo(() => routePreview(g, target, via, seat), [g, target, via, seat]);
  const runner = preview.g.people[seat];
  const call = routeCall(g);
  const stops = [
    ...camps.map((c) => [c.cell, c.name]),
    ...decoders.map((c) => [c, 'Blue diamond']),
    ...[...m.fast].map((c) => [c, 'Quick mat']),
  ];
  const tap = (cell) => {
    const idx = siteAt(cell) >= 0 ? siteAt(cell) : lanes.findIndex((l) => l.cell === cell);
    if (idx >= 0) choose(idx);
    else waypoint(cell === via ? null : cell);
  };
  return (
    <>
      <div className="ba-line">
        <strong>
          Plan a run · {m.title} · {m.crossing}
        </strong>
        <button onClick={back}>Back to pitch</button>
      </div>
      <div className="ba-field">
        <section>
          <SightLine start={g} path={preview.path} via={via} onTap={tap} seat={seat} />
          <p role="status">
            {preview.done
              ? 'At ' + lanes[lane].name + ' in ' + (preview.g.tick - g.tick) + ' beats.'
              : preview.g.tick === 180
                ? 'The match may end before you get there.'
                : 'Still moving or blocked after 30 beats.'}{' '}
            {runner.pads - p.pads} quick mats · {runner.sunk - p.sunk} beats lost.
          </p>
          <small>
            Projected run with no further orders. A new instruction or another player’s turn can
            change the line.
          </small>
        </section>
        <section>
          <b>1 · Pick a lane</b>
          <div className="ba-orders">
            {lanes.map((l, i) => (
              <button key={l.name} onClick={() => choose(i)} aria-pressed={i === lane}>
                {l.name}
              </button>
            ))}
          </div>
          <label>
            2 · Via
            <select
              value={via ?? ''}
              onChange={(e) => waypoint(e.target.value === '' ? null : Number(e.target.value))}
            >
              <option value="">Direct</option>
              {via != null && !stops.some(([id]) => id === via) && (
                <option value={via}>Square {nameCell(via)}</option>
              )}
              {stops.map(([id, label]) => (
                <option key={id} value={id}>
                  {label} · {nameCell(id)}
                </option>
              ))}
            </select>
          </label>
          <p>Tap a square to add a stop. Tap the same square to clear it. {m.advice}</p>
          <button
            className="ba-main"
            onClick={() => {
              send({ ...preview.order, planRun: true });
              back();
            }}
          >
            Start this run
          </button>
          <p>{footing}</p>
          {call && (
            <p>
              Route call ·{' '}
              <bdi dir="rtl" lang="ar" className="ba-lang">
                {call.phrase}
              </bdi>
            </p>
          )}
          <small>
            Planning pauses the match. Starting costs one beat. Another lane, step or stop order
            cancels the route.
          </small>
        </section>
      </div>
    </>
  );
}
