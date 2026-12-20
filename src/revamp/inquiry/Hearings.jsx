import ReadingGuide from '../study/slips/Slip.jsx';
import { useState, useEffect, useLayoutEffect, useRef } from 'react';
import { currentTurn } from './testimony.js';
import { isHearing, resultOf, turns, questions } from './progress.js';
import { docket, readMatter } from './docket.js';
import { knownPlace, metTeacher } from './entrance.js';
import { Button, Quotation } from '../reading/Message.jsx';
import { Line } from '../thread/Reading.jsx';
import { Writer, useMoment, Fold } from './Work.jsx';
import { response } from './catalogue.js';
import { Scene } from './Scene.jsx';
import { Model } from './Model.jsx';
import { exhibit } from './models.js';
import { stations, keptPhase } from './fields/stations.js';
import { trailFor } from './table.js';
import ThreadPost from './ThreadPost.jsx';
import FirstPage from './FirstPage.jsx';
import Sister from './Sister.jsx';
import River from './River.jsx';
import Scale from './Scale.jsx';
import Hatch from './Hatch.jsx';
import Pockets from './Pockets.jsx';

const roomFor = (court, id) =>
  id === 'HRG-48' ? 'chairs' : court ? 'court' : stations[id]?.scene || 'grove';
const recordName = (court) => (court ? 'Both sittings' : 'All six steps');

