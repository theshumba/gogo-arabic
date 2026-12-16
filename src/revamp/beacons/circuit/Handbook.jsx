import { useState } from 'react';
import { plays } from './captains.js';
import { formations, clubStyle, approaches, startingPlan, targets } from './tactics.js';
import { athletes, sideCount, teamColours } from '../athletes.js';
import { lanes, siteAt } from '../court.js';
import { secondSeat, eventFor, stage } from './rules.js';
import { WORDS } from '../../../data/opening/learning.js';

export function Signature({ id, player }) {
  const play = plays[id];
  if (!play || player?.slot > 0) return null;
  return (
    <div className="ba-play">
      <b>{play.title}</b> ·{' '}
      {player
        ? player.wonHalf === player.playHalf
          ? 'Earned this half'
          : player.progress + '/' + play.need
        : 'Captain’s play'}
      {player && <progress max={play.need} value={player.progress} aria-label="Captain’s play" />}
      <small>
        {play.hint}. {play.detail} {!player && 'Once per half when leading a side.'}
      </small>
    </div>
  );
}
function Rival({ cfg, save }) {
  const style = clubStyle(cfg);
  const [name, plan, counter] = approaches[style];
  if (cfg.format === 'open' || secondSeat(cfg) === sideCount(cfg.format)) return null;
  return (
    <div className="ba-scout">
      <b>
        {cfg.opponent || 'Blue'} · {name}
      </b>
      <p>
        {plan} {counter}
      </p>
      {!cfg.ranked && (
        <label>
          Rival approach
          <select
            value={Number.isInteger(cfg.rival) && approaches[cfg.rival] ? cfg.rival : -1}
            onChange={(e) => save({ rival: Number(e.target.value) })}
          >
            <option value={-1}>Club choice</option>
            {approaches.map(([text], i) => (
              <option key={text} value={i}>
                {text}
              </option>
            ))}
          </select>
        </label>
      )}
    </div>
  );
}
function Board({ cfg, team, selection, hot, event, readonly = false, save }) {
  const size = sideCount(cfg.format);
  const names = cfg.picks.slice(team * size, team * size + size).map((id) => athletes[id]);
  const { shape, custom, carrier } = selection;
  const laneSlots = targets(shape, hot, custom, undefined, event?.destination).slice(0, size);
  const local = secondSeat(cfg);
  return (
    <>
      {!readonly && (
        <label>
          Formation
          <select value={shape} onChange={(e) => save({ shape: Number(e.target.value) })}>
            {formations.map(([name], i) => (
              <option key={name} value={i}>
                {name}
              </option>
            ))}
          </select>
        </label>
      )}
      <p>{formations[shape][1]}</p>
      <div className="ba-board">
        {lanes.map((l, i) => (
          <div className="ba-file" key={i}>
            <span>
              <b>{l.name}</b>
              <small dir="rtl" lang="ar" className="ba-lang">
                {WORDS[l.word].ar}
              </small>
            </span>
            <div>
              {names.map(
                (runner, slot) =>
                  laneSlots[slot] === i && (
                    <span key={slot} className={'ba-chit ba-side-' + team}>
                      {runner.name.split(' ')[0]}
                      {!slot ? ' · C' : local === team * size + slot ? ' · 2' : ''}
                    </span>
                  )
              )}
            </div>
          </div>
        ))}
      </div>
      {shape === 6 &&
        !readonly &&
        names.map((runner, slot) => (
          <label key={slot}>
            {runner.name}
            <select
              value={custom[slot]}
              onChange={(e) =>
                save({
                  custom: custom.map((value, j) => (slot === j ? Number(e.target.value) : value)),
                })
              }
            >
              {lanes.map((l, i) => (
                <option key={l.cell} value={i}>
                  {l.name}
                </option>
              ))}
            </select>
          </label>
        ))}
      {cfg.rules.events !== 0 && !readonly && (
        <label>
          Field carrier
          <select value={carrier} onChange={(e) => save({ carrier: Number(e.target.value) })}>
            <option value={-1}>Nearest available teammate</option>
            {names.map((a, i) => (
              <option key={a.id} value={i}>
                {a.name}
                {!i || local === team * size + i ? ' · Manual' : ''}
              </option>
            ))}
          </select>
        </label>
      )}
      <small>
        C marks your captain. Choose your own route with the lane buttons. Teammates follow their
        assignments until you call one away. The carrier chases field marks first.
      </small>
    </>
  );
}
export function FormationDesk({ cfg, save }) {
  if (cfg.format === 'open') return null;
  const selection = startingPlan(cfg);
  return (
    <details className="ba-box">
      <summary>
        {cfg.watching ? 'Scouting report' : 'Team plan · ' + formations[selection.shape][0]}
      </summary>
      {!cfg.watching && (
        <Board
          cfg={cfg}
          selection={selection}
          team={0}
          hot={cfg.seed % 3}
          event={eventFor({ config: cfg, tick: 0, season: cfg.season })}
          save={(patch) => {
            const plan = { ...selection, ...patch };
            save({ shape: plan.shape, carrier: plan.carrier, slots: plan.custom });
          }}
        />
      )}
      <Rival cfg={cfg} save={save} />
    </details>
  );
}
function benchNote(g, p) {
  const plan = g.meet.plans[p.team];
  const role =
    plan.delivery === p.slot
      ? 'Carrier'
      : plan.helper === p.slot
        ? 'Relay partner'
        : athletes[p.id].title;
  const lane = siteAt(p.pos);
  const target = lanes.find((l) => l.cell === p.goal);
  const route =
    lane >= 0
      ? 'At ' + lanes[lane].name
      : target
        ? 'Heading to ' + target.name
        : g.meet.winner == null && role === 'Carrier'
          ? 'Following marks'
          : 'Between lanes';
  return role + ' · ' + route + ' · ' + p.stamina + ' stamina';
}
export function Huddle({ g, p, send, back }) {
  const team = p.team;
  const plan = g.meet.plans[team],
    rival = g.meet.plans[1 - team];
  const [selection, edit] = useState({ ...plan });
  const canChange = p.slot === 0 && plan.changes < 3;
  function apply() {
    const command = { shape: selection.shape, carrier: selection.carrier };
    for (const [i, lane] of selection.custom.entries()) command['route' + i] = lane;
    send(command);
    back();
  }
  return (
    <>
      <div className="ba-line">
        <b>{teamColours[team]} · Team huddle</b>
        <button onClick={back}>Back to pitch</button>
      </div>
      <div className="ba-columns">
        <section>
          <h3>Your next move</h3>
          <Board
            cfg={g.config}
            selection={selection}
            team={team}
            hot={g.hot}
            event={eventFor(g)}
            readonly={!canChange}
            save={(patch) => edit({ ...selection, ...patch })}
          />
          {canChange ? (
            <button className="ba-start ba-main" onClick={apply}>
              Call formation · {3 - plan.changes} left
            </button>
          ) : (
            <p>
              {p.slot ? 'Switch to your captain to call a formation.' : 'All three calls used.'}
            </p>
          )}
          <small>
            Each call uses one beat. Formations update when the highlighted lane changes.
          </small>
        </section>
        <section>
          <h3>
            {formations[plan.shape][0]} · Period {stage(g) + 1}
          </h3>
          {g.people
            .filter((q) => q.team === team)
            .map((q) => (
              <div className="ba-position ba-line" key={q.id}>
                <b>{athletes[q.id].name}</b>
                <span>Ring time {q.time}</span>
                <small>{benchNote(g, q)}</small>
              </div>
            ))}
          <div className="ba-scout">
            <b>
              {teamColours[1 - team]} use {formations[rival.shape][0]}
            </b>
            <p>{rival.reason}</p>
            <small>{approaches[rival.shape]?.[2]}</small>
          </div>
        </section>
      </div>
    </>
  );
}
