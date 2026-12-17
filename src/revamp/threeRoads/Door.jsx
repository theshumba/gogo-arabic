import { useLayoutEffect, useRef, useState } from 'react';
import { Action, Arabic } from '../mumsRoad/Line.jsx';

function Pair({ row, help, instant = false }) {
  return (
    <>
      <Arabic text={row[0]} instant={instant} />
      {help && <span className="mr-meaning">{row[1]}</span>}
    </>
  );
}
// Personal answers remain in this conversation only and never reach step()
// or the keepsake. Each accepted turn records the prepared meaning index.
export function Door({ job, finish, help, toggle }) {
  const [answers, set] = useState([]),
    [own, write] = useState(''),
    [lines, offer] = useState(false),
    [seen, see] = useState(false),
    [note, say] = useState('');
  const n = answers.length,
    complete = n === job.steps.length;
  const prompt = job.steps[n];
  const section = useRef(null);
  useLayoutEffect(() => {
    const el = section.current;
    el.querySelector('[data-nav-first]')?.focus({ preventScroll: true });
    el.scrollIntoView({ block: 'start' });
  }, [n, lines, seen]);
  function send(i) {
    if (job.target[n] !== i) {
      say(job.miss);
      return;
    }
    if (own.trim() && !seen) {
      see(true);
      say('');
      return;
    }
    set([...answers, { index: i, words: own.trim() }]);
    say('');
    write('');
    offer(false);
    see(false);
  }
  function check() {
    const attempt =
      own.trim().match(/(?=\p{Script=Arabic})\p{Letter}[\p{Script=Arabic}\p{Mark}]*/gu) || [];
    if (own.trim() && attempt.length < 3) {
      say('Write at least three Arabic words, or clear your line to use a prepared answer.');
      return;
    }
    offer(true);
    say('');
  }
  function download() {
    const text = answers
      .map((a, i) => job.steps[i][0] + '\n' + (a.words || job.options[a.index][0]))
      .join('\n\n');
    const url = URL.createObjectURL(new Blob([text], { type: 'text/plain;charset=utf-8' }));
    const a = document.createElement('a');
    a.href = url;
    a.download = 'Salma.txt';
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }
  const right = job.target[n] ?? 0;
  const opts = [right, (right + 1) % job.options.length, (right + 2) % job.options.length].sort(
    (a, b) => a - b
  );
  return (
    <div className="mr-inset tr-paper" ref={section} data-door={n}>
      <strong>{job.title}</strong>
      {!complete && n === 0 && <small>{job.ask}</small>}
      <small>
        Your words last until you leave the conversation. Download your finished replies to keep
        them.
      </small>
      {!complete && (
        <>
          <strong>
            Salma · {n + 1} of {job.steps.length}
          </strong>
          <div className="mr-strip">
            <Pair key={n} row={prompt} help={help} />
          </div>
          <Action aria-pressed={help} onClick={toggle}>
            {help ? 'Fold meaning' : 'Show meaning'}
          </Action>
          {!lines ? (
            <>
              <label>
                Your own reply · three or more Arabic words, optional
                <textarea
                  data-personal
                  rows={3}
                  lang="ar"
                  dir="rtl"
                  maxLength={1000}
                  autoComplete="off"
                  spellCheck={false}
                  value={own}
                  onChange={(e) => {
                    write(e.target.value);
                    say('');
                  }}
                />
              </label>
              <Action primary first data-samples onClick={check}>
                {own.trim() ? 'Compare with possible replies' : 'Use prepared replies'}
              </Action>
            </>
          ) : (
            <>
              {own.trim() && (
                <div className="mr-strip">
                  <small>Your words</small>
                  <Arabic text={own} instant />
                </div>
              )}
              {seen ? (
                <>
                  <b>One answer that fits</b>
                  <Pair row={job.options[right]} help={help} instant />
                  <small>Compare your meaning yourself. Your phrasing hasn’t been graded.</small>
                  <Action primary first data-accept onClick={() => send(right)}>
                    Keep my words for this conversation
                  </Action>
                </>
              ) : (
                <>
                  <strong>
                    {own.trim() ? 'Which reply addresses this question?' : 'Choose your answer'}
                  </strong>
                  {opts.map((i, k) => (
                    <Action first={!k} key={i} data-tool={i} onClick={() => send(i)}>
                      <Pair row={job.options[i]} help={help} />
                    </Action>
                  ))}
                </>
              )}
              <Action
                data-edit
                onClick={() => {
                  see(false);
                  offer(false);
                  say('');
                }}
              >
                Back to my wording
              </Action>
            </>
          )}
          <div role="status">{note}</div>
        </>
      )}
      {n > 0 && (
        <details open={complete}>
          <summary>
            {n} {n === 1 ? 'reply' : 'replies'} · Salma’s questions
          </summary>
          {answers.map((a, i) => (
            <article key={i}>
              <small>Salma</small>
              <Pair row={job.steps[i]} help={help} instant />
              <small>{a.words ? 'Your words' : 'Prepared line'}</small>
              {a.words ? (
                <Arabic text={a.words} instant />
              ) : (
                <Pair row={job.options[a.index]} help={help} instant />
              )}
            </article>
          ))}
        </details>
      )}
      {n > 0 && (
        <Action data-export onClick={download}>
          Download {n} {n === 1 ? 'reply' : 'replies'} · text file
        </Action>
      )}
      {complete && (
        <Action primary first data-proof onClick={() => finish(answers.map((a) => a.index))}>
          Finish · discard this transcript
        </Action>
      )}
    </div>
  );
}
