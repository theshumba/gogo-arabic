import { useState } from 'react';
import { mix } from '../../study/text.js';
import { Reading, Ar } from '../Page.jsx';

// The box opens at the end of a chapter. A player can leave or change a pair
// freely without gaining another reading mark or saving an answer history.
export default function Box({ t }) {
  const src = t.sources;
  const [open, toggle] = useState(false),
    [round, visit] = useState(0);
  const [pair, arrange] = useState(src.visits[0]);
  const [legend, showLegend] = useState(false);
  const [meaning, caption] = useState(false),
    [decision, choose] = useState('');
  const right = src.closest(...pair);
  const all = src.hands
    .map((h, n) => ({ h, n }))
    .sort((a, b) => a.h.name.localeCompare(b.h.name, 'en'));
  const example = src.visits[round];
  const own = example.some((v, i) => pair[i] !== v);
  function compare(values) {
    arrange(values);
    choose('');
  }
  function go(next) {
    visit(next);
    compare(src.visits[next]);
  }
  return (
    <section className="ls-strip ls-lineage" aria-label="The copyists’ box">
      <button data-nav aria-expanded={open} onClick={() => toggle(!open)}>
        {open ? 'Close the copyists’ box' : 'Trace the forty copies'}
      </button>
      {open && (
        <>
          <div className="ls-row">
            <button
              data-nav
              onClick={() => go((round + src.visits.length - 1) % src.visits.length)}
            >
              Previous pair
            </button>
            <small>{own ? 'Your pair' : 'Pair ' + (round + 1) + ' of ' + src.visits.length}</small>
            <button data-nav onClick={() => go((round + 1) % src.visits.length)}>
              Next pair
            </button>
          </div>
          <h3>Who copied from whom?</h3>
          <button data-nav aria-expanded={legend} onClick={() => showLegend(!legend)}>
            {legend ? 'Cover the key' : 'Match the four marks'}
          </button>
          {legend && (
            <ul>
              {src.rooms.map((name, i) => (
                <li key={name}>
                  {name} · {src.hands[10 * i].name}
                </li>
              ))}
            </ul>
          )}
          <p>
            Read both slips. Compare the actual books on the desks. All forty go back to Ghanim,
            sometimes through another hand.
          </p>
          <button data-nav aria-pressed={meaning} onClick={() => caption(!meaning)}>
            {meaning ? 'Hide answer meanings' : 'Translate the choices'}
          </button>
          {pair.map((id, k) => (
            <section key={k + '-' + id} className="ls-leaf">
              <label>
                {k ? 'Second' : 'First'} copyist
                <select
                  value={id}
                  onChange={(e) =>
                    compare(pair.map((old, i) => (i === k ? Number(e.target.value) : old)))
                  }
                >
                  {all.map(({ n, h }) => (
                    <option key={n} value={n} disabled={pair[1 - k] === n}>
                      {h.name}
                    </option>
                  ))}
                </select>
              </label>
              <Reading t={t} line={src.hands[id]} />
            </section>
          ))}
          <div className="ls-threads">
            {mix(src.replies, pair.join('/')).map((r) => (
              <button
                data-nav
                key={r.kind}
                aria-pressed={decision === r.kind}
                onClick={() => choose(r.kind)}
              >
                <Ar>{r.ar}</Ar>
                {meaning && <span>{r.en}</span>}
              </button>
            ))}
          </div>
          {decision && decision !== right && (
            <p role="status">
              {own
                ? 'Who supplied the pages? Look out for people lending a pen or checking the work later.'
                : src.hints[round]}
            </p>
          )}
          {decision === right && (
            <section role="status" className="ls-bank">
              <h3>Two lines back to the box</h3>
              {pair.map((id) => (
                <p key={id}>
                  <strong>{src.rooms[Math.floor(id / 10)]}</strong>
                  <br />
                  {src.route(id).join(' › ')}
                </p>
              ))}
              <p>{src.replies.find((row) => row.kind === right).en}</p>
              <button data-nav onClick={() => go((round + 1) % src.visits.length)}>
                {round === src.visits.length - 1 ? 'First pair' : 'Draw another pair'}
              </button>
            </section>
          )}
          {own && (
            <button data-nav onClick={() => go(round)}>
              Restore Basma’s pair
            </button>
          )}
        </>
      )}
    </section>
  );
}
