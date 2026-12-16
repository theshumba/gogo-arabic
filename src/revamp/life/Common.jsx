import { useState, useEffect, useRef } from 'react';
import { WORDS } from '../../data/opening/learning.js';
import { playWord, quiet } from '../shell/sound.js';
import { foodGroup } from './nursery.js';
import { kitchenWords, designFor, findPiece } from './catalog.js';
import { drawPiece } from './fittings.js';
import { entries } from './workshop.js';

export const matches = (s, q) =>
  q
    .trim()
    .toLowerCase()
    .split(/\s+/)
    .every((part) => s.toLowerCase().includes(part));
export function Pick({ label, options, selected, onChange, numeric = false }) {
  return (
    <label>
      {label}
      <select
        value={selected}
        onChange={(e) => onChange(numeric ? Number(e.target.value) : e.target.value)}
      >
        {options.map((value, i) => (
          <option key={value} value={numeric ? i : value}>
            {value}
          </option>
        ))}
      </select>
    </label>
  );
}
export function Search({ value, set, placeholder }) {
  return (
    <input
      type="search"
      autoComplete="off"
      value={value}
      onChange={(e) => set(e.target.value)}
      placeholder={placeholder}
      aria-label={placeholder}
    />
  );
}
export function Tabs({ options, chosen, pick, label }) {
  return (
    <div className="hs-row hs-tabs" role="group" aria-label={label}>
      {options.map((option) => (
        <button key={option} aria-pressed={chosen === option} onClick={() => pick(option)}>
          {option}
        </button>
      ))}
    </div>
  );
}
export function Pages({ data, children, empty = 'Try another search.', size = 12 }) {
  const [page, setPage] = useState(0);
  const count = Math.ceil(data.length / size);
  const current = Math.max(0, Math.min(count - 1, page));
  const tag = data[0]?.name || data[0]?.shape || data[0];
  const first = typeof tag === 'string' ? tag : null;
  useEffect(() => setPage(0), [first, data.length]);
  if (!count) return <p>{empty}</p>;
  return (
    <>
      {children(data.slice(current * size, (current + 1) * size), current * size)}
      {count > 1 && (
        <div className="hs-row hs-pager">
          <button
            aria-label="Previous page"
            disabled={current === 0}
            onClick={() => setPage(current - 1)}
          >
            ‹
          </button>
          <span>
            {current + 1} / {count} · {data.length} total
          </span>
          <button
            aria-label="Next page"
            disabled={current >= count - 1}
            onClick={() => setPage(current + 1)}
          >
            ›
          </button>
        </div>
      )}
    </>
  );
}
export function Arabic({ name }) {
  const [missing, mark] = useState(null);
  const id = kitchenWords[name] || kitchenWords[foodGroup(name)],
    word = WORDS[id];
  if (!word) return null;
  return (
    <div className="hs-ar">
      <b lang="ar" dir="rtl">
        {word.ar}
      </b>
      <span>{word.tr}</span>
      {!quiet() &&
        (missing === id ? (
          <small>Text only</small>
        ) : (
          <button
            onClick={async () => {
              if (!(await playWord(id, word.ar))) mark(id);
            }}
          >
            Hear
          </button>
        ))}
    </div>
  );
}
export function Quantities({ need, stock }) {
  return (
    <div className="hs-counts">
      {entries(need).map(([n, q]) => {
        const count = stock[n] || 0;
        return (
          <span key={n} className={count >= q ? 'hs-enough' : 'hs-low'}>
            {n} {count}/{q}
          </span>
        );
      })}
    </div>
  );
}
export function Thumbnail({ cell, size = 48 }) {
  const ref = useRef(null);
  useEffect(() => {
    const g = ref.current.getContext('2d');
    g.clearRect(0, 0, 48, 48);
    drawPiece(g, cell);
  }, [cell]);
  return (
    <canvas
      className="hs-thumbnail"
      ref={ref}
      width="48"
      height="48"
      style={{ width: size, height: size }}
      aria-hidden="true"
    />
  );
}
export function PieceTile({ cell, children }) {
  const spec = findPiece(cell.item);
  if (!spec) return null;
  return (
    <div className="hs-piece-tile">
      <Thumbnail cell={cell} size={72} />
      <div>
        <strong>{spec.shape}</strong>
        <p>
          {spec.pattern} · {spec.finish}
        </p>
        <small>{designFor(spec.s).group}</small>
      </div>
      <div className="hs-row">{children}</div>
    </div>
  );
}
