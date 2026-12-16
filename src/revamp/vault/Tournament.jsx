import { useMemo, useState } from 'react';
import { circuits, captains, styles, rank, entry, standing, runRival } from './championships.js';
import { commissions } from './commissions.js';
import { WorksView, Label } from './ControlFloor.jsx';
import { startJob } from './service.js';
import { benefits } from './dockets.js';
import { routes } from './works.js';
import { rules, law, system } from './fieldRules.js';

function Table({ season, id, scores, points, tally, watch }) {
  const names = captains(id, season);
  return (
    <div className="hw-table">
      <div>
        <span>Captain</span>
        {scores && (
          <>
            <span>Time</span>
            <span>Won</span>
          </>
        )}
        <span>Total</span>
      </div>
      {names.map((name, i) => (
        <div key={i} className={i ? '' : 'hw-player'}>
          <span>
            {rank(tally, i)} · {name}
            {watch && i > 0 && (
              <button aria-label={'Watch ' + name} onClick={() => watch(i - 1)}>
                Watch
              </button>
            )}
          </span>
          {scores && (
            <>
              <span>{scores[i]}</span>
              <span>+{points[i]}</span>
            </>
          )}
          <b>{tally[i]}</b>
        </div>
      ))}
    </div>
  );
}
export function Result({ d, c, watch }) {
  const { id, season, round } = c.cupRun;
  const s = standing(d, id),
    last = s.last;
  if (!last || last.season !== season || last.round !== round) return null;
  const place = rank(last.tally);
  return (
    <article className="op-blueprint">
      <h3>
        {circuits[id]} · {round + 1}/3
      </h3>
      <p>
        {round === 2
          ? place === 1
            ? 'Champion · Title earned.'
            : 'Final place · ' + place
          : 'Place so far · ' + place}
      </p>
      <Table {...last} id={id} watch={watch} />
      <small>Time includes three beats for each spill. Tied crews earn equal points.</small>
    </article>
  );
}
export default function Tournament({ s, begin, edit, id, select, Recall, Common, Instructions }) {
  const { config: c, headworks: d } = s;
  const [lane, choose] = useState(0),
    [peek, watch] = useState(null);
  const team = standing(d, id);
  const { season, round, titles, points, last } = team;
  const plan = useMemo(() => entry(d, id, lane, c), [c, d, id, lane]);
  const sketch = useMemo(() => startJob(plan, benefits(d, plan)), [d, plan]);
  const rivals = captains(id, season);
  const tour = useMemo(
    () => (peek == null ? null : runRival(plan, sketch.rebuilt, peek)),
    [peek, plan, sketch]
  );
  if (tour) return <Recall log={tour} finish={() => watch(null)} />;
  return (
    <div className="op-layout">
      <section>
        <h3>Championships · {Object.values(d.leagues).reduce((n, v) => n + v.titles, 0)} titles</h3>
        <label>
          Choose a circuit
          <select value={id} onChange={(e) => select(+e.target.value)}>
            {circuits.map((name, i) => (
              <option value={i} key={name}>
                {name} · {standing(d, i).round}/3
              </option>
            ))}
          </select>
        </label>
        <div className="op-line">
          <b>
            Season {season + 1} · {titles} titles
          </b>
          <Label id={system(sketch).word} />
        </div>
        <p>
          Choose one route for all four captains in each heat. Use crews of 10, 20 and 40 on the way
          to the title. The routes change next season.
        </p>
        <Table {...{ id, season, tally: points }} watch={watch} />
        <details>
          <summary>Meet the local rivals</summary>
          {styles.map((style, i) => (
            <p key={i}>
              <b>{rivals[i + 1]}</b> · {style}
            </p>
          ))}
          <p>
            These are simulated crews with your equipment, crew skills and role. Watch any captain
            on the chosen route before you start. Try a different tactic to save a beat.
          </p>
        </details>
        <p>
          Each move costs one beat. A spill adds three. The fastest time earns six points, followed
          by four, two and one. Ties share the higher award.
        </p>
        <small>
          Free entry. The season runs on this device. Play at your own pace and retry any unfinished
          heat.
        </small>
        {last && (
          <details>
            <summary>
              Last heat · season {last.season + 1} · {last.round + 1}/3
            </summary>
            <Table {...last} id={id} />
          </details>
        )}
      </section>
      <section>
        <h3>
          Heat {round + 1} · {plan.size} people
        </h3>
        {[0, 1].map((side) => {
          const alt = entry(d, id, side, c);
          return (
            <button
              key={side}
              className="op-choice"
              aria-pressed={lane === side}
              onClick={() => choose(side)}
            >
              {commissions[alt.machine].name}
              <small>
                {routes[alt.course].name} · {rules[law({ config: alt })][0]}
              </small>
            </button>
          );
        })}
        <WorksView r={sketch} />
        <Instructions r={sketch} />
        <Common c={c} edit={edit} />
        <button className="op-primary" onClick={() => begin(plan)}>
          Start heat {round + 1}
        </button>
      </section>
    </div>
  );
}
