import ReadingGuide from '../study/slips/Slip.jsx';
import { useEffect, useRef, useState } from 'react';
import { PageCard } from '../shell/PageEarned.jsx';
import { firstAttempt } from '../shell/active.js';
import { Line } from '../thread/Reading.jsx';
import { drawFolio } from '../art/folio/views.js';
import { size } from '../art/folio/paper.js';
import { notes, picks } from './clues.js';
import { unfold } from './ink.js';
import './spread.css';

function Illustration({ id, alt }) {
  const art = useRef(null);
  useEffect(() => {
    if (typeof CanvasRenderingContext2D === 'undefined') return;
    const ctx = art.current?.getContext('2d');
    if (!ctx) return;
    drawFolio((x, y, w, h, color) => {
      ctx.fillStyle = color;
      ctx.fillRect(x, y, w, h);
    }, id);
  }, [id]);
  return <canvas role="img" ref={art} width={size[0]} height={size[1]} aria-label={alt} />;
}

function Inspect({ note, help, id }) {
  const [visit] = useState(() => firstAttempt('manuscript-picture-' + id));
  const [choices] = useState(() => picks(note, Math.floor(Math.random() * 3)));
  const [answer, set] = useState(null);
  useEffect(() => {
    const pause = () => visit.pause();
    window.addEventListener('blur', pause);
    document.addEventListener('visibilitychange', pause);
    return () => {
      visit.pause();
      window.removeEventListener('blur', pause);
      document.removeEventListener('visibilitychange', pause);
    };
  }, [visit]);
  const response = useRef(null);
  useEffect(() => {
    if (answer) response.current?.scrollIntoView?.({ block: 'nearest' });
  }, [answer]);
  const done = answer === note.right;
  const [started, read] = useState(false);
  // Only the explicit first request to look at the question opens a timing
  // sample. Studying the picture, turning a page and retries do not.
  if (!started)
    return (
      <button
        type="button"
        data-nav
        className="btn ms-find"
        onClick={() => {
          visit.preview('question');
          read(true);
        }}
      >
        Find a detail
      </button>
    );
  return (
    <div className="ms-enquiry">
      <Line ar={note.ar} />
      {help && <p>{note.en}</p>}
      <div className="ms-tools">
        {choices.map((choice, i) => (
          <button
            type="button"
            data-nav
            key={choice[0]}
            className="ms-choice"
            autoFocus={i === 0}
            aria-pressed={answer === choice}
            disabled={done && choice !== answer}
            onClick={() => {
              visit.finish();
              set(choice);
            }}
          >
            <Line ar={choice[0]} />
            {help && <span>{choice[1]}</span>}
          </button>
        ))}
      </div>
      <p ref={response} className="ms-answer" role="status">
        {answer ? answer[1] + (done ? ' is right. ' : '? Look once more. ') + note.find : ''}
      </p>
    </div>
  );
}

export function Spread({ page, opening, back, turn, slots }) {
  const { id } = page,
    note = notes[id];
  const { lines, title } = unfold(id, opening.facts);
  const aside = useRef(null);
  const [index, show] = useState(0);
  const [help, assist] = useState(false);
  const [all, entire] = useState(false);
  const earned = slots.filter((s) => s.state === 'earned');
  const n = earned.findIndex((s) => s.id === id);
  const previous = earned[n - 1],
    next = earned[n + 1];
  const chosen = all ? lines : [lines[index]];
  useEffect(() => {
    const sheet = aside.current?.closest('.ms-sheet');
    if (sheet) sheet.scrollTop = 0;
    aside.current?.querySelector('[data-nav-first]')?.focus({ preventScroll: true });
  }, []);
  return (
    <div className="ms-spread" ref={aside}>
      <article className="ms-woodcut" aria-label={note.caption}>
        <Illustration id={id} alt={note.alt} />
        <div className="ms-inscription">
          <h3>
            {title ? (
              <>
                <Line ar={title[0]} />
                {help && <span>{title[1]}</span>}
              </>
            ) : (
              note.caption
            )}
          </h3>
          <span>{title ? 'Faris’s account' : 'Page ' + page.n + ' · ' + page.short}</span>
        </div>
        <div className={'ms-passage' + (all ? ' book-open' : '')} aria-live="polite" lang="en">
          {chosen.map(([ar, en]) => (
            <div className="ms-sentence" key={ar}>
              <Line ar={ar} />
              {help && <p>{en}</p>}
            </div>
          ))}
        </div>
        <div className="ms-tools">
          {!all && (
            <>
              <button
                type="button"
                data-nav
                className="btn"
                disabled={!index}
                onClick={() => show(index - 1)}
              >
                Previous line
              </button>
              <span>
                {index + 1} / {lines.length}
              </span>
              <button
                type="button"
                data-nav
                data-nav-first
                className="btn"
                onClick={() => show((index + 1) % lines.length)}
              >
                {index + 1 === lines.length ? 'Read again' : 'Next line'}
              </button>
            </>
          )}
          <button
            type="button"
            className="btn"
            data-nav
            data-nav-first={all || undefined}
            aria-pressed={help}
            onClick={() => assist(!help)}
          >
            {help ? 'Hide meanings' : 'Meanings'}
          </button>
        </div>
        <ReadingGuide
          ar={chosen.map(([ar]) => ar).join(' ')}
          en={chosen.map(([, en]) => en).join(' ')}
        />
        <div className="ms-tools ms-details">
          <button
            type="button"
            data-nav
            className="ms-switch"
            aria-pressed={all}
            onClick={() => entire(!all)}
          >
            {all ? 'One line at a time' : 'Read the whole page'}
          </button>
          <Inspect note={note} help={help} id={id} />
        </div>
      </article>
      <aside className="ms-memento">
        <PageCard page={page} />
        <p className="ms-reread-next">{page.next}</p>
      </aside>
      <div className="ms-tools ms-turn">
        <button type="button" data-nav className="btn" onClick={back}>
          Back to the book
        </button>
        {previous && (
          <button type="button" data-nav className="btn" onClick={() => turn(previous.id)}>
            Previous · {previous.short}
          </button>
        )}
        {next && (
          <button type="button" data-nav className="btn" onClick={() => turn(next.id)}>
            Next · {next.short}
          </button>
        )}
      </div>
    </div>
  );
}
