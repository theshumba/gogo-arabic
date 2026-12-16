import { forwardRef, useEffect, useImperativeHandle, useRef, useState } from 'react';
import { useSettings } from '../shell/settings.js';
import { artwork, paintTrail } from './trailArt.js';
import { atFeature, distance, maps, pathTo, xy, tile, neighboursOf } from './grounds.js';
import { zone, walk } from './wildlife.js';
const keys = {
  ArrowLeft: -1,
  a: -1,
  ArrowRight: 1,
  d: 1,
  ArrowUp: -20,
  w: -20,
  ArrowDown: 20,
  s: 20,
};
const direction = { 1: 2, '-1': 1, 20: 0, '-20': 3 };

function useArt() {
  const [pictures, setPictures] = useState(null);
  useEffect(() => {
    let here = true;
    artwork()
      .then((v) => {
        if (here) setPictures(v);
      })
      .catch(() => {
        if (here) setPictures(false);
      });
    return () => {
      here = false;
    };
  }, []);
  return pictures;
}
function errorMessage() {
  return <p role="status">The picture could not load. Use the route buttons below.</p>;
}

export function Still({ view, download = false }) {
  const ref = useRef(null);
  const pictures = useArt();
  useEffect(() => {
    if (pictures) paintTrail(ref.current, pictures, view, view.frame ?? 0);
  }, [pictures, view]);
  function exportPhoto() {
    const a = document.createElement('a'),
      copy = document.createElement('canvas');
    copy.width = 1280;
    copy.height = 768;
    const c = copy.getContext('2d');
    c.imageSmoothingEnabled = false;
    c.drawImage(ref.current, 0, 0, 1280, 768);
    a.download = 'Field guide ' + view.serial + '.png';
    a.href = copy.toDataURL('image/png');
    a.click();
  }
  return (
    <>
      <canvas ref={ref} width="320" height="192" aria-label={maps[view.site].name} />
      {download && pictures && <button onClick={exportPhoto}>Save picture</button>}
      {pictures === false && errorMessage()}
    </>
  );
}

// A route is temporary. Only a completed walk is committed to the guide. If an
// encounter or a tab changes mid-walk, the stale movement cannot overwrite it.
export const TrailBoard = forwardRef(function TrailBoard(
  { s, view, onStop, onBump, sound, onTravel },
  ref
) {
  const el = useRef(null),
    motion = useRef(null),
    latest = useRef(null),
    clock = useRef(0);
  const [busy, setBusy] = useState(false);
  const settings = useSettings();
  const pictures = useArt();
  const map = maps[s.site],
    pos = zone(s).position;
  latest.current = { s, view, onStop, onBump, sound };
  function arrive(next, target, dir) {
    motion.current = null;
    setBusy(false);
    onTravel(false);
    onStop(next, target, dir);
  }
  function jump(target) {
    if (motion.current || target == null) return;
    const path = pathTo(map, pos, target);
    if (!path) {
      sound?.shot('bump');
      onBump();
      return;
    }
    const dir =
      direction[target - (path.at(-1) ?? pos)] ??
      direction[(path.at(-1) ?? pos) - (path.at(-2) ?? pos)] ??
      view.dir;
    if (settings.reducedMotion || !pictures || !path.length) {
      let next = s;
      for (const dest of path) next = walk(next, dest, zone(next).position);
      arrive(next, target, dir);
      return;
    }
    motion.current = { origin: s, next: s, target, path, dir, started: performance.now(), i: 0 };
    setBusy(true);
    onTravel(true);
  }
  useImperativeHandle(ref, () => ({
    jump,
    frame: () => clock.current,
    focus: () => el.current?.focus(),
  }));
  useEffect(() => {
    if (!pictures) return;
    let token,
      last = -1000;
    function draw(time) {
      const current = latest.current;
      let move = motion.current;
      if (move && move.origin !== current.s) {
        motion.current = null;
        move = null;
        setBusy(false);
        onTravel(false);
      }
      // Only moving characters need the full frame rate.
      if (!move && time - last < 110) {
        token = requestAnimationFrame(draw);
        return;
      }
      last = time;
      clock.current = settings.reducedMotion ? 0 : Math.floor(time / 125) % 960;
      if (move) {
        const from = zone(move.next).position,
          to = move.path[move.i];
        const [x, y] = xy(from),
          [a, b] = xy(to);
        const duration = current.view.mount ? 133 : 267;
        const t = Math.min(1, (time - move.started) / duration);
        const walker = {
          x: 16 * (x + (a - x) * t),
          y: 16 * (y + (b - y) * t),
          dir: direction[to - from],
          step: [1, 2, 3, 0][Math.min(3, Math.floor(4 * t))],
        };
        paintTrail(
          el.current,
          pictures,
          { ...current.view, follow: zone(move.next).follow },
          clock.current,
          walker
        );
        if (t === 1) {
          move.next = walk(move.next, to, from);
          move.i++;
          move.started = time;
          if (move.i === move.path.length) {
            motion.current = null;
            setBusy(false);
            onTravel(false);
            current.onStop(move.next, move.target, move.dir);
          }
        }
      } else paintTrail(el.current, pictures, current.view, clock.current);
      if (!settings.reducedMotion) token = requestAnimationFrame(draw);
    }
    token = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(token);
  }, [pictures, settings.reducedMotion, s, view, onTravel]);
  function key(e) {
    if (e.altKey || e.ctrlKey || e.metaKey) return;
    const delta = keys[e.key];
    if (delta) {
      e.preventDefault();
      const to = pos + delta;
      if (distance(to, pos) !== 1) return;
      if (map.solids.has(to) && !atFeature(map, to) && !map.homes.includes(to)) {
        if (!e.repeat) {
          sound?.shot('bump');
          onBump();
        }
        return;
      }
      jump(to);
    } else if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      const found = neighboursOf(pos).find((i) => atFeature(map, i) || map.homes.includes(i));
      if (found != null) jump(found);
      else onBump();
    }
  }
  return (
    <div className="fg-playfield">
      <canvas
        className="fg-path"
        tabIndex={0}
        ref={el}
        width="320"
        height="192"
        aria-label={map.name + '. Tap the path or use the arrow keys and Enter.'}
        onKeyDown={key}
        onClick={(e) => {
          const r = el.current.getBoundingClientRect();
          const x = Math.floor(((e.clientX - r.left) * 20) / r.width),
            y = Math.floor(((e.clientY - r.top) * 12) / r.height);
          const target = tile(x, y);
          // Tap the canopy as well as the foot of the tree.
          const lower = [map.items.tree, map.items.palm].find(
            (i) => i === target + 20 || i === target + 40
          );
          jump(atFeature(map, target) || map.homes.includes(target) ? target : (lower ?? target));
        }}
      />
      {busy && (
        <span className="fg-walking" role="status">
          On the path
        </span>
      )}
      {pictures === false && errorMessage()}
    </div>
  );
});
