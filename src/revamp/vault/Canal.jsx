import { useEffect, useRef, useState } from 'react';
import { useSettings } from '../shell/settings.js';
import { chart, drawChart, canalArt, quayAt } from './canalArt.js';

// Days remain individually selectable below the chart, including while
// loading or with the animation and canvas disabled.
export default function Canal({ week, days, index, pick }) {
  const canvas = useRef(null);
  const [art, set] = useState(null);
  const { reducedMotion } = useSettings();
  useEffect(() => {
    let mounted = true;
    const images = {};
    let n = Object.keys(canalArt).length;
    for (const [id, name] of Object.entries(canalArt)) {
      const img = new Image();
      images[id] = img;
      img.onload = () => {
        if (mounted && --n === 0) set(images);
      };
      img.src = import.meta.env.BASE_URL + 'assets/opening/' + name + '.png';
    }
    return () => {
      mounted = false;
    };
  }, []);
  useEffect(() => {
    const context = canvas.current?.getContext('2d');
    if (!context || !art) return;
    let id,
      tick = 0;
    function next(t) {
      if (t - tick >= 125) {
        drawChart(context, art, week, days, index, Math.floor(t / 125));
        tick = t;
      }
      id = requestAnimationFrame(next);
    }
    drawChart(context, art, week, days, index);
    if (!reducedMotion) id = requestAnimationFrame(next);
    return () => cancelAnimationFrame(id);
  }, [week, days, index, reducedMotion, art]);
  if (!art) return null;
  function choose(e) {
    const bounds = e.currentTarget.getBoundingClientRect();
    const day = quayAt(
      ((e.clientX - bounds.left) * chart[0]) / bounds.width,
      ((e.clientY - bounds.top) * chart[1]) / bounds.height
    );
    if (day >= 0) pick(day);
  }
  return (
    <canvas
      className="op-room"
      ref={canvas}
      width={chart[0]}
      height={chart[1]}
      role="img"
      aria-label="Seven numbered landings. Select one here or below."
      onClick={choose}
    />
  );
}
