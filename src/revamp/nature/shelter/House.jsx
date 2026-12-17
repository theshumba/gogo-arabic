import { useState, useRef, useEffect, useMemo } from 'react';
import { Line } from '../../thread/Reading.jsx';
import { breeds, traits, chores, stage, canRest } from '../herd.js';
import { homePicture, loft, nextVisit, manage } from './beds.js';
import { features, comfort, recordOf, finishes, countBadges, tomorrowBonus } from './habits.js';
import { lights, words, bedName, milestones } from './hints.js';
import Picture from './Picture.jsx';
import Book from './Book.jsx';
import './house.css';

const short = ['Window', 'Rail'];
const primaryAction = [
  'Take care of the resident.',
  'Move to the bed in the note.',
  'Keep one fitting beside the bed.',
  'Ready for a quiet night.',
  'The room can stay as it is.',
];
const stageName = { care: 0, move: 1, fit: 2, tuck: 3, rest: 4 };
function Fittings({ group, room, bed, command, a }) {
  const selector = (name, list, type, value) => (
    <label>
      {name}
      <select aria-label={name} value={value} onChange={(e) => command(type, +e.target.value)}>
        {list.map((text, i) => (
          <option key={i} value={i}>
            {text}
          </option>
        ))}
      </select>
    </label>
  );
  return (
    <details className="sl-section">
      <summary>Decorate the room</summary>
      <div className="sl-styles">
        {selector('Hangings', finishes, 'style', room.style)}
        {selector('Mat under ' + group.names[a.id], finishes, 'fabric', room.fabric[bed])}
        {selector('Light', lights, 'light', room.light)}
      </div>
      <small>
        A mat and its fitting stay by the window you chose. A visitor can use them on another night.
      </small>
    </details>
  );
}

function Badge({ p, kind, current }) {
  const {
    a,
    history: n,
    details: { card, chapter },
  } = current;
  const group = breeds[kind];
  const future = tomorrowBonus(p, a);
  return (
    <details className="sl-section">
      <summary>
        {group.names[a.id]}’s family · {n.count} {n.count === 1 ? 'night' : 'nights'}
      </summary>
      <div className="sl-card">
        <strong>
          {milestones[chapter]} · {p.day - a.born} care days old
        </strong>
        <p>
          {a.female ? 'Female' : 'Male'} · {group.coats[a.coat]}
          {a.variant ? ' · Rare coat' : ''} · {traits[a.trait]}
        </p>
        {a.parents.length === 2 ? (
          <>
            <h4>From the family</h4>
            {a.parents.map((id, n) => (
              <div className="sl-inherit" key={id}>
                <span>{group.names[id]}</span>
                <span>{features[card.raw[n]]}</span>
              </div>
            ))}
          </>
        ) : (
          <small>Here since the home opened. Earlier relatives are unknown.</small>
        )}
        {card.variation && (
          <p>
            A new family mark. The second preference changed to{' '}
            {features[card.marks[1]].toLowerCase()}.
          </p>
        )}
        <p>
          Family pair · {card.marks.map((i) => features[i]).join(' and ')}.{' '}
          {card.same ? 'They match. ' : ''}The favourite is {features[card.shows].toLowerCase()}.
        </p>
        <small>
          This is how the game passes on preferences. Each youngster has one mark from each parent.
          A new mark can travel to the next generation.
        </small>
        <h4>Season book · {countBadges(n.seasons)}/4</h4>
        <div className="sl-chips">
          {chores.map(([name], i) => (
            <span data-won={!!(n.seasons & (1 << i))} key={name}>
              {name}
            </span>
          ))}
        </div>
        <small>
          {future ? 'Extra steps for a league walk today · ' + future + '. ' : ''}Settle in for an
          extra step on the next care day. Collect all four seasons for two steps. The usual rules
          about age, care and rest still apply.
        </small>
        {n.kept > 0 && (
          <p>Shared evenings · {milestones.filter((_, i) => n.kept & (1 << i)).join(', ')}</p>
        )}
      </div>
    </details>
  );
}

