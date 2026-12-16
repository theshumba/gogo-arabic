import { useEffect, useRef, useState } from 'react';
import { PLAYER_LOOKS } from '../shell/looks.js';
import { labels } from './farm.js';
import { spaces, interior, arabic, findPiece } from './catalog.js';
import { drawWalker, doorstep, pathTo, walkFrame, restPose, neighbour } from './walk.js';
import { ambience, headerHeight, paintBoard, loadArt } from './paint.js';
import { Arabic } from './Common.jsx';

export function Board({
  farm,
  place,
  index,
  choose,
  photo,
  canvas,
  walking,
  destination,
  row,
  arrive,
  peace,
  sky,
}) {
  const [assets, showArt] = useState(null);
  const callbacks = useRef({});
  callbacks.current.arrive = arrive;
  const [cols, rows, w, h] = spaces[place];
  const top = headerHeight(place);
  const facing = useRef('down');
  useEffect(() => {
    let active = true;
    loadArt().then((art) => {
      if (active) showArt(art);
    });
    return () => {
      active = false;
    };
  }, []);
  useEffect(() => {
    const scene = canvas.current;
    if (!scene || !assets) return;
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)').matches === false;
    const legs = walking && destination !== null ? pathTo(place, index, destination) : [];
    paintBoard(scene, farm, place, destination ?? index, assets, photo, walking);
    const background = document.createElement('canvas');
    background.width = scene.width;
    background.height = scene.height;
    background.getContext('2d').drawImage(scene, 0, 0);
    const g = scene.getContext('2d');
    const start = performance.now();
    const initial = doorstep(place, index);
    let frame,
      lastTime = -Infinity;
    function advance(time) {
      const pose = walkFrame(legs, motion ? Math.max(0, time - start) : Infinity);
      if (destination != null && !pose) {
        facing.current = legs.at(-1)?.dir || 'down';
        callbacks.current.arrive(destination);
        return;
      }
      if (pose || time - lastTime >= 100) {
        lastTime = time;
        g.drawImage(background, 0, 0);
        const settled = peace && restPose(scene, assets, row, place, index, farm[place][index]);
        if (!settled && (walking || peace))
          drawWalker(scene, assets, row, pose || { ...initial, dir: facing.current });
        ambience(scene, farm, place, motion ? time : 0, sky);
      }
      if (motion && (pose || peace || !interior(place))) frame = requestAnimationFrame(advance);
    }
    advance(start);
    return () => cancelAnimationFrame(frame);
  }, [farm, place, index, photo, canvas, walking, destination, row, peace, assets, sky]);

  return (
    <div className="hs-scene">
      <canvas ref={canvas} width={w * cols} height={h * rows + top} aria-hidden="true" />
      {!photo && (
        <div
          className="hs-map"
          style={{
            gridTemplateColumns: 'repeat(' + cols + ',1fr)',
            top: (100 * top) / (h * rows + top) + '%',
          }}
        >
          {Array.from({ length: cols * rows }, (_, i) => {
            const name = labels(farm[place][i]);
            return (
              <button
                key={i}
                onClick={() => choose(i)}
                aria-pressed={i === index}
                aria-label={'Plot ' + (i + 1) + ' · ' + name}
                title={name}
                onKeyDown={(e) => {
                  if (walking) return;
                  const dir = {
                    ArrowRight: 'right',
                    ArrowLeft: 'left',
                    ArrowDown: 'down',
                    ArrowUp: 'up',
                  }[e.key];
                  if (!dir) return;
                  e.preventDefault();
                  const to = neighbour(place, i, dir);
                  e.currentTarget.parentElement.children[to].focus();
                  choose(to);
                }}
              />
            );
          })}
        </div>
      )}
    </div>
  );
}

export function WalkPanel({
  farm,
  place,
  index,
  look,
  go,
  interact,
  destination,
  action,
  act,
  dresser,
  readIndex,
}) {
  const busy = destination !== null;
  const c = farm[place][index];
  const name = labels(c);
  const piece = findPiece(c?.item);
  return (
    <>
      <h3>{piece?.shape || name}</h3>
      <Arabic name={name} />
      {action.note && <p>{action.note}</p>}
      <div className="hs-step">
        {['up', 'left', 'down', 'right'].map((dir, i) => {
          const to = neighbour(place, index, dir);
          return (
            <button
              key={dir}
              disabled={busy || to === index}
              aria-label={'Walk ' + dir}
              onClick={() => go(to)}
            >
              {['↑', '←', '↓', '→'][i]}
            </button>
          );
        })}
      </div>
      <button
        className="hs-primary hs-action"
        disabled={busy || action.disabled}
        onClick={interact}
      >
        {busy
          ? 'Walking to plot ' + (destination + 1)
          : action.read && readIndex != null
            ? 'Next garden word'
            : action.label}
      </button>
      {action.read && readIndex != null && (
        <div className="hs-row">
          <strong>{Object.keys(arabic)[readIndex]}</strong>
          <Arabic name={Object.keys(arabic)[readIndex]} />
        </div>
      )}
      <p>
        Tap a plot to walk there. Tap again to interact. Use arrows or WASD to walk and E to
        interact.
      </p>
      <details ref={dresser}>
        <summary>Outfit · {look.label}</summary>
        <div className="hs-looks">
          {PLAYER_LOOKS.map((l) => (
            <button
              key={l.id}
              disabled={busy}
              aria-pressed={look.id === l.id}
              onClick={() => act({ type: 'outfit', name: l.id })}
            >
              {l.label}
            </button>
          ))}
        </div>
      </details>
    </>
  );
}
