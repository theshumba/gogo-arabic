import ReadingGuide from '../study/slips/Slip.jsx';
import { useEffect, useState } from 'react';
import { Action, Arabic } from '../mumsRoad/Line.jsx';
import { words, tiles, plainWords, comparison } from '../mumsRoad/script.js';
import { mix } from '../study/text.js';
import { targets, sceneState } from './actions.js';
import { guide } from '../mumsRoad/guide.js';
import { textTiming, useSettings } from '../shell/settings.js';

export function Bilingual({ row, help }) {
  return (
    <>
      <Arabic text={row[0]} instant />
      {help && <span className="mr-meaning">{row[1]}</span>}
    </>
  );
}
export function Caption({ story, pair, help, change }) {
  const settings = useSettings(),
    { wordMs } = textTiming(settings);
  const [open, fold] = useState(false),
    [cursor, mark] = useState(-1),
    [pace, run] = useState(false),
    [all, reveal] = useState(false);
  const list = words(pair[0]),
    last = list.length - 1,
    terms = list.map((w) => guide(story, w)),
    term = terms[cursor];
  const pause = /[،؟.!]$/u.test(list[cursor]) ? 1180 : 680;
  useEffect(() => {
    if (!pace) return;
    const timer = setTimeout(() => {
      if (cursor === last) run(false);
      else mark(cursor + 1);
    }, pause);
    return () => clearTimeout(timer);
  }, [cursor, last, pace, pause]);
  function point(i) {
    run(false);
    mark(i);
    reveal(true);
  }
  return (
    <>
      <div className="mr-row">
        <Action data-meaning onClick={change} aria-pressed={help}>
          {help ? 'Fold meaning' : 'Show meaning'}
        </Action>
        <Action
          data-help
          aria-expanded={open}
          onClick={() => {
            fold(!open);
            run(false);
          }}
        >
          Word help
        </Action>
        {!all && !settings.reducedMotion && <Action onClick={() => reveal(true)}>Show all</Action>}
      </div>
      <p lang="ar" dir="rtl" className="mr-ar" data-line>
        {list.map((w, i) => {
          const word = i === cursor ? <mark>{w}</mark> : w;
          return (
            <span
              key={i}
              className={all || settings.reducedMotion ? '' : 'reply-word'}
              style={{ animationDelay: wordMs * i + 'ms' }}
            >
              {i ? ' ' : ''}
              {terms[i] ? (
                <button
                  type="button"
                  className="mr-term"
                  onClick={() => point(i === cursor ? -1 : i)}
                >
                  {word}
                </button>
              ) : (
                word
              )}
            </span>
          );
        })}
      </p>
      {term && (
        <aside role="status" className="mr-strip">
          <bdi dir="rtl" lang="ar">
            {term.ar}
          </bdi>{' '}
          {term.say} · {term.en}
        </aside>
      )}
      <ReadingGuide ar={pair[0]} en={pair[1]} onHelp={() => run(false)} />
      {help && <p className="mr-help">{pair[1]}</p>}
      {open && (
        <div className="mr-inset">
          <div className="mr-row">
            <Action
              data-pace
              aria-pressed={pace}
              onClick={() => {
                if (cursor < 0 || cursor === last) mark(0);
                reveal(true);
                run(!pace);
              }}
            >
              {pace ? 'Pause' : 'Pace words'}
            </Action>
            <Action disabled={cursor < 1} onClick={() => point(cursor - 1)}>
              Previous
            </Action>
            <Action onClick={() => point(cursor === last ? 0 : cursor + 1)}>Next</Action>
          </div>
          <small>
            Tap an underlined word for help. In these captions the speakers are addressing a girl.
          </small>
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
function Hand({ pair, dispatch }) {
  const [own, type] = useState(false),
    [text, set] = useState(''),
    [chosen, pick] = useState([]),
    [covered, cover] = useState(false);
  const [error, tell] = useState('');
  const ar = pair[0],
    list = plainWords(ar);
  const reply = own ? text : chosen.map((i) => list[i]).join(' ');
  function check(e) {
    e.preventDefault();
    const wrong = comparison(reply, ar);
    if (wrong === -1) dispatch('line', reply);
    else
      tell(
        wrong === list.length
          ? 'Lift the extra word at the end.'
          : 'Check word ' + (wrong + 1) + '. You can leave off the vowel marks.'
      );
  }
  return (
    <form className="mr-stack" onSubmit={check}>
      <p>{pair[1]}</p>
      {!covered && (
        <div className="mr-strip" data-model>
          <Arabic text={ar} instant />
        </div>
      )}
      <div className="mr-row">
        <Action onClick={() => cover(!covered)}>{covered ? 'Show line' : 'Cover line'}</Action>
        <Action
          data-type
          onClick={() => {
            type(!own);
            tell('');
          }}
        >
          {own ? 'Choose words' : 'Type it'}
        </Action>
      </div>
      {own ? (
        <label>
          Write the line from the slip. Short vowels are optional.
          <textarea
            dir="rtl"
            lang="ar"
            value={text}
            maxLength={480}
            rows={3}
            autoComplete="off"
            spellCheck={false}
            onChange={(e) => {
              set(e.target.value);
              tell('');
            }}
          />
        </label>
      ) : (
        <>
          <div className="mr-inset">
            <small>
              Choose words in order · {chosen.length} / {list.length}
            </small>
            {reply && <Arabic text={reply} instant />}
          </div>
          <div dir="rtl" className="mr-row">
            {tiles(ar).map(({ word, i }, j) => (
              <Action
                key={i}
                first={!j}
                data-tile={i}
                disabled={chosen.includes(i)}
                onClick={() => {
                  tell('');
                  pick([...chosen, i]);
                }}
              >
                <bdi lang="ar">{word}</bdi>
              </Action>
            ))}
          </div>
        </>
      )}
      {error && <p role="status">{error}</p>}
      <div className="mr-row">
        {!own && (
          <Action
            disabled={!chosen.length}
            onClick={() => {
              pick(chosen.slice(0, -1));
              tell('');
            }}
          >
            Lift last
          </Action>
        )}
        <Action primary type="submit" data-send>
          Keep the note
        </Action>
      </div>
      <small>
        Your typed words stay here until you leave. Only the finished step travels with you.
      </small>
    </form>
  );
}
function Practice({ p, dispatch, help }) {
  const { action: task, stage } = p;
  const [hidden, fold] = useState(!!task.hidden);
  return (
    <div className="mr-inset" data-work={stage} data-marks={task.marks || undefined}>
      <strong>{task.title}</strong>
      {task.note && <small>{task.note}</small>}
      {task.prompt && !hidden && <Bilingual row={task.prompt} help={help} />}
      {task.cover && (
        <Action data-hide onClick={() => fold(!hidden)}>
          {hidden ? task.ask || 'See quote' : task.dismiss || 'Cover quote'}
        </Action>
      )}
      <div className={task.mask ? 'ep-count' : 'mr-row'}>
        {task.items.map(([ar, en], i) => {
          const lit = task.mask ? !!(stage & (1 << i)) : undefined;
          return (
            <Action
              first={i === 0}
              data-item={i}
              key={i}
              aria-pressed={lit}
              onClick={() => dispatch('item', i)}
            >
              {ar && <Arabic text={ar} instant />}
              {(!ar || help) && <span>{en}</span>}
              {task.mask && <small>{lit ? task.markOn || 'Lift' : task.markOff || 'Place'}</small>}
            </Action>
          );
        })}
      </div>
    </div>
  );
}
export function Scene({ p, dispatch, help, change, review, swap, exchange, problem }) {
  const { id, turn, story, answers, at, route, action } = p;
  const writing = turn.kind === 'line';
  const ask = turn.kind === 'talk';
  const pending = action && !action.ready;
  const flip = (id === 'STO-OAS-1' && (at === 1 || at === 2)) || (id === 'MAS-OAS' && at === 4);
  const spots = targets(id, at, sceneState(story, route, at, p.stage, swap), action);
  const taskHint = {
    'STO-PAL-1': pending
      ? 'The new sheet lies in the middle. Husam stands on your left.'
      : 'Husam is beside the left edge of the mat.',
    'STO-PAL-2': 'The signboards above the desk show stones, a mender’s bench and the pass.',
    'STO-PAL-3': 'Your right is the door copy. Husayn’s is on your left.',
    'STO-PAL-4': pending
      ? at === 2
        ? 'Count the three rims from left to right or touch them in any order.'
        : 'Use the bright fruit, the cup beside the basket and the pale mark above the arch.'
      : 'Tap the dark opening under the mark or choose a reply below.',
    'STO-PAL-5': 'Afaf is on your left. Sadiqa is on your right.',
    'STO-MKT-1': 'Mazhar is on the left. Rida stands below you. Munawar is to your right.',
    'STO-MKT-2': 'Bashir keeps the red stall. The green one belongs to Harun.',
    'STO-MKT-3': 'Left to right · Salma, Idris, Huda.',
    'STO-MKT-4': 'Tap any of the four purses on the desk.',
    'STO-MKT-5':
      at === 5
        ? 'Give the traveller the seat, take it yourself or stay with Razan.'
        : 'Tap Wait below until you reach the last line.',
    'MAS-MKT': 'Tap a plate or choose below.',
  }[id];
  const hint = spots.length
    ? (taskHint ??
      (id === 'STO-LIB-3' && at === 3
        ? 'Tap Dima on the ladder or Basil on the right.'
        : id === 'STO-LIB-3' && at === 6
          ? 'Tap Basil or the slip on the middle table.'
          : id === 'STO-LIB-6'
            ? at === 9
              ? 'Top or bottom of the ruled wall behind Latif.'
              : 'Left to right · Seen, heard, source unknown.'
            : id === 'STO-OAS-1' && at === 7
              ? 'Tap the door mat, Hassan or Layla.'
              : flip
                ? 'Tap a tray in the room, or choose a reply below.'
                : id === 'STO-OAS-3' && at === 4
                  ? 'Try any of the three openings. Wind has moved the cloths.'
                  : id === 'STO-OAS-3' && at === 5 && !pending
                    ? 'Look just below the pale crescent in the middle arch.'
                    : id === 'STO-OAS-6'
                      ? 'Tap a road in the picture or point below.'
                      : !pending
                        ? 'Try the picture or answer below.'
                        : 'Use the picture or the buttons below.'))
    : '';
  const code = id + '-' + at;
  const chosen = answers[route[at]];
  const arrangement = mix(
    answers.flatMap((a, i) => (a.hidden ? [] : [i])),
    code
  );
  return (
    <>
      <div className="ep-status">
        <strong>{turn.speaker}</strong>
        <small>
          {ask ? 'Reply' : writing ? 'Your slip' : 'Read'} · {at + 1}/{story.turns.length}
        </small>
      </div>
      {writing && !review ? (
        <Hand pair={turn.text} dispatch={dispatch} />
      ) : (
        <>
          <Caption
            key={pending && action.instead ? 'intro-' + p.stage : 'message'}
            story={story}
            pair={pending && action.instead && !review ? action.instead : turn.text}
            help={help}
            change={change}
          />
          {review ? (
            <>
              {chosen && (
                <div className="mr-inset">
                  <Bilingual row={chosen.text} help={help} />
                  <p>{chosen.effect}</p>
                </div>
              )}
            </>
          ) : (
            <>
              {hint && <small>{hint}</small>}
              {problem && (
                <div className="mr-strip ep-retry" role="status" data-miss>
                  {Array.isArray(problem) ? (
                    <>
                      <Bilingual row={problem} help={help} />
                      <small>{action?.miss}</small>
                    </>
                  ) : (
                    problem
                  )}
                </div>
              )}
              {pending ? (
                <Practice key={p.stage} p={p} dispatch={dispatch} help={help} />
              ) : !ask ? (
                <Action first primary data-paper onClick={() => dispatch('paper')}>
                  Fold the paper
                </Action>
              ) : (
                <>
                  {action && <small>{action.note || 'Ready for your answer'}</small>}
                  {flip && (
                    <Action data-flip aria-pressed={swap} onClick={exchange}>
                      Swap the trays
                    </Action>
                  )}
                  <div className="ep-answers">
                    {arrangement.map((i, j) => (
                      <Action
                        key={i}
                        data-choice={i}
                        first={!j}
                        onClick={() => dispatch('talk', i)}
                      >
                        <Bilingual row={answers[i].text} help={help} />
                      </Action>
                    ))}
                  </div>
                </>
              )}
            </>
          )}
        </>
      )}
    </>
  );
}
