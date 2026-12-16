import { FieldWord } from './FieldWords.jsx';
import { Still } from './TrailBoard.jsx';
import { maps } from './grounds.js';
import { deliver, letter } from './stewardship.js';
import { selectTrail, startLap, takeAlong, wildlife } from './wildlife.js';

export function Keeper({ s, save, view, open, back, go, sound }) {
  const report = letter(s);
  function follow(route) {
    if (route === 'Garden') return open('Garden');
    if (route === 'Race') save(startLap(s));
    else if (wildlife[route]) save(selectTrail(s, route));
    else {
      if (route === 'Sanctuary') save(takeAlong(s, 'camel'));
      return go(route);
    }
    back();
  }
  return (
    <>
      <div className="fg-row">
        <strong>
          The keeper’s letters · {report.total}/{maps.length}
        </strong>
        <button onClick={back}>Back to trail</button>
      </div>
      <div className="fg-trail-grid">
        <div>
          <Still view={{ ...view, goal: maps[s.site].items.keeper }} />
          <FieldWord id={report.word} />
        </div>
        <div>
          <strong>
            {report.name} · {maps[s.site].name}
          </strong>
          <p className="fg-caption" role="status">
            {report.signed ? report.end : report.ask}
          </p>
          {report.signed ? (
            <>
              <strong>Letter signed</strong>
              <p>The neighbours now tidy this bank after every second outing.</p>
              {report.total === maps.length ? (
                <p>
                  Your letters have travelled to all six shores. A copy of each sits in the museum.
                </p>
              ) : (
                <button
                  onClick={() => {
                    save(
                      selectTrail(s, maps.find((_, i) => !s.reserve.zones[i]?.signed).guests[0])
                    );
                    back();
                  }}
                >
                  Visit next shore
                </button>
              )}
            </>
          ) : (
            <>
              {report.steps.map((r) => (
                <div className="fg-row" key={r.title}>
                  <span>{r.title}</span>
                  <strong>{r.done ? 'Done' : r.value + ' / ' + r.goal}</strong>
                </div>
              ))}
              {report.ready ? (
                <button
                  className="fg-gold"
                  onClick={() => {
                    save(deliver(s));
                    sound?.shot('word-added');
                  }}
                >
                  Hand in letter
                </button>
              ) : (
                <button className="fg-gold" onClick={() => follow(report.next.route)}>
                  {report.next.action}
                </button>
              )}
              <p className="fg-small">
                The keeper recruits help to tidy the bank once you finish this letter.
              </p>
            </>
          )}
        </div>
      </div>
    </>
  );
}
