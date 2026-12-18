import { useRef, useEffect, useState } from 'react';
import Continuous from './Continuous.jsx';
import { Ar, CloseRead, Reading } from './Page.jsx';

// The old evidence and the old invitation keep their place. An added
// question asks about the new paragraphs before returning to that reader.
export default function LongRead({
  edition,
  at,
  furthest,
  turn,
  fold,
  finish,
  extend,
  keepLength,
}) {
  const { volume: t, chapter, total } = edition;
  const [whole, view] = useState(false),
    [glossary, terms] = useState(false);
  const ref = useRef(null);
  const count = chapter.lines.length;
  const line = chapter.lines[at];
  const page = { chapter, within: at };
  useEffect(() => {
    const node = ref.current;
    node.closest('.ls-frame').scrollTop = 0;
    node.querySelector('[data-nav-first]')?.focus({ preventScroll: true });
  }, [at, whole]);
  function open(index, all = false) {
    if (index < 0 || index > count) return;
    terms(false);
    view(all && index < count);
    turn(index);
  }
  return (
    <section className="ls-extended" ref={ref}>
      <small>
        {t.isCircle ? 'Evening' : 'Chapter'} {chapter.index + 1} · {total.toLocaleString('en-GB')}{' '}
        Arabic words · Longer reading
      </small>
      <h3>{chapter.name}</h3>
      {line ? (
        <div key={at}>
          {whole ? (
            <Continuous t={t} page={page} seek={open} />
          ) : (
            <>
              <Reading t={t} line={line} />
              <div className="ls-row">
                <button data-nav data-nav-first className="ls-next" onClick={() => open(at + 1)}>
                  {at + 1 === count ? 'Find the evidence' : 'Turn the page'}
                </button>
                <small>
                  Page {at + 1} of {count}
                </small>
              </div>
              <button data-nav onClick={() => open(at, true)}>
                Read continuously
              </button>
            </>
          )}
          <div className="ls-row">
            {at > 0 && (
              <button data-nav onClick={() => open(at - 1)}>
                Back a page
              </button>
            )}
            <button data-nav aria-expanded={glossary} onClick={() => terms(!glossary)}>
              Word help
            </button>
          </div>
          {glossary && (
            <div className="ls-bank">
              {t.vocabulary.map((v) => (
                <p key={v.ar}>
                  <Ar>{v.ar}</Ar> {v.say} · {v.en}
                </p>
              ))}
            </div>
          )}
        </div>
      ) : (
        <CloseRead t={t} chapter={chapter} finish={finish} finishLabel="Back to the reader" />
      )}
      <div className="ls-row">
        {at > 0 && (
          <button data-nav onClick={() => open(0)}>
            Read from the start
          </button>
        )}
        {at < furthest && furthest < count && (
          <button data-nav onClick={() => open(furthest)}>
            Back to my longer ribbon
          </button>
        )}
        {!line && (
          <button data-nav onClick={() => open(count - 1)}>
            Last page
          </button>
        )}
        {extend && (
          <button data-nav aria-pressed={keepLength} onClick={extend}>
            {keepLength ? 'Longer chapters on · Ask each time' : 'Keep reading longer chapters'}
          </button>
        )}
        <button data-nav onClick={fold}>
          Short edition
        </button>
      </div>
      <small>
        The longer chapter has its own ribbon. Returning to the short edition leaves it in place.
      </small>
    </section>
  );
}
