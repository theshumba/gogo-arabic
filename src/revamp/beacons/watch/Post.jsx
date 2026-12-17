import { useState } from 'react';
import { Spoken, Words } from './Radio.jsx';
import { notes, deliver, orderFor } from './after.js';
import { logs } from './calls.js';
import { districts } from '../straits/coast.js';

export function Post({ s, set, id }) {
  const [show, view] = useState(false),
    [last, attempt] = useState(-1);
  const job = notes[id],
    mark = s.watch?.after?.[id] ?? -1;
  if (!s.watch?.records[id % 6]) return null;
  function send(item) {
    set((old) => deliver(old, id, item));
    attempt(item);
  }
  function help() {
    if (!show) send(3);
    view(!show);
  }
  return (
    <details className="lc-box hw-notice">
      <summary>
        {mark >= 3 ? 'Delivered' : 'Back from the rescue'} · {districts[id].name}
      </summary>
      <p>{logs[id % 6].title}</p>
      {mark >= 3 ? (
        <>
          <Spoken speech={job.thanks} />
          <p>
            Delivered · {job.items[0].en}. This stop received a week of quiet. One board earned.
          </p>
          <p>
            {mark === 3
              ? 'Found on the first reading.'
              : mark === 4
                ? 'Found on a later visit.'
                : 'Used the English key.'}
          </p>
        </>
      ) : (
        <>
          <Words text={job.need.ar} />
          {show && <p>{job.need.en}</p>}
          <p>What will you bring?</p>
          <div className="hw-deliver">
            {orderFor(id).map((k) => (
              <button key={k} onClick={() => send(k)}>
                <Words text={job.items[k].ar} />
                {show && <small>{job.items[k].en}</small>}
              </button>
            ))}
          </div>
          <div aria-live="polite">
            {last === 1 || last === 2 ? (
              <p>
                The keeper hands back the {job.items[last].en.replace(/^an? /, '')}. Read the
                request again.
              </p>
            ) : null}
          </div>
          <button onClick={help}>{show ? 'Hide the key' : 'Show English key'}</button>
        </>
      )}
    </details>
  );
}
