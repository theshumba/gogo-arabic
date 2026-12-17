import { useState, useLayoutEffect, useRef, useMemo } from 'react';
import { WORLDS } from '../../atlas.js';
import { useNavKeys } from '../../shell/keys.js';
import { useMenuPad } from '../../vault/deckInput.js';
import { stopWord } from '../../shell/sound.js';
import { readBalcony, keep, note, row, finished, send, current } from './archive.js';
import {
  visits,
  openVisit,
  canTravel,
  initial,
  sanitise,
  pick,
  prefer,
  nextJob,
  parcelReceipt,
} from './roads.js';
import { post } from './mail.js';
import { BalconyView } from './View.jsx';
import { Visit } from './Visit.jsx';
import { Btn, Script } from './Cards.jsx';
import './paths.css';

const roads = ['Parcel rounds', 'Witness book'];
const verbs = [
  ['Meet the parcels', 'Choose a parcel', 'Make the delivery', 'Write the label', 'Delivery kept'],
  ['Read the accounts', 'Choose a report', 'Set the report', 'Find the source', 'Report kept'],
];
const hint = [
  'Carry an order, find its place and write a label. Start here for pictures, sounds and letters.',
  'Compare two accounts. Choose what the evidence supports, write a report and check one more claim.',
];
const part = (s) =>
  s.rows[current(s)] ? verbs[s.lane][row(s)[0]] : s.lane ? 'Read the accounts' : 'Meet the parcels';
