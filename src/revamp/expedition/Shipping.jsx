import { useEffect } from 'react';
import { WORDS } from '../../data/opening/learning.js';
import { harbour, helm, pier, shipAt, delivered } from './shipping.js';
import { nextPort, field } from './fieldProgress.js';
import { worlds } from './routes.js';
import { Clue } from './FieldWords.jsx';

export default function Shipping({ st, act, back }) {
  const port = nextPort(st),
    world = worlds[port.world];
  const sea = harbour(st, port),
    boat = shipAt(sea, field(st).boat);
  const at = (p) => p.x === boat.x && p.y === boat.y;
  const go = (i) => act('steer', i);
  useEffect(() => {
    const onKey = (e) => {
      const d = helm.findIndex((dir) => dir.key === e.code);
      if (d < 0 || e.metaKey || e.ctrlKey || e.altKey) return;
      e.preventDefault();
      e.stopPropagation();
      go(d);
    };
    window.addEventListener('keydown', onKey, true);
    return () => window.removeEventListener('keydown', onKey, true);
  });
  return (
    <div className={'ef-voyage ' + (field(st).flag || '')}>
      <div className="ex-kicker">Freight run · {world.cluster}</div>
      <h3>{world.name}</h3>
      <p>Sail to the buoy holding this order. Take it to the striped pier on the right.</p>
      <Clue tags={[sea.manifest]} />
      <div className="ef-sea" aria-label="Harbour chart">
        {Array.from({ length: 45 }, (_, i) => {
          const p = { x: i % 9, y: Math.floor(i / 9) },
            here = (q) => p.x === q.x && p.y === q.y;
          const stop = sea.stops.findIndex(here),
            reef = sea.hazards.some(here),
            flow = sea.currents.find(here);
          const d = helm.findIndex(
            (delta) => p.x === boat.x + delta.dx && p.y === boat.y + delta.dy
          );
          const label = pier(p)
            ? 'Port'
            : reef
              ? 'Reef'
              : stop >= 0
                ? 'Buoy ' + (stop + 1)
                : flow
                  ? 'Current'
                  : 'Sea';
          return (
            <button
              tabIndex={-1}
              key={i}
              aria-label={(at(p) ? 'Ship on ' : '') + label + ' ' + (p.x + 1) + ', ' + (p.y + 1)}
              className={
                at(p)
                  ? 'ef-boat'
                  : pier(p)
                    ? 'ef-pier'
                    : reef
                      ? 'ef-reef'
                      : stop >= 0
                        ? 'ef-buoy'
                        : ''
              }
              disabled={d < 0 || reef}
              onClick={() => go(d)}
            >
              {at(p) ? (
                <svg width="23" height="22" viewBox="0 0 23 22" aria-hidden="true">
                  <path
                    fill="var(--flag,currentColor)"
                    d="M2 16h19l-3 5H5zM11 2h2v13h-2zM10 4v10H3zm4 3v7h6z"
                  />
                </svg>
              ) : reef ? (
                '◆'
              ) : stop >= 0 ? (
                stop + 1
              ) : pier(p) ? (
                'P'
              ) : flow && !sea.trim ? (
                flow.dy < 0 ? (
                  '↑'
                ) : (
                  '↓'
                )
              ) : (
                ''
              )}
            </button>
          );
        })}
      </div>
      <p>{sea.stops.map(({ id }, i) => i + 1 + ' ' + WORDS[id].en).join(' · ')}</p>
      <div className="ef-helm">
        {helm.map((dir, i) => (
          <button
            key={dir.key}
            onClick={() => go(i)}
            aria-label={'Sail ' + dir.label.toLowerCase()}
          >
            {dir.icon}
          </button>
        ))}
      </div>
      <p role="status">
        {delivered(sea, boat)
          ? 'Cargo delivered. Collect your fare and step ashore.'
          : boat.cargo
            ? 'Carrying ' +
              WORDS[boat.cargo].en +
              '. ' +
              (boat.cargo === sea.manifest
                ? 'Head for the pier.'
                : 'Visit another buoy to exchange it.')
            : 'The hold is empty.'}
      </p>
      {delivered(sea, boat) ? (
        <button className="primary" onClick={() => act('sail')}>
          Arrive at {world.name}
        </button>
      ) : (
        <small>
          Use the arrows or tap an adjacent tile. Avoid the rocks.{' '}
          {sea.trim ? 'Sail trim cancels currents.' : 'Currents push you one tile.'}
        </small>
      )}
      <div className="ex-actions ef-space">
        <button onClick={back}>Back to station</button>
        <button onClick={() => go('reset')}>Restart run</button>
      </div>
    </div>
  );
}
