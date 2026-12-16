import { useEffect, useRef, useState } from 'react';
import { useNavKeys } from '../shell/keys.js';
import { stopWord } from '../shell/sound.js';
import { available, decide, itinerary, loadJournal, writeJournal } from './journal.js';
import { echo, lastLine } from './echo.js';
import { Reading, Line } from './Reading.jsx';
import './thread.css';

const items = import.meta.env.BASE_URL + 'assets/revamp/ui/items/';
function Icon({ item }) {
  return <img className="kt-icon" src={items + item + '.png'} alt="" />;
}
function Button({ children, link, main, click, first, ...rest }) {
  return (
    <button
      type="button"
      data-nav
      data-nav-first={first || undefined}
      className={link ? 'kt-link' : 'pbtn' + (main ? ' primary' : '')}
      onClick={click}
      {...rest}
    >
      {children}
    </button>
  );
}
const labels = ['New', 'On the road', 'Set aside', 'Remembered'];
const group = (v) => (v.done ? 3 : v.phase === 'aside' ? 2 : v.r.step ? 1 : 0);
function Cord({ count, step }) {
  return (
    <ol
      className="kt-cord"
      aria-label={step === count ? 'Promise kept' : 'Meeting ' + (step + 1) + ' of ' + count}
    >
      {Array.from({ length: count }, (_, i) => (
        <li key={i} className={i < step ? 'loose' : i === step ? 'tied' : ''} />
      ))}
    </ol>
  );
}
function Sheet({ children, back }) {
  const ref = useRef(null);
  useNavKeys(ref, { onBack: back });
  return (
    <section ref={ref} className="ppanel kt-sheet">
      {children}
    </section>
  );
}
function Index({ list, section, turn, open }) {
  const current = list.filter((v) => group(v) === section);
  const [page, setPage] = useState(0);
  const size = 5;
  return (
    <>
      <header>
        <Icon item="pages" />
        <div>
          <h2>Promises</h2>
          <small>Knots on your basket</small>
        </div>
      </header>
      <nav className="kt-tabs" aria-label="Threads">
        {labels.map((label, i) => {
          const count = list.filter((v) => group(v) === i).length;
          return (
            count > 0 && (
              <Button
                link
                aria-pressed={i === section}
                key={label}
                click={() => {
                  turn(i);
                  setPage(0);
                }}
              >
                {label} · {count}
              </Button>
            )
          );
        })}
      </nav>
      <p>
        {
          [
            'Choose a request to read. You can come back to it later.',
            'A reply can reach you once you know the district.',
            'The door is still open. Ask again when you are ready.',
            'Read the words you carried and how people answered.',
          ][section]
        }
      </p>
      <div className="kt-list">
        {current.slice(page * size, page * size + size).map((v, i) => (
          <Button key={v.s.id} first={i === 0} data-knot={v.s.id} click={() => open(v.s.id)}>
            <Icon item={v.s.item} />
            <span>
              {v.s.title}
              <small>
                {v.done
                  ? v.s.start.who + ' · ' + v.s.end.who
                  : v.nearby && v.ready
                    ? v.who + ' is here'
                    : v.destination}
              </small>
            </span>
            <span className="kt-count">
              {v.phase === 'waiting'
                ? 'Later'
                : v.done
                  ? 'Kept'
                  : v.phase === 'decision'
                    ? 'Reply'
                    : v.r.step
                      ? 'Read'
                      : 'Open'}
            </span>
          </Button>
        ))}
      </div>
      {current.length > size && (
        <div className="kt-inline">
          <Button link disabled={!page} click={() => setPage(page - 1)}>
            Previous
          </Button>
          <small>
            {page + 1} / {Math.ceil(current.length / size)}
          </small>
          <Button
            link
            disabled={(page + 1) * size >= current.length}
            click={() => setPage(page + 1)}
          >
            Next
          </Button>
        </div>
      )}
    </>
  );
}
function Topic({ v, j, opening, act, onTravel }) {
  const { at, scene, r, s, choice, phase, who, steps } = v;
  const memory = echo(v, j, opening);
  const line = lastLine(v, j);
  const journey = itinerary(s.id);
  return (
    <>
      <header>
        <Icon item={s.item} />
        <div>
          <h2>{s.title}</h2>
          <small>
            {phase === 'waiting' ? 'Still to come' : v.done ? 'Remembered' : who} · {v.where}
          </small>
        </div>
      </header>
      <Cord count={steps} step={r.step} />
      {phase === 'aside' ? (
        <>
          <p>{s.left}</p>
          <p className="kt-paper">{s.returnBy}</p>
          {v.ready ? (
            <Button main click={() => act('return')}>
              Ask again
            </Button>
          ) : (
            <p>{v.destination}</p>
          )}
        </>
      ) : v.done ? (
        <>
          <p className="kt-paper">{line}</p>
          <p>
            You chose to <strong>{choice.say.charAt(0).toLowerCase() + choice.say.slice(1)}</strong>
            .
          </p>
          <details>
            <summary data-nav>Read the whole exchange</summary>
            {journey.map((x, i) => (
              <article key={x.reading.ar}>
                <h3>{x.who}</h3>
                <p>{typeof x.scene === 'function' ? x.scene(opening.facts) : x.scene}</p>
                <Line ar={x.reading.ar} />
                <p>{x.reading.answer}</p>
                {i === 0 && <p>{choice.result}</p>}
              </article>
            ))}
          </details>
        </>
      ) : (
        <>
          {choice && <p className="kt-note">{r.step === 1 ? choice.result : choice.say}</p>}
          {phase === 'waiting' ? (
            <>
              <p className="kt-paper">{v.destination}</p>
              {v.walking && !v.nearby && (
                <Button main click={() => onTravel({ to: at.place })}>
                  Visit {who}
                </Button>
              )}
              {v.walking && (
                <Button link click={() => act('post')}>
                  Ask the cart to collect the rest
                </Button>
              )}
            </>
          ) : (
            <>
              {memory && <p className="kt-note">{memory}</p>}
              <p>{scene}</p>
              {phase === 'read' && <Reading v={v} act={act} />}
              {phase === 'decision' && (
                <>
                  <div className="kt-paper">
                    <Line ar={at.reading.ar} />
                    <p>{at.reading.answer}</p>
                  </div>
                  {r.returned && <small>You came back. The choice is still yours.</small>}
                  <div className="kt-choices">
                    {s.choices.map((c, i) => (
                      <Button key={c.say} click={() => act('promise', i)}>
                        {c.say}
                      </Button>
                    ))}
                    <Button link click={() => act('decline')}>
                      Leave it for now
                    </Button>
                  </div>
                </>
              )}
            </>
          )}
        </>
      )}
    </>
  );
}
export default function KnotBook({ opening, placeId, entry, onSection, onClose, onTravel }) {
  const [j, set] = useState(loadJournal);
  const [warning, notify] = useState(false);
  const [id, open] = useState(entry || null);
  const list = available(j, opening, placeId);
  const v = list.find((t) => t.s.id === id);
  const [filter, turn] = useState(() => (v ? group(v) : list[0] ? group(list[0]) : 0));
  const section = list.some((row) => group(row) === filter)
    ? filter
    : list.length
      ? group(list[0])
      : 0;
  function move(key) {
    if (!key && v) turn(group(v));
    open(key);
    onSection?.(key || undefined);
  }
  const back = () => (v ? move(null) : onClose());
  function act(action, value) {
    const next = decide(j, opening, placeId, id, v.r.step, action, value);
    if (next === j) return;
    notify(!writeJournal(next));
    set(next);
  }
  useEffect(() => () => stopWord(), []);
  return (
    <div className="kt-veil" role="dialog" aria-modal="true" aria-label="Promises">
      <Sheet key={v ? id + v.phase + v.r.step : 'list' + section} back={back}>
        {(warning || j.locked) && (
          <p role="alert">
            The browser could not update the thread. Your earlier save is untouched.
          </p>
        )}
        {v ? (
          <Topic v={v} j={j} opening={opening} act={act} onTravel={onTravel} />
        ) : (
          <Index list={list} section={section} turn={turn} open={move} />
        )}
        <footer>
          {v && (
            <Button link click={back}>
              All promises
            </Button>
          )}
          <Button link click={onClose}>
            {v ? 'Put away' : 'Back'}
          </Button>
        </footer>
      </Sheet>
    </div>
  );
}
