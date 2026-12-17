import { useState } from 'react';
import { useSettings, textTiming } from '../../shell/settings.js';
import { logs, aids, wrong, kits } from './calls.js';
import { stageOf, lineOf, received, current, auxiliary, provision, card } from './service.js';

export function Words({ text }) {
  const settings = useSettings(),
    { wordMs } = textTiming(settings);
  return (
    <span className="ba-lang hw-words" lang="ar" dir="rtl">
      {text.split(' ').map((w, j) => (
        <span
          key={j}
          style={
            settings.reducedMotion
              ? undefined
              : { animationName: 'hw-ink', animationDelay: j * wordMs + 'ms' }
          }
        >
          {j ? ' ' : ''}
          {w}
        </span>
      ))}
    </span>
  );
}
export function Spoken({ speech, english = false, onRead }) {
  const [help, see] = useState(english),
    [show, revise] = useState(0);
  return (
    <div className="hw-voice">
      <Words text={speech.ar} key={show} />
      {help && <p>{speech.en}</p>}
      <div className="lc-line">
        <button
          onClick={() => {
            if (!help) onRead?.();
            see(!help);
          }}
        >
          {help ? 'Hide English' : 'English'}
        </button>
        <button onClick={() => revise((n) => n + 1)}>Read again</button>
      </div>
    </div>
  );
}
export function Request({ s, set }) {
  const a = current(s),
    call = received(a),
    q = lineOf(a);
  const [hint, see] = useState(false);
  function assist() {
    set((old) => auxiliary(old, 'read'));
  }
  return (
    <>
      <Spoken speech={call} onRead={assist} english={q.read} />
      <button
        className="hw-support"
        onClick={() => {
          if (!hint) assist();
          see(!hint);
        }}
      >
        {hint ? 'Put away the key' : 'Help with the flags'}
      </button>
      {hint && (
        <div className="hw-guide">
          <p>
            <b dir="rtl" lang="ar">
              {call.word}
            </b>{' '}
            · {call.hint}
          </p>
          {aids.map((p) => (
            <p key={p.ar}>
              <span dir="rtl" lang="ar">
                {p.ar}
              </span>{' '}
              {p.en}
            </p>
          ))}
        </div>
      )}
    </>
  );
}
export function Radio({ s, set, g, advance }) {
  const a = current(s),
    j = stageOf(a),
    q = lineOf(a),
    l = logs[a.col];
  const outcome = s.watch.answers[card(a)];
  if (q.dialog === 'letter')
    return (
      <div>
        <b>Who needs a lift?</b>
        <Request s={s} set={set} />
        <p>
          One mark is north, two is the middle, three is south. Go to the right post and take the
          passenger aboard.
        </p>
        <button className="relay-primary" onClick={advance}>
          Take the controls
        </button>
      </div>
    );
  if (q.dialog === 'miss')
    return (
      <>
        <b>This crew is safe</b>
        <Spoken speech={wrong[g.missed]} english={q.read} />
        <button className="relay-primary" onClick={advance}>
          Try another post
        </button>
      </>
    );
  if (q.dialog === 'met')
    return (
      <>
        <b>Safely aboard</b>
        <Spoken speech={l.thanks[j]} english={q.read} />
        <p>
          The first reading is saved.{' '}
          {
            [
              'You found the right crew on a later try.',
              'You reached the right post without a translation or route hint.',
              'The crew helped you read this one.',
            ][outcome]
          }
        </p>
        <button className="relay-primary" onClick={advance}>
          Head for the arch
        </button>
      </>
    );
  if (q.dialog === 'limit')
    return (
      <>
        <p>
          The crew has filled this chart. Start this crossing again. Earlier passengers are safe.
        </p>
        <button onClick={() => set((old) => auxiliary(old, 'restart'))}>Fresh chart</button>
      </>
    );
  if (q.dialog === 'finish' && j < 2)
    return (
      <>
        <b>What will you send to the {j ? 'fields' : 'ferry'}?</b>
        <p>Your choice changes who calls and how the next crossing works.</p>
        <div className="hw-kit">
          {kits.map(
            (p, i) =>
              p && (
                <button key={i} onClick={() => set((old) => provision(old, i))}>
                  <Words text={p.ar} />
                  <strong>{p.en}</strong>
                  <span>{j ? p.land : p.water}</span>
                </button>
              )
          )}
        </div>
      </>
    );
  return null;
}
