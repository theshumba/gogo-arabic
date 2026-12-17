import { useState } from 'react';
import { Line } from '../../thread/Reading.jsx';
import { headings } from './visitors.js';
import { plan } from './tours.js';
import { walk } from './catalogue.js';

export function Invitations({ hall, act }) {
  const {
    site,
    count,
    room: { tickets },
  } = hall;
  if (count !== 5 && !tickets.length)
    return <small>Fill all five cases for the first school visit.</small>;
  return (
    <div className="mu-invite">
      <h3>School visits · {tickets.length}/2</h3>
      {[0, 1].map((i) => {
        const guest = plan(site, i);
        return (
          <div key={i}>
            <button disabled={count < 5} onClick={() => act({ type: 'invite', id: i })}>
              {tickets.includes(i) ? 'Again' : 'Invite'} · {guest.name}
            </button>
            {tickets.includes(i) && <p>{guest.thanks}</p>}
          </div>
        );
      })}
      <small>Each class rearranges copies. Your own display stays as you left it.</small>
    </div>
  );
}
export function ShelfOrder({ hall, act, kind }) {
  return (
    <div className="mu-order">
      <small>Move {headings[kind].toLowerCase()} to case</small>
      <div className="mu-digits">
        {hall.cases.map((old, slot) => (
          <button
            key={slot}
            disabled={kind === old}
            aria-label={'Swap with case ' + (slot + 1)}
            onClick={() => act({ type: 'swap', kind, slot })}
          >
            {slot + 1}
          </button>
        ))}
      </div>
    </div>
  );
}
export function SchoolDay({ hall, act }) {
  const { guest, room, site, cases } = hall;
  const [gloss, reveal] = useState(false),
    [hint, tell] = useState(false);
  const correction = walk(site, room.visit, cases);
  return (
    <>
      <h3>{guest.name}</h3>
      <div className="mu-copy">
        <Line ar={guest.ar} />
      </div>
      {gloss && <p>{guest.en}</p>}
      <div className="mu-inline">
        <button aria-pressed={gloss} onClick={() => reveal(!gloss)}>
          {gloss ? 'Hide meaning' : 'Show meaning'}
        </button>
        <button disabled={!correction} aria-pressed={hint} onClick={() => tell(!hint)}>
          {hint ? 'Fold hint' : 'One clue'}
        </button>
      </div>
      {hint && correction && (
        <p role="status">
          {'Select case ' +
            (correction.from + 1) +
            ' and swap it with case ' +
            (correction.to + 1) +
            '.'}
        </p>
      )}
      {correction ? (
        <p>Pick a case in the picture or list. Swap its place to follow the visitor’s route.</p>
      ) : (
        <p role="status">The route is ready for the class.</p>
      )}
      <ShelfOrder
        hall={hall}
        kind={room.focus}
        act={(k) => {
          tell(false);
          act(k);
        }}
      />
      <div className="mu-inline">
        <button
          className="fg-gold"
          disabled={!!correction}
          onClick={() => act({ type: 'welcome', id: room.visit })}
        >
          Welcome the class
        </button>
        <button onClick={() => act({ type: 'pause' })}>Restore my display</button>
      </div>
      <small>Changing rooms keeps the visit. Restoring your display ends this arrangement.</small>
    </>
  );
}
