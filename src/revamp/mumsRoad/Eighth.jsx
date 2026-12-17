import { useState, useRef, useLayoutEffect } from 'react';
import { atPage, folio } from './folio.js';
import { leafPortrait } from './leafPortrait.js';
import { cover, chosenLines, quoted, leafText } from './page.js';
import { destinations } from './road.js';
import { catalogue } from './stories.js';
import { Action, Pair, Passage } from './Line.jsx';

export function PageButton({ s, bind }) {
  if (!bind) return null;
  return (
    <Action first primary data-eighth onClick={bind}>
      {s.hand === undefined ? 'Make Mum’s eighth page' : 'Mum’s eighth page'}
    </Action>
  );
}
function Picture({ selected, hand, turn }) {
  const board = useRef(null);
  useLayoutEffect(() => {
    const g = board.current.getContext?.('2d');
    if (g) folio(g, { selected, hand });
  }, [hand, selected]);
  function point(e) {
    if (e.button !== 0) return;
    const b = board.current.getBoundingClientRect();
    const n = atPage(
      (320 * (e.clientX - b.left)) / b.width,
      (224 * (e.clientY - b.top)) / b.height
    );
    if (n >= 0) turn(n);
  }
  return (
    <canvas
      className="mr-mill"
      data-beam="off"
      width="320"
      height="224"
      ref={board}
      onPointerUp={point}
      data-arch={selected}
      role="img"
      aria-label={
        'Mum’s eight painted windows. ' +
        (selected < 0 ? 'A place for each world.' : destinations[selected] + ' is open.')
      }
    />
  );
}
export function Eighth({ s, help, explain, dispatch, home, shelf, Form }) {
  const [leaves, choose] = useState(() => chosenLines(s)),
    [hand, pick] = useState(s.hand ?? 0);
  const [slot, go] = useState(0),
    [expanded, show] = useState(false);
  const [page, read] = useState(s.hand !== undefined);
  const [status, say] = useState('');
  const [context, expand] = useState(false),
    [track, follow] = useState(false);
  const [copying, begin] = useState(false);
  const [copied, put] = useState([]);
  const top = useRef(null);
  const local = { hand, leaves };
  const kept = hand === s.hand && leaves.every((n, i) => chosenLines(s)[i] === n);
  const q = quoted(slot, leaves[slot]);
  const story = catalogue.get(q.id);
  const [moment, , , a, b] = story.body[q.at];
  const then = [a, b][s.records[q.id].answers[q.at]];
  function goto(n) {
    go((n + 8) % 8);
    show(false);
    read(false);
    say('');
  }
  function revise(v) {
    choose(leaves.map((n, i) => (i === slot ? (v + 6) % 6 : n)));
    say('');
  }
  function seal() {
    dispatch('bind', local);
    read(true);
    say('Mum adds an ear of wheat.');
  }
  useLayoutEffect(() => {
    const first = top.current.querySelector('[data-nav-first]:enabled');
    first?.focus({ preventScroll: true });
    top.current.scrollIntoView?.({ block: 'start' });
  }, [page, copying, context]);
  async function file(png) {
    try {
      const root = top.current;
      const a = document.createElement('a');
      a.download = 'Mum-eighth-page.' + (png ? 'png' : 'txt');
      if (png) {
        await document.fonts.ready;
        if (!root?.isConnected) return;
        a.href = leafPortrait(
          local,
          getComputedStyle(root).getPropertyValue('--font-ar').trim() || 'serif'
        );
        if (!a.href.startsWith('data:image/png')) throw Error('No image');
      } else {
        a.href = URL.createObjectURL(
          new Blob([leafText(local)], { type: 'text/plain;charset=utf-8' })
        );
        setTimeout(() => URL.revokeObjectURL(a.href), 5000);
      }
      a.click();
      say(png ? 'Picture requested.' : 'Local text copy requested.');
    } catch {
      say('Could not open a download. Try the other format or copy your words below.');
    }
  }
  const actions = (
    <div className="mr-row">
      <Action aria-pressed={help} onClick={() => explain(!help)}>
        {help ? 'Fold meaning' : 'Show meaning'}
      </Action>
      <Action onClick={shelf}>My shelf</Action>
      <Action onClick={home}>Back to Mum</Action>
    </div>
  );
  const signature = (
    <div className="mr-stack">
      <strong>Whose hand?</strong>
      {copied.length > 0 && (
        <small>
          Practised this visit · {leaves.filter((n, i) => copied.includes(quoted(i, n).id)).length}{' '}
          of these 8 lines
        </small>
      )}
      <div className="mr-row">
        {['My hand', 'Mum’s hand'].map((label, i) => (
          <Action
            key={i}
            data-hand={i}
            aria-pressed={hand === i}
            onClick={() => {
              pick(i);
              say('');
            }}
          >
            {label}
          </Action>
        ))}
      </div>
      <Pair row={cover.captions[hand]} help={help} />
      <Action primary data-seal onClick={seal}>
        {kept ? 'Read the finished page' : 'Add Mum’s wheat and keep this page'}
      </Action>
      {!kept && <small>Add her mark before leaving this page to keep your changes.</small>}
      {!kept && s.hand !== undefined && (
        <Action
          data-revert
          onClick={() => {
            choose(chosenLines(s));
            pick(s.hand);
            read(true);
            say('Your finished page is back.');
          }}
        >
          Return to the saved page
        </Action>
      )}
    </div>
  );
  return (
    <div className="mr-stack" ref={top}>
      <h3>Mum’s eighth page</h3>
      {context ? (
        <>
          <strong>
            {q.title} · {moment}
          </strong>
          <Action first primary onClick={() => expand(false)}>
            Back to this line
          </Action>
          <Passage {...{ story, at: q.at, help, explain, track, follow }} />
          {then ? (
            <div className="mr-inset">
              <strong>Your words that evening</strong>
              <Pair row={then} help={help} />
              <strong>Mum’s reply</strong>
              <Pair row={then.slice(2)} help={help} />
            </div>
          ) : (
            <small>You let Mum speak.</small>
          )}
          <Action onClick={() => expand(false)}>Return to the page</Action>
        </>
      ) : copying ? (
        <>
          <p>Copying from Mum · {destinations[slot]}</p>
          <Form
            option={q.pair}
            line
            cancel={() => begin(false)}
            choose={() => {
              pick(0);
              begin(false);
              if (!copied.includes(q.id)) put([...copied, q.id]);
            }}
          />
          <details>
            <summary>Check Mum’s line</summary>
            <Pair row={q.pair} help={help} />
          </details>
        </>
      ) : (
        <>
          <Picture {...{ selected: page ? -1 : slot, hand }} turn={goto} />
          {page ? (
            <>
              <Pair row={cover.captions[hand]} help={help} />
              <Action first data-revise onClick={() => goto(slot)}>
                Change a line or hand
              </Action>
              {kept ? (
                <>
                  <div className="mr-inset">
                    <Pair row={cover.finish} help={help} />
                    <p>Sakina has kept a place for it. The full stories are still on your shelf.</p>
                  </div>
                  <div className="mr-row">
                    <Action onClick={() => file(true)}>Download the page (.png)</Action>
                    <Action onClick={() => file(false)}>Download the page (.txt)</Action>
                  </div>
                </>
              ) : (
                signature
              )}
              {status && <div role="status">{status}</div>}
              <strong>In Mum’s words</strong>
              {leaves.map((n, i) => {
                const quote = quoted(i, n);
                return (
                  <div key={i} className="mr-inset">
                    <strong>{destinations[i]}</strong>
                    <Pair row={quote.pair} help={help} />
                    <Action data-quote={i} onClick={() => goto(i)}>
                      {quote.title} · {quote.at + 1}
                    </Action>
                  </div>
                );
              })}
              {kept && <Pair row={cover.mark} help={help} />}
            </>
          ) : (
            <>
              <small>{slot + 1} of 8 · Tap a window or choose a place</small>
              <div className="mr-row">
                <Action
                  first
                  data-arch-prev
                  onClick={() => goto(slot - 1)}
                  aria-label="Previous place"
                >
                  Prev
                </Action>
                <Action aria-expanded={expanded} onClick={() => show(!expanded)}>
                  {destinations[slot]}
                </Action>
                <Action data-arch-next onClick={() => goto(slot + 1)} aria-label="Next place">
                  Next
                </Action>
              </div>
              {expanded && (
                <div className="mr-row">
                  {destinations.map((name, i) => (
                    <Action
                      key={i}
                      aria-pressed={slot === i}
                      data-world={i}
                      onClick={() => goto(i)}
                    >
                      {name}
                    </Action>
                  ))}
                </div>
              )}
              <div className="mr-inset" aria-live="polite">
                <strong>
                  {q.title} · {q.at + 1}
                </strong>
                <Pair row={q.pair} help={help} />
              </div>
              <div className="mr-row">
                <Action data-line-prev onClick={() => revise(leaves[slot] - 1)}>
                  Previous line
                </Action>
                <strong>{leaves[slot] + 1} / 6</strong>
                <Action data-line-next onClick={() => revise(leaves[slot] + 1)}>
                  Next line
                </Action>
              </div>
              <Action data-read-back onClick={() => expand(true)}>
                Read the moment again
              </Action>
              <Action data-copy-line onClick={() => begin(true)}>
                {copied.includes(q.id) ? 'Copied · try again' : 'Copy this line in my hand'}
              </Action>
              <Action data-preview onClick={() => read(true)}>
                Read all eight lines
              </Action>
              <Pair row={cover.opening} help={help} />
              <small>One line from every place, all from the evenings you’ve shared.</small>
              {signature}
            </>
          )}
          {actions}
        </>
      )}
    </div>
  );
}
