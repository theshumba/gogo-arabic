import { useEffect, useRef, useState } from 'react';
import { PLAYER_LOOKS } from '../shell/looks.js';
import { inspectBed } from './gardens.js';
import { labels } from './farm.js';
import { visiting } from './requests.js';
import { MealNote, SharedOffer } from './Tasting.jsx';
import { MealArt } from './MealArt.jsx';
import { spaces, interior, arabic, findPiece, byRecipe, designFor } from './catalog.js';
import { drawWalker, doorstep, pathTo, walkFrame, restPose, neighbour } from './walk.js';
import { ambience, headerHeight, paintBoard, loadArt } from './paint.js';
import { RoomControls } from './RoomWalk.jsx';
import { JoineryControls } from './JoineryStudio.jsx';
import { SideActions } from './SuiteBuilder.jsx';
import { Arabic, Pick } from './Common.jsx';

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
  fit,
  arrive,
  peace,
  preview,
  sky,
  lens,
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
    const displayed = preview ? { ...farm, [place]: { ...farm[place], [index]: preview } } : farm;
    paintBoard(scene, displayed, place, destination ?? index, assets, photo, walking, lens);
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
        const settled =
          peace && restPose(scene, assets, row, place, index, farm[place][index], fit);
        if (!settled && (walking || peace))
          drawWalker(scene, assets, row, pose || { ...initial, dir: facing.current }, fit);
        ambience(scene, farm, place, motion ? time : 0, sky);
      }
      if (motion && (pose || peace || !interior(place))) frame = requestAnimationFrame(advance);
    }
    advance(start);
    return () => cancelAnimationFrame(frame);
  }, [
    farm,
    place,
    index,
    photo,
    canvas,
    walking,
    destination,
    row,
    fit,
    peace,
    assets,
    sky,
    preview,
    lens,
  ]);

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
            const name =
              labels(farm[place][i]) +
              (lens && lens !== 'Plots' ? ' · ' + inspectBed(farm, place, i, lens).advice : '');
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

export function TableService({ farm, place, index, busy, act, relax, navigate, selected = '' }) {
  const [selection, choose] = useState(selected);
  const meal = farm.lastMeal;
  const visitor = farm.privateGuest || visiting(farm, place);
  if (meal?.day === farm.day && meal.place === place && meal.i === index && byRecipe[meal.name]) {
    return (
      <div className="hs-feature hs-supper">
        <MealArt recipe={byRecipe[meal.name]} />
        <div>
          <strong>{meal.name}</strong>
          <MealNote {...{ farm, meal, navigate }} />
          <div className="hs-row">
            <button disabled={busy} onClick={relax}>
              {visitor?.table === index ? 'Eat with ' + visitor.guest.name : 'Sit down to eat'}
            </button>
            <button disabled={busy} onClick={() => act({ type: 'clearTable' })}>
              Clear meal
            </button>
          </div>
        </div>
      </div>
    );
  }
  const stock = Object.keys(farm.dishes).filter((name) => byRecipe[name] && farm.dishes[name]);
  if (!stock.length)
    return farm.privateGuest ? (
      <button disabled={busy} onClick={() => navigate('Kitchen')}>
        Cook for {visitor.guest.name}
      </button>
    ) : null;
  const name = stock.includes(selection) ? selection : stock[0];
  return (
    <div className="hs-ticket hs-form">
      <Pick label="From the pantry" options={stock} selected={name} onChange={choose} />
      <SharedOffer {...{ farm, name }} />
      <button
        disabled={busy}
        onClick={() => act({ type: 'serve', name, table: { place, i: index } })}
      >
        {visitor ? 'Share with ' + visitor.guest.name : 'Serve here'} · {name} × {farm.dishes[name]}
      </button>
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
  roving,
  controls,
  canReset,
  carrying,
  navigate,
  relax,
}) {
  const busy = destination !== null;
  const c = farm[place][index];
  const name = labels(c);
  const piece = findPiece(c?.item);
  const design = piece && designFor(piece.s);
  return (
    <>
      <h3>{design?.main?.title || piece?.shape || name}</h3>
      <Arabic name={name} />
      {action.note && <p>{action.note}</p>}
      {!roving && (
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
      )}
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
      <SideActions {...{ farm, place, index, interact }} disabled={busy} />
      {design?.plan && (
        <JoineryControls
          key={place + index + c.item}
          {...{ farm, place, index, busy, act, relax }}
          cell={c}
          walking
        />
      )}
      {roving && !carrying && design?.slots > 0 && ['tea', 'serve'].includes(design.use) && (
        <TableService {...{ farm, place, index, busy, act, relax, navigate }} />
      )}
      {action.read && readIndex != null && (
        <div className="hs-row">
          <strong>{Object.keys(arabic)[readIndex]}</strong>
          <Arabic name={Object.keys(arabic)[readIndex]} />
        </div>
      )}
      {roving ? (
        <>
          <RoomControls {...{ farm, place, controls, busy }} />
          <p>
            Tap a plot to walk there. Hold arrows or WASD to move freely. E uses furniture or opens
            a nearby door.{design?.main && ' Q and R use the left and right fittings.'}
          </p>
        </>
      ) : (
        <p>
          Tap a plot to walk there. Tap again to interact. Use arrows or WASD to walk and E to
          interact.
        </p>
      )}
      <details ref={dresser}>
        <summary>Outfit · {look.label}</summary>
        {canReset && (
          <button disabled={busy} onClick={() => act({ type: 'outfit', name: '' })}>
            Use story outfit
          </button>
        )}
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
