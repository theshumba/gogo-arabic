import { useEffect, useRef, useState } from 'react';
import { drawStall, stallSprites, frontage, trayLeft } from './shopFront.js';
import { lookById, readLook, PLAYER_LOOKS } from '../shell/looks.js';
import { traveller } from '../character/traveller.js';
let loaded;
function getStoreArt() {
  if (!loaded)
    loaded = Promise.all(
      stallSprites.map(async (id) => {
        const img = new Image();
        img.src = import.meta.env.BASE_URL + 'assets/opening/' + id + '.png';
        await img.decode();
        return img;
      })
    );
  return loaded;
}
const spot = (x, y, w, h) => ({
  left: (100 * x) / frontage.w + '%',
  top: (100 * y) / frontage.h + '%',
  width: (100 * w) / frontage.w + '%',
  height: (100 * h) / frontage.h + '%',
});
function keeper(farm) {
  try {
    return farm.outfit ? lookById(farm.outfit).row : traveller(readLook().row);
  } catch {
    return PLAYER_LOOKS[0].row;
  }
}
export function ShopWindow({ h, waiting, vendors, focus, tray, visit }) {
  const screen = useRef(null);
  const [art, setArt] = useState(null);
  useEffect(() => {
    let alive = true;
    getStoreArt()
      .then((list) => {
        if (alive) setArt(list);
      })
      .catch(() => {
        if (alive) setArt(false);
      });
    return () => {
      alive = false;
    };
  }, []);
  useEffect(() => {
    if (!art || !screen.current) return;
    const g = screen.current.getContext('2d');
    g.imageSmoothingEnabled = false;
    const d = {
      market: h.market,
      day: h.day,
      period: h.town.period,
      queue: waiting.slice(1),
      visitor: waiting[0],
      vendors,
      focus,
      keeper: keeper(h.farm),
    };
    drawStall(g, art, d);
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let phase = 0;
    const timer = setInterval(() => {
      if (document.hidden) return;
      const view = screen.current?.getBoundingClientRect();
      if (!view || view.top > window.innerHeight || view.bottom < 0) return;
      phase = (phase + 1) % 8;
      drawStall(g, art, d, phase);
    }, 820);
    return () => clearInterval(timer);
  }, [art, h, waiting, vendors, focus]);
  if (art === false) return <p>The lane picture is unavailable. All orders still work below.</p>;
  return (
    <div className="counter-window">
      <canvas
        ref={screen}
        width={frontage.w}
        height={frontage.h}
        aria-label={
          h.market.name +
          ' · ' +
          h.market.trays.length +
          ' trays · ' +
          waiting.length +
          ' customers'
        }
      />
      {vendors.map((v) => (
        <button
          className="counter-spot"
          key={v.index}
          style={spot(260 * v.index, 27, 60, 61)}
          aria-label={'Meet supplier ' + v.name}
          onClick={() => visit(v.index)}
        />
      ))}
      {h.market.trays.map((p, i) => (
        <button
          className="counter-spot"
          key={p.kind + '/' + p.name}
          style={spot(trayLeft(i), 76, 28, 36)}
          aria-label={'Find tray ' + (i + 1) + ' · ' + p.name}
          onClick={() => tray(i)}
        />
      ))}
    </div>
  );
}