function Focus({ node, children, rev }) {
  useLayoutEffect(() => {
    const el = node.current;
    const goal = el?.querySelector('[data-nav-first]:not(:disabled)') || el?.querySelector('h2');
    const sheet = el?.closest('.iq-desk');
    if (sheet) {
      sheet.scrollTop = 0;
      if (rev === 'page') {
        const article = el.querySelector('.iq-task');
        const top = article.getBoundingClientRect().top - sheet.getBoundingClientRect().top;
        if (top > sheet.clientHeight * 0.32) sheet.scrollTop = Math.max(0, top - 12);
      }
    }
    goal?.focus({ preventScroll: true });
  }, [node, rev]);
  return <div ref={node}>{children}</div>;
}
export function Sections({ section, open, canHear, opening }) {
  const teacher = metTeacher(opening);
  return (
    <>
      <div className="rr-switch iq-sections" role="group" aria-label="Seats at the inquiry desk">
        {questions > 0 && (
          <Button flat aria-pressed={section === 'traces'} onClick={() => open('traces')}>
            Long questions
          </Button>
        )}
        <Button
          flat
          disabled={!teacher}
          aria-pressed={section === 'all'}
          onClick={() => open('all')}
        >
          Patterns
        </Button>
        <Button
          flat
          disabled={!canHear}
          aria-pressed={section === 'court'}
          onClick={() => open('court')}
        >
          The small court
        </Button>
      </div>
      {!teacher && <small>Meet Tasnim at the Script School for patterns. </small>}
      {!canHear && <small>Help Lina with her two petitions to join Sadiqa in the Palace.</small>}
    </>
  );
}
export function Docket({ court, opening, placeId, log, open }) {
  const [filter, setFilter] = useState(''),
    [tab, choose] = useState('Every file'),
    [page, move] = useState(0);
  const cards = docket
    .filter((c) => isHearing(c.id) === court)
    .map((c) => {
      const n = resultOf(log, c.id).marks.length;
      return { ...c, n, access: court || knownPlace(c.world, opening, placeId) };
    });
  const candidates = cards.filter(
    (c) =>
      (tab === 'Every file' ||
        (tab === 'Unopened'
          ? !c.n && c.access
          : tab === 'Kept'
            ? c.n === c.size
            : c.n > 0 && c.n < c.size)) &&
      [c.title, c.world, c.brief, c.id]
        .join(' ')
        .toLowerCase()
        .includes(filter.toLowerCase().trim())
  );
  const pages = Math.ceil(candidates.length / 5);
  return (
    <>
      <div className="rr-row">
        <h2 tabIndex={-1}>{court ? 'The small court' : 'Long questions'}</h2>
        <span className="rr-by">
          {cards.filter((c) => c.n === c.size).length} / {cards.length} kept
        </span>
      </div>
      <Scene room={roomFor(court, candidates[page * 5]?.id)} />
      {court && cards.some((c) => c.id === 'HRG-48' && c.n === c.size) && (
        <div className="rr-row">
          <Button flat onClick={() => open('HRG-48')}>
            Return to the bench · {cards.filter((c) => c.n === c.size).length} / 48 letters
          </Button>
        </div>
      )}
      <p>
        {court
          ? 'Sadiqa lays out three mats. Each person must recognise what they told you. Get three nods before you make a suggestion.'
          : 'Begin with a trace. Ask two people, find a paper and go back to the place. Tell the person who asked how sure you are.'}
      </p>
      {cards.length > 1 && (
        <>
          <div className="rr-switch">
            {['Every file', 'Unopened', 'Started', 'Kept'].map((name) => (
              <Button
                flat
                key={name}
                aria-pressed={tab === name}
                onClick={() => {
                  choose(name);
                  move(0);
                }}
              >
                {name}
              </Button>
            ))}
          </div>
          {cards.length > 5 && (
            <input
              className="rr-search"
              type="search"
              placeholder="A name, place or clue"
              aria-label="Find a file"
              value={filter}
              onChange={(e) => {
                setFilter(e.target.value);
                move(0);
              }}
            />
          )}
          {pages > 1 && (
            <div className="rr-row">
              <Button flat disabled={!page} onClick={() => move(page - 1)}>
                Earlier
              </Button>
              <small>
                {page + 1} / {pages}
              </small>
              <Button flat disabled={page + 1 >= pages} onClick={() => move(page + 1)}>
                Later
              </Button>
            </div>
          )}
        </>
      )}
      {candidates.slice(5 * page, 5 * page + 5).map((c, i) => (
        <article key={c.id} className="rr-cover" data-matter={c.id}>
          <span className="rr-by">
            {c.world} · {court ? 'Two sittings' : 'Six visits'}
          </span>
          <h3>{c.title}</h3>
          <p>{c.brief}</p>
          {c.access ? (
            <div className="rr-row">
              <Button main first={i === 0} onClick={() => open(c.id)}>
                {c.n === c.size
                  ? 'Open the file'
                  : c.n
                    ? 'Carry on'
                    : court
                      ? 'Take a seat'
                      : 'Follow the trace'}
              </Button>
              {c.n > 0 && (
                <span>
                  {c.n} / {c.size}
                </span>
              )}
            </div>
          ) : (
            <small>
              {c.world === 'Home'
                ? 'Return home with the finished manuscript.'
                : 'Reach ' + c.world + ' to open this file.'}
            </small>
          )}
        </article>
      ))}
      {!candidates.length && (
        <Button
          flat
          first
          onClick={() => {
            choose('Every file');
            setFilter('');
            move(0);
          }}
        >
          Show all files
        </Button>
      )}
      <small className="rr-note">
        Draft Arabic · Read at your own pace. The new accounts have no recording yet.
      </small>
    </>
  );
}
function Echo({ source }) {
  return (
    <div className="rr-quote iq-echo">
      <span className="rr-by">{source.name}</span>
      <Line ar={source.echo} />
      <p>{source.nod}</p>
    </div>
  );
}
function ReadBack({ part, through = 3, inkOnly = false, chosen }) {
  return (
    <>
      <h3>{part.name}</h3>
      {part.sources.slice(0, through).map((s) => (
        <div className="iq-leaf" key={s.name}>
          <span className="rr-by">{s.name}</span>
          {!inkOnly && (
            <Fold label="Read the account">
              {s.pages.map((p) => (
                <Quotation key={p.ar} row={p} translate />
              ))}
            </Fold>
          )}
          {s.ink.map((t) => (
            <Quotation key={t.ar} row={{ ar: t.ar, en: t.prompt }} translate />
          ))}
          {!inkOnly && <Echo source={s} />}
        </div>
      ))}
      {chosen && (
        <>
          <Quotation row={chosen} translate />
          <p>{chosen.after}</p>
        </>
      )}
    </>
  );
}
function KeptFile({ book, file, practise, open, log, sheet, change }) {
  const [see, setSee] = useState(-1);
  const [replay, show] = useState(-1);
  const focus = useRef(null);
  const back = useRef(null);
  const hadReplay = useRef(false);
  useLayoutEffect(() => {
    if (replay >= 0) hadReplay.current = true;
    else if (hadReplay.current) back.current?.querySelector('button')?.focus();
  }, [replay]);
  const points = Array.from(file.marks, (_, i) => i).filter((i) => (i + 1) % turns(book.id) !== 0);
  const difficult = points.filter((i) => file.marks[i] !== '0');
  const last = book.parts.at(-1).ways[file.choices.at(-1)];
  const next = docket[docket.findIndex((x) => x.id === book.id) + 1];
  const models = book.parts.map((_, i) => exhibit(book.id, i));
  if (replay >= 0 && models[replay]) {
    const part = book.parts[replay];
    const chosen = part.ways[file.choices[replay]];
    const more = replay + 1 < models.length;
    return (
      <Focus node={focus} rev={replay}>
        <div className="rr-row">
          <span className="rr-by">
            Model {replay + 1} / {models.length} · {part.name}
          </span>
          <Button flat onClick={() => show(-1)}>
            Back to your file
          </Button>
        </div>
        <div className="iq-work">
          <Model
            key={replay}
            id={book.id}
            part={replay}
            item={models[replay]}
            finish={() => show(more ? replay + 1 : -1)}
            replayLabel={more ? 'Next model' : 'Finish playing'}
          />
        </div>
        {replay > 0 && (
          <Button flat onClick={() => show(replay - 1)}>
            Previous model
          </Button>
        )}
        <Fold key={replay} label="What you chose">
          <Quotation row={chosen} translate />
          <p>{chosen.after}</p>
        </Fold>
      </Focus>
    );
  }
  return (
    <>
      {book.id === 'HRG-48' ? (
        <Scene phase={Number(file.choices[1])} room="shade" />
      ) : (
        <Scene
          phase={book.court ? 3 : keptPhase(book.parts.length, file.choices)}
          room={roomFor(book.court, book.id)}
        />
      )}
      <Quotation row={last} translate />
      <p>{last.after}</p>
      {book.id === 'HRG-48' && <ThreadPost log={log} />}
      {book.id === 'INQ-04' && <FirstPage sheet={sheet} change={change} />}
      {book.id === 'INQ-05' && <Sister />}
      {book.id === 'INQ-06' && <River />}
      {book.id === 'INQ-07' && <Scale />}
      {book.id === 'INQ-08' && <Hatch />}
      {book.id === 'INQ-09' && <Pockets />}
      {trailFor(book.id) && (
        <p className="rr-quote">
          <strong>On your way back</strong> · {trailFor(book.id)}
        </p>
      )}
      <span className="rr-by">
        {recordName(book.court)} kept · {points.length - difficult.length} / {points.length} first
        time without help
      </span>
      <p>You can go back to the words. The choices in your file will stay the same.</p>
      <div className="rr-row">
        {models.every(Boolean) && (
          <span ref={back}>
            <Button onClick={() => show(0)}>Play with the models</Button>
          </span>
        )}
        {difficult.length > 0 && (
          <Button main first onClick={() => practise(difficult)}>
            Try the tricky parts · {difficult.length}
          </Button>
        )}
        <Button flat first={!difficult.length} onClick={() => practise(points)}>
          Try every page again
        </Button>
        {book.court && next && isHearing(next.id) && (
          <Button flat onClick={() => open(next.id)}>
            Next · {next.title}
          </Button>
        )}
      </div>
      <h3>{book.court ? 'The report both sides can read' : 'Your field notes'}</h3>
      {book.parts.map((p, i) => (
        <div key={p.name}>
          <Button flat aria-expanded={see === i} onClick={() => setSee(see === i ? -1 : i)}>
            {p.name}
          </Button>
          {see === i && <ReadBack part={p} chosen={p.ways[file.choices[i]]} />}
        </div>
      ))}
    </>
  );
}
function HearingTurn({ book, turn, file, at, send, review, style, swap }) {
  const { part, n, slot, src, t, i, carry, options } = turn;
  const choosing = t.kind === 'choose',
    reading = t.kind === 'page';
  const [mistake, hint] = useState('');
  const [visible, reveal] = useState(false);
  const [seen, accept] = useState(false);
  const [returned, leaveTable] = useState(false);
  const [pick, change] = useState(null);
  const focus = useRef(null);
  const moment = useMoment('desk-' + book.id + '-' + at, !review && !file.now && reading);
  const help = () => {
    moment?.finish();
    send('help');
  };
  const answer = (value) => {
    const outcome = response(t, value);
    if (outcome !== 'empty') {
      moment?.finish();
      send(outcome);
    }
    if (outcome !== 'right') hint(outcome);
  };
  const title = book.court ? 'Sitting' : 'Visit';
  const nod = (choosing || (!i && slot > 0)) && !seen && !review;
  const item = choosing && !nod && exhibit(book.id, n);
  if (item && !returned)
    return (
      <Focus node={focus} rev="object">
        <div className="iq-work" data-current={at}>
          <Model item={item} id={book.id} part={n} finish={() => leaveTable(true)} />
        </div>
      </Focus>
    );
  const status = nod ? 'reply' : visible ? 'page' : 'front';
  return (
    <Focus node={focus} rev={status}>
      <div className="iq-work" data-current={at}>
        <div className="iq-setting">
          <span className="rr-by">
            {title} {n + 1} / {book.parts.length}
          </span>
          <h3>{part.name}</h3>
          <Scene room={roomFor(book.court, book.id)} phase={book.court ? slot : n} />
          {carry && slot === 0 && i === 0 && (
            <div className="rr-quote">
              <span className="rr-by">From your last visit</span>
              <p>{carry.after}</p>
            </div>
          )}
          {slot === 0 && i === 0 && <p>{part.lead}</p>}
          <div className="iq-roll" aria-label="Contributors">
            {part.sources.map((s, k) => (
              <span
                className={k < slot ? 'iq-full' : ''}
                aria-current={k === slot ? 'step' : undefined}
                key={s.name}
              >
                {s.name}
              </span>
            ))}
          </div>
          {slot > 0 && !nod && !choosing && (
            <Fold label="Look back at your notes">
              <ReadBack part={part} through={slot} inkOnly />
            </Fold>
          )}
        </div>
        <article className="iq-task">
          {nod ? (
            <>
              <span className="rr-by">
                {book.court ? 'A nod for your account' : 'A reply in the margin'} · {slot} / 3
              </span>
              <Echo source={part.sources[slot - 1]} />
              <Button first main onClick={() => accept(true)}>
                {choosing ? 'Lay out the papers' : 'Next · ' + src.name.split(' · ')[0]}
              </Button>
            </>
          ) : choosing ? (
            <>
              <span className="rr-by">
                {book.court ? 'Three nods' : 'Three pieces of evidence'}
              </span>
              <p className="rr-question">
                {n + 1 === book.parts.length
                  ? book.court
                    ? 'Which fair arrangement will you send back?'
                    : 'What will you tell the person who asked?'
                  : book.id === 'HRG-48'
                    ? 'Sadiqa waits. How will you raise your objection?'
                    : 'What will you take forward?'}
              </p>
              {item && (
                <Button flat onClick={() => leaveTable(false)}>
                  Back to the model
                </Button>
              )}
              <Fold label="Compare the three accounts">
                <ReadBack part={part} inkOnly />
              </Fold>
              <div className="iq-options">
                {part.ways.map((w, j) => (
                  <Button first={!j} key={j} aria-pressed={pick === j} onClick={() => change(j)}>
                    <Line ar={w.ar} />
                    <span>{w.en}</span>
                  </Button>
                ))}
              </div>
              <Button main disabled={pick === null} onClick={() => send('right', pick)}>
                {n + 1 === book.parts.length ? 'Keep the finding' : 'Carry this forward'}
              </Button>
              <small className="rr-note">Either is possible. You will keep the one you send.</small>
            </>
          ) : (
            <>
              <span className="rr-by">
                {src.name}
                {reading && visible ? ' · ' + (i + 1) + ' / 5' : ''}
              </span>
              {reading ? (
                <>
                  <p className="rr-question">{t.prompt}</p>
                  {visible ? (
                    <>
                      <div className="rr-quote">
                        <Line ar={t.ar} />
                        <ReadingGuide row={t} onHelp={help} />
                        <Fold label="See the meaning" onOpen={help}>
                          <p>{t.en}</p>
                        </Fold>
                      </div>
                      <small>Pick the words that tell you.</small>
                      <div className="iq-options iq-quotes">
                        {options.map((value, j) => (
                          <Button key={value} first={j === 0} onClick={() => answer(value)}>
                            <bdi className="kt-ar" lang="ar" dir="rtl">
                              {value}
                            </bdi>
                          </Button>
                        ))}
                      </div>
                      {mistake && (
                        <div role="status" className="rr-mistake">
                          Those words are on the page. Look for the part that answers this question.
                        </div>
                      )}
                      <Fold label="Show the passage to keep" onOpen={help}>
                        <Line ar={t.labels[0]} />
                      </Fold>
                    </>
                  ) : (
                    <Button
                      first
                      main
                      onClick={() => {
                        moment?.preview('account');
                        reveal(true);
                      }}
                    >
                      Read the page · {i + 1} / 5
                    </Button>
                  )}
                </>
              ) : (
                <>
                  <p>
                    {book.court
                      ? 'Put their account in your own register.'
                      : 'Write a line in your notebook.'}
                  </p>
                  <Writer
                    {...{ id: book.id, at, t, style, swap, answer, hint, mistake, help }}
                    model="See the suggested line"
                  />
                  <Fold label="Go back to the five pages" onOpen={help}>
                    {src.pages.map((p) => (
                      <Quotation key={p.ar} row={p} translate />
                    ))}
                  </Fold>
                </>
              )}
            </>
          )}
        </article>
      </div>
    </Focus>
  );
}
export function Hearing({ card, at, file, send, practise, review, style, swap, open, log }) {
  const [sheet, change] = useState({ start: 0, sign: 2, writing: '' });
  const [book, setBook] = useState(),
    [attempt, retry] = useState(0);
  const focus = useRef(null);
  useEffect(() => {
    let live = true;
    readMatter(card.id).then(
      (data) => {
        if (live) setBook(data);
      },
      () => {
        if (live) setBook(false);
      }
    );
    return () => {
      live = false;
    };
  }, [card.id, attempt]);
  const complete = at === card.size;
  return (
    <Focus node={focus} rev={book}>
      <div className="rr-row rr-head">
        <h2 tabIndex={-1}>{card.title}</h2>
        <span className="rr-by">
          {review ? 'Rehearsal' : complete ? 'Kept' : at + ' / ' + card.size}
        </span>
      </div>
      {book === undefined ? (
        <p role="status">Opening the file…</p>
      ) : !book ? (
        <div role="alert">
          <p>The pages could not open. Your place is safe.</p>
          <Button
            first
            main
            onClick={() => {
              setBook(undefined);
              retry(attempt + 1);
            }}
          >
            Try again
          </Button>
        </div>
      ) : complete ? (
        <KeptFile {...{ book, file, practise, open, log, sheet, change }} />
      ) : (
        <HearingTurn
          key={at}
          turn={currentTurn(book, at, file.choices)}
          {...{ book, at, file, send, review, style, swap }}
        />
      )}
    </Focus>
  );
}
