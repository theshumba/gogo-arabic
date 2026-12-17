import { useRef, useState, useLayoutEffect } from 'react';
import { Action, Pair } from '../mumsRoad/Line.jsx';
import { match } from './route.js';
export function Buckets({ job, finish, help, toggle }) {
  const [trips, set] = useState([0, 0]),
    [status, say] = useState('');
  const water = job.capacity.map((amount, j) => trips[j] * amount);
  const left = job.total - water[0] - water[1];
  const first = useRef(null);
  useLayoutEffect(() => {
    const button = first.current.querySelector('[data-nav-first]');
    button?.focus({ preventScroll: true });
    first.current.scrollIntoView({ block: 'nearest' });
  }, []);
  function adjust(i, amount) {
    const next = trips.slice();
    next[i] += amount;
    say('');
    set(next);
  }
  function check() {
    if (match(job, trips)) finish(trips);
    else if (left) say('There are still ' + left + ' stones by the well.');
    else say(job.miss);
  }
  return (
    <div className="mr-inset tr-paper" ref={first}>
      <strong>{job.title}</strong>
      <small>{job.ask}</small>
      <Action aria-pressed={help} onClick={toggle}>
        {help ? 'Fold meaning' : 'Show meaning'}
      </Action>
      <div className="mr-strip" role="status" data-remains={left}>
        <b>At the well · {left}</b>
        {left > 0 && <Stones n={left} />}
        {status}
      </div>
      <div className="tr-pair">
        {job.options.map((o, i) => (
          <div key={i}>
            <Pair row={o} help={help} />
            <small>{job.capacity[i]} per trip</small>
            <div aria-live="polite">
              {trips[i]} {trips[i] === 1 ? 'trip' : 'trips'} · {water[i]}{' '}
              {water[i] === 1 ? 'stone' : 'stones'}
              <Stones n={water[i]} />
            </div>
            <Action
              data-fetch={i}
              first={!i}
              disabled={left < job.capacity[i] || (i === 1 && left === job.total)}
              aria-label={'Draw for ' + o[1]}
              onClick={() => adjust(i, 1)}
            >
              Draw
            </Action>
            <Action
              data-return={i}
              disabled={!trips[i]}
              aria-label={'Return a bucket for ' + o[1]}
              onClick={() => adjust(i, -1)}
            >
              Return
            </Action>
          </div>
        ))}
      </div>
      <Action primary data-proof onClick={check}>
        Compare the water
      </Action>
    </div>
  );
}
function Stones({ n }) {
  return (
    <div className="tr-count tr-dot" aria-hidden="true">
      {Array.from({ length: n }, (_, i) => (
        <i className="tr-selected" key={i} />
      ))}
    </div>
  );
}
