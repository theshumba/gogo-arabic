import { useRef } from 'react';
import { trades, progress } from '../../story/work.js';
import { useNavKeys } from '../keys.js';

function Work({ opening, onClose, onTravel }) {
  const ref = useRef(null);
  useNavKeys(ref, { onBack: onClose, axis: 'vertical' });
  return (
    <div className="pause">
      <div className="pause-dim" onClick={onClose} />
      <div className="pause-wrap">
        <div className="ppanel pause-list" role="dialog" aria-label="Work" ref={ref}>
          <h2 className="ptitle">Work</h2>
          {trades.map((t) => {
            const n = progress(opening, t);
            return (
              <button
                key={t.id}
                data-nav
                className="pbtn pause-item"
                onClick={() => onTravel({ to: t.to, at: t.at })}
              >
                <span>
                  {t.name} · {t.who}
                </span>
                <span>{n % 3 ? 'Resume' : Math.floor(n / 3) + ' / 3'}</span>
              </button>
            );
          })}
          <button data-nav className="pbtn" onClick={() => onTravel({ to: 'downstairs' })}>
            Home to Mum
          </button>
          <button data-nav className="pbtn" onClick={() => onTravel({ to: 'manuscript-hall' })}>
            Back to Sakina
          </button>
          <button data-nav className="pbtn" onClick={onClose}>
            Stay here
          </button>
        </div>
        <div className="ppanel pause-status">
          <div className="plabel">After the eighth page</div>
          <p className="pause-count">
            Pick a trade to visit. Speak to the person there to read a request, check the details
            and agree a price.
          </p>
          <p className="pause-count">
            Try every trade on this journey. Your place in each order is saved.
          </p>
        </div>
      </div>
    </div>
  );
}
export default {
  id: 'work',
  order: 1,
  label: 'Work',
  unlocked: (o) => !!o.facts?.boundManuscript,
  Panel: Work,
};
