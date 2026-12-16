import { useRef, useState, useEffect } from 'react';
import { visiting } from './requests.js';
import { loadArt } from './paint.js';
import { labels } from './farm.js';
import { directions } from './walk.js';
import { roomLabels, wallHeight } from './furnishings.js';
import {
  createRover,
  doors,
  fieldFor,
  landing,
  roomWidth,
  roomHeight,
  cols,
  rows,
  atPlot,
} from './roomMotion.js';
import { cameraFor, roomLayers, drawOnFoot } from './roomLayers.js';

// Movement lives in one animation loop. Only arrivals and changes of plot
// notify the editor. No writes to the household ledger while walking.
export default function RoomWalk(props) {
  const { farm, place, photo, canvas, controls, zoom, entry } = props;
  const [art, ready] = useState(null);
  const map = useRef(null),
    live = useRef(props),
    rover = useRef(null),
    snapshot = useRef(null);
  live.current = props;
  const scale = zoom ? 2 : 1;
  const visitor = useRef(null);
  useEffect(() => {
    let current = true;
    loadArt().then((assets) => {
      if (current) ready(assets);
    });
    return () => {
      current = false;
    };
  }, []);
  useEffect(() => {
    if (!art) return;
    const { index } = live.current;
    // A household change (for example putting an invitation away) can arrive mid-route.
    // The new layout needs a fresh collision map and must not strand a busy control.
    if (live.current.destination != null) live.current.travel(null);
    const clear = fieldFor(farm[place]);
    const start = entry.current?.place === place ? entry.current.point : rover.current?.position();
    const born = start && clear(start) ? start : landing(index);
    entry.current = null;
    rover.current = createRover(born, clear);
    snapshot.current = roomLayers(farm, place);
    const guest = farm.privateGuest || visiting(farm, place);
    if (!guest) {
      visitor.current = null;
    } else {
      const at = landing(guest.at);
      const here = visitor.current?.id === guest.id && visitor.current.walker.position();
      const walker = createRover(
        here && clear(here) ? here : { x: roomWidth / 2, y: wallHeight + 8 },
        clear
      );
      walker.travel({ x: at.x + 16, y: at.y }, { wait: true });
      visitor.current = { id: guest.id, walker, row: guest.guest.row };
    }
  }, [art, farm, entry, place]);
  useEffect(() => {
    if (!art || !rover.current) return;
    const cur = rover.current,
      view = canvas.current,
      scene = document.createElement('canvas');
    scene.width = roomWidth;
    scene.height = roomHeight;
    const g = view.getContext('2d');
    g.imageSmoothingEnabled = false;
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
    let time = performance.now(),
      frame = null,
      active = true;
    let lastIndex = live.current.index;
    function wake() {
      if (!active || frame !== null) return;
      time = performance.now();
      frame = requestAnimationFrame(loop);
    }
    function loop(ms) {
      frame = null;
      const pose = cur.advance(ms - time, reduced);
      const company = visitor.current;
      const guest = company?.walker.advance(ms - time, reduced || photo);
      time = ms;
      const state = live.current;
      drawOnFoot(
        scene,
        snapshot.current,
        pose,
        art,
        state,
        guest && {
          ...guest,
          row: company.row,
          dir: guest.moving ? guest.dir : pose.x < guest.x ? 'left' : 'right',
        }
      );
      const cam = cameraFor(pose, scale);
      g.drawImage(scene, cam.x, cam.y, cam.width, cam.height, 0, 0, cam.width, cam.height);
      if (map.current)
        map.current.style.transform =
          'translate(' + (-100 * cam.x) / roomWidth + '%,' + (-100 * cam.y) / roomHeight + '%)';
      if (pose.arrived) {
        const { door, at, use } = pose.arrived;
        if (door) {
          if (door.entry) entry.current = { place: door.to, point: door.entry };
          state.navigate(door.to);
          return;
        }
        lastIndex = at;
        state.arrive(at);
        if (use) state.interact(use, true);
        frame = requestAnimationFrame(loop);
        return;
      }
      if (!pose.busy && !photo && pose.index !== lastIndex) {
        lastIndex = pose.index;
        state.focusPlot(pose.index);
      }
      if (pose.moving || guest?.moving) frame = requestAnimationFrame(loop);
    }
    function stop() {
      cur.cancel();
      live.current.travel(null);
      wake();
    }
    function walk(dir, hold = true) {
      if (photo) return;
      if (live.current.destination != null) live.current.travel(null);
      cur.press(dir, hold);
      wake();
    }
    function visit(at, use) {
      if (photo) return;
      const state = live.current,
        part = typeof use === 'string' ? use : undefined;
      const spot = landing(at, part, state.farm[place][at]?.turn || 0);
      if (part && at === state.index && cur.near(spot) && state.destination == null) {
        state.interact(part);
        return;
      }
      if (cur.travel(spot, { at, use: part })) {
        state.travel(at);
        wake();
      }
    }
    function through(door) {
      if (photo) return;
      if (cur.travel({ x: door.x, y: door.y }, { door })) {
        live.current.travel(atPlot(door));
        wake();
      }
    }
    function activate(part) {
      if (photo || live.current.destination != null) return;
      const door = (farm.privateExits || doors(place)).find((d) => cur.near(d));
      if (!part && door) through(door);
      else visit(live.current.index, part || 'main');
    }
    function key(e) {
      if (
        photo ||
        e.altKey ||
        e.ctrlKey ||
        e.metaKey ||
        e.target?.matches?.('select,textarea,input,[contenteditable]')
      )
        return;
      const dir = directions[e.code];
      if (dir) {
        e.preventDefault();
        if (!e.repeat) walk(dir);
        return;
      }
      if (e.repeat || live.current.destination != null) return;
      if (e.code === 'KeyE' || e.code === 'KeyZ') {
        e.preventDefault();
        activate();
      }
      if (
        (e.code === 'KeyQ' || e.code === 'KeyR') &&
        live.current.farm[place][live.current.index]?.item?.includes(' / ')
      ) {
        e.preventDefault();
        activate(e.code === 'KeyQ' ? 'left' : 'right');
      }
    }
    const release = (e) => {
      if (directions[e.code]) cur.release(directions[e.code]);
    };
    const blur = () => cur.release();
    controls.current = {
      walk,
      release: (dir) => cur.release(dir),
      through,
      use: activate,
      visit,
      stop,
      draw: wake,
    };
    if (!photo) {
      window.addEventListener('keydown', key);
      window.addEventListener('keyup', release);
      window.addEventListener('blur', blur);
    }
    loop(time);
    return () => {
      active = false;
      if (frame !== null) cancelAnimationFrame(frame);
      controls.current = null;
      cur.release();
      window.removeEventListener('keydown', key);
      window.removeEventListener('keyup', release);
      window.removeEventListener('blur', blur);
    };
  }, [art, farm, place, photo, canvas, controls, entry, scale]);
  useEffect(() => {
    controls.current?.draw();
  }, [controls, props.row, props.index, props.destination, props.peace]);
  function tap(i) {
    const c = controls.current;
    if (i === props.index && props.destination == null) c?.use('main');
    else c?.visit(i);
  }
  return (
    <div className="hs-scene hs-room-board">
      <canvas
        ref={canvas}
        width={roomWidth / scale}
        height={roomHeight / scale}
        role="img"
        aria-label={
          farm.privateTitle
            ? 'Walking in ' + farm.privateTitle.toLowerCase()
            : 'Walking in the ' + roomLabels[place].toLowerCase()
        }
      />
      {!photo && (
        <div
          className="hs-window"
          ref={map}
          style={{ width: scale * 100 + '%', height: scale * 100 + '%' }}
        >
          {(farm.privateExits || doors(place)).map((door) => (
            <button
              className="hs-door"
              key={door.to}
              aria-label={'Walk to ' + door.title}
              title={door.title}
              onClick={() => controls.current?.through(door)}
              style={{ left: (door.x / roomWidth) * 100 + '%' }}
            />
          ))}
          <div
            className="hs-map"
            style={{
              top: (wallHeight / roomHeight) * 100 + '%',
              gridTemplateColumns: 'repeat(' + cols + ',1fr)',
            }}
          >
            {Array.from({ length: cols * rows }, (_, i) => {
              const name = labels(farm[place][i]);
              return (
                <button
                  key={i}
                  title={name}
                  onClick={() => tap(i)}
                  aria-pressed={props.index === i}
                  aria-label={'Plot ' + (i + 1) + ' · ' + name}
                />
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}

export function RoomControls({ place, controls, busy, farm }) {
  return (
    <div className="hs-room-controls">
      <strong>Doorways</strong>
      <div className="hs-open-doors">
        {(farm?.privateExits || doors(place)).map((door) => (
          <button key={door.to} disabled={busy} onClick={() => controls.current?.through(door)}>
            {door.title}
          </button>
        ))}
      </div>
    </div>
  );
}
export function StepPad({ controls }) {
  return (
    <div className="hs-step">
      {['up', 'left', 'down', 'right'].map((dir, i) => {
        const letGo = () => controls.current?.release(dir);
        return (
          <button
            key={dir}
            aria-label={'Walk ' + dir}
            onPointerDown={(e) => {
              if (e.button !== 0) return;
              e.currentTarget.setPointerCapture(e.pointerId);
              controls.current?.walk(dir);
            }}
            onPointerUp={letGo}
            onPointerCancel={letGo}
            onLostPointerCapture={letGo}
            onClick={(e) => {
              if (!e.detail) controls.current?.walk(dir, false);
            }}
          >
            {['↑', '←', '↓', '→'][i]}
          </button>
        );
      })}
    </div>
  );
}
