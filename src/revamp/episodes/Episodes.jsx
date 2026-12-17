import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { WORLDS } from '../atlas.js';
import { useNavKeys } from '../shell/keys.js';
import { useMenuPad } from '../vault/deckInput.js';
import { Action } from '../mumsRoad/Line.jsx';
import { Picture } from './Picture.jsx';
import { Lamp } from './LampDesk.jsx';
import { atHome, message, bookmark, resume } from './lamp.js';
import { Scene, Bilingual } from './Play.jsx';
import { done, ids, ready, blank } from './archive.js';
import { loadJournal } from '../thread/journal.js';
import { original as firstJourney, carried } from './letters.js';
import { memories } from './memories.js';
import { turnFor } from './text.js';
import { site } from './locations.js';
import { available, read, page, step, write, follow } from './walk.js';
import '../mumsRoad/lamp.css';
import './episodes.css';

function Index({ o, s, go, open }) {
  return (
    <>
      <h3>District stories</h3>
      <p>
        Meet people again as you travel. Each story remembers where you stopped. Your first journey
        stays as it happened.
      </p>
      {atHome(o) && (
        <Action data-by-lamp primary onClick={() => open({})}>
          By the lamp · Letters from the road
        </Action>
      )}
      {WORLDS.map((world, chapter) => {
        const list = ids.map((id) => site[id]).filter((e) => e.chapter === chapter);
        if (!list.length) return null;
        const reached = list.some((e) => available(o, s, e.id));
        return (
          <section className="mr-stack" key={world.id}>
            <strong>{world.en}</strong>
            {reached ? (
              list.map((e) => {
                const { id, master, i, title, object } = e,
                  open = available(o, s, id);
                return (
                  <Action
                    key={id}
                    first={s.active === id}
                    data-entry={id}
                    disabled={!open}
                    onClick={() => go(id)}
                  >
                    {master ? 'Master' : i + 1 + ' · ' + world.districts[i].en}
                    <strong>
                      {open
                        ? title
                        : master
                          ? 'Finish all six stories or pass the world trial'
                          : 'Reach this district'}
                    </strong>
                    {open && (
                      <span>
                        {done(s, id) ? 'Kept' : s.records[id] ? 'Resume' : 'Visit'} · {object}
                      </span>
                    )}
                  </Action>
                );
              })
            ) : (
              <small>Travel here to hear its stories.</small>
            )}
          </section>
        );
      })}
    </>
  );
}
function End({ s, o, p, help, go, visit, browse, again, open }) {
  const next = go && follow(o, s),
    { story, route } = p;
  const notes = story.turns.flatMap((t, i) =>
    t.answers.filter((a) => a.ok).length >= 2 ? [page(s, i).answers[route[i]].effect] : []
  );
  return (
    <>
      <h3>{story.title}</h3>
      <div className="mr-inset" data-end>
        <Bilingual row={story.coda} help={help} />
      </div>
      <div className="mr-row">
        {next && (
          <Action primary first data-next onClick={() => go(next)}>
            Next · {site[next].title}
          </Action>
        )}
        <Action first={!next} onClick={browse}>
          {go ? 'Other stories' : 'Return to my path'}
        </Action>
      </div>
      {go && atHome(o) && (
        <Action data-postscript onClick={() => open({ world: story.chapter, index: story.i })}>
          {message(s, story.id)?.response
            ? 'See your reply by the lamp'
            : 'Read a letter from ' + message(s, story.id)?.from}
        </Action>
      )}
      {story.id === 'MAS-FRM' && (
        <p>
          {go
            ? 'Your first row stays in the field. Try another path to plant the empty strip beside it.'
            : 'The plants behind Nuh are from your first visit. The nearer row is this practice plot.'}
        </p>
      )}
      <strong>What happened here</strong>
      {notes.map((text) => (
        <p key={text}>{text}</p>
      ))}
      {story.turns
        .map((_, i) => turnFor(story, i, route))
        .filter((t) => t.kind === 'line')
        .map((t) => (
          <div className="mr-strip" key={t.speaker}>
            <Bilingual row={t.text} help={help} />
          </div>
        ))}
      <div className="mr-row">
        <Action data-read onClick={() => visit(0)}>
          Read again
        </Action>
        <Action data-again onClick={again}>
          Try a different path
        </Action>
      </div>
      <small>
        Trying another path leaves your first answers in the book. This story doesn’t replace the
        district word trial.
      </small>
    </>
  );
}
function Message({ s, n, help }) {
  const item = carried(s, n);
  return item ? (
    <div className="mr-strip" data-carry>
      <strong>{item.from}</strong>
      <Bilingual row={item.pair} help={help} />
    </div>
  ) : null;
}
function Room({ opening: o, entry, onSection, onClose, onActivity }) {
  const [load] = useState(() => read(o, entry));
  const [desk, showDesk] = useState(() => resume(load.s, o, entry));
  const fromHome = useRef(!!desk);
  const [s, set] = useState(load.s),
    head = useRef(s);
  const [warning, warn] = useState(load.locked);
  const [help, assist] = useState(!o.profile || o.profile === 'beginner');
  const [list, index] = useState(entry === 'home' || !!(entry && !available(o, s, entry)));
  const [review, visit] = useState(null),
    [receipt, hold] = useState(null);
  const first = useRef(s);
  const [second, replay] = useState(false),
    [problem, tell] = useState(''),
    [swap, flip] = useState(false),
    [wide, size] = useState(true);
  const shell = useRef(null),
    paper = useRef(null);
  const [journey] = useState(() => loadJournal());
  const p = page(s, review, journey, second, o?.facts),
    { id, story, route, at } = p;

  const history = [firstJourney(s, journey), ...memories(s, o)].filter(Boolean);
  const end = done(s, id),
    view = review != null;
  function reset() {
    showDesk(null);
    visit(null);
    index(false);
    hold(null);
    tell('');
    flip(false);
  }
  function open(place) {
    reset();
    showDesk(place);
  }
  function stories() {
    reset();
    index(true);
  }
  function change(data) {
    if (!second && !load.locked) warn(!write(data));
    head.current = data;
    set(data);
  }
  function go(id) {
    if (second) return;
    reset();
    change(step(head.current, 'go', id, o));
  }
  function another() {
    reset();
    if (!second) first.current = s;
    replay(true);
    const data = { ...s, records: { ...s.records, [id]: blank() } };
    if (s.lamp) data.lamp = Object.fromEntries(Object.entries(s.lamp).filter(([k]) => k !== id));
    head.current = data;
    set(data);
  }
  function original() {
    const data = first.current;
    reset();
    replay(false);
    head.current = data;
    set(data);
  }
  function back() {
    if (desk) {
      if (desk.index != null) open({ world: desk.world });
      else if (desk.world != null) open({});
      else if (fromHome.current) onClose();
      else stories();
    } else if (list || view || receipt) reset();
    else if (second) original();
    else onClose();
  }
  function dispatch(action, value) {
    if (desk || list || view || receipt || s !== head.current) return;
    const data = step(s, action, value, o, journey, second);
    if (data === s) {
      tell(
        action === 'talk'
          ? p.answers[value].effect
          : p.action?.echo?.[value] || p.action?.miss || 'Try a different one.'
      );
      return;
    }
    change(data);
    tell('');
    if (action !== 'item' && action !== 'talk') flip(false);
    if (action === 'talk') hold({ before: p, i: value });
  }
  const focusKey = [
    id,
    at,
    list,
    review,
    !!receipt,
    second,
    !!desk,
    desk?.world,
    desk?.index,
    Object.keys(s.lamp ?? {}).length,
  ].join('-');
  const section = desk ? bookmark(desk) : id;
  useNavKeys(shell, {
    onBack: back,
    onKey: (e) => {
      if (e.target?.matches?.('input,textarea,select')) {
        if (e.code === 'Escape') e.target.blur();
        return true;
      }
      return (
        e.target?.matches?.('button:not([data-nav]),summary') && ['Space', 'Enter'].includes(e.code)
      );
    },
  });
  useMenuPad(shell, true, back);
  useEffect(() => {
    onSection?.(section);
  }, [onSection, section]);
  useLayoutEffect(() => {
    if (!paper.current) return;
    if (!p.stage || desk) {
      shell.current.scrollTop = 0;
      paper.current.scrollTop = 0;
    }
    const b =
      paper.current.querySelector('[data-nav-first]:enabled') ||
      paper.current.querySelector('[data-nav]:enabled');
    b?.focus({ preventScroll: true });
  }, [focusKey, p.stage, desk]);
  useLayoutEffect(() => {
    if (problem) paper.current?.querySelector('[data-miss]')?.scrollIntoView({ block: 'nearest' });
  }, [problem]);
  return (
    <div
      role="dialog"
      aria-modal="true"
      className="screen-dim mr-wrap"
      aria-label="District stories"
    >
      <section className={'ppanel mr-panel ep-panel' + (wide ? ' mr-wide' : '')} ref={shell}>
        <header>
          <strong>
            {desk ? (
              'By the lamp'
            ) : (
              <>
                {story.world} · {story.master ? 'Master story' : story.title}
              </>
            )}
          </strong>
          <div className="mr-row">
            <Action className="mr-expand" onClick={() => size(!wide)}>
              {wide ? 'Fold room' : 'Room'}
            </Action>
            {desk ? (
              <Action data-back-lamp onClick={back}>
                {desk.index != null ? 'Letters' : desk.world != null ? 'Drawers' : 'Back'}
              </Action>
            ) : second ? (
              <Action data-original onClick={original}>
                Return to my path
              </Action>
            ) : (
              <Action data-list onClick={() => (list ? reset() : index(true))}>
                {list
                  ? 'Back'
                  : 'Stories · ' + ids.filter((k) => done(s, k)).length + '/' + ids.length}
              </Action>
            )}
            <Action data-close onClick={onClose}>
              Close
            </Action>
          </div>
        </header>
        {warning && (
          <p role="alert">
            District stories cannot be saved here. You can continue for this visit.
          </p>
        )}
        {desk ? (
          <Lamp
            s={s}
            o={o}
            desk={desk}
            open={open}
            save={change}
            go={go}
            help={help}
            explain={() => assist(!help)}
            paper={paper}
            onActivity={onActivity}
            onClose={onClose}
            stories={stories}
          />
        ) : (
          <div className="mr-room">
            <div className="mr-window">
              <Picture
                p={receipt?.before ?? p}
                sour={s.records['STO-FRM-3']?.route?.[6] === '2'}
                long={s.records['STO-FRM-5']?.route?.[6] !== '0'}
                clayNail={
                  s.records['STO-MKT-3']?.route?.[3] === '1' ||
                  s.records['STO-MKT-3']?.route?.[10] === '0'
                }
                delivery={s.records['STO-MKT-6']?.route?.[4]}
                firstRow={second && id === 'MAS-FRM' ? first.current.records[id]?.route : null}
                spring={
                  id === 'MAS-FRM' &&
                  !!(
                    o.facts?.boundManuscript ||
                    o.facts?.[WORLDS[4].districts[0].fact] ||
                    s.records['STO-CMP-1']?.route
                  )
                }
                dispatch={dispatch}
                swap={swap}
                enabled={!list && !receipt && !view && !end}
              />
              <div className="ep-track" aria-label="Story progress">
                {story.turns.map((t, i) => (
                  <span
                    key={i}
                    className={i < route.length ? 'ep-ink' : i === route.length ? 'ep-point' : ''}
                  />
                ))}
              </div>
              <small>
                {second ? 'Another path · not saved' : 'Draft Arabic · Quiet captions'} ·{' '}
                {story.title}
              </small>
            </div>
            <main className="mr-stack" ref={paper} key={focusKey} data-episode={id} data-at={at}>
              {list ? (
                <Index s={s} o={o} go={go} open={open} />
              ) : receipt ? (
                <div className="mr-stack" data-receipt>
                  <strong>Your reply to {receipt.before.turn.speaker}</strong>
                  <div className="mr-inset">
                    <Bilingual row={receipt.before.answers[receipt.i].text} help={help} />
                  </div>
                  <p>{receipt.before.answers[receipt.i].effect}</p>
                  <Message s={s} n={receipt.before.at} help={help} />
                  <Action data-continue first primary onClick={reset}>
                    Continue
                  </Action>
                </div>
              ) : end && !view ? (
                <End
                  s={s}
                  o={o}
                  p={p}
                  help={help}
                  go={second ? null : go}
                  visit={visit}
                  browse={second ? original : () => index(true)}
                  again={another}
                  open={open}
                />
              ) : (
                <>
                  {!at && !view && history.length > 0 && (
                    <aside className="mr-inset">
                      <strong>What happened before</strong>
                      {history.map((text) => (
                        <p key={text}>{text}</p>
                      ))}
                      <small>
                        Tell this story your way. The first journey stays as it happened.
                      </small>
                    </aside>
                  )}
                  {view && (
                    <div className="mr-row">
                      <Action data-return first primary onClick={reset}>
                        Back to my place
                      </Action>
                      <Action disabled={!at} onClick={() => visit(at - 1)}>
                        Previous
                      </Action>
                      <Action disabled={at + 1 >= route.length} onClick={() => visit(at + 1)}>
                        Next
                      </Action>
                    </div>
                  )}
                  {p.hint && !view && (
                    <small className="mr-inset" data-hint>
                      {p.hint}
                    </small>
                  )}
                  <Scene
                    p={p}
                    dispatch={dispatch}
                    help={help}
                    change={() => assist(!help)}
                    review={view}
                    swap={swap}
                    exchange={() => flip(!swap)}
                    problem={problem}
                  />
                  {view && <Message s={s} n={at} help={help} />}
                  {!!at && !view && (
                    <Action data-review onClick={() => visit(at - 1)}>
                      Look back
                    </Action>
                  )}
                </>
              )}
            </main>
          </div>
        )}
      </section>
    </div>
  );
}
export default function Episodes(props) {
  return ready(props.opening) ? (
    <Room {...props} />
  ) : (
    <button onClick={props.onClose}>Return to your first errand</button>
  );
}
