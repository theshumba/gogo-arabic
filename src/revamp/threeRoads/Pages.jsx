import ReadingGuide from '../study/slips/Slip.jsx';
import { useState, useEffect } from 'react';
import { textTiming, useSettings } from '../shell/settings.js';
import { guide } from '../mumsRoad/guide.js';
import { Action, Pair } from '../mumsRoad/Line.jsx';
import { words } from '../mumsRoad/script.js';
import { Amend } from './Amend.jsx';
import { Buckets } from './Buckets.jsx';
import { Door } from './Door.jsx';
import { Watch } from './Watch.jsx';
import { Choices, Compose, HandsOn } from './Activities.jsx';

function Line({ story, text, meaning, help, toggle }) {
  const [word, pick] = useState(-1),
    [open, unfold] = useState(false),
    [pace, play] = useState(false),
    [all, show] = useState(false);
  const settings = useSettings(),
    { wordMs } = textTiming(settings);
  const phrases = words(text),
    last = phrases.length - 1;
  const keys = phrases.map((w) => guide(story, w));
  const term = keys[word];
  const ready = all || settings.reducedMotion;
  const pause = /[،.؟!]$/u.test(phrases[word]) ? 1250 : 670;
  useEffect(() => {
    if (!pace) return;
    const timer = setTimeout(() => {
      if (word === last) play(false);
      else pick(word + 1);
    }, pause);
    return () => clearTimeout(timer);
  }, [pace, word, last, pause]);
  function point(i) {
    play(false);
    show(true);
    pick(i);
  }
  return (
    <>
      <div className="mr-row">
        <Action aria-pressed={help} onClick={toggle}>
          {help ? 'Fold meaning' : 'Show meaning'}
        </Action>
        <Action
          data-help
          aria-expanded={open}
          onClick={() => {
            unfold(!open);
            play(false);
          }}
        >
          Word help
        </Action>
        {!ready && <Action onClick={() => show(true)}>Show all</Action>}
      </div>
      <p className="mr-ar" lang="ar" dir="rtl" data-reading>
        {phrases.map((w, i) => {
          const content = word === i ? <mark>{w}</mark> : w;
          return (
            <span
              key={i}
              style={{ animationDelay: i * wordMs + 'ms' }}
              className={ready ? '' : 'reply-word'}
            >
              {i ? ' ' : ''}
              {keys[i] ? (
                <button type="button" className="mr-term" onClick={() => point(i)}>
                  {content}
                </button>
              ) : (
                content
              )}
            </span>
          );
        })}
      </p>
      <ReadingGuide ar={text} en={meaning} onHelp={() => play(false)} />
      {term && (
        <div role="status" className="mr-strip">
          <bdi dir="rtl" lang="ar">
            {term.ar}
          </bdi>{' '}
          {term.say} · {term.en}
        </div>
      )}
      {help && <p className="mr-help">{meaning}</p>}
      {open && (
        <aside className="mr-inset">
          <div className="mr-row">
            <Action
              data-pace
              aria-pressed={pace}
              onClick={() => {
                show(true);
                if (!pace && (word < 0 || word === last)) pick(0);
                play(!pace);
              }}
            >
              {pace ? 'Pause' : 'Pace the words'}
            </Action>
            <Action disabled={word < 1} onClick={() => point(word - 1)}>
              Previous word
            </Action>
            <Action onClick={() => point(word === last ? 0 : word + 1)}>Next word</Action>
          </div>
          <small>Tap an underlined word for a reading. These are draft captions.</small>
          <details>
            <summary>Words on this road</summary>
            {story.words.map(([ar, tr, en]) => (
              <p key={ar}>
                <bdi lang="ar" dir="rtl">
                  {ar}
                </bdi>{' '}
                {tr} · {en}
              </p>
            ))}
          </details>
        </aside>
      )}
    </>
  );
}
export function Moment({ p, go, help, toggle, review, next, back }) {
  const { story, part, n, kind, talk, job, order, prompt, k, r } = p;
  const [playing, start] = useState(Boolean(r.fixed));
  const [hint, setHint] = useState(false);
  const alone = kind === 'final' && order.quiet;
  function read([text, meaning]) {
    return <Line {...{ story, text, meaning, toggle, help }} />;
  }
  const rank = (i, n) => ' · ' + i + '/' + n;
  const previous = k * 4 + n - 3;
  if (kind === 'final')
    return (
      <>
        <h3>{order.name}</h3>
        <p>{order.goal}</p>
        <small>
          {prompt.who}
          {rank(r.trail.length + 1, order.rounds.length)}
        </small>
        {alone ? (
          <Line
            story={story}
            text={prompt.ar}
            meaning={prompt.en}
            help={hint}
            toggle={() => setHint(!hint)}
          />
        ) : (
          read([prompt.ar, prompt.en])
        )}
        {(!alone || hint) && <strong>{prompt.task}</strong>}
        <Choices
          question={prompt}
          help={alone ? hint : help}
          answer={(i) => go('final', i)}
          final
        />
      </>
    );
  return (
    <>
      <div className="mr-row">
        <h3>{part.name}</h3>
        <small>
          {kind === 'read'
            ? part.object + rank(n + 1, 3)
            : kind === 'talk'
              ? talk.who + rank(n - 2, 4)
              : 'Your note'}
        </small>
      </div>
      {kind === 'read' && (
        <>
          {(!playing || review) && read(part.document[n])}
          {review &&
            job &&
            (job.kind === 'amend' ? <Amend {...{ p, help, review }} /> : <p>{job.ok}</p>)}
          {!review &&
            (job ? (
              playing ? (
                <>
                  {job.kind === 'amend' ? (
                    <Amend {...{ p, go, help, toggle }} />
                  ) : job.kind === 'watch' ? (
                    <Watch {...{ job, help, toggle }} finish={(q) => go('read', q)} />
                  ) : job.kind === 'door' ? (
                    <Door {...{ job, help, toggle }} finish={(q) => go('read', q)} />
                  ) : job.kind === 'buckets' ? (
                    <Buckets {...{ job, help, toggle }} finish={(q) => go('read', q)} />
                  ) : (
                    <HandsOn {...{ job, help, toggle }} finish={(q) => go('read', q)} />
                  )}
                  {['door', 'watch', 'buckets'].includes(job.kind) ? (
                    <details>
                      <summary>Check the evidence</summary>
                      {part.document.map(([ar, en]) => (
                        <article key={ar}>
                          <bdi lang="ar" dir="rtl">
                            {ar}
                          </bdi>
                          {help && <p>{en}</p>}
                        </article>
                      ))}
                    </details>
                  ) : (
                    <Action onClick={() => start(false)}>Check the evidence</Action>
                  )}
                </>
              ) : (
                <Action first primary data-job onClick={() => start(true)}>
                  {job.title}
                </Action>
              )
            ) : (
              <Action first primary data-read onClick={() => go('read')}>
                {n === 2 ? 'Join the conversation' : 'Read on'}
              </Action>
            ))}
        </>
      )}
      {kind === 'talk' && (
        <>
          {read([talk.ar, talk.en])}
          {review ? (
            <Reply option={talk.options[Number(r.picks[previous])]} help={help} />
          ) : (
            <Choices question={talk} answer={(i) => go('talk', i)} help={help} />
          )}
        </>
      )}
      {kind === 'write' &&
        (review ? (
          <div className="mr-inset">
            <Pair row={part.line} help={help} />
          </div>
        ) : (
          <Compose part={part} save={(q) => go('write', q)} />
        ))}
      {review && (
        <div className="mr-row">
          <Action disabled={!p.at} onClick={back}>
            Earlier
          </Action>
          <Action primary first data-page-turn onClick={next}>
            {p.at + 1 === r.at ? 'Back to the job' : 'Read on'}
          </Action>
        </div>
      )}
    </>
  );
}
function Reply({ option, help }) {
  return (
    <div className="mr-inset">
      <strong>Your reply</strong>
      <Pair row={[option.text, option.say]} help={help} />
      <p>{option.effect}</p>
    </div>
  );
}
export function Receipt({ action, p, help, next }) {
  const { op, value } = action;
  const { kind, talk, part, job, prompt } = p;
  return (
    <>
      <h3>{kind === 'final' ? p.order.name : part.name}</h3>
      {op === 'talk' && <Reply option={talk.options[value]} help={help} />}
      {op === 'read' && <div className="mr-strip">{job.ok}</div>}
      {op === 'write' && (
        <div className="mr-inset">
          <b>Note kept · {p.k + 1} of 6</b>
          <Pair row={part.line} help={help} />
        </div>
      )}
      {op === 'final' && (
        <div className="mr-inset">
          <Pair row={prompt.choices[value]} help={help} />
          <p>{prompt.choices[value][2]}</p>
        </div>
      )}
      <Action primary first data-continue onClick={next}>
        {op === 'write'
          ? p.k < 5
            ? 'Go to ' + p.story.parts[p.k + 1].name
            : 'Finish the job'
          : op === 'talk' && p.n === 6
            ? 'Write your note'
            : 'Continue'}
      </Action>
    </>
  );
}
