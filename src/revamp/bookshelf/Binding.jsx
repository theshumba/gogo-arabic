import { useEffect, useRef, useState } from 'react';
import { Ar, Reading } from './Page.jsx';
import { loosePages, excerpt, cardLabel } from './binding.js';

function Stitch({ t, chapter, run, next, reopen, close }) {
  const { lines } = chapter;
  const [chain, place] = useState([]);
  const [compare, unfold] = useState(false);
  const [long, expose] = useState(false);
  const [checked, check] = useState(false);
  const [page, read] = useState(0);
  const root = useRef(null);
  const { order, deck, runs, first, last } = loosePages(t, chapter.index, run);
  const complete = chain.length === order.length;
  const errors = chain.filter((p, i) => p !== order[i]);
  const solved = complete && checked && !errors.length;
  useEffect(() => {
    const frame = root.current.closest('.ls-frame');
    const first = root.current.querySelector('[data-nav-first]:enabled');
    frame.scrollTop = 0;
    first?.focus({ preventScroll: true });
    if (first && first.getBoundingClientRect().top > frame.getBoundingClientRect().bottom) {
      root.current.scrollIntoView({ block: 'start' });
    }
  }, [checked, solved, page]);
  function undo() {
    check(false);
    place(chain.slice(0, -1));
  }
  function stitch(index) {
    const copy = [...chain, index];
    place(copy);
    requestAnimationFrame(() => {
      root.current?.querySelector('.ls-options button:enabled, .ls-next:enabled')?.focus();
    });
  }
  if (solved)
    return (
      <section ref={root}>
        <small>Pages restored · {chapter.name}</small>
        <h3>
          Page {order[page] + 1} of {lines.length}
        </h3>
        <Reading key={page} t={t} line={lines[order[page]]} />
        <div className="ls-row">
          {page > 0 && (
            <button data-nav onClick={() => read(page - 1)}>
              Previous page
            </button>
          )}
          {page < order.length - 1 ? (
            <button data-nav data-nav-first className="ls-next" onClick={() => read(page + 1)}>
              Next restored page
            </button>
          ) : runs > 1 ? (
            <button data-nav data-nav-first className="ls-next" onClick={next}>
              Another bundle
            </button>
          ) : null}
          <button data-nav onClick={() => reopen(order[page])}>
            Continue in print
          </button>
          <button data-nav onClick={close}>
            Finish mending
          </button>
        </div>
      </section>
    );
  const left = deck.filter((n) => !chain.includes(n));
  const joint = errors.length === 0 ? null : order.findIndex((p, i) => p !== chain[i]);
  return (
    <section ref={root}>
      <small>At Dima’s desk · {chapter.name}</small>
      <h3>
        {chain.length === 0
          ? 'Which page came first?'
          : chain.length < order.length
            ? 'Which page came next?'
            : 'Read them together'}
      </h3>
      <p>
        Place {order.length} loose pages in the order they were printed. Use the last words before
        the gap and the first words after it.
      </p>
      {first ? (
        <div className="ls-bank">
          <small>Before</small>
          <p>
            <Ar>{long ? first.ar : excerpt(first, 'end')}</Ar>
          </p>
          {compare && <p>{first.en}</p>}
        </div>
      ) : (
        <small>The chapter begins here.</small>
      )}
      {chain.length > 0 && (
        <ol>
          {chain.map((n, i) => (
            <li key={n}>
              <Ar>{long ? lines[n].ar : cardLabel(lines, order, n)}</Ar>
              {compare && <p>{lines[n].en}</p>}
              {checked && i === joint && (
                <p role="status">
                  The first break is here. This page belongs later in the chapter. Undo to this
                  point or compare the captions.
                </p>
              )}
            </li>
          ))}
        </ol>
      )}
      {last ? (
        <div className="ls-bank">
          <small>After</small>
          <p>
            <Ar>{long ? last.ar : excerpt(last)}</Ar>
          </p>
          {compare && <p>{last.en}</p>}
        </div>
      ) : (
        <small>The chapter ends here.</small>
      )}
      <div className="ls-row">
        <button data-nav aria-expanded={long} onClick={() => expose(!long)}>
          {long ? 'Page openings' : 'Whole pages'}
        </button>
        <button data-nav aria-expanded={compare} onClick={() => unfold(!compare)}>
          {compare ? 'Fold captions' : 'Compare captions'}
        </button>
        {chain.length > 0 && (
          <button data-nav data-nav-first={checked || undefined} onClick={undo}>
            Undo page
          </button>
        )}
        {complete &&
          (!checked ? (
            <button data-nav className="ls-next" onClick={() => check(true)}>
              Check the binding
            </button>
          ) : (
            <button
              data-nav
              onClick={() => {
                place(chain.slice(0, joint));
                check(false);
              }}
            >
              Keep the right pages
            </button>
          ))}
      </div>
      <div className="ls-options">
        {left.map((n, i) => (
          <button key={n} data-nav data-nav-first={i === 0 || undefined} onClick={() => stitch(n)}>
            <Ar>{long ? lines[n].ar : cardLabel(lines, order, n)}</Ar>
            {compare && <span>{lines[n].en}</span>}
          </button>
        ))}
      </div>
      <button data-nav onClick={() => reopen(order[0])}>
        Find this passage
      </button>
      <button data-nav onClick={close}>
        Finish mending
      </button>
    </section>
  );
}
export default function Binding({ t, reopen, close }) {
  const [index, choose] = useState(0);
  const [run, set] = useState(0);
  const h = t.chapters[index];
  return (
    <>
      {t.chapters.length > 1 && (
        <nav aria-label="Choose a bundle" className="ls-row">
          <button
            data-nav
            aria-label="Previous chapter"
            onClick={() => {
              choose((index + t.chapters.length - 1) % t.chapters.length);
              set(0);
            }}
          >
            ‹
          </button>
          <small>
            {t.isCircle ? 'Evening' : 'Chapter'} {index + 1} of {t.chapters.length}
          </small>
          <button
            data-nav
            aria-label="Next chapter"
            onClick={() => {
              choose((index + 1) % t.chapters.length);
              set(0);
            }}
          >
            ›
          </button>
        </nav>
      )}
      <Stitch
        key={index + '-' + run}
        t={t}
        chapter={h}
        run={run}
        next={() => set(run + 1)}
        reopen={reopen}
        close={close}
      />
    </>
  );
}
