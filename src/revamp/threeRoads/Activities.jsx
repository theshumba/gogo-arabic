import { useState, useLayoutEffect, useRef } from 'react';
import { mix } from '../study/text.js';
import { tiles, plainWords, comparison } from '../mumsRoad/script.js';
import { Action, Pair, Arabic } from '../mumsRoad/Line.jsx';
import { match } from './route.js';

export function Compose({ part, save }) {
  const [type, switchInput] = useState(false),
    [draft, edit] = useState(''),
    [picks, put] = useState([]);
  const [tip, say] = useState(''),
    [model, show] = useState(true);
  const [ar, en] = part.line;
  const cards = tiles(ar),
    word = plainWords(ar),
    text = type ? draft : picks.map((i) => word[i]).join(' ');
  function check(e) {
    e.preventDefault();
    const at = comparison(text, ar);
    if (at === -1) save(text);
    else
      say(
        at >= word.length
          ? 'There’s an extra word at the end.'
          : 'Compare word ' + (at + 1) + ' with the slip. Short marks can be left out.'
      );
  }
  return (
    <form className="mr-stack" onSubmit={check}>
      <p>{en}</p>
      {model && (
        <div className="mr-strip" data-model>
          <Arabic text={ar} instant />
        </div>
      )}
      <div className="mr-row">
        <Action onClick={() => show(!model)}>{model ? 'Cover the line' : 'See the line'}</Action>
        <Action
          data-type
          onClick={() => {
            switchInput(!type);
            say('');
          }}
        >
          {type ? 'Use tiles' : 'Type in Arabic'}
        </Action>
      </div>
      {type ? (
        <label>
          Copy the slip. Vowel marks are optional.
          <textarea
            aria-label="Your Arabic line"
            rows={3}
            lang="ar"
            dir="rtl"
            maxLength={450}
            spellCheck={false}
            autoComplete="off"
            value={draft}
            onChange={(e) => {
              say('');
              edit(e.target.value);
            }}
          />
        </label>
      ) : (
        <>
          <div className="mr-inset">
            <small>
              {picks.length} of {word.length} · Pick the words in the same order as the slip.
            </small>
            {text && <Arabic text={text} instant />}
          </div>
          <div className="mr-row" dir="rtl">
            {cards.map(({ word: w, i }, j) => (
              <Action
                key={i}
                first={!j}
                data-tile={i}
                disabled={picks.includes(i)}
                onClick={() => {
                  say('');
                  put([...picks, i]);
                }}
              >
                <bdi lang="ar" dir="rtl">
                  {w}
                </bdi>
              </Action>
            ))}
          </div>
        </>
      )}
      <div role="status">{tip}</div>
      <div className="mr-row">
        {!type && (
          <Action
            disabled={!picks.length}
            onClick={() => {
              say('');
              put(picks.slice(0, -1));
            }}
          >
            Lift last word
          </Action>
        )}
        <Action primary type="submit" data-send>
          Keep the line
        </Action>
      </div>
    </form>
  );
}
function Quantity({ count, total, icon }) {
  return (
    <div aria-hidden="true" className={'tr-count tr-' + icon}>
      {Array.from({ length: total }, (_, i) => (
        <i key={i} className={count > i ? 'tr-selected' : ''} />
      ))}
    </div>
  );
}
function Recalled({ row, help }) {
  return (
    <>
      <Arabic text={row[0]} instant />
      {help && <span className="mr-meaning">{row[1]}</span>}
    </>
  );
}
export function HandsOn({ job, finish, help, toggle }) {
  const counter = job.kind === 'count',
    relay = job.kind === 'relay',
    dispatch = job.kind === 'dispatch' || relay,
    order = job.kind === 'order';
  const [other, reverse] = useState(false);
  const [picked, mark] = useState(counter ? 0 : []),
    [feedback, miss] = useState('');
  const n = counter ? picked : picked.length;
  function change(v) {
    miss('');
    if (counter) {
      mark(v);
      return;
    }
    if (dispatch) {
      if (n === job.target.length) {
        miss('All assigned. Take one back or check your work.');
        return;
      }
      mark([...picked, v]);
      return;
    }
    if (picked.includes(v)) {
      mark(picked.filter((p) => p !== v));
      return;
    }
    mark([...picked, v]);
  }
  const view = job.perspective && other ? [...picked].reverse() : picked;
  const options = job.options
    ? mix(
        job.options.map((_, i) => i),
        job.title
      )
    : [];
  const tray = useRef(null);
  useLayoutEffect(() => {
    const first = tray.current.querySelector('[data-nav-first]');
    first?.focus({ preventScroll: true });
    tray.current.scrollIntoView({ block: 'nearest' });
  }, []);
  function check() {
    if (relay && n !== job.target.length) {
      miss('Give each line a turn first.');
      return;
    }
    if (!match(job, picked)) {
      if (relay) {
        const at = job.target.findIndex((v, i) => v !== picked[i]);
        mark(picked.slice(0, at));
        miss('Check turn ' + (at + 1) + '. ' + job.miss);
        return;
      }
      miss(job.miss);
      return;
    }
    finish(picked);
  }
  return (
    <div ref={tray} className="mr-inset">
      <strong>{job.title}</strong>
      <p>{job.ask}</p>
      <Action aria-pressed={help} onClick={toggle}>
        {help ? 'Fold meaning' : 'Show meaning'}
      </Action>
      {counter ? (
        <div className="tr-pair">
          {[job.left, job.right].map((label, k) => (
            <div key={label[0]}>
              <Pair row={label} help={help} />
              <Quantity count={k ? job.total - n : n} total={job.total} icon={job.symbol} />
              <b>{k ? job.total - n : n}</b>
            </div>
          ))}
        </div>
      ) : (
        <>
          {dispatch && (
            <div className="mr-strip" data-load>
              {relay ? (
                <div aria-live="polite" data-relay={n}>
                  <strong>
                    {n === job.target.length
                      ? 'Ready to check'
                      : 'Turn ' + (n + 1) + ' of ' + job.target.length}
                  </strong>
                  {job.clues?.[n] && (
                    <bdi className="tr-mark" aria-hidden="true">
                      {job.clues[n]}
                    </bdi>
                  )}
                  {job.marks && picked.length > 0 && (
                    <div className="tr-row" aria-hidden="true" dir="ltr">
                      {picked.map((q, i) => (
                        <bdi key={i} className="tr-mark">
                          {job.marks[q]}
                        </bdi>
                      ))}
                    </div>
                  )}
                  {job.steps[n] && <Pair key={n} row={job.steps[n]} help={help} />}
                  {n > 0 && (
                    <details>
                      <summary>{n} turns given</summary>
                      {picked.map((v, i) => (
                        <div key={i}>
                          <Recalled row={job.steps[i]} help={help} />
                          <Recalled row={job.options[v]} help={help} />
                        </div>
                      ))}
                    </details>
                  )}
                </div>
              ) : (
                <>
                  <b>
                    {job.target.length - n} {job.unit} left
                  </b>
                  <p>Tap a destination once for each load.</p>
                </>
              )}
              <Action
                data-undo
                disabled={!n}
                onClick={() => {
                  mark(picked.slice(0, -1));
                  miss('');
                }}
              >
                Take one back
              </Action>
            </div>
          )}
          {job.perspective && (
            <div className="mr-row">
              <Action data-swap aria-pressed={other} onClick={() => reverse(!other)}>
                {job.fromRight
                  ? other
                    ? 'Stand with Rashida'
                    : 'Turn to face Rashida'
                  : other
                    ? 'Return to the start'
                    : 'See from the far end'}
              </Action>
              <small>
                {other
                  ? 'Checking from the far side. Your row is still in place.'
                  : job.fromRight
                    ? 'Choose left to right. Tap a stall again to take it out.'
                    : 'Choose from nearest to farthest. Tap a choice again to take it out.'}
              </small>
            </div>
          )}
          {order && (
            <div className="tr-notice" data-picked dir={job.fromRight ? 'ltr' : 'rtl'}>
              {n > 0 ? (
                job.fromRight ? (
                  view.map((i) => (
                    <bdi key={i} lang="ar" dir="rtl">
                      {job.options[i][0]}
                    </bdi>
                  ))
                ) : (
                  <Arabic
                    text={view.map((i) => job.options[i][0]).join(job.perspective ? '  ·  ' : ' ')}
                    instant
                  />
                )
              ) : (
                '…'
              )}
            </div>
          )}
          <div className="tr-pair">
            {options.map((i, j) => (
              <Action
                key={i}
                data-tool={i}
                first={j === 0}
                aria-pressed={dispatch ? undefined : picked.includes(i)}
                disabled={(job.perspective && other) || (relay && n === job.target.length)}
                onClick={() => change(i)}
              >
                {job.marks && (
                  <bdi className="tr-mark" aria-hidden="true">
                    {job.marks[i]}
                  </bdi>
                )}
                <Pair row={job.options[i]} help={help} />
                {dispatch && !relay && (
                  <b>
                    {picked.filter((x) => x === i).length} × {job.per} {job.goods}
                  </b>
                )}
              </Action>
            ))}
          </div>
          {job.symbol === 'coin' && (
            <div>Counted · {picked.reduce((sum, i) => sum + job.options[i][2], 0)} dirhams</div>
          )}
        </>
      )}
      {feedback && <p role="status">{feedback}</p>}
      <div className="mr-row">
        {counter && (
          <>
            <Action disabled={!n} data-less onClick={() => change(n - 1)}>
              Return one
            </Action>
            <Action disabled={n === job.total} first data-more onClick={() => change(n + 1)}>
              Move one left
            </Action>
          </>
        )}
        <Action primary data-proof onClick={check}>
          Check
        </Action>
        <Action
          onClick={() => {
            miss('');
            mark(counter ? 0 : []);
            reverse(false);
          }}
        >
          Start again
        </Action>
      </div>
    </div>
  );
}
export function Choices({ question, help, answer, final }) {
  const [mistake, tell] = useState('');
  const options = final
    ? question.choices.map(([text, say, effect], i) => ({
        text,
        say,
        effect,
        good: i === question.right,
      }))
    : question.options;
  return (
    <>
      <div className="mr-stack">
        {mix(
          options.map((_, i) => i),
          question.ar
        ).map((i, n) => {
          const o = options[i];
          return (
            <Action
              key={i}
              data-option={i}
              first={!n}
              onClick={() => (o.good ? answer(i) : tell(o.effect))}
            >
              <Pair row={[o.text, o.say]} help={help} />
            </Action>
          );
        })}
      </div>
      {mistake && (
        <div className="mr-strip" role="status">
          {mistake}
        </div>
      )}
    </>
  );
}
