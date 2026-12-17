import { useState, useEffect, useRef } from 'react';
import { useNavKeys } from '../shell/keys.js';
import { buttonEdges } from '../expedition/fieldPad.js';
import { useSettings } from '../shell/settings.js';
import { readCharacter } from '../character/profile.js';
import { loadJournal } from '../thread/journal.js';
import { hash } from '../study/text.js';
import { readConversations, recordSeat } from './progress.js';
import {
  place,
  rooms,
  topics,
  byId,
  canAttend,
  seatCount,
  selectedSide,
  floor,
  mark,
  stage,
} from './table.js';
import { scene, width, height } from './halls.js';
import { Note, Inference, Match, Assemble, Answer, Recall, Ar } from './Slate.jsx';
import { Rounds } from './Rounds.jsx';
import { reverseTitles, exerciseFor } from './rounds.js';
import './circle.css';

function Hall({ topic, speaker, visit, kind = topic?.kind }) {
  const ref = useRef(null);
  const { reducedMotion } = useSettings();
  const [self] = useState(() => readCharacter());
  useEffect(() => {
    const g = ref.current.getContext('2d');
    const sides = topic?.sides;
    const left = sides?.[0],
      right = sides?.[1];
    const style = (s, base) => s?.pupil?.style ?? (s ? hash(s.name) % 8 : base);
    const host = style(left, 0),
      other = style(right, 3);
    const visitor = host === other ? (other + 3) % 8 : other;
    let step = 0;
    const tick = () =>
      scene(g, {
        kind,
        host,
        visitor,
        speaker,
        item: topic?.item,
        phase: step++ % 4,
        second: visit === 1,
        avatar: self.fit,
      });
    tick();
    if (reducedMotion) return;
    const timer = setInterval(tick, 620);
    return () => clearInterval(timer);
  }, [reducedMotion, self, topic, kind, visit, speaker]);
  return <canvas aria-hidden="true" width={width} height={height} ref={ref} />;
}
const formatDone = (n, topic) => (n === 2 ? 'Both visits' : stage(topic, n));
const question = {
  TAL: 'Which point would you put in your notes?',
  MED: 'What does your neighbour mean?',
  TEA: 'Which difficulty is showing here?',
  DEB: 'What would make the other speaker nod?',
};
const slipped = {
  TAL: 'Keep the speakers apart. Here is the line in English.',
  MED: 'That misses the request. Go back to this person’s words.',
  TEA: 'Look at this learner’s example again.',
  DEB: 'The speaker shakes their head. Try to put their case more fairly.',
};
const taskTitle = {
  DEB: 'Say their point back',
  TAL: 'Make a note in Arabic',
  MED: 'Put the request in other words',
  TEA: 'Name the difficulty in Arabic',
};
const cue = {
  DEB: 'A new piece of evidence',
  TAL: 'A detail to remember',
  MED: 'A note crosses the bridge',
  TEA: 'Try a second example',
};
function Sitting({ topic, visit, book, record, back, again, practice, journal }) {
  const { kind, sides } = topic;
  const [side, take] = useState(() => selectedSide(topic, visit, book.seats[topic.id]?.[0]));
  const [page, turn] = useState('read'),
    [line, advance] = useState(0),
    [hint, guide] = useState(false);
  const [notes, reveal] = useState(false),
    [failure, warn] = useState(false);
  const sideNo = side ?? 0;
  const { source, other, speaks, summary } = floor(topic, sideNo, visit);
  const shown = speaks[line];
  const active =
    page === 'read'
      ? shown
      : page === 'match'
        ? source
        : page === 'proof'
          ? sideNo
          : ['say', 'reply'].includes(page)
            ? 2
            : -1;
  const voice = sides[shown],
    caseFor = sides[sideNo],
    opponent = sides[source];
  const help = () => guide(true);
  const pane = useRef(null);
  useEffect(() => {
    const root = pane.current;
    root.closest('.tc-frame').scrollTop = 0;
    root.querySelector('[data-nav-first]')?.focus({ preventScroll: true });
    reveal(false);
  }, [page, line]);
  function finish(typed) {
    if (!practice && !record(mark(sideNo, typed, hint))) {
      warn(true);
      return;
    }
    turn('done');
  }
  const ready = side != null;
  const deb = kind === 'DEB',
    teach = kind === 'TEA';
  return (
    <article className="tc-pair" ref={pane}>
      <aside>
        <Hall topic={topic} speaker={active} visit={visit} />
        <h2>{topic.title}</h2>
        <p>
          {place[topic.region]} · {stage(topic, visit)}
          {practice ? ' · Practice' : ''}
        </p>
        {teach && page !== 'rounds' && (
          <div>
            <strong>{caseFor.name}</strong>
            <p>{caseFor.pupil.note}</p>
            {caseFor.pupil.id === 'PUPIL-1' && journal.records['OAS-5']?.step > 0 && (
              <small>
                Layla has brought her book from the Oasis. This time she passes it to you.
              </small>
            )}
            {caseFor.pupil.id === 'PUPIL-4' && journal.records['OAS-4']?.step > 0 && (
              <small>Yahya recognises you from the stalls. He picks the quiet desk.</small>
            )}
          </div>
        )}
        {deb && ready && page !== 'done' && (
          <p>
            Defend {caseFor.name}’s case. {visit ? 'You held the other seat last time.' : ''}
          </p>
        )}
        {page !== 'done' && page !== 'read' && page !== 'choose' && (
          <button
            data-nav
            aria-expanded={notes}
            onClick={() => {
              help();
              reveal(!notes);
            }}
          >
            {notes ? 'Fold the transcript' : 'Check the transcript'}
          </button>
        )}
        {notes &&
          (page === 'rounds' ? [0, 1] : speaks).map((i) => (
            <section key={i}>
              <strong>{sides[i].name}</strong>
              <Note line={sides[i].voice} />
            </section>
          ))}
      </aside>
      <div className="tc-paper">
        {page === 'read' && (
          <section key={line}>
            <small>
              {deb
                ? 'Read both cases'
                : kind === 'TAL' && visit && line === 0
                  ? 'Last time'
                  : kind === 'MED'
                    ? 'From the other bank'
                    : teach
                      ? 'Your pupil'
                      : 'At the lectern'}
            </small>
            <h3>{voice.name}</h3>
            <Note line={voice.voice} onHelp={help} />
            <button
              className="tc-next"
              data-nav
              data-nav-first
              onClick={() => {
                if (line + 1 < speaks.length) advance(line + 1);
                else turn(ready ? 'match' : 'choose');
              }}
            >
              {line + 1 < speaks.length
                ? 'Read ' + sides[speaks[line + 1]].name
                : !ready
                  ? 'Take a side'
                  : deb
                    ? 'Summarise ' + opponent.name
                    : teach
                      ? 'Plan the lesson'
                      : kind === 'TAL'
                        ? 'Make notes'
                        : 'Carry the message'}
            </button>
          </section>
        )}
        {page === 'choose' && (
          <>
            <h3>Whose argument will you defend?</h3>
            <p>
              Ghaydaa offers two cushions. Before answering, restate the other person’s argument
              until they nod.
            </p>
            <div className="tc-stack">
              {sides.map((s, i) => (
                <button
                  data-nav
                  data-nav-first={!i || undefined}
                  key={i}
                  onClick={() => {
                    take(i);
                    turn('match');
                  }}
                >
                  <strong>{s.name}</strong>
                  <Ar>{s.voice.ar}</Ar>
                  <span>{s.meaning.en}</span>
                </button>
              ))}
            </div>
          </>
        )}
        {page === 'match' && (
          <Match
            topic={topic}
            index={source}
            caption={question[kind]}
            slip={slipped[kind]}
            guide={help}
            hit={() => turn('say')}
          />
        )}
        {page === 'say' && (
          <>
            <h3>{taskTitle[kind]}</h3>
            <Assemble
              line={summary}
              other={sides[other].meaning}
              seed={topic.id + 'gist' + source}
              label={deb ? 'Ask for the nod' : 'Take the note'}
              done={() => turn('proof')}
              guide={help}
            />
          </>
        )}
        {page === 'proof' && (
          <>
            {deb && <p role="status">{opponent.name} nods. You have the floor.</p>}
            <small>{caseFor.name}</small>
            <h3>{cue[kind]}</h3>
            <Note line={caseFor.clue} onHelp={help} />
            <button data-nav data-nav-first className="tc-next" onClick={() => turn('recall')}>
              Fold the note
            </button>
          </>
        )}
        {page === 'recall' && (
          <Recall
            side={caseFor}
            other={sides[1 - sideNo]}
            id={topic.id + 'proof' + sideNo}
            guide={help}
            done={() => turn('inference')}
          />
        )}
        {page === 'inference' && (
          <Inference
            side={caseFor}
            kind={kind}
            guide={help}
            label={visit ? reverseTitles[kind] : null}
            done={() => turn(visit ? 'rounds' : 'reply')}
          />
        )}
        {page === 'rounds' && (
          <Rounds topic={topic} index={sideNo} guide={help} done={() => turn('reply')} />
        )}
        {page === 'reply' && (
          <>
            {failure && (
              <p role="alert">
                The save changed in another window or is unavailable. Return to the menu and reopen
                Conversations to see the latest visit. Your words haven’t been saved.
              </p>
            )}
            <Answer topic={topic} index={sideNo} visit={visit} finish={finish} guide={help} />
          </>
        )}
        {page === 'done' && (
          <>
            <small>
              {practice
                ? 'Practice complete'
                : visit
                  ? 'Both visits complete'
                  : 'First visit complete'}
            </small>
            <h3>{caseFor.name}</h3>
            <p role="status">{caseFor.ending}</p>
            <div className="tc-row">
              {!visit && !practice && (
                <button className="tc-next" data-nav data-nav-first onClick={() => again(1, false)}>
                  {stage(topic, 1)}
                </button>
              )}
              <button data-nav data-nav-first={visit === 1 || practice || undefined} onClick={back}>
                Other conversations
              </button>
              {visit === 1 && (
                <button data-nav onClick={() => again(3, true)}>
                  Try a third view
                </button>
              )}
              <button data-nav onClick={() => again(visit, true)}>
                Practise again
              </button>
            </div>
            {visit === 1 &&
              topic.more.map((line, k) => (
                <section key={k}>
                  <h3>After the meeting</h3>
                  <Note line={line} />
                </section>
              ))}
          </>
        )}
      </div>
    </article>
  );
}
function OpenFloor({ topic, again, back }) {
  const [done, finish] = useState(false);
  const pane = useRef(null);
  const exercise = exerciseFor(topic);
  useEffect(() => {
    const root = pane.current;
    root.closest('.tc-frame').scrollTop = 0;
    root.querySelector('[data-nav-first]')?.focus({ preventScroll: true });
  }, [done]);
  return (
    <article ref={pane} className="tc-pair">
      <aside>
        <Hall topic={topic} speaker={2} visit={1} />
        <h2>{topic.title}</h2>
        <p>{exercise.title} · Private rehearsal</p>
        {!done &&
          topic.sides.map((s, i) => (
            <section key={i}>
              <strong>{s.name}</strong>
              <Note line={s.voice} />
            </section>
          ))}
      </aside>
      <div className="tc-paper">
        {done ? (
          <>
            <h3>{exercise.ending}</h3>
            <p role="status">Your rehearsal is finished. No words were saved.</p>
            <button data-nav data-nav-first className="tc-next" onClick={() => again(2, true)}>
              Return to both visits
            </button>
            <button data-nav onClick={back}>
              Other conversations
            </button>
          </>
        ) : (
          <Answer
            topic={topic}
            index={1}
            visit={1}
            openFloor
            finish={() => finish(true)}
            guide={() => {}}
          />
        )}
      </div>
    </article>
  );
}
function Record({ topic, book, again }) {
  return (
    <article className="tc-pair">
      <aside>
        <Hall topic={topic} visit={1} speaker={-1} />
        <h2>{topic.title}</h2>
        <p>
          Both visits complete. Your original writing stays private. Rehearsals leave your choices
          intact.
        </p>
        <button data-nav className="tc-next" onClick={() => again(3, true)}>
          <small>Try a third view · Without a model</small>
          {exerciseFor(topic).title}
        </button>
      </aside>
      <div className="tc-paper">
        {book.seats[topic.id].map((value, i) => {
          const s = topic.sides[value & 1];
          return (
            <section key={i}>
              <h3>
                {stage(topic, i)} · {s.name}
              </h3>
              <small>
                {value & 2 ? 'Own words' : 'Model reply'}
                {value & 4 ? ' · with help' : ''}
              </small>
              <p>{s.ending}</p>
              <button data-nav data-nav-first={!i || undefined} onClick={() => again(i, true)}>
                Rehearse {s.name}
              </button>
            </section>
          );
        })}
        {topic.more.map((line, k) => (
          <section key={k}>
            <h3>After the meeting</h3>
            <Note line={line} />
          </section>
        ))}
      </div>
    </article>
  );
}
function usePad(ref, back) {
  const retreat = useRef(back);
  retreat.current = back;
  useEffect(() => {
    if (!navigator.getGamepads) return;
    const edge = buttonEdges();
    const timer = setInterval(() => {
      if (document.hidden || !ref.current) return;
      const key = edge(Array.from(navigator.getGamepads()).find(Boolean), performance.now());
      if (!key) return;
      const list = [...ref.current.querySelectorAll('[data-nav]:enabled')];
      const at = list.indexOf(document.activeElement);
      if (key === 'back') retreat.current();
      else if (key === 'accept') {
        const button = list[at] || ref.current.querySelector('[data-nav-first]:enabled');
        button?.click();
      } else if (key.startsWith('Arrow') && list.length) {
        const forward = key === 'ArrowDown' || key === 'ArrowRight';
        list[
          at === -1
            ? forward
              ? 0
              : list.length - 1
            : (at + (forward ? 1 : -1) + list.length) % list.length
        ].focus();
      }
    }, 60);
    return () => clearInterval(timer);
  }, [ref]);
}
const labels = {
  TEA: 'Open Abeer’s notice with Sadiqa in the Small Council at the Palace.',
  DEB: 'Reach the Palace to take a seat in Ghaydaa’s ring.',
};
export default function Circle({ opening, placeId, onClose }) {
  const [book, write] = useState(readConversations),
    [journal] = useState(loadJournal);
  const allowed = topics.filter((t) => canAttend(t, opening, placeId, journal, book));
  const [kind, set] = useState(() => byId.get(book.last)?.kind || 'TAL');
  const [session, enter] = useState(null);
  const [region, filter] = useState(-1),
    [page, select] = useState(0);
  const current = allowed.filter((t) => t.kind === kind);
  const list = current.filter((t) => region < 0 || t.region === region);
  const pages = Math.max(1, Math.ceil(list.length / 8));
  const last = byId.get(book.last);
  const next =
    list.find((t) => t === last && seatCount(book, t) === 1) ||
    list.find((t) => seatCount(book, t) === 1) ||
    list.find((t) => !seatCount(book, t)) ||
    list[0];
  const back = () => (session ? enter(null) : onClose());
  const ref = useRef(null);
  useNavKeys(ref, { onBack: back });
  usePad(ref, back);
  useEffect(() => {
    const frame = ref.current;
    frame.scrollTop = 0;
    frame.querySelector('[data-nav-first]')?.focus({ preventScroll: true });
  }, [session, kind, region, page]);
  function start(topic, visit = seatCount(book, topic), practice = false) {
    enter({ topic, visit, practice, stamp: (session?.stamp || 0) + 1 });
  }
  const again = (v, p) => start(session.topic, v, p);
  function record(value) {
    const saved = recordSeat(book, session.topic.id, value);
    if (!saved) return false;
    write(saved);
    return true;
  }
  const { largeText } = useSettings();
  const worlds = Array.from(new Set(current.map((t) => t.region)));
  const total = current.reduce((sum, t) => sum + seatCount(book, t), 0);
  return (
    <div className={'tc-dim' + (largeText ? ' tc-large' : '')}>
      <div
        className="tc-frame"
        ref={ref}
        role="dialog"
        aria-modal="true"
        aria-label="Conversations"
      >
        <header className="tc-row">
          <h2>{session ? rooms[kind].name : 'Conversations'}</h2>
          <small>Draft · Silent reading</small>
          {session && (
            <button data-nav onClick={back}>
              Topics
            </button>
          )}
          <button data-nav onClick={onClose}>
            Close
          </button>
        </header>
        {!session ? (
          <>
            <nav className="tc-row" aria-label="Ways to talk">
              {Object.entries(rooms).map(([k, r]) => (
                <button
                  key={k}
                  data-nav
                  aria-pressed={k === kind}
                  onClick={() => {
                    set(k);
                    select(0);
                    filter(-1);
                  }}
                >
                  {r.name}
                </button>
              ))}
            </nav>
            <div className="tc-pair">
              <aside>
                <Hall
                  topic={next}
                  kind={kind}
                  speaker={-1}
                  visit={next ? seatCount(book, next) : 0}
                />
                <h3>{rooms[kind].name}</h3>
                <p>{rooms[kind].help}</p>
                {next && (
                  <button className="tc-next" data-nav data-nav-first onClick={() => start(next)}>
                    <small>{formatDone(seatCount(book, next), next)}</small>
                    {next.title}
                  </button>
                )}
              </aside>
              <section className="tc-paper">
                {worlds.length > 1 && (
                  <div className="tc-row">
                    {[-1, ...worlds].map((i) => (
                      <button
                        key={i}
                        data-nav
                        aria-pressed={region === i}
                        onClick={() => {
                          filter(i);
                          select(0);
                        }}
                      >
                        {i === -1 ? 'All' : place[i]}
                      </button>
                    ))}
                  </div>
                )}
                {!current.length ? (
                  <p>{labels[kind] || 'Other walks will bring new voices.'}</p>
                ) : (
                  <>
                    <div className="tc-row">
                      <strong>
                        {total} of {current.length * 2} visits here
                      </strong>
                      {pages > 1 && (
                        <>
                          <button
                            data-nav
                            aria-label="Previous page"
                            onClick={() => select((page + pages - 1) % pages)}
                          >
                            ‹
                          </button>
                          <small>
                            {page + 1} / {pages}
                          </small>
                          <button
                            data-nav
                            aria-label="Next page"
                            onClick={() => select((page + 1) % pages)}
                          >
                            ›
                          </button>
                        </>
                      )}
                    </div>
                    <div className="tc-stack">
                      {list.slice(page * 8, page * 8 + 8).map((t) => (
                        <button data-nav key={t.id} onClick={() => start(t)}>
                          <small>
                            {place[t.region]} · {formatDone(seatCount(book, t), t)}
                          </small>
                          {t.title}
                        </button>
                      ))}
                    </div>
                  </>
                )}
              </section>
            </div>
          </>
        ) : session.visit === 3 ? (
          <OpenFloor {...{ topic: session.topic, again, back }} />
        ) : session.visit === 2 ? (
          <Record {...{ topic: session.topic, book, again }} />
        ) : (
          <Sitting key={session.stamp} {...session} {...{ book, record, again, back, journal }} />
        )}
      </div>
    </div>
  );
}
