import { useLayoutEffect, useState, useRef } from 'react';
import { Button } from '../reading/Message.jsx';
import { Line } from '../thread/Reading.jsx';
import { stations } from './fields/stations.js';
import { stillEvidence, size } from './tableArt.js';

export function SmallScene({ id, part, position }) {
  const ref = useRef(null);
  useLayoutEffect(() => {
    const c = ref.current.getContext('2d');
    if (c)
      stillEvidence(
        (x, y, w, h, ink) => {
          c.fillStyle = ink;
          c.fillRect(x, y, w, h);
        },
        id,
        part,
        position
      );
  }, [id, part, position]);
  return <canvas width={size[0]} height={size[1]} aria-hidden="true" ref={ref} />;
}
export function Model({ id, part, item, finish, replayLabel }) {
  const field = stations[id];
  const host = field?.host || 'Sadiqa';
  const [pos, move] = useState(item.start);
  const [meaning, meaningShown] = useState(false);
  const [last, asked] = useState(-1);
  const solved = last === item.answer;
  const message = useRef(null);
  useLayoutEffect(() => {
    if (last >= 0) message.current?.focus({ preventScroll: false });
  }, [last]);
  const go = (to) => {
    asked(-1);
    move(to);
  };
  return (
    <div className="iq-bench" data-workbench={id}>
      <div className="iq-setting">
        <span className="rr-by">{field?.title || 'On Sadiqa’s mat'}</span>
        <h3>{item.title}</h3>
        <button
          type="button"
          className="iq-diagram"
          aria-label={'Change the picture. ' + item.captions[pos]}
          data-nav
          disabled={solved}
          onClick={() => go((pos + 1) % 3)}
        >
          <SmallScene id={id} part={part} position={pos} />
        </button>
        <div className="rr-switch">
          {item.moves.map((name, k) => (
            <Button
              key={name}
              first={pos === k}
              flat
              disabled={solved}
              aria-pressed={k === pos}
              onClick={() => go(k)}
            >
              {name}
            </Button>
          ))}
        </div>
        <p aria-live="polite">{item.captions[pos]}</p>
      </div>
      <article className="iq-task">
        {solved ? (
          <>
            <div className="rr-quote">
              <span className="rr-by">{host + '’s note'}</span>
              <Line ar={item.found.ar} />
              <p>{item.found.en}</p>
            </div>
            <button type="button" data-nav className="pbtn primary" ref={message} onClick={finish}>
              {replayLabel || field?.take || 'Take this to the sitting'}
            </button>
            <Button flat onClick={() => go(item.start)}>
              Try another position
            </Button>
          </>
        ) : (
          <>
            <div className="rr-quote">
              <Line ar={item.clue.ar} />
              <Button flat aria-expanded={meaning} onClick={() => meaningShown(!meaning)}>
                {meaning ? 'Fold the meaning' : 'See the meaning'}
              </Button>
              {meaning && <p>{item.clue.en}</p>}
            </div>
            <p className="rr-question">{item.action}</p>
            {last >= 0 && (
              <p role="status" className="rr-mistake" ref={message} tabIndex={-1}>
                {item.retry}
              </p>
            )}
            <div className="rr-row">
              <Button main onClick={() => asked(pos)}>
                {'Show ' + host}
              </Button>
              <Button flat onClick={finish}>
                {replayLabel || 'Use the written accounts'}
              </Button>
            </div>
          </>
        )}
      </article>
    </div>
  );
}
