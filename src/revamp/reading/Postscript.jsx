import { useLayoutEffect, useRef, useState } from 'react';
import { Line } from '../thread/Reading.jsx';
import { Quotation, Button } from './Message.jsx';

// A letter from a different story never changes the order or the marks in this one.
export function Postscript({ lead }) {
  const [folded, fold] = useState(true);
  const [english, translate] = useState(false);
  const [guess, select] = useState(null);
  const title = useRef(null),
    status = useRef(null);
  const solved = guess === lead.answer;
  useLayoutEffect(() => {
    if (!folded) {
      const el = guess === null ? title.current : status.current;
      el?.scrollIntoView?.({ block: 'nearest' });
      if (solved || guess === null) el?.focus({ preventScroll: true });
    }
  }, [folded, guess, solved]);
  return (
    <section data-postscript={lead.from} className="rr-reading">
      <div className="rr-row">
        <Button flat aria-expanded={!folded} onClick={() => fold(!folded)}>
          {folded ? 'Read a note from ' + lead.person : 'Fold the note'}
        </Button>
        {!folded && (
          <Button flat onClick={() => translate(!english)}>
            {english ? 'Hide meanings' : 'Show meanings'}
          </Button>
        )}
      </div>
      {!folded && (
        <>
          <div ref={title} tabIndex={-1} className="rr-muted">
            {lead.where} · {lead.earlier}
          </div>
          <Quotation row={lead.line} translate={english} />
          {solved ? (
            <div className="rr-quote" tabIndex={-1} ref={status} role="status">
              <Line ar={lead.replies[guess].ar} />
              {english && <span className="rr-english">{lead.replies[guess].en}</span>}
              <p>{lead.clue}</p>
              <small>{lead.memory}</small>
            </div>
          ) : (
            <>
              <p className="rr-question">{lead.ask}</p>
              <div className="rr-answers">
                {lead.order.map((n) => (
                  <Button key={n} data-recall={n} onClick={() => select(n)}>
                    <Line ar={lead.replies[n].ar} />
                    {english && <span className="rr-english">{lead.replies[n].en}</span>}
                  </Button>
                ))}
              </div>
              {guess !== null && (
                <div role="status" ref={status} className="rr-mistake">
                  That says “{lead.replies[guess].en}” Try reading {lead.person}’s note again.
                </div>
              )}
            </>
          )}
        </>
      )}
    </section>
  );
}