function Reply({ receipt }) {
  return (
    <article className="bp-letter">
      <strong>
        {receipt.from} · {receipt.parcel}
      </strong>
      <Script pair={[receipt.ar, receipt.en]} expanded plain />
      <p>{receipt.note}</p>
    </article>
  );
}
function Windows({ v, s, reachable, opening, placeId, save, go, travel }) {
  const { lane } = s,
    { n, w } = v;
  const ink = finished(s, lane, w);
  const available = WORLDS.map((a, i) => prefer(s, i, opening, placeId));
  const currentReply = parcelReceipt(s, lane, w),
    last = w ? parcelReceipt(s, lane, w - 1) : null;
  const home = w === 0 && opening?.facts?.boundManuscript ? parcelReceipt(s, lane, 7) : null;
  const next = nextJob(s, n, opening, placeId);
  const stage = row(s)[0],
    finishedHere = stage === 4;
  const arrivals = [home, last].filter(Boolean);
  const pending = ink.length === 7 && !currentReply;
  const [list, expand] = useState(false);
  const possible = visits.slice(w * 7, w * 7 + 7);
  const savedMail = Array.from({ length: 8 }, (_, i) => parcelReceipt(s, lane, i)).filter(Boolean);
  const verb = pending
    ? 'Choose a delivery'
    : finishedHere
      ? 'Read it again'
      : stage
        ? 'Continue'
        : 'Begin';
  const label = (i) => i + 1 + ' · ' + possible[i].name + (ink.includes(i) ? ' · Finished' : '');
  const switchTo = (i) => save({ ...s, lane: i });
  const to = available[w + 1] === undefined ? null : available[w + 1];
  return (
    <>
      <div className="bp-track">
        {roads.map((title, i) => (
          <Btn key={title} aria-pressed={lane === i} onClick={() => switchTo(i)}>
            <strong>{title}</strong>
            <small>
              {i ? 'Longer Arabic' : 'First words'}{' '}
              <span className="bp-progress">
                {
                  Object.keys(s.rows).filter((k) => Math.floor(+k / 56) === i && s.rows[k][0] === 4)
                    .length
                }{' '}
                / 56
              </span>
            </small>
          </Btn>
        ))}
      </div>
      <div className="bp-scene bp-overview">
        <div className="bp-top">
          <BalconyView
            v={v}
            lane={lane}
            done={ink}
            available={reachable}
            selectStop={(i) => go(w * 7 + i)}
            status={label}
          />
          <div className="bp-mapbar">
            <label>
              Window{' '}
              <select
                aria-label="World"
                value={w}
                onChange={(e) => go(available[Number(e.target.value)])}
              >
                {WORLDS.map((a, j) => (
                  <option key={a.id} value={j} disabled={available[j] === undefined}>
                    {a.en}
                    {available[j] === undefined ? ' · Later' : ''}
                  </option>
                ))}
              </select>
            </label>
            <span>{ink.length} of 7</span>
          </div>
          <div className="bp-stops" role="group" aria-label="Stops">
            {possible.map((z, i) => (
              <Btn
                key={z.n}
                aria-label={label(i)}
                aria-pressed={v.i === i}
                disabled={!reachable.includes(i)}
                onClick={() => go(z.n)}
              >
                {i + 1}
                {ink.includes(i) ? ' ·' : ''}
              </Btn>
            ))}
          </div>
          <small className="bp-hint">
            {reachable.length < 7
              ? 'Walk on through the main story to open later stops.'
              : 'Choose any stitch to revisit a stop.'}
          </small>
        </div>
        <div className="bp-bottom">
          <p className="bp-hint bp-purpose">{hint[lane]}</p>
          <small>
            {v.i + 1} · {v.name}
          </small>
          <h3>{v.title}</h3>
          {!pending && (
            <Btn
              opening={!finishedHere || next === null || !!currentReply}
              onClick={() => go(n, true)}
            >
              {verb} · {part(s)}
            </Btn>
          )}
          {pending && (
            <article className="bp-letter">
              <h3>Seven stops finished</h3>
              <p>
                Choose one thing for {w === 7 ? 'Mum at home' : WORLDS[w + 1].en}. Once it goes, the
                choice stays on this path.
              </p>
              <div className="bp-reports">
                {post[lane][w].map(([caption], i) => (
                  <Btn key={caption} onClick={() => save(send(s, i))}>
                    {caption}
                  </Btn>
                ))}
              </div>
              <Btn light onClick={() => go(n, true)}>
                Read this visit again
              </Btn>
            </article>
          )}
          {currentReply && (
            <div className="bp-letter">
              <strong>Sent to {currentReply.to}</strong>
              {(w !== 7 || !opening?.facts?.boundManuscript) && <p>{currentReply.parcel}</p>}
              {w === 7 ? (
                opening?.facts?.boundManuscript ? (
                  <Reply receipt={currentReply} />
                ) : (
                  <p>Bring the finished manuscript home for Mum’s answer.</p>
                )
              ) : to !== null ? (
                <Btn onClick={() => go(to)}>See the reply in {currentReply.to}</Btn>
              ) : (
                <p>Reach {currentReply.to} in the main story for the answer.</p>
              )}
            </div>
          )}
          {!pending && finishedHere && next !== null && !currentReply && (
            <Btn opening onClick={() => go(next)}>
              Next · {visits[next].name}
            </Btn>
          )}
          {!pending && finishedHere && next === null && reachable.length < 7 && (
            <p>The next stop opens with your next district.</p>
          )}
          {canTravel(v, opening, placeId) && travel && (
            <Btn light onClick={() => travel({ to: v.place })}>
              Visit the street in person
            </Btn>
          )}
          {arrivals.map((r) => (
            <Reply key={r.parcel} receipt={r} />
          ))}
        </div>
      </div>
      <div className="bp-footer">
        <span>
          {savedMail.length} of 8 letters sent · {roads[lane]}
        </span>
        {savedMail.length > 0 && (
          <Btn light aria-expanded={list} onClick={() => expand(!list)}>
            {list ? 'Fold letters' : 'Letters from the road'}
          </Btn>
        )}
      </div>
      {list && (
        <div className="bp-mail">
          {savedMail.map((r) => {
            const i = WORLDS.findIndex((a) => a.en === r.to),
              got = r.home ? opening?.facts?.boundManuscript : available[i] !== undefined;
            return got ? (
              <div key={r.to}>
                <h3>{r.to}</h3>
                <Reply receipt={r} />
              </div>
            ) : (
              <p key={r.to}>On the road to {r.to}</p>
            );
          })}
        </div>
      )}
    </>
  );
}

