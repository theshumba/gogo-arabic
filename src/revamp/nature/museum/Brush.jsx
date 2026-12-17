import { useEffect, useRef, useState } from 'react';
import { Line } from '../../thread/Reading.jsx';
import { sandClues, sandCandidates } from '../field.js';
import { drawerSize, drawDrawer, digCells } from './drawer.js';

const lengths = [
  '',
  'خُطْوَةٌ وَاحِدَةٌ',
  'خُطْوَتَانِ',
  'ثَلَاثُ خُطُوَاتٍ',
  'أَرْبَعُ خُطُوَاتٍ',
  'خَمْسُ خُطُوَاتٍ',
  'سِتُّ خُطُوَاتٍ',
];
const [w, h] = drawerSize;
export default function Brush({ s, act }) {
  const canvas = useRef(null),
    group = useRef(null);
  const [hint, mark] = useState(false);
  const clues = sandClues(s),
    left = sandCandidates(s),
    id = s.excavated.length;
  const last = clues[s.dig.at(-1)];
  useEffect(() => {
    const ctx = canvas.current.getContext('2d');
    ctx.imageSmoothingEnabled = false;
    drawDrawer(ctx, id, sandClues(s), hint ? sandCandidates(s) : null);
  }, [s, hint, id]);
  function across(e, i) {
    const dir = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -4, ArrowDown: 4 }[e.key];
    if (!dir) return;
    e.preventDefault();
    e.stopPropagation();
    const to = i + dir;
    if (to < 0 || to >= 16 || (Math.abs(dir) === 1 && Math.floor(i / 4) !== Math.floor(to / 4)))
      return;
    group.current.querySelectorAll('button')[to].focus();
  }
  return (
    <>
      <div className="mu-drawer" ref={group}>
        <canvas
          width={w}
          height={h}
          ref={canvas}
          role="img"
          aria-label="Sand tray and six spaces for the finds"
        />
        {Array.from({ length: 16 }, (_, i) => {
          const [x, y] = digCells(i),
            d = clues[i];
          return (
            <button
              key={i}
              type="button"
              aria-label={
                d
                  ? 'Square ' + (i + 1) + ' · ' + d + (d === 1 ? ' step' : ' steps')
                  : 'Brush square ' + (i + 1)
              }
              aria-disabled={!!d}
              data-marked={hint && left.includes(i)}
              style={{
                left: (100 * (x - 1)) / w + '%',
                top: (100 * (y - 1)) / h + '%',
                width: 2800 / w + '%',
                height: 2800 / h + '%',
              }}
              onKeyDown={(e) => across(e, i)}
              onClick={() => {
                if (!d) {
                  act(i);
                  if (left.includes(i) && left.length === 1) mark(false);
                }
              }}
            >
              {d || i + 1}
            </button>
          );
        })}
      </div>
      <div className="fg-row mu-dig-note">
        <span>
          {last ? (
            <>
              <Line ar={lengths[last]} />
              <small> from square {s.dig.at(-1) + 1}</small>
            </>
          ) : (
            <Line ar="هَلْ تَرَى أَثَرًا تَحْتَ الرَّمْلِ؟" />
          )}
        </span>
        <button aria-pressed={hint} onClick={() => mark(!hint)}>
          {hint ? 'Hide possible squares' : 'Show possible squares'}
        </button>
      </div>
      {hint && (
        <p role="status">Squares that fit every distance · {left.map((i) => i + 1).join(' · ')}</p>
      )}
      <small>
        Pale sand shows square numbers. A dark square shows the distance from there. Count across
        and down, one step per square. You can use the arrows and Enter.
      </small>
    </>
  );
}
