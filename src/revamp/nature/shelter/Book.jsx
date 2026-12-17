import { useState } from 'react';
import { Line } from '../../thread/Reading.jsx';
import { breeds, chores, seasonOf } from '../herd.js';
import { homePicture } from './beds.js';
import { bookOf, keepTale } from './morning.js';
import Picture from './Picture.jsx';

export default function Book({ p, kind, commit, close }) {
  const pages = bookOf(p, kind),
    group = breeds[kind];
  const waiting = pages.findIndex((t) => t.available && !t.kept);
  const [page, go] = useState(() => (waiting < 0 ? seasonOf(p) : waiting));
  const [gloss, reveal] = useState(false),
    [failed, miss] = useState(null);
  const item = pages[page];
  function choose(n) {
    go(n);
    reveal(false);
    miss(null);
  }
  function tryLine(i) {
    if (i !== item.answer) {
      miss(i);
      return;
    }
    miss(null);
    const next = keepTale(p, kind, page, i);
    if (next !== p) commit(next);
  }
  const image = homePicture(p, kind, item.witness);
  return (
    <section className="sl-house" aria-label="Morning book">
      <div className="sl-line">
        <button onClick={close}>Back to night round</button>
        <strong>
          {group.home} · {pages.filter((x) => x.kept).length}/4 mornings
        </strong>
      </div>
      <div className="sl-body">
        <div>
          <Picture scene={{ ...image, light: 0, season: page, print: true }} />
          <div className="sl-grid">
            {pages.map((t, i) => (
              <button aria-pressed={i === page} key={t.title} onClick={() => choose(i)}>
                {chores[i][0]}
                <small>{t.kept ? 'Kept' : t.available ? 'Open' : 'Waiting'}</small>
              </button>
            ))}
          </div>
          <p>
            Settle one animal in each season for four stories from this home. The picture shows your
            family in the light of the chosen season.
          </p>
        </div>
        <div className="sl-notes" key={page}>
          <small>Morning book · {chores[page][0]}</small>
          <h3>{item.title}</h3>
          {!item.available ? (
            <>
              <p>
                Look after someone in the {group.home.toLowerCase()} in{' '}
                {chores[page][0].toLowerCase()}. Finish the night round for that animal to open this
                page.
              </p>
              <button className="fg-gold" onClick={close}>
                Visit the family
              </button>
            </>
          ) : (
            <>
              <div className="sl-text">
                <Line ar={item.ar} />
              </div>
              {gloss && <p>{item.en}</p>}
              <button onClick={() => reveal(!gloss)}>
                {gloss ? 'Hide meaning' : 'Show meaning'}
              </button>
              <h4>{item.question}</h4>
              {item.kept ? (
                <>
                  <div className="sl-text">
                    <Line ar={item.choices[item.answer]} />
                  </div>
                  <p role="status">{item.after}</p>
                  {waiting < 0 ? (
                    <button className="fg-gold" onClick={close}>
                      Close the book
                    </button>
                  ) : (
                    <button className="fg-gold" onClick={() => choose(waiting)}>
                      Read another morning
                    </button>
                  )}
                </>
              ) : (
                <>
                  <div className="sl-choices">
                    {item.choices.map((s, i) => (
                      <button key={i} aria-pressed={i === failed} onClick={() => tryLine(i)}>
                        <Line ar={s} />
                      </button>
                    ))}
                  </div>
                  {failed !== null && (
                    <p role="status">Look again at the last line. The meaning button can help.</p>
                  )}
                </>
              )}
            </>
          )}
        </div>
      </div>
    </section>
  );
}
