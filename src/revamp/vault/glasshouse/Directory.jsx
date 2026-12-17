import { useState } from 'react';
import { gardens } from './calls.js';
import { tools } from './tools.js';
import { configuration, modes, phase } from './round.js';
import { Tool, Rack } from './Controls.jsx';
import { Readings, Keys, Sheet } from './Notices.jsx';
import { has } from './log.js';
export function Outfit({ book: s, setup, go }) {
  const [more, set] = useState(false);
  const c = s.config,
    area = gardens[c.garden];
  const medals = Object.keys(s.records).filter((k) => k.startsWith(c.garden + '/'));
  const badge = s.records[[c.garden, c.edition, c.mode].join('/')];
  const change = (key, value) =>
    setup(
      key === 'garden' ? configuration(value, c.edition, value, c.mode) : { ...c, [key]: value }
    );
  const tool = tools[c.tool];
  return (
    <section className="gl-near">
      <div className="gl-above">
        {area.district} · Room {c.garden + 1} of {gardens.length}
      </div>
      <h2>{area.name}</h2>
      <p>Repair the floor, strike the bells in the order you read and stop the runaway wheel.</p>
      <button className="gl-main-action gl-start" onClick={go}>
        Enter the glasshouse
      </button>
      <label>
        Room
        <select value={c.garden} onChange={(e) => change('garden', +e.target.value)}>
          {gardens.map((g) => (
            <option value={g.id} key={g.id}>
              {g.id + 1}. {g.name}
              {has(s, g.id) ? ' · Open' : ''}
            </option>
          ))}
        </select>
      </label>
      <label>
        Pace
        <select value={c.mode} onChange={(e) => change('mode', +e.target.value)}>
          {modes.map((m, i) => (
            <option value={i} key={i}>
              {m}
            </option>
          ))}
        </select>
      </label>
      <p className="gl-muted">
        {
          [
            'The water waits for your move.',
            'A beat every half second. The clock pauses for the message.',
            'Choose up to five beats, then watch them play out.',
          ][c.mode]
        }
      </p>
      <button className="gl-text" aria-expanded={more} onClick={() => set(!more)}>
        {more ? 'Hide options' : 'Change tool or message'}
      </button>
      {!more ? (
        <p>
          {tool.name} · Message {c.edition + 1} of 3
        </p>
      ) : (
        <>
          <Tool
            r={{ tool: c.tool, sleeve: 0 }}
            change={(cmd) => change('tool', +cmd.split('@')[1])}
          />
          <label>
            Message
            <select value={c.edition} onChange={(e) => change('edition', +e.target.value)}>
              {area.notes.map((v, i) => (
                <option key={i} value={i}>
                  Message {i + 1}
                </option>
              ))}
            </select>
          </label>
        </>
      )}
      <p>
        {medals.length} of 9 shifts here{badge ? ' · Best ' + badge.turns + ' beats' : ''}
      </p>
    </section>
  );
}
export function End({ r, another, repeat, back, award, record }) {
  const won = r.done === 'restored';
  return (
    <section className="gl-near" aria-live="polite">
      <div className="gl-above">
        {gardens[r.garden].district} · {modes[r.mode]}
      </div>
      <h2>{won ? 'Water reaches the garden' : 'The wheel stops for the day'}</h2>
      <p>{r.notice}</p>
      {won ? (
        <p>
          {!r.help && !r.english && !r.mistakes
            ? 'You read the message on your own.'
            : 'The bells answered you.'}{' '}
          {award
            ? 'Two bolts are waiting in the crew workshop.'
            : 'Your first repair here has already paid the crew.'}
        </p>
      ) : null}
      <p>
        {r.turns} {r.turns === 1 ? 'beat' : 'beats'} · {r.parries} perfect guards · {r.combo}{' '}
        finishers
      </p>
      {record && (
        <p>
          Best in this shift · {record.turns} beats{record.read ? ' · Read alone' : ''}
          {record.clear ? ' · No spills' : ''}
        </p>
      )}
      <div className="gl-pair">
        {won && (
          <button className="gl-main-action" onClick={another}>
            Next room
          </button>
        )}
        <button onClick={repeat}>Try again</button>
        <button onClick={back}>Choose a room</button>
      </div>
    </section>
  );
}
export function Pause({ r, command, back, resume, study, clear }) {
  const [check, ask] = useState(false);
  const [instructions, explain] = useState(false);
  return (
    <section className="gl-near">
      <div className="gl-above">
        Shift paused · {r.turns} {r.turns === 1 ? 'beat' : 'beats'}
      </div>
      <h2>{study ? 'The keeper’s message' : 'Tools and bearings'}</h2>
      <div className="gl-pair">
        <button className="gl-main-action" onClick={resume}>
          {study ? 'Ready to ring' : 'Resume'}
        </button>
        <button onClick={back}>Save and leave</button>
      </div>
      {phase(r) === 'bells' && (
        <>
          <Sheet run={r} translate={() => command('english')} />
          {r.english ? (
            <Readings run={r} />
          ) : (
            <button className="gl-text" onClick={() => command('english')}>
              Show the three words
            </button>
          )}
        </>
      )}
      <Tool r={r} change={command} />
      <Rack r={r} command={command} />
      <p>
        Brass corners mark a broken link. Your blue sight shows where you are aiming. Tap a square
        or a word to aim.
      </p>
      <p>
        A striped square warns of water. Step away, dodge or guard. The small fountains restore your
        strength.
      </p>
      <button className="gl-text" onClick={() => explain(!instructions)}>
        {instructions ? 'Hide keys' : 'Keyboard and controller'}
      </button>
      {instructions && <Keys />}
      <div className="gl-pair">
        {check ? (
          <>
            <button onClick={() => ask(false)}>Keep playing</button>
            <button onClick={clear}>End this shift</button>
          </>
        ) : (
          <button onClick={() => ask(true)}>Leave this shift</button>
        )}
      </div>
      {check && <p>This ends the current round. Earlier medals and bolts stay with you.</p>}
    </section>
  );
}
