import { textTiming, useSettings } from '../shell/settings.js';
import { chapter, recollections, remember } from './yesterday.js';
import { gestures } from './tailor.js';
import './terrace.css';

export function FamilyMemory({ p, change, show }) {
  const { name, where, question, paths } = recollections[p.origin];
  const settings = useSettings();
  const active = chapter(p);
  const { wordMs } = textTiming(settings);
  const spot = name.startsWith('the ') ? name : 'the ' + name;
  const place = /^Your /.test(where)
    ? where.replace(/^Your /, 'your ')
    : /^[A-Z][a-z]+’s /.test(where)
      ? where
      : 'the ' + where;
  return (
    <section className="wc-memory" aria-label="A childhood memory">
      <h3>{question}</h3>
      <div className="wc-paths">
        {paths.map(({ ar, en }, i) => (
          <button
            type="button"
            key={en}
            aria-pressed={active === paths[i]}
            onClick={() => {
              change(remember(p, i));
              show('emote');
            }}
          >
            <bdi dir="rtl" lang="ar">
              {ar.split(' ').map((word, j) => (
                <span
                  key={j}
                  style={
                    settings.reducedMotion
                      ? undefined
                      : { animationDelay: j * wordMs + 'ms', animationName: 'wc-reveal' }
                  }
                >
                  {j ? ' ' : ''}
                  {word}
                </span>
              ))}
            </bdi>
            <span>{en}</span>
          </button>
        ))}
      </div>
      <p className="wc-linked" role="status">
        {active ? (
          <>
            Look at <strong>{spot}</strong> when you reach {place}.<br />
            {p.fit.gesture === active.gesture
              ? 'Your greeting is now ' + gestures[active.gesture] + '.'
              : 'Choose the memory again to wear its greeting.'}
          </>
        ) : (
          'Pick a memory to try a greeting and leave a trace in the world.'
        )}
      </p>
    </section>
  );
}
