import { useState } from 'react';
import { Arabic, Key } from './Leaf.jsx';

export function Line({ line, meaning }) {
  return (
    <>
      <Arabic>{line.ar}</Arabic>
      {meaning && <p className="ev-gloss">{line.en}</p>}
    </>
  );
}

export function DeskCards({ side, send, meaning, label, children }) {
  const [miss, warn] = useState(false),
    [help, show] = useState(false);
  return (
    <>
      {miss && (
        <p className="ev-message" role="status">
          {side.hint}
        </p>
      )}
      <div className="ev-cards">
        {side.choices.map((line, i) => (
          <Key
            first={!i}
            className="ev-end"
            key={line.ar}
            onClick={() => {
              warn(line.ar !== side.answer.ar);
              send(line.ar);
            }}
          >
            <Arabic>{line.ar}</Arabic>
            {meaning && <small>{line.en}</small>}
          </Key>
        ))}
      </div>
      <div className="ev-actions">
        <Key aria-expanded={help} onClick={() => show(!help)}>
          {label}
        </Key>
      </div>
      {help && (
        <div className="ev-before">
          {children}
          <p>{side.hint}</p>
          <Line line={side.answer} meaning={meaning} />
        </div>
      )}
    </>
  );
}
