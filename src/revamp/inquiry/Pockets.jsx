import { useLayoutEffect, useRef, useState } from 'react';
import { Button, Quotation } from '../reading/Message.jsx';
import { Line } from '../thread/Reading.jsx';
import { loadJournal } from '../thread/journal.js';
import { paintPockets } from './fields/contract.js';
import { checkDay, dayAt, fromMarket, thursdays } from './fields/deliveries.js';

const blank = [-1, -1, -1, -1];
function PocketBook({ page, active, pick, locked }) {
  const ref = useRef(null);
  useLayoutEffect(() => {
    const c = ref.current.getContext('2d');
    if (!c) return;
    paintPockets(
      (x, y, w, h, color) => {
        c.fillStyle = color;
        c.fillRect(x, y, w, h);
      },
      page,
      active
    );
  }, [page, active]);
  return (
    <>
      <canvas width={240} height={88} ref={ref} aria-hidden="true" />
      <div
        dir="rtl"
        className="iq-receipts"
        role="group"
        aria-label="Four pockets from right to left"
      >
        {page.map((entry, i) => (
          <Button
            key={i}
            dir="ltr"
            data-pocket={i}
            aria-pressed={active === i}
            disabled={locked}
            onClick={() => pick(i)}
          >
            {i + 1}
            <small>{['New', 'Aside', 'Filed'][entry + 1]}</small>
          </Button>
        ))}
      </div>
    </>
  );
}
// No marks are written to the inquiry or the promises book.
export default function Pockets() {
  const [open, show] = useState(false);
  const [n, turn] = useState(0);
  const [view, stage] = useState('read');
  const [active, pick] = useState(0);
  const [page, write] = useState(blank);
  const [hint, say] = useState('');
  const [help, translate] = useState(false);
  const [welcome] = useState(() => fromMarket(loadJournal()));
  const root = useRef(null);
  const day = dayAt(n);
  const reading = view === 'read',
    final = view === 'closed',
    ready = !page.includes(-1);
  function look(i) {
    say('');
    stage('read');
    pick(i);
  }
  function mark(value) {
    const next = page.map((current, i) => (i === active ? value : current));
    write(next);
    const unread = next.indexOf(-1);
    if (unread !== -1) look(unread);
    else {
      say('');
      stage('review');
    }
  }
  function check() {
    const issue = checkDay(day, page);
    if (issue) {
      pick(issue.at);
      say(issue.note);
      stage('read');
      return;
    }
    say('');
    stage('report');
  }
  function answer(line) {
    if (line === day.findings[0]) {
      stage('closed');
      say('');
    } else say(day.hint);
  }
  function another() {
    turn(n + 1);
    look(0);
    translate(false);
    write(blank);
  }
  useLayoutEffect(() => {
    if (!open) return;
    const el = root.current;
    const dest = {
      read: '[data-stamp]',
      review: '[data-review]',
      report: '[data-finding]',
      closed: '[data-tomorrow]',
    };
    el.querySelector(dest[view])?.focus({ preventScroll: true });
    el.querySelector('h3')?.scrollIntoView({ block: 'start' });
  }, [n, active, open, view]);
  return (
    <section className="iq-first iq-river iq-pockets" ref={root}>
      <Button flat aria-expanded={open} onClick={() => show(!open)}>
        {open ? 'Put the delivery book away' : 'Keep Rim’s delivery book'}
      </Button>
      {open && (
        <>
          <h3>
            {day.title}{' '}
            <span>
              · {day.k + 1} / {thursdays.length}
            </span>
          </h3>
          <div className="iq-work">
            <div className="iq-setting">
              <PocketBook page={page} active={reading ? active : -1} pick={look} locked={final} />
              <Quotation key={n} row={day.question} translate={help} />
              <Button flat aria-expanded={help} onClick={() => translate(!help)}>
                {help ? 'Fold the meanings' : 'Show the meanings'}
              </Button>
            </div>
            <article className="iq-task">
              {hint && (
                <p role="status" className="rr-mistake">
                  {hint}
                </p>
              )}
              {reading && (
                <>
                  <p className="rr-by">
                    Slip {active + 1} ·{' '}
                    {page[active] < 0
                      ? 'To read'
                      : page[active]
                        ? 'Marked for the book'
                        : 'Set aside'}
                  </p>
                  <Quotation key={n + '-' + active} row={day.slips[active]} translate={help} />
                  <p>Seal the slips that answer Rim’s question. Count each delivery once.</p>
                  <div className="rr-row">
                    <Button data-stamp onClick={() => mark(1)}>
                      Seal the slip
                    </Button>
                    <Button data-aside onClick={() => mark(0)}>
                      Set aside
                    </Button>
                  </div>
                  {ready && (
                    <Button
                      flat
                      onClick={() => {
                        say('');
                        stage('review');
                      }}
                    >
                      Back to all four
                    </Button>
                  )}
                </>
              )}
              {view === 'review' && (
                <>
                  <p className="rr-question">Which slips can go in the book?</p>
                  <Button main data-review onClick={check}>
                    Show Rim the book
                  </Button>
                </>
              )}
              {view === 'report' && (
                <>
                  <p className="rr-question">Which line can you write from the sealed slips?</p>
                  <div className="iq-findings">
                    {day.answers.map((line, i) => (
                      <Button data-finding={i} key={i} onClick={() => answer(line)}>
                        <Line ar={line.ar} />
                        {help && <small>{line.en}</small>}
                      </Button>
                    ))}
                  </div>
                </>
              )}
              {final && (
                <div role="status">
                  <Quotation row={day.findings[0]} translate={help} />
                  <p>{day.after}</p>
                  <Button main data-tomorrow onClick={another}>
                    {day.k + 1 < thursdays.length ? 'Next Thursday' : 'Shuffle the slips'}
                  </Button>
                </div>
              )}
              {(view === 'review' || view === 'report') && (
                <div className="iq-ledger">
                  {day.slips.map(
                    (s, i) =>
                      (view === 'review' || page[i] === 1) && (
                        <div key={i}>
                          <Button flat onClick={() => look(i)}>
                            {'Slip ' + (i + 1) + ' · ' + (page[i] ? 'Sealed' : 'Aside')}
                          </Button>
                          <Line ar={s.ar} />
                          {help && <small>{s.en}</small>}
                        </div>
                      )
                  )}
                </div>
              )}
              {n === 0 && reading && active === 0 && <p>{welcome}</p>}
              <p className="rr-by">Practice · Leaving this file clears the four pockets.</p>
            </article>
          </div>
        </>
      )}
    </section>
  );
}
