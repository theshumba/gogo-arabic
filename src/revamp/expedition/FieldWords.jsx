import { useEffect, useState } from 'react';
import { WORDS } from '../../data/opening/learning.js';
import { voiceFor, playWord, quiet, stopWord } from '../shell/sound.js';
import { instrument, shuffle } from './fieldProgress.js';

export function Listen({ id }) {
  const w = WORDS[id];
  const [failed, flag] = useState(false);
  const voice = !quiet() && voiceFor(id, w.ar);
  if (!voice || voice.text !== w.ar) return null;
  return (
    <button
      className="ex-link"
      onClick={async () => flag(!(await playWord(id, w.ar)))}
      disabled={failed}
      aria-label={'Hear ' + w.tr}
    >
      {failed ? 'Read below' : 'Hear'}
    </button>
  );
}
export function Token({ id, show }) {
  const w = WORDS[id];
  return (
    <span className="ef-token">
      <bdi lang="ar" dir="rtl">
        {w.ar}
      </bdi>
      <small>{w.tr}</small>
      {show && <strong>{w.en}</strong>}
    </span>
  );
}
export function Clue({ tags }) {
  const [show, set] = useState(false);
  return (
    <>
      <div className="ef-keys">
        {tags.map((id, i) => (
          <div key={id + i}>
            <Token id={id} show={show} />
            <Listen id={id} />
          </div>
        ))}
      </div>
      <button className="ex-link" aria-pressed={show} onClick={() => set(!show)}>
        {show ? 'Hide meanings' : 'Show meanings'}
      </button>
    </>
  );
}
export function Order({ labels, seed, answer }) {
  const [help, hint] = useState(false),
    [note, tell] = useState('');
  useEffect(() => () => stopWord(), []);
  const pick = (id) => {
    if (id === labels[0]) {
      tell('');
      answer(id);
    } else tell(WORDS[id].tr + ' means ' + WORDS[id].en + '. Try another label.');
  };
  return (
    <>
      <div className="ef-labels">
        {shuffle(labels, seed).map((id) => (
          <div key={id}>
            <button className="ef-label" onClick={() => pick(id)}>
              <Token id={id} show={help} />
            </button>
            <Listen id={id} />
          </div>
        ))}
      </div>
      <button className="ex-link" aria-pressed={help} onClick={() => hint(!help)}>
        {help ? 'Hide meanings' : 'Show meanings'}
      </button>
      {note && <p role="status">{note}</p>}
    </>
  );
}
const tools = {
  level: ['Set the gauge', 'Raise or lower the marker to the number on the measuring card.'],
  compass: ['Line up the vane', 'Turn the pointer to the bearing on the card. North is up.'],
  flags: [
    'Sort the flags',
    'Select the three flags in the colour on the card. Each colour has its own pattern.',
  ],
  grid: [
    'Find the plot',
    'Start at the centre. Follow the two directions in order. The number after each is the distance. Tap the final square.',
  ],
};
const pointer = ['↑', '→', '↓', '←'],
  directions = ['North', 'East', 'South', 'West'],
  colours = ['Red', 'Green', 'Blue', 'Yellow'];
export function Reading({ st, submit }) {
  const { kind, words, answer, flags } = instrument(st);
  const [name, prompt] = tools[kind];
  const [value, set] = useState(kind === 'grid' ? 12 : kind === 'compass' ? (answer + 2) % 4 : 0);
  const [note, tell] = useState('');
  const adjust = (n) => {
    set(n);
    tell('');
  };
  return (
    <>
      <h3>{name}</h3>
      <p>{prompt}</p>
      <Clue tags={words} />
      {kind === 'level' && (
        <>
          <div className="ef-level" aria-label={'Gauge level ' + value}>
            {Array.from({ length: 8 }, (_, i) => (
              <i key={i} className={value > i ? 'ef-full' : ''}>
                {i + 1}
              </i>
            ))}
          </div>
          <div className="ex-actions">
            <button onClick={() => adjust(value - 1)} disabled={value === 0}>
              Lower
            </button>
            <output>{value}</output>
            <button onClick={() => adjust(value + 1)} disabled={value === 8}>
              Raise
            </button>
          </div>
        </>
      )}
      {kind === 'compass' && (
        <div className="ef-compass">
          <button onClick={() => adjust((value + 3) % 4)}>Left</button>
          <div aria-live="polite">
            <b>{pointer[value]}</b>
            <small>{directions[value]}</small>
          </div>
          <button onClick={() => adjust((value + 1) % 4)}>Right</button>
        </div>
      )}
      {kind === 'flags' && (
        <>
          <div className="ef-flags">
            {flags.map((n, i) => (
              <button
                key={i}
                aria-label={colours[n] + ' flag ' + (i + 1)}
                className={'ef-flag ef-colour-' + n}
                aria-pressed={Boolean(value & (1 << i))}
                onClick={() => adjust(value ^ (1 << i))}
              >
                {['●', '◆', '||', '+'][n]}
              </button>
            ))}
          </div>
          <small>Red circle · Green diamond · Blue stripes · Yellow cross</small>
        </>
      )}
      {kind === 'grid' && (
        <div className="ef-chart-grid">
          {Array.from({ length: 25 }, (_, i) => (
            <button
              key={i}
              aria-label={'Row ' + (1 + Math.floor(i / 5)) + ', column ' + ((i % 5) + 1)}
              aria-pressed={i === value}
              onClick={() => adjust(i)}
            >
              {i === 12 ? 'O' : i === value ? 'X' : '·'}
            </button>
          ))}
        </div>
      )}
      <div className="ex-actions ef-space">
        <button
          className="primary"
          onClick={() =>
            value === answer
              ? submit(value)
              : tell('Compare your setting with the card. You can show the meanings.')
          }
        >
          Take reading
        </button>
      </div>
      {note && <p role="status">{note}</p>}
    </>
  );
}
