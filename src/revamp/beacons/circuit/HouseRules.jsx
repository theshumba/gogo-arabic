import { hasGround, ground } from '../grounds/maps.js';
import { footing } from '../grounds/feet.js';
import { options, budget, secondSeat, venues, groundAt } from './rules.js';
import { athletes } from '../athletes.js';
import { useEffect, useRef } from 'react';
import { paintStadium } from './stadium.js';
import { openCourt } from '../arena.js';
export function Venue({ cfg }) {
  const ref = useRef(null),
    [label, description] = venues[groundAt(cfg)],
    m = hasGround(cfg) ? ground(cfg.course) : null;
  useEffect(() => {
    const ctx = ref.current.getContext('2d');
    ctx.imageSmoothingEnabled = false;
    paintStadium(ctx, openCourt(cfg), 0, 0);
  }, [cfg]);
  return (
    <div className="ba-banner">
      <canvas ref={ref} width="400" height="31" aria-hidden="true" />
      <small>
        <b>{m?.title ?? label}</b> · {m?.crossing ?? description}
      </small>
      {m && (
        <details className="ba-box">
          <summary>Read this pitch</summary>
          <p>
            {m.advice} {footing}
          </p>
          <canvas
            ref={(el) => {
              if (el) paintStadium(el.getContext('2d'), openCourt(cfg));
            }}
            width="400"
            height="240"
            aria-label={m.title + ' · ' + m.crossing}
          />
        </details>
      )}
    </div>
  );
}
export function HouseRules({ cfg, save }) {
  const budgetLine = budget(cfg),
    second = secondSeat(cfg);
  if (cfg.ranked) return null;
  return (
    <details className="ba-box">
      <summary>Custom rules{second >= 0 ? ' · Two players' : ''}</summary>
      {options.map(([key, title, choices]) =>
        key === 'second' && cfg.watching ? null : (
          <label key={key}>
            {title}
            <select
              value={cfg.rules[key]}
              onChange={(e) => save({ rules: { ...cfg.rules, [key]: Number(e.target.value) } })}
            >
              {choices.map((text, i) => (
                <option
                  key={text}
                  value={i}
                  disabled={key === 'second' && i === 1 && cfg.format === 'open'}
                >
                  {text}
                </option>
              ))}
            </select>
          </label>
        )
      )}
      <p>
        {budgetLine.start} tokens at the start. Another five every {budgetLine.interval} beats.
        Markets pay {budgetLine.market} before bonuses.
      </p>
      {second >= 0 && (
        <p>
          Player 2 runs as {athletes[cfg.picks[second]].name}. I J K L move, 7 8 9 0 call skills.
          Calm turns take one step per key. Live play allows simultaneous moves.
        </p>
      )}
      <button onClick={() => save({ rules: {} })}>Standard rules</button>
    </details>
  );
}
