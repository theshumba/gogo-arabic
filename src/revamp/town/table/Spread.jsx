import { useState, useRef, useEffect } from 'react';
import { WORDS } from '../../../data/opening/learning.js';
import { lanes, toDate, spots, place, neighbours } from '../town.js';
import { Word, selectStreet } from '../Journal.jsx';
import { memoryOf } from '../memories.js';
import { voice } from './voices.js';
import { page, choices } from './table.js';
import { drawAlbum } from './album.js';
import { themeOf } from './subjects.js';
import {
  draft,
  bound,
  startPage,
  releasePage,
  bind,
  suggestions,
  attach,
  shelf,
} from './shared.js';

function PairPicture({ loadPortrait, pair, side, turn, complete }) {
  const ref = useRef(null);
  const [offline, fail] = useState(false);
  const [first, second] = pair;
  useEffect(() => {
    let alive = true;
    const node = ref.current;
    loadPortrait()
      .then((img) => {
        if (alive && node) drawAlbum(node.getContext('2d'), img, first, second, side, complete);
      })
      .catch(() => {
        if (alive) fail(true);
      });
    return () => {
      alive = false;
    };
  }, [loadPortrait, first, second, side, complete]);
  return (
    <>
      {offline ? (
        <p>The book picture is unavailable. Both stories are below.</p>
      ) : (
        <canvas
          width="288"
          height="160"
          ref={ref}
          className="ts-porch"
          aria-label={
            'Left page, ' + first.name + '. Right page, ' + second.name + '. Choose a writer below.'
          }
          onClick={(e) => {
            const box = e.currentTarget.getBoundingClientRect();
            turn(e.clientX < box.left + box.width / 2 ? 0 : 1);
          }}
        />
      )}
      <div className="ts-authors">
        {pair.map((p, k) => (
          <button key={p.id} onClick={() => turn(k)} aria-pressed={side === k}>
            {p.name}
            <small>
              {p.job} · {lanes[p.lane]} Lane
            </small>
          </button>
        ))}
      </div>
    </>
  );
}
function Reading({ p }) {
  return (
    <div className="ts-note-text">
      <strong>{p.name}</strong>
      <p>“{memoryOf(p)[0]}”</p>
      <p>
        <b>{voice(p).question}</b>
      </p>
      <p>“{voice(p).answer}”</p>
    </div>
  );
}
function Labels({ s, f, side, turn, update }) {
  const [error, miss] = useState('');
  const [aid, assist] = useState(false);
  const p = f.pair[side];
  const word = voice(p).word;
  const deck = choices(f.editor, word, side + 1, [voice(f.pair[1 - side]).word]);
  const filled = f.mask & (1 << side);
  return (
    <>
      <Reading p={p} />
      {filled ? (
        <>
          <Word id={word} />
          <button onClick={() => turn(1 - side)}>Label the other story</button>
        </>
      ) : (
        <>
          <p>Which word went beside {p.name}’s story?</p>
          <div className="ts-speaker-cards">
            {deck.map((w) => (
              <button
                key={w}
                onClick={() => {
                  if (word !== w) return miss(w);
                  update(attach(s, side, w));
                  if (!f.mask) turn(1 - side);
                }}
              >
                <Word id={w} reveal={aid || error === w} />
              </button>
            ))}
          </div>
          {error && (
            <p role="status">
              That means {WORDS[error].en}. Find <b>{WORDS[word].en}</b>.
            </p>
          )}
          <button className="ts-note" onClick={() => assist(!aid)}>
            {aid ? 'Hide meanings' : 'Show meanings'}
          </button>
        </>
      )}
    </>
  );
}
function Archive({ all, show }) {
  const index = new Set(all.map((b) => b.theme.index));
  const [turn, select] = useState(0);
  return (
    <div className="ts-dialogue">
      <b>Shared pages · {all.length}</b>
      <small>{index.size} of 25 subjects illustrated</small>
      {all.slice(turn, turn + 5).map((b) => (
        <button key={b.editor} onClick={() => show(b)}>
          {b.theme.name}
          <small>
            {b.pair[b.first].name} · {b.pair[1 - b.first].name}
          </small>
          <small>{toDate(b.day)}</small>
        </button>
      ))}
      {all.length > 5 && (
        <div className="ts-row">
          <button disabled={!turn} onClick={() => select(turn - 5)}>
            Newer
          </button>
          <button disabled={turn + 5 >= all.length} onClick={() => select(turn + 5)}>
            Older
          </button>
        </div>
      )}
    </div>
  );
}
export default function Spread({ s, go, open, update, close, loadPortrait }) {
  const all = shelf(s);
  const [library, shelve] = useState(false);
  const [chosen, choose] = useState(null);
  const [cursor, browse] = useState(0);
  const [curve, setSide] = useState(null);
  const pending = draft(s);
  const candidates = suggestions(s);
  const written =
    chosen != null
      ? bound(s, chosen)
      : pending
        ? null
        : (bound(s) ?? (!candidates.length ? all[0] : null));
  const f = written ?? pending;
  const item = f?.theme ?? themeOf(neighbours[s.id]);
  const pair = f?.pair ?? [neighbours[s.id], candidates[cursor] ?? candidates[0]];
  if (!pair[1])
    return (
      <div className="ts-dialogue">
        <p>Keep one word in your notebook before inviting a second writer.</p>
        <button onClick={close}>Back to the memory</button>
      </div>
    );
  const side =
    curve ?? written?.first ?? (!pending || pending.stage === 'call' || pending.mask === 1 ? 1 : 0);
  const member = pair.some((p) => s.id === p.id);
  const guest = pair[1];
  const show = (b) => {
    choose(b.editor);
    setSide(b.first);
    shelve(false);
  };
  const start = () => {
    choose(null);
    setSide(null);
    shelve(false);
    browse(0);
  };
  return (
    <>
      <div className="ts-talk-body">
        <div>
          <PairPicture
            {...{ loadPortrait, side, pair }}
            turn={(k) => {
              shelve(false);
              setSide(k);
            }}
            complete={!!written}
          />
          <div className="ts-row ts-table-options">
            <button onClick={close}>Back to table</button>
            {all.length > 0 && (
              <button aria-pressed={library} onClick={() => shelve(!library)}>
                Shared pages · {all.length}
              </button>
            )}
          </div>
        </div>
        {library ? (
          <Archive all={all} show={show} />
        ) : (
          <div className="ts-dialogue" aria-live="polite">
            <strong>{item.name}</strong>
            {!f ? (
              <>
                <p>{item.question}</p>
                <small>Two people, two words. Choose a writer from another lane.</small>
                <strong>
                  {pair[side].name} · {pair[side].job}
                </strong>
                <p>“{memoryOf(pair[side])[0]}”</p>
                <div className="ts-row">
                  <button
                    onClick={() => {
                      setSide(1);
                      browse((cursor + candidates.length - 1) % candidates.length);
                    }}
                  >
                    Previous
                  </button>
                  <span>
                    {cursor + 1} of {candidates.length}
                  </span>
                  <button
                    onClick={() => {
                      setSide(1);
                      browse((cursor + 1) % candidates.length);
                    }}
                  >
                    Next
                  </button>
                </div>
                <button
                  className="ts-go"
                  onClick={() => {
                    setSide(null);
                    update(startPage(s, guest.id));
                  }}
                >
                  Write with {guest.name}
                </button>
                <small>
                  {page(s, guest.id).marked == null
                    ? 'You can visit the other writer now or later.'
                    : 'Both words are already in your notebook.'}
                </small>
              </>
            ) : written ? (
              <>
                <p>{item.reflection}</p>
                <Reading p={pair[side]} />
                <Word id={voice(pair[side]).word} />
                <small>
                  {toDate(written.day)} · {pair[written.first].name} opens this page
                </small>
                <button onClick={() => setSide(1 - side)}>Read {pair[1 - side].name}’s side</button>
                <button onClick={() => open(pair[side].id, 0)}>Visit {pair[side].name}</button>
                {pending ? (
                  <button onClick={start}>Resume the unfinished page</button>
                ) : (
                  !!candidates.length && (
                    <button onClick={start}>New page with {neighbours[s.id].name}</button>
                  )
                )}
              </>
            ) : f.stage === 'call' ? (
              <>
                <p>“{memoryOf(pair[side])[0]}”</p>
                <p>
                  Talk with <b>{guest.name}</b> and keep a word in the margin. You can put the
                  stories side by side afterwards.
                </p>
                <small>
                  {lanes[guest.lane]} Lane · {spots[place(guest.id, s.day, s.period)]}
                </small>
                <button className="ts-go" onClick={() => open(guest.id)}>
                  Sit with {guest.name}
                </button>
                <button
                  onClick={() => {
                    update(selectStreet(s, guest.id));
                    go('Walk');
                  }}
                >
                  Walk to {guest.name}
                </button>
              </>
            ) : !member ? (
              <>
                <p>The writers are ready. Return to the editor’s table.</p>
                <button onClick={() => open(f.editor, 3)}>Return to {pair[0].name}</button>
              </>
            ) : f.stage === 'label' ? (
              <Labels key={side} {...{ s, f, side, update }} turn={setSide} />
            ) : (
              <>
                <p>Both labels are in place. Which voice should open this page?</p>
                <p>{item.question}</p>
                {pair.map((p, k) => (
                  <button
                    key={p.id}
                    onClick={() => {
                      setSide(k);
                      choose(f.editor);
                      update(bind(s, k));
                    }}
                  >
                    {p.name} first<small>“{voice(p).answer}”</small>
                  </button>
                ))}
                <small>
                  The finished page gives both writers one friendship point. Each resident can lead
                  one page as editor.
                </small>
              </>
            )}
            {pending && !written && (
              <details>
                <summary>Change writers</summary>
                <p>
                  Both personal memories stay in the notebook. The two page labels will start again.
                </p>
                <button
                  onClick={() => {
                    update(releasePage(s));
                    start();
                    close();
                  }}
                >
                  Set this page aside
                </button>
              </details>
            )}
          </div>
        )}
      </div>
    </>
  );
}
