import { useEffect, useMemo, useRef, useState } from 'react';
import { Line } from '../../thread/Reading.jsx';
import { sites, nextTide, restore } from '../field.js';
import {
  zone,
  selectTrail,
  wildlife,
  homeOf,
  environment,
  cleanBank,
  animalId,
} from '../wildlife.js';
import { FieldWord } from '../FieldWords.jsx';
import { at, covers } from './spans.js';
import { shifts, list, progress, observe, directions, finished, patrol } from './patrol.js';
import { notes } from './notes.js';
import { teams } from './benefit.js';
import Water from './Water.jsx';
import './station.css';

const labels = [
  'First observation',
  'Second observation',
  'Witness statement',
  'Plan the crossing',
  'Before the first visitor',
  'Open to visitors',
];
function Waterside({ s, go, visit, title, save }) {
  const trail = visit[0],
    reeds = visit[2],
    water = visit[1],
    flowers = visit[3];
  return (
    <>
      <p>
        Give the animal enough space before you open the route. The keeper checks these conditions
        on this shore.
      </p>
      <ul className="rp-found">
        {visit.map((x) => (
          <li key={x.key}>
            {x.label} {x.min ? '· ' + x.value + '/' + x.min : ''}
            {x.done ? ' · Ready' : ''}
          </li>
        ))}
      </ul>
      <div className="rp-row">
        {!trail.done && (
          <button onClick={() => go('Trails', 'rangerTrail')}>
            {'Follow the ' + title.toLowerCase() + ' trail'}
          </button>
        )}
        {!water.done && <button onClick={() => save(cleanBank(s))}>Clear the bank</button>}
        {!reeds.done && <button onClick={() => save(restore(s))}>Plant reeds</button>}
        {flowers && !flowers.done && (
          <button onClick={() => go('Trails', 'rangerGarden')}>Grow flowers</button>
        )}
      </div>
      {flowers && !flowers.done && (
        <small>
          In the garden, sow different seeds. Water them, let the tide turn and water again. A
          second tide will bring the flowers out.
        </small>
      )}
    </>
  );
}
function Duty({ s, send, rec }) {
  const stats = teams(s);
  const outgoing = zone(s).localOutings ?? 0;
  return (
    <>
      <p>
        {rec.step === 5
          ? 'You can change the rota here.'
          : 'Choose a duty for the new team to open the crossing.'}
      </p>
      <small>
        With one team a job happens every fourth outing here. With two it happens every other
        outing. Resting a tide never uses a shift.
      </small>
      <div className="rp-shifts">
        {shifts.map((name, i) => (
          <button key={name} aria-pressed={rec.shift === i} onClick={() => send('work', i)}>
            {name}
            <small>{i ? 'Water all four beds once.' : 'Avoid one point of disturbance.'}</small>
          </button>
        ))}
      </div>
      {rec.step === 5 && (
        <p>
          {stats.map((num, i) => {
            if (!num) return null;
            const interval = num === 1 ? 4 : 2;
            return (
              <small key={i} style={{ display: 'block' }}>
                {i ? 'Water' : 'Guide'} · {num} {num === 1 ? 'team' : 'teams'} · Next shift on
                outing {outgoing + interval - (outgoing % interval)}
              </small>
            );
          })}
          <small>Outings here · {outgoing}</small>
        </p>
      )}
    </>
  );
}
function ReportBook({ s, choose }) {
  const files = list.filter((id) => patrol(s, id).step >= 3);
  if (!files.length) return null;
  return (
    <details className="rp-history">
      <summary>The keeper’s book · {files.length} of 12 reports</summary>
      {files.length === list.length && files.every((id) => finished(s, id)) && (
        <p>
          All six shores have two paths. The keeper unfolds a long sheet and lays your twelve
          reports from the spring to the ferry. Tomorrow’s class can make the whole crossing.
        </p>
      )}
      {files.map((id) => {
        const rec = patrol(s, id),
          f = notes[id],
          line = f.testimony[f.answer],
          open = rec.step === 5;
        return (
          <article key={id} className="rp-passage">
            <strong>
              {sites[homeOf(id)]} · {f.title}
            </strong>
            <Line ar={line[0]} />
            <span>{line[1]}</span>
            <p>{f.filed}</p>
            {open && (
              <small>
                {shifts[rec.shift]} ·{' '}
                {(s.reserve.zones[homeOf(id)]?.localTides ?? 0) > rec.opened ? f.later : f.after}
              </small>
            )}
            {animalId(s) !== id && (
              <div>
                <button onClick={() => choose(id)}>
                  Read {wildlife[id].name.toLowerCase()} report
                </button>
              </div>
            )}
          </article>
        );
      })}
    </details>
  );
}
function Cross({ s, save, go, v }) {
  const [gloss, flip] = useState(false),
    [feedback, tell] = useState(''),
    [tip, help] = useState(false);
  const panel = useRef(null);
  const { n, rec, step, title, id, view, marks, police, path, later, visit } = v;
  const seeing = step < 2,
    planning = step === 3,
    done = step === 5;
  const next = seeing ? n.signs[step] : planning ? n.stop : null;
  const useMap = seeing || planning;
  const ready = visit.every((x) => x.done);
  const head = police ? 'Wildlife patrol' : 'Keeper’s desk';
  const describe = () => {
    const parts = [0, 3].map(
      (k, j) =>
        (j === 0 ? 'Top row' : 'Bottom row') +
        ' · ' +
        [0, 1, 2].map((i) => at(s.site, k + i)).join(', ')
    );
    if (step >= 3) parts.push((done ? 'Bridge' : 'Plan') + ' · ' + path);
    if (done) parts.push(title + ' at ' + at(s.site, view.returnTo));
    return parts.join('. ');
  };
  function focus() {
    requestAnimationFrame(() => {
      const el = panel.current,
        box = el?.getBoundingClientRect();
      if (el && (box.top > window.innerHeight * 0.72 || box.bottom < 0))
        el.scrollIntoView({ block: 'start' });
    });
  }
  function send(type, value) {
    const next = observe(s, type, value);
    if (next === s) {
      if (type === 'sign')
        tell(at(s.site, value) + ' · There is nothing new here. Read the position in the note.');
      if (type === 'report')
        tell('That goes beyond the two observations. Check both lines before sending.');
      if (type === 'submit') tell(directions(s.site, n, rec.bits));
      if (type === 'move')
        tell('This landing is already on the plan. Choose the other one in the same column.');
      focus();
      return;
    }
    save(next);
    tell(type === 'work' && step === 5 ? 'The keeper has changed the rota.' : '');
    if (type !== 'move') {
      flip(false);
      help(false);
    }
    focus();
  }
  function pick(spot) {
    send(planning ? 'move' : 'sign', spot);
  }
  return (
    <>
      <h3 className="rp-heading">
        {n.title} · {title}
      </h3>
      <div className="rp-stage">
        <div className="rp-scene">
          <Water scene={view} choose={pick} canPick={useMap} title={describe()} />
          {useMap && (
            <div className="rp-stops">
              {[0, 1, 2, 3, 4, 5].map((i) => {
                const label = at(s.site, i);
                const used = planning ? covers(rec.bits, i) : marks.includes(i);
                return (
                  <button data-stop={i} key={i} aria-pressed={used} onClick={() => pick(i)}>
                    <span>{label}</span>
                    <small>
                      {marks.includes(i)
                        ? 'Quiet spot'
                        : planning && used
                          ? 'On plan'
                          : i < 3
                            ? 'Upper'
                            : 'Lower'}
                    </small>
                  </button>
                );
              })}
            </div>
          )}
          {step >= 3 && (
            <p>
              <strong>{done ? 'Walkway' : 'Plan'} · </strong>
              {path}
            </p>
          )}
          <div className="rp-intro">
            {step < 3 ? <p>{n.brief}</p> : <p>{n.filed}</p>}
            {police && step < 3 && (
              <small>
                Observe from here. Report what you see to the keeper. The patrol handles the rest.
              </small>
            )}
            {step === 4 && <FieldWord id={police ? 'himaya' : wildlife[id].word} />}
          </div>
        </div>
        <div ref={panel} className="rp-copy">
          <small>
            {head} · {step + 1} of 6
          </small>
          <h3>{labels[step]}</h3>
          {seeing && <p>From the bank, tap the place in the picture or its name in the list.</p>}
          {planning && (
            <p>
              Move the dotted path away from the two quiet spots. Choose one landing in each column.
              The keeper has one more request.
            </p>
          )}
          {step <= 2 && marks.length > 0 && (
            <ol className="rp-found">
              {marks.map((i, k) => (
                <li key={i}>
                  <strong>{at(s.site, i)} · </strong>
                  {n.signs[k][3]}
                </li>
              ))}
            </ol>
          )}
          {next && (
            <>
              <div className="rp-line" key={step}>
                <Line ar={next[1]} />
              </div>
              {gloss && <p>{next[2]}</p>}
            </>
          )}
          {step === 2 && <strong>Which statement can you send to the keeper?</strong>}
          {step <= 3 && (
            <div className="rp-row">
              <button aria-pressed={gloss} onClick={() => flip(!gloss)}>
                {gloss ? 'Hide meaning' : 'Show meaning'}
              </button>
              {useMap && (
                <button aria-pressed={tip} onClick={() => help(!tip)}>
                  {tip ? 'Hide clue' : 'One clue'}
                </button>
              )}
            </div>
          )}
          {tip && useMap && (
            <p>
              {planning
                ? directions(s.site, n, rec.bits)
                : 'Look in the ' +
                  (next[0] < 3 ? 'upper' : 'lower') +
                  ' row. Start with the ' +
                  at(s.site, next[0]).toLowerCase() +
                  '.'}
            </p>
          )}
          {step === 2 && (
            <div className="rp-words">
              {n.testimony.map(([ar, en], i) => (
                <button data-word={i} key={i} onClick={() => send('report', i)}>
                  <Line ar={ar} />
                  {gloss && <span>{en}</span>}
                </button>
              ))}
            </div>
          )}
          {step === 3 && (
            <button className="fg-gold" onClick={() => send('submit')}>
              Send plan
            </button>
          )}
          {step === 4 && !ready && <Waterside {...{ s, go, visit, title, save }} />}
          {step === 5 && (
            <>
              <p>{n.after}</p>
              {later ? (
                <p className="rp-receipt">{n.later}</p>
              ) : (
                <>
                  <small>There’s a note waiting when the next tide comes in.</small>
                  <p>
                    <button
                      className="fg-gold"
                      onClick={() => {
                        save(nextTide(s));
                        tell('');
                      }}
                    >
                      Wait one tide
                    </button>
                  </p>
                </>
              )}
            </>
          )}
          {(step === 5 || (step === 4 && ready)) && <Duty {...{ s, send, rec }} />}
          <div role="status">{feedback}</div>
        </div>
      </div>
    </>
  );
}
export default function Station({ state: s, save, go }) {
  const v = useMemo(() => progress(s), [s]);
  const wrap = useRef(null);
  useEffect(() => {
    const el = wrap.current;
    if (el && el.getBoundingClientRect().width < 680) el.scrollIntoView({ block: 'start' });
  }, [v.id]);
  const close = () => go('Sanctuary');
  if (s.reserve.cup || zone(s).lap)
    return (
      <section className="rp">
        <h3>The quiet crossing</h3>
        <p>Finish the current {s.reserve.cup ? 'cup' : 'race'} before changing the shore.</p>
        <div className="rp-row">
          <button onClick={() => go(s.reserve.cup ? 'Shore' : 'Trails')}>Return to event</button>
          <button onClick={close}>Back to sanctuary</button>
        </div>
      </section>
    );
  const choose = (id) => {
    const next = selectTrail(s, id);
    if (next !== s) save(next);
    const book = wrap.current.closest('.fg-book');
    if (book) book.scrollTop = 0;
  };
  const other = list
    .slice(list.indexOf(v.id) + 1)
    .concat(list)
    .find((id) => !finished(s, id));
  return (
    <section className="rp" ref={wrap} aria-label="Ranger station">
      <div className="rp-bar">
        <button onClick={close}>Back to sanctuary</button>
        <strong>The quiet crossing · {v.done}/12</strong>
        <select aria-label="Ranger file" value={v.id} onChange={(e) => choose(e.target.value)}>
          {list.map((id) => (
            <option key={id} value={id}>
              {sites[homeOf(id)]} · {wildlife[id].name}
              {finished(s, id) ? ' · Open' : ''}
            </option>
          ))}
        </select>
      </div>
      <Cross key={v.id} {...{ s, save, go, v }} />
      <div className="rp-bar rp-receipt">
        <small>
          {sites[s.site]} · Habitat {environment(s).health}/12
        </small>
        <button onClick={() => go('Trails', 'rangerGarden')}>Shore garden</button>
        {v.step === 5 && other && (
          <button onClick={() => choose(other)}>Next file · {wildlife[other].name}</button>
        )}
      </div>
      <ReportBook {...{ s, choose }} />
    </section>
  );
}
