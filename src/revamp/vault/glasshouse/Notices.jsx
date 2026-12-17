import { useEffect, useState } from 'react';
import { WORDS } from '../../../data/opening/learning.js';
import { playWord, stopWord, voiceFor, quiet } from '../../shell/sound.js';
import { useSettings, textTiming } from '../../shell/settings.js';
import { gardens } from './calls.js';
import { bells, hub } from './floor.js';
import { phase, call, aimTip, danger, plate } from './round.js';
import { tools, sleeves, output, metal } from './tools.js';
import { coordinate } from './guide.js';

export function Sheet({ run: r, translate }) {
  const note = call(r),
    settings = useSettings(),
    { wordMs } = textTiming(settings);
  return (
    <div className="gl-request">
      <div dir="rtl" className="gl-ar" lang="ar">
        {note.ar.split(' ').map((word, i) => (
          <span
            key={i}
            style={
              settings.reducedMotion
                ? undefined
                : { animationDelay: i * wordMs + 'ms', animationName: 'gl-word' }
            }
          >
            {i ? ' ' : ''}
            {word}
          </span>
        ))}
      </div>
      {r.english ? (
        <p>{note.en}</p>
      ) : (
        <button type="button" className="gl-text" onClick={translate}>
          Read in English
        </button>
      )}
    </div>
  );
}
export function Readings({ run: r }) {
  const [silent, fail] = useState(false);
  useEffect(() => () => stopWord(), []);
  const words = gardens[r.garden].words;
  return (
    <div className="gl-glosses">
      {r.labels.map((k, j) => {
        const id = words[k],
          w = WORDS[id];
        return (
          <div key={k}>
            <small>{['Left', 'Middle', 'Right'][j]}</small>
            <bdi lang="ar" dir="rtl">
              {w.ar}
            </bdi>
            <span>
              {w.tr} · {w.en}
            </span>
            {!silent && !quiet() && voiceFor(id, w.ar) && (
              <button
                onClick={async () => {
                  if (!(await playWord(id, w.ar))) fail(true);
                }}
              >
                Hear
              </button>
            )}
          </div>
        );
      })}
    </div>
  );
}
function property(r, n) {
  if (n === hub) return 'Wheel';
  if (bells.includes(n)) return ['Left', 'Middle', 'Right'][bells.indexOf(n)] + ' bell';
  return {
    '.': 'Tile',
    ':': 'Fence',
    '#': 'Column',
    w: 'Water',
    i: 'Ice',
    g: 'Dry grass',
    p: 'Copper pin',
    t: 'Hot stone',
    '+': 'Fountain',
    _: 'Cleared grass',
  }[r.floor[n]];
}
export function Stats({ run: r }) {
  const alarm = danger(r);
  return (
    <div className="gl-bars">
      <span>
        <b>Strength</b> {r.hearts}/8
        <meter aria-label="Strength" value={r.hearts} max="8" />
      </span>
      <span>
        <b>Stamina</b> {r.stamina}/12
        <meter aria-label="Stamina" value={r.stamina} max="12" />
      </span>
      <span data-alert={!r.stagger && alarm.left < 3}>
        {r.stagger ? (
          <>
            <b>Stalled</b> {r.stagger}
          </>
        ) : (
          <>
            <b>Surge in</b> {alarm.left}
          </>
        )}
        <meter aria-label="Beats left" value={r.stagger || alarm.left} max="7" />
      </span>
    </div>
  );
}
export function Aim({ run: r }) {
  const name = property(r, r.aim);
  return (
    <div className="gl-aim">
      <span>
        {r.lock ? 'Locked' : 'Free aim'} · {name} {coordinate(r.aim)}
      </span>
      <span>{r.recovery ? 'Ready in ' + r.recovery : 'Reach ' + tools[r.tool].reach}</span>
    </div>
  );
}
export function Task({ run: r, command }) {
  const part = phase(r),
    d = aimTip(r);
  return (
    <div className="gl-goal">
      {part === 'floor' ? (
        <>
          <h3>
            {d[0]} <small>· {r.pending.length} left</small>
          </h3>
          <p>
            {d[1] === sleeves[r.sleeve].name
              ? d[0] === 'Ice'
                ? 'Use a heavy stroke on the ice.'
                : 'Strike the marked ' + d[0].toLowerCase() + '. ' + d[2]
              : 'Choose ' +
                d[1] +
                ', then use a ' +
                (d[0] === 'Ice' ? 'heavy' : 'light') +
                ' stroke on the marked square.'}
          </p>
        </>
      ) : part === 'bells' ? (
        <>
          <h3>
            Sound the bells{' '}
            <small>
              · {r.sounded.length} of {call(r).order.length}
            </small>
          </h3>
          <Sheet run={r} translate={() => command('english')} />
        </>
      ) : (
        <>
          <h3>
            The wheel <small>· {r.hp} resistance</small>
          </h3>
          <p>
            {r.chain === 2
              ? 'Use a heavy stroke to finish your chain.'
              : 'Two light strokes, then a heavy one. Guard as the surge arrives.'}
          </p>
          <p>
            {metal(plate(r))} · {output(r.tool, r.sleeve, plate(r))}× effect
          </p>
        </>
      )}
    </div>
  );
}
export function Keys() {
  return (
    <>
      <p>
        Move with the arrows or WASD. Aim at a square or a word. Q points to the next fitting. E
        lets the arrows aim instead. A second E returns to walking.
      </p>
      <p>
        Z and X give light and heavy strokes. Use C to guard, Space to dodge, R to rest and H for
        guidance. P pauses. In a plan, F plays the steps.
      </p>
      <p>
        On a controller use the stick or direction pad to walk. Use the four face buttons for light,
        heavy, guard and dodge. The left shoulder selects a fitting. The right shoulder changes the
        sleeve. The triggers let you rest or take aim. Press the left stick to play a plan, the
        right stick for help, and Start to pause.
      </p>
    </>
  );
}