export default function Paths({ opening, placeId, preference, onBack, onClose, onTravel }) {
  const [source] = useState(() => readBalcony(initial(preference, placeId, opening)));
  const [book, set] = useState(() => sanitise(source.book, placeId, opening));
  const [session, change] = useState(null);
  const [warning, warn] = useState(
    source.protected ? 'The copy here cannot be read. You can practise without replacing it.' : ''
  );
  const s = session?.book || book;
  const round = session?.round || 0;
  const v = visits[s.at[s.lane]],
    stage = row(s)[0];
  const reachable = visits
    .slice(7 * v.w, 7 * v.w + 7)
    .filter((o) => openVisit(o, opening, placeId))
    .map((o) => o.i);
  const pane = useRef(null);
  const id = current(s) + '-' + (s.inside ? stage : 'map') + '-' + round;
  function save(b) {
    set(b);
    if (!source.protected)
      warn(
        keep(b)
          ? ''
          : 'Storage is unavailable. Your new visits will last until you leave this screen.'
      );
  }
  function go(n, inside = false) {
    if (!Number.isInteger(n)) return;
    change(null);
    save(pick(book, n, opening, placeId, inside));
  }
  function again() {
    change({
      round: round + 1,
      book: { ...book, rows: { ...book.rows, [current(book)]: [0, 0, 0] } },
    });
  }
  const back = () => (s.inside ? go(v.n) : onBack());
  function act(action) {
    const after = note(s, action);
    if (session) change({ ...session, book: after });
    else if (after !== s) save(after);
  }
  // Read the active root at the moment of input. The lamp owns its own
  // keyboard events and the controller must never reach behind it.
  const focus = useMemo(
    () => ({
      get current() {
        const el = pane.current;
        return el?.querySelector('dialog[open]') || el;
      },
    }),
    []
  );
  const close = () => {
    const dialog = pane.current?.querySelector('dialog[open]');
    if (dialog) dialog.dispatchEvent(new Event('cancel', { cancelable: true }));
    else back();
  };
  useNavKeys(focus, { onBack: close, onKey: (e) => e.defaultPrevented });
  useMenuPad(focus, true, close);
  useLayoutEffect(() => {
    const el = pane.current;
    if (!el) return;
    el.scrollTop = 0;
    (el.querySelector('[data-nav-first]') || el.querySelector('button:not(:disabled)'))?.focus({
      preventScroll: true,
    });
    return () => stopWord();
  }, [id]);
  const exit = () => {
    change(null);
    onClose();
  };
  return (
    <section role="dialog" aria-label="Two paths" aria-modal="true" className="study-room bp-room">
      <div className="ppanel study-sheet bp-sheet" ref={pane}>
        <header className="bp-head">
          <Btn light onClick={back}>
            {s.inside ? 'Balcony' : 'Long table'}
          </Btn>
          <h2 className="ptitle">{s.inside ? v.title : 'Two paths'}</h2>
          <Btn light onClick={exit}>
            Back to game
          </Btn>
        </header>
        {warning && <p role="alert">{warning}</p>}
        {s.inside ? (
          <>
            <p className="bp-caption">
              {round ? 'Practice · ' : ''}
              {roads[s.lane]} · {v.name} · {verbs[s.lane][stage]}
            </p>
            <Visit
              key={id}
              {...{ s, v, act, round }}
              available={reachable}
              done={() => go(v.n)}
              onAgain={again}
            />
          </>
        ) : (
          <Windows {...{ s, v, opening, placeId, save, go, reachable }} travel={onTravel} />
        )}
        <small className="bp-credit">
          Draft Arabic · {s.lane ? 'Read in your own time' : 'Recorded words where available'} ·
          Both paths keep their place.
        </small>
      </div>
    </section>
  );
}
