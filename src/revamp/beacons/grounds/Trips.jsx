import { prize } from './cabinet.js';
import { customs } from './customs.js';
import { useMemo, useState } from 'react';
import { athletes, sideCount, styles } from '../athletes.js';
import { courses } from '../match.js';
import { openCourt } from '../arena.js';
import { lanes, siteAt, camps } from '../court.js';
import { SightLine, routePreview } from './Paths.jsx';
import { approaches } from '../circuit/tactics.js';
import { stage } from '../circuit/rules.js';

import { ground, pitchOf, isPlayable } from './maps.js';
import {
  fixture,
  clubs,
  cups,
  slate,
  totals,
  tourAt,
  trials,
  nextStop,
  reply,
  awayGame,
} from './away.js';
import { footing } from './feet.js';
import { routeCall } from './phrases.js';
import { fixtures, scoutingTape } from './league.js';
import { club } from '../scoreboard.js';
import './trips.css';

function Preview({ cfg }) {
  const [goal, setGoal] = useState(lanes[1].cell);
  const map = ground(cfg.course);
  const to = isPlayable(map, goal) ? goal : lanes[1].cell;
  const { start, g, path, done } = useMemo(() => routePreview(openCourt(cfg), to), [cfg, to]);
  return (
    <>
      <SightLine
        start={start}
        path={path}
        onTap={(cell) => setGoal(lanes[siteAt(cell)]?.cell ?? cell)}
      />
      <div className="ba-line">
        {lanes.map((l) => (
          <button key={l.name} aria-pressed={to === l.cell} onClick={() => setGoal(l.cell)}>
            {l.name}
          </button>
        ))}
        <select
          aria-label="Try a supply stop"
          value={camps.some((c) => c.cell === to) ? to : ''}
          onChange={(e) => setGoal(Number(e.target.value))}
        >
          <option disabled value="">
            Supplies
          </option>
          {camps.map((c) => (
            <option key={c.name} value={c.cell}>
              {c.name}
            </option>
          ))}
        </select>
      </div>
      <small role="status">
        {done ? 'Reached in ' + g.tick + ' beats.' : 'Still running after 30 beats.'}{' '}
        {g.people[0].pads} quick mats · {g.people[0].sunk} beats lost. Pick a lane or tap anywhere
        open to rehearse your first order.
      </small>
    </>
  );
}
export function AwayDesk({ league, opening, play, change }) {
  const book = league.passport;
  const [id, choose] = useState(opening ?? nextStop(book));
  const cup = tourAt(id),
    m = ground(id),
    home = m.garden;
  const cfg = useMemo(() => fixture(league, id), [league, id]);
  const n = sideCount(cfg.format);
  const standings = totals(book, cup);
  const row = book[id];
  const memory = reply(book, id);
  const lead = athletes[cfg.picks[n]];
  const rival = clubs[home];
  const [title, challenge] = trials[home];
  const collected = cups.filter((_, i) => totals(book, i).won).length;
  const stop = nextStop(book);
  const [practice, setPractice] = useState(false);
  const save = (patch) => change({ ...league, draft: { ...league.draft, ...patch } });
  return (
    <>
      <div className="ba-line">
        <h3>Away fixtures · {Object.keys(book).length}/100</h3>
        <strong>
          {collected} cups · {Object.values(book).filter((r) => r.stamp).length} stamps
        </strong>
        <button onClick={() => choose(stop)}>Find next fixture</button>
      </div>
      <div className="ba-columns">
        <section>
          <div className="ba-prizes" aria-label="Trophy cabinet">
            {cups.map((name, i) => {
              const won = totals(book, i).won;
              return (
                <button
                  key={name}
                  title={name}
                  aria-label={name + (won ? ' · Won' : ' · Open invitation')}
                  aria-pressed={cup === i}
                  onClick={() => {
                    const list = slate(i);
                    choose(list.find((course) => !book[course]) ?? list[0]);
                  }}
                >
                  <canvas
                    width="32"
                    height="40"
                    aria-hidden="true"
                    ref={(el) => {
                      if (el) el.getContext('2d').drawImage(prize(i, won), 0, 0);
                    }}
                  />
                </button>
              );
            })}
          </div>
          <label>
            Invitation
            <select
              value={cup}
              onChange={(e) => {
                const list = slate(Number(e.target.value));
                choose(list.find((course) => !book[course]) ?? list[0]);
              }}
            >
              {cups.map((c, i) => (
                <option value={i} key={i}>
                  {i + 1} · {c} {totals(book, i).won ? '· Won' : ''}
                </option>
              ))}
            </select>
          </label>
          <div className="ba-tour" aria-label="Choose a round">
            {slate(cup).map((course, i) => (
              <button
                key={course}
                aria-label={'Round ' + (i + 1) + ' · ' + courses[course].name}
                aria-pressed={course === id}
                onClick={() => choose(course)}
              >
                <b>{i + 1}</b>
                <small>{book[course] ? ['L', 'D', '', 'W'][book[course].points] : '·'}</small>
                {book[course]?.stamp && <i aria-label="Stamp" />}
              </button>
            ))}
          </div>
          <div className="ba-line">
            <b>
              {standings.won ? 'Cup won' : standings.games + '/10 played'} · {standings.points} pts
            </b>
            <span>{standings.stamps}/10 stamps</span>
          </div>
          <strong>
            {courses[id].name} · {m.title}
          </strong>
          <p>
            {m.crossing} · {m.advice}
          </p>
          <Preview cfg={cfg} />
          <p>{footing}</p>
        </section>
        <section>
          <div className="ba-story">
            <small>
              Round {m.cut + 1} of 10 · {n} vs {n} · {styles[cfg.difficulty]}
            </small>
            <h3>Gold vs {rival[0]}</h3>
            <p>
              <b>{title} stamp</b> · {challenge}
            </p>
            <p>
              <b>{customs[home][0]}</b> · {customs[home][1]} Both sides can do this once per runner
              every 30 beats.
            </p>
            {row && (
              <p>
                Last match {row.gold} to {row.blue} · {row.wins} won, {row.draws} drawn in{' '}
                {row.games}. {row.stamp ? 'Stamp earned.' : ''}
              </p>
            )}
            <div className="ba-line">
              <button className="ba-main" onClick={() => play(id)}>
                {row ? 'Replay away fixture' : 'Start away fixture'}
              </button>
              <label>
                <input
                  type="checkbox"
                  checked={cfg.calm}
                  onChange={(e) => save({ calm: e.target.checked })}
                />{' '}
                Calm turns
              </label>
            </div>
            <small>
              Captained by {athletes[cfg.picks[0]].name}. Your team and bans come from Teams. A solo
              race brings two teammates for this visit.
            </small>
            <label>
              Rival level
              <select
                value={cfg.difficulty}
                onChange={(e) => save({ difficulty: Number(e.target.value) })}
              >
                {styles.map((label, i) => (
                  <option value={i} key={i}>
                    {label}
                  </option>
                ))}
              </select>
            </label>
          </div>
          <h3>
            {lead.name} · {approaches[cfg.rival][0]}
          </h3>
          {memory ? (
            <p>
              <b>
                They remember {memory.habit} at {courses[memory.id].name}.
              </b>{' '}
              {memory.note}
            </p>
          ) : (
            <p>{rival[3]}</p>
          )}
          <p>{rival[2]}</p>
          <details
            className="ba-box"
            open={practice}
            onToggle={(e) => setPractice(e.currentTarget.open)}
          >
            <summary>Scout their runners</summary>
            {cfg.picks.slice(n).map((k) => (
              <p key={k}>
                <b>
                  {athletes[k].name} · {athletes[k].title}
                </b>
                <br />
                {athletes[k].history}
              </p>
            ))}
          </details>
          <p>
            Play all ten fixtures and reach 18 points to win this cup. Each pitch keeps your best
            result. Win for three points or draw for one. Each home club also offers a stamp for a
            personal challenge, even in a loss.
          </p>
          <small>Away games leave your ranked rating alone. Start any round, in any order.</small>
        </section>
      </div>
    </>
  );
}
export function AwayResult({ league, g, desk }) {
  const id = g.config.course,
    m = ground(id),
    cup = tourAt(id),
    book = league.passport;
  const totalsNow = totals(book, cup),
    trial = trials[m.garden],
    p = g.people[0];
  const row = book[id],
    next = nextStop(book, id);
  return (
    <div className="ba-story">
      <div className="ba-line">
        <strong>
          {cups[cup]} · {totalsNow.won ? 'Cup won' : totalsNow.games + '/10 played'} ·{' '}
          {totalsNow.points} pts
        </strong>
        <button className="ba-main" onClick={() => desk(next)}>
          Visit {courses[next].name}
        </button>
      </div>
      <p>
        {trial[0]} ·{' '}
        {trial[2](p) ? 'Stamp earned.' : row?.stamp ? 'Stamp already in your book.' : trial[1]}{' '}
        {trial[3](p).join(' · ')}
      </p>
      <small>
        {clubs[m.garden][0]} remember {reply(book, id)?.habit}. {reply(book, id)?.note}
      </small>
    </div>
  );
}
export function Scout({ year, log, watch }) {
  const rows = log.flatMap((row, w) => fixtures(row, w));
  if (!rows.length) return null;
  return (
    <details className="ba-box">
      <summary>Scout the other clubs · {rows.length} matches</summary>
      <p>
        Watch the matches that decided the table. These local teams have their own runners and
        coaches. A replay leaves all scores unchanged.
      </p>
      {rows.map((row, i) => (
        <div className="ba-line ba-fixture" key={i}>
          <span>
            <b>
              {club(year, row.a)} · {club(year, row.b)}
            </b>
            <small>
              Week {row.w + 1} · {row.score.join(' / ')}
            </small>
          </span>
          <button onClick={() => watch(scoutingTape(year, row))}>Scout match {i + 1}</button>
        </div>
      ))}
    </details>
  );
}
export function TourProgress({ g, p }) {
  if (!awayGame(g.config)) return null;
  const home = ground(g.config.course).garden,
    trial = trials[home];
  return (
    <details className="ba-box">
      <summary>
        {trial[0]} · {trial[2](p) ? 'Stamp ready' : trial[3](p).join(' · ')}
      </summary>
      <p>{trial[1]} Finish the game to keep your stamp.</p>
      <p>
        {customs[home][0]} · {customs[home][1]}{' '}
        {p.customAt === stage(g) ? 'Earned this period.' : 'Ready.'}
      </p>
      <p>
        {g.config.opponent} · {ground(g.config.course).advice}
      </p>
    </details>
  );
}
export function Conditions({ g, p }) {
  const m = pitchOf(g);
  if (!m) return null;
  const call = routeCall(g);
  return (
    <>
      <small>
        {m.title} · {m.crossing}
        {p.recover ? ' · Sprint to skip recovery' : p.sprint ? ' · Sprint ' + p.sprint : ''}
        {call && p.parcel === stage(g) && p.delivered !== stage(g)
          ? ' · Finish at ' + lanes[call.lane].name
          : ''}
      </small>
      <TourProgress g={g} p={p} />
    </>
  );
}
