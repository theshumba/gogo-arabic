import { useState } from 'react';
import { athletes } from '../athletes.js';
import { Head } from '../Lineup.jsx';
import { letters, charters, label, signed } from './letters.js';
import { crossing } from './crossings.js';
import { arrange, callOff, nearest, stationName, tripOrder } from './transit.js';
import { districts } from './coast.js';

function Packet({ choice }) {
  const term = label(choice);
  return (
    <>
      <bdi lang="ar" dir="rtl">
        {term.ar}
      </bdi>
      <small>
        {term.tr} · {term.en}
      </small>
      <p>{choice.order}</p>
    </>
  );
}
export function Postmaster({ s, set, go }) {
  const g = s.active,
    id = g.district,
    line = crossing(id),
    story = letters[id],
    clerk = athletes[story.host];
  const [start, select] = useState(() => nearest(g));
  const parcel = g.trip?.choice >= 0;
  const prior = s.local[id] >= 0 ? s.local[id] : g.delivered;
  function board(choice) {
    set({ ...s, active: arrange(g, start, choice) });
    go('Route');
  }
  return (
    <div className="lc-split">
      <div>
        <h3>
          {line.name} · {districts[id].name}
        </h3>
        <p>
          One beat between the violet pads. The regular path around the bank takes {line.walkSteps}{' '}
          steps. In rough weather a correct signal or active route gear clears the one-beat delay.
        </p>
        {g.trip ? (
          <div className="lc-box">
            <b>
              {athletes[g.crew[g.trip.slot].id].name} · {tripOrder(g, g.crew[g.trip.slot]).label}
            </b>
            {parcel && <Packet choice={story.choices[g.trip.choice]} />}
            <button
              onClick={() => {
                set({ ...s, active: callOff(g) });
                go('Route');
              }}
            >
              Cancel this trip
            </button>
          </div>
        ) : (
          <>
            <b>Board from</b>
            <div className="lc-pair">
              {line.pads.map((n, i) => (
                <button key={n} aria-pressed={i === start} onClick={() => select(i)}>
                  {stationName(line, i)} stop{nearest(g) === i ? ' · nearest' : ''}
                </button>
              ))}
            </div>
            <button onClick={() => board(-1)}>Ride without a delivery</button>
          </>
        )}
        <p>
          In turns use Follow route to reach the stop and ride. A live crew can steer for you. If
          you take over, Guide one beat puts you back on the route.
        </p>
        <button className="relay-primary" onClick={() => go('Route')}>
          Back to route
        </button>
      </div>
      <div>
        <div className="lc-line">
          <Head id={story.host} />
          <div>
            <b>{story.title}</b>
            <small>
              {clerk.name} · {clerk.job}
            </small>
          </div>
        </div>
        {prior != null ? (
          <p className="lc-box">{story.choices[prior].after}</p>
        ) : g.bracket ? (
          <p>Local dispatches wait until after the cup.</p>
        ) : g.shortcuts ? (
          <p>A closed lane means no new parcels on this run.</p>
        ) : (
          <>
            <p>{story.intro}</p>
            {!g.trip && (
              <p>
                Choose one delivery. Your decision stays with the district after the result is
                signed.
              </p>
            )}
            {!g.trip &&
              story.choices.map((c, i) => (
                <div className="lc-box" key={i}>
                  <Packet choice={c} />
                  <button className="relay-primary" onClick={() => board(i)}>
                    Deliver to post {c.post + 1}
                  </button>
                  <small>
                    {i ? 'A board and one travel pass.' : 'One favour and two weeks of truce.'}
                  </small>
                </div>
              ))}
          </>
        )}
        <small>
          Finish the three districts along this stretch to earn the{' '}
          {charters[districts[id].column][0]} charter.
        </small>
      </div>
    </div>
  );
}

export function Steward({ s, d }) {
  const line = crossing(d.id),
    story = letters[d.id],
    last = s.local[d.id];
  return (
    <div className="lc-box">
      <b>
        {line.name} · {story.title}
      </b>
      {last >= 0 ? (
        <p>{story.choices[last].after}</p>
      ) : (
        <p>
          Start a run and visit the {line.name.toLowerCase()} desk to take a parcel for{' '}
          {athletes[story.host].name}. Choose who gets it.
        </p>
      )}
      <small>
        {charters[d.column][0]} ·{' '}
        {signed(s.local, d.column)
          ? charters[d.column][2]
          : 'Link three district deliveries to earn a charter.'}
      </small>
    </div>
  );
}
export function Charters({ s, visit }) {
  return (
    <>
      <h3>District deliveries · {s.local.filter((i) => i >= 0).length}/18</h3>
      <p>
        Take a parcel at the violet crossing in each district. Finish all three deliveries on a
        route to keep its benefit in later seasons.
      </p>
      {charters.map(([title, intro, gift], j) => {
        const complete = signed(s.local, j);
        return (
          <details key={j} className="lc-box">
            <summary>
              {title} ·{' '}
              {complete
                ? 'Signed'
                : [j, j + 6, j + 12].filter((i) => s.local[i] >= 0).length + '/3'}
            </summary>
            {complete && <p>{intro}</p>}
            <p>{gift}</p>
            {[j, j + 6, j + 12].map((i) => (
              <div key={i}>
                <button className="lc-answer" onClick={() => visit(i)}>
                  {districts[i].name} · {letters[i].title}
                </button>
                {s.local[i] >= 0 && <p>{letters[i].choices[s.local[i]].after}</p>}
              </div>
            ))}
          </details>
        );
      })}
    </>
  );
}
