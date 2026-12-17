import ReadingGuide from '../study/slips/Slip.jsx';
import { useEffect, useState } from 'react';
import { textTiming, useSettings } from '../shell/settings.js';
import { trail } from './trail.js';
import { canonical } from '../study/text.js';
import { guide } from './guide.js';
import { words } from './script.js';

export function Action({ primary, first, children, ...rest }) {
  return (
    <button
      type="button"
      data-nav
      data-nav-first={first || undefined}
      className={primary ? 'mr-go' : undefined}
      {...rest}
    >
      {children}
    </button>
  );
}
export function Arabic({ text, instant = false }) {
  const settings = useSettings();
  const { wordMs } = textTiming(settings);
  return (
    <bdi lang="ar" dir="rtl">
      {words(text).map((w, i) => (
        <span
          key={i}
          className={instant || settings.reducedMotion ? '' : 'reply-word'}
          style={{ animationDelay: i * wordMs + 'ms' }}
        >
          {i ? ' ' : ''}
          {w}
        </span>
      ))}
    </bdi>
  );
}
export function Pair({ row, help }) {
  return (
    <>
      <Arabic text={row[0]} />
      {help && <span className="mr-meaning">{row[1]}</span>}
    </>
  );
}
export function Passage({ story, at, help, explain, track, follow }) {
  const [, text, en] = story.body[at];
  const [cursor, seek] = useState(-1),
    [pace, set] = useState(false),
    [all, read] = useState(false);
  const [open, show] = useState(false);
  const settings = useSettings();
  const { wordMs } = textTiming(settings);
  const list = words(text),
    terms = list.map((w) => guide(story, w));
  const current = terms[cursor];
  const row = trail[story.id];
  const spot = row?.find(([n]) => n === at + 1);
  const [found, flag] = useState(false);
  const [asked, hint] = useState(false);
  const unfamiliar = [
    ...new Map(terms.flatMap((term) => (term ? [[term.ar, term]] : []))).values(),
  ];
  const last = list.length - 1;
  const focus = list[cursor];
  const visible = all || settings.reducedMotion;
  useEffect(() => {
    if (!pace) return;
    const timer = setTimeout(
      () => {
        if (cursor === last) set(false);
        else seek(cursor + 1);
      },
      /[،!؟.]$/u.test(focus) ? 1150 : 685
    );
    return () => clearTimeout(timer);
  }, [pace, cursor, last, focus]);
  function pick(i) {
    read(true);
    seek(i === cursor ? -1 : i);
    if (track && spot && canonical(list[i]) === canonical(spot[1])) flag(true);
    set(false);
  }
  return (
    <>
      <div className="mr-row">
        <Action aria-pressed={help} onClick={() => explain(!help)}>
          {help ? 'Fold meaning' : 'Show meaning'}
        </Action>
        <Action aria-expanded={open} onClick={() => show(!open)}>
          Word help
        </Action>
        {row && (
          <Action
            aria-pressed={track}
            onClick={() => {
              read(true);
              follow(!track);
            }}
          >
            {track ? 'Fold word hunt' : 'Find three words'}
          </Action>
        )}
        {!visible && <Action onClick={() => read(true)}>Show all now</Action>}
      </div>
      {track && row && (
        <div className="mr-inset">
          {spot ? (
            <>
              <strong>
                {found ? 'Found' : 'Tap the word for'} · {spot[3]}
              </strong>
              {found ? (
                <div role="status">
                  <bdi dir="rtl" lang="ar">
                    {spot[1]}
                  </bdi>{' '}
                  {spot[2]} · {spot[4]}
                </div>
              ) : (
                <>
                  <small>Pick an underlined word.</small>
                  <Action onClick={() => hint(!asked)}>{asked ? 'Fold clue' : 'A clue'}</Action>
                  {asked && (
                    <p>
                      {spot[4]}{' '}
                      <bdi dir="rtl" lang="ar">
                        {spot[1]}
                      </bdi>
                    </p>
                  )}
                </>
              )}
            </>
          ) : (
            <small>Watch for one name, one place and one feeling.</small>
          )}
          <small>
            {row.map(([n], i) => ['Name', 'Place', 'Feeling'][i] + ' · ' + n).join(' / ')}
          </small>
        </div>
      )}
      <p className="mr-ar" lang="ar" dir="rtl" data-telling>
        {list.map((w, i) => {
          const content = i === cursor ? <mark>{w}</mark> : w;
          return (
            <span
              key={i}
              className={visible ? '' : 'reply-word'}
              style={{ animationDelay: i * wordMs + 'ms' }}
            >
              {i ? ' ' : ''}
              {terms[i] ? (
                <button className="mr-term" type="button" onClick={() => pick(i)}>
                  {content}
                </button>
              ) : (
                content
              )}
            </span>
          );
        })}
      </p>
      <ReadingGuide ar={text} en={en} onHelp={() => set(false)} />
      {current && (
        <aside className="mr-strip" role="status">
          <bdi dir="rtl" lang="ar">
            {current.ar}
          </bdi>{' '}
          {current.say} · {current.en}
        </aside>
      )}
      {help && <p className="mr-help">{en}</p>}
      {open && (
        <div className="mr-inset">
          <div className="mr-row">
            <Action
              aria-pressed={pace}
              onClick={() => {
                read(true);
                if (!pace && (cursor < 0 || cursor === last)) seek(0);
                set(!pace);
              }}
            >
              {pace ? 'Pause' : cursor >= 0 && cursor !== last ? 'Resume' : 'Pace words'}
            </Action>
            <Action disabled={cursor < 1} onClick={() => pick(cursor - 1)}>
              Previous word
            </Action>
            <Action onClick={() => pick(cursor === last ? 0 : cursor + 1)}>Next word</Action>
          </div>
          <small>Underlined words have a gloss. Tap one to see it here.</small>
          {unfamiliar.map((g) => (
            <span key={g.ar}>
              <bdi dir="rtl" lang="ar">
                {g.ar}
              </bdi>{' '}
              {g.say} · {g.en}
            </span>
          ))}
          <strong>Words to watch for this evening</strong>
          {story.words.map(([ar, say, en]) => (
            <span key={ar}>
              <bdi lang="ar" dir="rtl">
                {ar}
              </bdi>{' '}
              {say} · {en}
            </span>
          ))}
        </div>
      )}
    </>
  );
}