function Beds({ scene, choose, pick }) {
  const group = breeds[scene.kind];
  return (
    <div className="sl-row-list">
      {[0, 1].map((n) => (
        <div key={n}>
          <small>{n ? 'Second row · By the rail' : 'First row · Under the windows'}</small>
          <div className="sl-grid">
            {Array.from({ length: 4 }, (_, col) => {
              const j = n * 4 + col,
                item = scene.items[j],
                active = j === scene.focus;
              const label = item ? group.names[item.id] : 'Open';
              return (
                <button
                  data-slot={j}
                  aria-label={(choose ? 'Swap to ' : 'Select ') + bedName(j) + ' · ' + label}
                  key={j}
                  aria-pressed={active}
                  disabled={choose ? active || item?.rested : !item}
                  onClick={() => pick(j)}
                >
                  <span>{bedName(j).split(' · ')[0]}</span>
                  <small>{label}</small>
                </button>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
}

export default function House({ p, kind, commit, back, day, seasonTask }) {
  const group = breeds[kind],
    room = loft(p, kind);
  const { focus } = room;
  const current = nextVisit(p, kind, focus);
  const { step, bed, details, a, task, history } = current;
  const [ar, en, tip] = words(kind, current);
  const [hint, help] = useState(false),
    [gloss, reveal] = useState(false),
    [note, tell] = useState('');
  const [page, read] = useState(false);
  const [arrange, free] = useState(false);
  const ref = useRef(null),
    panel = useRef(null);
  const scene = useMemo(() => homePicture(p, kind), [p, kind]);
  const total = scene.items.filter((i) => i?.rested).length;
  const order = room.order;
  const picking = step === 'move' || arrange;
  const pending = order.find((id) => id !== null && !recordOf(p, p.herd[id]).atHome);
  const all = total === p.herd.length;
  useEffect(() => {
    const container = ref.current?.closest('.fg-book');
    if (container) container.scrollTop = 0;
  }, [page]);
  const focusPanel = () => {
    requestAnimationFrame(() => {
      const note = panel.current;
      if (note && note.getBoundingClientRect().bottom > window.innerHeight - 12)
        note.scrollIntoView({ block: 'nearest' });
    });
  };
  function command(type, id) {
    const next = manage(p, kind, { type, id });
    if (next === p) return;
    commit(next);
    help(false);
    if (type === 'focus' || type === 'tuck') reveal(false);
    if (type === 'focus') free(false);
    tell('');
  }
  function pick(j) {
    if (!picking) {
      if (order[j] === null) return;
      command('focus', order[j]);
      focusPanel();
      return;
    }
    if (j === bed || scene.items[j]?.rested) return;
    const wrong = j !== details.seat;
    const other = order[j];
    command('move', j);
    if (arrange) {
      tell(
        other == null
          ? 'The bed is ready.'
          : 'Moved ' + group.names[focus] + ' and ' + group.names[other] + '.'
      );
      free(false);
    } else {
      tell(
        wrong
          ? bedName(j) + ' is free to use. The keeper meant a different place. Try another bed.'
          : details.young && details.next != null
            ? 'This spot leaves room for ' + group.names[details.next] + ' across the aisle.'
            : 'The view is just right.'
      );
    }
    focusPanel();
  }
  function attempt(i) {
    if (step === 'care') {
      if (i !== task) {
        tell(
          [
            'Food and water come first.',
            'Now it’s time for grooming.',
            'The bed still needs attention.',
          ][task]
        );
        return;
      }
      command('care', i);
      tell(
        [
          kind === 4 ? 'Fresh hay and water.' : 'Food is ready.',
          [0, 3, 6].includes(kind) ? 'The bath is ready.' : 'The coat is clean.',
          kind === 4 ? 'The shade is in place.' : 'A fresh lining for the bed.',
        ][i]
      );
      return;
    }
    if (step === 'fit') {
      command('fit', i);
      tell(
        details.feature === i
          ? 'A familiar sight by the bed.'
          : features[i] + ' is here. Look for the family favourite.'
      );
    }
  }
  function tuck() {
    command('tuck');
    tell(group.names[a.id] + (a.trust < 30 ? ' has gained one trust point.' : ' is settled in.'));
  }
  function returnHome() {
    back(focus);
  }
  const chooseNew = () => {
    if (pending != null) command('focus', pending);
    focusPanel();
  };
  function nextDay() {
    if (canRest(p)) {
      day();
      free(false);
      help(false);
      tell('A new morning. Every bed is free to move.');
      reveal(false);
    }
  }
  if (page)
    return (
      <div ref={ref}>
        <Book {...{ p, kind, commit }} close={() => read(false)} />
      </div>
    );
  return (
    <section className="sl-house" aria-label="Night round" ref={ref}>
      <div className="sl-line">
        <button onClick={returnHome}>Back to paddock</button>
        <strong>
          {group.home} · {total}/{p.herd.length} settled
        </strong>
        <button onClick={() => read(true)}>Morning book</button>
      </div>
      <div className="sl-body">
        <div>
          <Picture scene={scene} pick={pick} choosing={picking} />
          <Beds scene={scene} pick={pick} choose={picking} />
        </div>
        <div className="sl-notes" tabIndex={-1} ref={panel}>
          <div className="sl-line">
            <label>
              Looking after
              <select value={focus} onChange={(e) => command('focus', +e.target.value)}>
                {p.herd.map((b) => (
                  <option value={b.id} key={b.id}>
                    {group.names[b.id]} · {stage(p, b) === 'Young' ? group.young : group.adult}
                  </option>
                ))}
              </select>
            </label>
            <small>
              {comfort(p, a)} · Trust {a.trust}/30
            </small>
          </div>
          <p className="sl-prompt">
            {arrange
              ? 'Move to any bed where nobody has settled in.'
              : primaryAction[stageName[step]]}
          </p>
          {!arrange && (
            <>
              <div className="sl-text" key={focus + '-' + step + '-' + task}>
                <Line ar={ar} />
              </div>
              {gloss && <p>{en}</p>}
              <div className="sl-line">
                <button aria-pressed={gloss} onClick={() => reveal(!gloss)}>
                  {gloss ? 'Hide meaning' : 'Show meaning'}
                </button>
                {!!tip && step !== 'tuck' && (
                  <button aria-pressed={hint} onClick={() => help(!hint)}>
                    {hint ? 'Hide clue' : 'One clue'}
                  </button>
                )}
              </div>
              {hint && tip && (
                <p>
                  Try {tip}
                  {step === 'move' ? '. Tap that bed in the picture or below it.' : '.'}
                </p>
              )}
            </>
          )}
          {picking ? (
            <p className="sl-move">
              Tap a bed or its name to swap places.{' '}
              {arrange ? '' : short[0] + ' is the upper row. ' + short[1] + ' is the lower row.'}
            </p>
          ) : step === 'care' || step === 'fit' ? (
            <div className="sl-actions">
              {(step === 'care' ? group.care : features).map((text, id) => (
                <button key={id} onClick={() => attempt(id)}>
                  {text}
                </button>
              ))}
            </div>
          ) : step === 'tuck' ? (
            <button className="fg-gold" onClick={tuck}>
              Tuck in {group.names[focus]}
            </button>
          ) : null}
          <p role="status">{note}</p>
          {!arrange && step === 'rest' && !all && (
            <button className="fg-gold" onClick={chooseNew}>
              Look after {group.names[pending]}
            </button>
          )}
          {!arrange && all && (
            <div className="sl-done">
              <strong>All settled · {group.home}</strong>
              {!p.prepared ? (
                <>
                  <p>One seasonal job remains out in the paddock.</p>
                  <button className="fg-gold" onClick={returnHome}>
                    Go outside · {seasonTask}
                  </button>
                </>
              ) : (
                <>
                  <p>
                    Plan a family outside, or rest until morning. A new care day also advances town
                    and farm.
                  </p>
                  <button onClick={nextDay} className="fg-gold">
                    Next care day
                  </button>
                </>
              )}
            </div>
          )}
          {!history.atHome && step !== 'move' && (
            <button
              className="sl-free"
              onClick={() => {
                free(!arrange);
                tell('');
              }}
            >
              {arrange ? 'Back to care' : 'Choose a different bed'}
            </button>
          )}
        </div>
      </div>
      <Fittings {...{ group, room, bed, command, a }} />
      <Badge {...{ p, kind, current }} />
    </section>
  );
}
