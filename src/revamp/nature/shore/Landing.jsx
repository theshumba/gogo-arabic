import { useRef, useState, useEffect, useLayoutEffect } from 'react';
import { readCharacter } from '../../character/profile.js';
import { readLook } from '../../shell/looks.js';
import { artwork } from '../trailArt.js';
import { shore, ripple, frame, depth } from './pier.js';
import { pulse, landAt, span } from './line.js';

function movement(v, m, aim, t) {
  const start = depth(v.bed);
  if (aim != null) {
    return { aim: true, aimAt: aim, float: landAt(v, aim), fish: v.centre, y: start };
  }
  if (!m) return null;
  const p = pulse(v, m.ticks),
    ratio = m.distance / v.length;
  const amount = (m.ticks % span) / span;
  const surge = Math.sin(amount * Math.PI);
  const sign = Math.floor(m.ticks / span) % 2 ? 1 : -1;
  const x = 50 + ratio * (landAt(v, m.aim) - 50) + sign * (p.index === 1 ? 8 : 2) * surge;
  const y = 113 - (113 - start) * Math.min(1.1, ratio);
  return {
    float: x,
    y,
    fish: x + sign * 2,
    fishY: y - 6 + (1 - p.index) * 3 * surge,
    bend: Math.max(0.02, (m.load - 10) / 80),
    sag: Math.round((100 - m.load) * 0.14),
    surface: p.index === 2 && Math.sin(t / 100) > -0.2,
  };
}
export default function Landing({ view: v, aim, setAim, m, still, flight = false }) {
  const canvas = useRef(null);
  const [art, load] = useState(null),
    [missing, fail] = useState(false);
  const [person] = useState(() => {
    const outfit = readCharacter();
    return { row: readLook().row, fit: outfit.enabled ? outfit.fit : null };
  });
  const scene = useRef(null);
  const current = useRef({ m, aim, flight });
  useEffect(() => {
    let alive = true;
    artwork()
      .then((a) => {
        if (alive) load(a);
      })
      .catch(() => {
        if (alive) fail(true);
      });
    return () => {
      alive = false;
    };
  }, []);
  useLayoutEffect(() => {
    current.current = { m, aim, flight };
    if (still) scene.current?.(0);
  }, [aim, m, flight, still]);
  const { site, weather, tide, friend, reeds, bait } = v;
  useLayoutEffect(() => {
    const c = canvas.current,
      ctx = c?.getContext('2d');
    if (!ctx) return;
    const layer = document.createElement('canvas');
    [layer.width, layer.height] = frame;
    const ink = layer.getContext('2d');
    if (!ink) return;
    // Painting the sky, the structures and the bank once keeps the
    // animation light enough to share the screen with the running world.
    shore(ink, art, { site, weather, tide, friend, reeds, bait, ...person });
    const draw = (t) => {
      const { m, aim, flight } = current.current;
      ctx.imageSmoothingEnabled = false;
      ctx.drawImage(layer, 0, 0);
      const game = movement(v, m, aim, t);
      if (flight && game) {
        const f = Math.min(1, Math.max(0, (t - flight) / 470));
        game.float = 50 + (game.float - 50) * f;
        game.y = 103 + (game.y - 103) * f - 37 * Math.sin(f * Math.PI);
        game.fish = v.centre;
        game.fishY = depth(v.bed) + 6;
        game.flight = f < 1;
      }
      ripple(ctx, art, v, t, game);
    };
    let frameId,
      last = 0;
    function animate(t) {
      if (!document.hidden && t - last >= 48) {
        draw(t);
        last = t;
      }
      frameId = requestAnimationFrame(animate);
    }
    scene.current = draw;
    draw(still ? 0 : performance.now());
    if (!still) frameId = requestAnimationFrame(animate);
    return () => {
      if (frameId) cancelAnimationFrame(frameId);
      scene.current = null;
    };
  }, [v, site, weather, tide, friend, reeds, bait, art, person, still]);
  const tap = (e) => {
    if (!setAim) return;
    const box = e.currentTarget.getBoundingClientRect();
    const at = ((e.clientX - box.left) / box.width) * frame[0];
    setAim(Math.min(100, Math.max(0, Math.round((at - 25) / 2.38))));
  };
  return (
    <>
      <canvas
        className="fg-pier"
        data-aim={Boolean(setAim) || undefined}
        width={frame[0]}
        height={frame[1]}
        ref={canvas}
        onClick={tap}
        aria-hidden="true"
      />
      {missing && (
        <small>Some of the picture is missing. Use the marks and the words to fish.</small>
      )}
    </>
  );
}
