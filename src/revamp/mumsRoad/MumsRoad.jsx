import { useEffect, useMemo, useRef, useState, useLayoutEffect } from 'react';
import { useNavKeys } from '../shell/keys.js';
import { useMenuPad } from '../vault/deckInput.js';
import { stories, catalogue } from './stories.js';
import { whole, occasions } from './archive.js';
import { Witnesses } from './Witness.jsx';
import { hear, witnessesFor } from './witness.js';
import { accountById } from './accounts/index.js';
import { Eighth, PageButton } from './Eighth.jsx';
import { Invite } from './Invite.jsx';
import { letter } from './invitation.js';
import { Table } from './Table.jsx';
import { Action } from './Line.jsx';
import { TableGame } from './TableGame.jsx';
import { Conversation, After, Remember, FormQuestion } from './Conversation.jsx';
import { Desk, sketchFile } from './Desk.jsx';
import {
  destinations,
  where,
  canEnter,
  boxes,
  read,
  save,
  change,
  sitting,
  heard,
  finished,
  nextStory,
  copyText,
} from './road.js';
import './lamp.css';

function download(title, text, sketch) {
  const href = sketch
    ? sketchFile(sketch)
    : URL.createObjectURL(new Blob([text], { type: 'text/plain;charset=utf-8' }));
  const link = document.createElement('a');
  link.download = title + (sketch ? '.png' : '.txt');
  link.href = href;
  link.click();
  if (!sketch) setTimeout(() => URL.revokeObjectURL(href), 5000);
}
function Shelf({ s, back, open, only, bind, gather }) {
  const [region, go] = useState(where(s.active));
  const [search, query] = useState('');
  const rows = stories.filter((story) => !only || s.records[story.id]);
  const places = Array.from(new Set(rows.map((story) => where(story.id))));
  const target = places.includes(region) ? region : places[0];
  const list = rows.filter((story) =>
    search.trim()
      ? story.title.toLowerCase().includes(search.trim().toLowerCase())
      : where(story.id) === target
  );
  return (
    <>
      <Action primary first onClick={back}>
        Back to Mum
      </Action>
      {only && <PageButton {...{ s, bind }} />}
      {only && gather && (
        <Action data-witnesses onClick={() => gather(null)}>
          What the others remember
        </Action>
      )}
      {only && finished(s) < whole && (
        <small>Keep all {whole} evenings to make Mum’s eighth page.</small>
      )}
      <strong>{only ? 'My shelf · ' + finished(s) + ' complete' : 'Choose a memory'}</strong>
      {!rows.length ? (
        <p>Once you answer Mum or read on, this is where your place is kept.</p>
      ) : (
        <>
          <div className="mr-row">
            {places.map((i) => (
              <Action
                key={i}
                aria-pressed={i === target && !search}
                onClick={() => {
                  query('');
                  go(i);
                }}
              >
                {destinations[i]}
              </Action>
            ))}
          </div>
          {rows.length > 6 && (
            <input
              type="search"
              placeholder="Find by title"
              aria-label="Find a memory"
              value={search}
              onChange={(e) => query(e.target.value)}
            />
          )}
          {!list.length && <p>Try a shorter word from the title.</p>}
          {list.map((story) => {
            const r = sitting(s, story.id);
            return (
              <Action data-memory={story.id} key={story.id} onClick={() => open(story.id)}>
                <strong>{story.title}</strong>
                <span>
                  {destinations[where(story.id)]} ·{' '}
                  {story.id === letter && !s.records[letter]
                    ? 'Ask about the sea'
                    : heard(r)
                      ? 'On the shelf'
                      : r.answers.length
                        ? 'Continue · ' + r.answers.length + ' of 12'
                        : 'Begin'}
                </span>
              </Action>
            );
          })}
          {list.length > 3 && <Action onClick={back}>Back to Mum</Action>}
        </>
      )}
    </>
  );
}
const visitNames = ['Choose', 'Mum', 'My shelf', 'Notebook'];
function Kitchen({ entry, onClose, onSection, opening }) {
  const [file] = useState(() => read(entry));
  const [s, update] = useState(file.state);
  const hand = useRef(s);
  const [warning, warn] = useState(file.locked);
  const [place, enter] = useState(1);
  const [account, selectAccount] = useState(null);
  const ready = witnessesFor(s);
  const [sheet, setSheet] = useState('guide');
  const [help, explain] = useState(opening.profile === 'beginner');
  const [track, follow] = useState(false);
  const [write, setWriting] = useState(false);
  const [notes, put] = useState({});
  const [drawings, paint] = useState({});
  const [confirm, ask] = useState(false);
  const [saved, show] = useState('');
  const [wide, expand] = useState(null);
  const shell = useRef(null),
    paper = useRef(null);
  const id = s.active;
  const story = catalogue.get(id),
    world = where(id),
    r = sitting(s);
  const stitches = useMemo(() => boxes(s), [s]);
  const here = place >= 4 ? 1 : place;
  const next = nextStory(s);
  const expanded = wide ?? atStart(place, r);
  const privatePages = stories.filter((w) => notes[w.id]?.trim() || drawings[w.id]?.length);
  const waiting = id === letter && !s.records[id];
  const page =
    waiting && place === 1 && !confirm
      ? 'invitation'
      : confirm
        ? 'confirm'
        : id + '-' + place + '-' + r.at;
  function dispatch(op, value) {
    const newState =
      op === 'witness'
        ? hear(hand.current, value.id, value.k, value.op, value.value)
        : change(hand.current, op, value);
    if (newState === hand.current) return;
    if (!file.locked) warn(!save(newState));
    hand.current = newState;
    update(newState);
    show('');
  }
  function visit(i, page = 'guide') {
    enter(i);
    setSheet(page);
    expand(false);
    show('');
  }
  function open(key) {
    dispatch('open', key);
    visit(1);
  }
  function gather(which) {
    selectAccount(which);
    if (occasions[which]) dispatch('open', occasions[which]);
    visit(7);
  }
  function home() {
    visit(1);
  }
  function leave() {
    if (privatePages.length) ask(true);
    else onClose();
  }
  function back() {
    if (confirm) ask(false);
    else if (place !== 1 || wide) home();
    else leave();
  }
  function copy(w, sketch = false) {
    try {
      download(w.id, copyText(w, sitting(s, w.id), notes[w.id]), sketch ? drawings[w.id] : null);
      show('Local ' + (sketch ? 'sketch' : 'text') + ' copy requested · ' + w.title);
    } catch {
      show('The download did not open. Stay here and copy your work before leaving.');
    }
  }
  useNavKeys(shell, {
    onBack: back,
    onKey: (e) => {
      if (e.target?.matches?.('input,textarea,select')) {
        if (e.code === 'Escape') e.target.blur();
        return true;
      }
      return e.target?.matches?.('button:not([data-nav])') && ['Space', 'Enter'].includes(e.code);
    },
  });
  useMenuPad(shell, true, back);
  useLayoutEffect(() => {
    const area = paper.current;
    shell.current.scrollTop = 0;
    area.scrollTop = 0;
    const first =
      area.querySelector('[data-nav-first]:enabled') || area.querySelector('button:enabled');
    first?.focus({ preventScroll: true });
  }, [page]);
  useEffect(() => {
    onSection?.(id);
  }, [id, onSection]);
  useEffect(() => {
    if (!privatePages.length) return;
    function hold(e) {
      e.preventDefault();
      e.returnValue = true;
    }
    window.addEventListener('beforeunload', hold);
    return () => window.removeEventListener('beforeunload', hold);
  }, [privatePages.length]);
  const bind = finished(s) === whole ? () => visit(6) : null;
  const match = ready.find((code) => occasions[code] === id);
  const props = {
    r,
    story,
    track,
    follow,
    dispatch,
    help,
    explain,
    write,
    setWriting,
    desk: () => visit(3),
    stage: () => visit(5),
    home,
  };
  return (
    <div role="dialog" aria-modal="true" aria-label="Mum’s road" className="screen-dim mr-wrap">
      <section className={'ppanel mr-panel' + (expanded ? ' mr-wide' : '')} ref={shell}>
        <header>
          <strong>Mum’s road</strong>
          {!confirm && (
            <div className="mr-row">
              <Action className="mr-expand" onClick={() => expand(!expanded)}>
                {expanded ? 'Fold kitchen' : 'Kitchen'}
              </Action>
              {place !== 1 && <Action onClick={home}>Return to Mum</Action>}
              <Action onClick={leave}>Close</Action>
            </div>
          )}
        </header>
        {warning && (
          <p role="alert">
            This evening could not be saved on this device. Keep a local text copy before leaving.
          </p>
        )}
        <div className={'mr-room' + (confirm ? ' mr-leave' : '')}>
          {!confirm && (
            <div className="mr-window">
              <Table
                visit={visit}
                seat={here}
                world={world}
                item={story.item}
                count={r.answers.length}
                stitches={stitches}
              />
              <nav>
                {visitNames.map((name, i) => (
                  <Action
                    key={name}
                    data-spot={i}
                    aria-pressed={place === i}
                    onClick={() => visit(i)}
                  >
                    {name}
                  </Action>
                ))}
              </nav>
              <small>
                Draft Arabic · {destinations[world]} · {finished(s)} on the shelf
              </small>
            </div>
          )}
          <main ref={paper}>
            {saved && <small role="status">{saved}</small>}
            {confirm ? (
              <div className="mr-stack">
                <h3>Keep something before leaving?</h3>
                <p>
                  Private paragraphs and sketches close with the room. Your guided lines stay with
                  their evenings.
                </p>
                {privatePages.map((w) => (
                  <div className="mr-row" key={w.id}>
                    {notes[w.id]?.trim() && (
                      <Action onClick={() => copy(w)}>Download {w.title} (.txt)</Action>
                    )}
                    {!!drawings[w.id]?.length && (
                      <Action onClick={() => copy(w, true)}>Download {w.title} (.png)</Action>
                    )}
                  </div>
                ))}
                <Action primary first onClick={() => ask(false)}>
                  Stay in the kitchen
                </Action>
                <Action onClick={onClose}>Leave without keeping private work here</Action>
              </div>
            ) : (
              <div className="mr-stack">
                {place === 0 || place === 2 ? (
                  <Shelf
                    gather={ready.length ? gather : null}
                    bind={bind}
                    key={place}
                    s={s}
                    open={open}
                    only={place === 2}
                    back={home}
                  />
                ) : place === 7 ? (
                  <Witnesses
                    bind={bind}
                    ids={ready}
                    current={account}
                    open={gather}
                    visit={open}
                    Form={FormQuestion}
                    {...{ s, dispatch, help, explain, home }}
                  />
                ) : place === 6 && bind ? (
                  <Eighth
                    Form={FormQuestion}
                    {...{ s, help, explain, dispatch, home }}
                    shelf={() => visit(2)}
                  />
                ) : (
                  <>
                    <h3>{story.title}</h3>
                    {waiting && place === 1 ? (
                      <Invite
                        {...{ help, explain }}
                        enter={() => dispatch('invite')}
                        back={() => visit(0)}
                      />
                    ) : place === 1 ? (
                      r.at === 12 ? (
                        <After
                          witness={
                            match && (
                              <Action data-testimony onClick={() => gather(match)}>
                                What the others remember · {accountById.get(match).title}
                              </Action>
                            )
                          }
                          s={s}
                          bind={bind}
                          {...props}
                          shelf={() => visit(2)}
                          play={() => visit(4)}
                          another={next ? () => open(next) : null}
                        />
                      ) : (
                        <Conversation key={page} {...props} />
                      )
                    ) : place === 3 ? (
                      <Desk
                        {...props}
                        sheet={sheet}
                        note={notes[id] || ''}
                        edit={(value) => {
                          show('');
                          put({ ...notes, [id]: value });
                        }}
                        strokes={drawings[id] || []}
                        add={(strokes) => {
                          show('');
                          paint({ ...drawings, [id]: strokes });
                        }}
                        save={() => copy(story)}
                        saveDrawing={() => copy(story, true)}
                      />
                    ) : place === 5 ? (
                      <TableGame {...props} Form={FormQuestion} draw={() => visit(3, 'sketch')} />
                    ) : (
                      <Remember {...props} back={home} />
                    )}
                  </>
                )}
              </div>
            )}
          </main>
        </div>
      </section>
    </div>
  );
}
function atStart(place, r) {
  return place === 1 && (r.at === 0 || r.at === 12);
}
export default function MumsRoad(props) {
  if (!canEnter(props.opening))
    return (
      <div className="screen-dim">
        <div className="ppanel confirm">
          Return home to Mum after binding the manuscript.{' '}
          <Action onClick={props.onClose}>Back to game</Action>
        </div>
      </div>
    );
  return <Kitchen {...props} />;
}
