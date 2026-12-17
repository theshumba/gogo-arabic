import { useEffect, useRef, useState } from 'react';
import { WORDS } from '../../data/opening/learning.js';
import { neighbours } from '../town/town.js';
import { useSettings } from '../shell/settings.js';
import { RoomImage, useControls, Word } from './MachineRoom.jsx';
import { renderRace } from './raceArt.js';
import {
  readCup,
  clubs,
  wards,
  circuits,
  join,
  resign,
  startRace,
  firstHeat,
  selectWard,
  steer,
  raceMove,
  target,
  question,
  stationed,
  weather,
  course,
  limit,
} from './contests.js';

export function ClubCup({ office, save }) {
  const cup = readCup(office.cup);
  const change = (c) => save({ ...office, cup: c });
  if (cup.member == null)
    return (
      <>
        <h3>Choose a club</h3>
        <p>
          Sail the harbours, glide through sky lanes and run between outposts. Race a local computer
          rival for the right to fly your club colours at each of 18 sites.
        </p>
        <p>
          Club races are optional. You can leave at any time. Your repairs and equipment stay with
          you.
        </p>
        <div className="op-clubs">
          {clubs.map((team, i) => (
            <div key={team.name} className="op-blueprint">
              <b>{team.name}</b>
              <p>{team.perk}</p>
              <button onClick={() => change(join(cup, i))}>Join {team.name}</button>
            </div>
          ))}
        </div>
      </>
    );
  const ward = wards[cup.index],
    event = circuits[ward.kind];
  const owner = cup.owners[cup.index],
    race = firstHeat(cup);
  const pace = cup.pace === 1 ? 1 : 0;
  return (
    <>
      <div className="op-line">
        <h3>
          {clubs[cup.member].name} · {cup.wins} wins in {cup.meets} races
        </h3>
        <button onClick={() => change(resign(cup))}>Leave club</button>
      </div>
      <div className="op-layout">
        <section>
          <RoomImage wear run={race} draw={renderRace} />
          <div className="op-line op-status">
            {clubs.map((team, i) => (
              <span key={team.name}>
                {team.name} · {cup.owners.filter((v) => v === i).length}
              </span>
            ))}
          </div>
        </section>
        <section>
          <div className="op-line">
            {circuits.map((c, i) => (
              <button
                key={i}
                aria-pressed={ward.kind === i}
                onClick={() => change(selectWard(cup, ward.id - ward.kind + i))}
              >
                {c.name}
              </button>
            ))}
          </div>
          <label>
            Route
            <select value={ward.id} onChange={(e) => change(selectWard(cup, +e.target.value))}>
              {wards
                .filter((w) => w.kind === ward.kind)
                .map((w) => (
                  <option value={w.id} key={w.id}>
                    {w.name} · {clubs[cup.owners[w.id]].name}
                  </option>
                ))}
            </select>
          </label>
          <p>
            {owner === cup.member ? 'Defend' : 'Challenge'} {ward.name}. Race{' '}
            {neighbours[ward.rival].name} of {clubs[race.rival].name} to send three Arabic signals.
          </p>
          <small>{event.clue}</small>
          <label>
            Rival pace
            <select value={pace} onChange={(e) => change({ ...cup, pace: +e.target.value })}>
              <option value="0">Steady</option>
              <option value="1">Fast with boosts</option>
            </select>
          </label>
          <p>
            One turn per move. Win to take stewardship. A draw leaves the current club in charge.
          </p>
          <small>
            Best here ·{' '}
            {cup.records[ward.id + '/' + pace]
              ? cup.records[ward.id + '/' + pace] + ' beats'
              : 'No wins yet'}
          </small>
          <button className="op-primary" onClick={() => change(startRace(cup))}>
            Start race
          </button>
          <details>
            <summary>Signal practice</summary>
            {event.words.map((id) => (
              <Word key={id} id={id} />
            ))}
          </details>
        </section>
      </div>
    </>
  );
}

function Signal({ r, play, paused }) {
  const [hint, show] = useState(false);
  const { id, choices } = question(r);
  return (
    <>
      <h3>Send the signal</h3>
      <div className="op-line">
        {hint ? (
          <Word id={id} />
        ) : (
          <bdi className="op-signal" lang="ar" dir="rtl">
            {WORDS[id].ar}
          </bdi>
        )}
        <button onClick={() => show(!hint)}>{hint ? 'Hide hint' : 'Show hint'}</button>
      </div>
      <p>What does this mean? A second try takes one beat.</p>
      {choices.map((word, i) => (
        <button
          className="op-choice"
          key={i}
          disabled={paused}
          onClick={() => play(['tap', 'press', 'guard'][i])}
        >
          {['Z', 'X', 'C'][i]} · {WORDS[word].en}
        </button>
      ))}
    </>
  );
}
export function CupRace({ office, save, close, sound, resumed }) {
  const cup = office.cup,
    r = cup.race;
  const [auto, route] = useState(null),
    [paused, stop] = useState(resumed),
    [leaving, leave] = useState(false);
  const [info, say] = useState('');
  const latest = useRef(null);
  const { reducedMotion } = useSettings();
  const active = !paused && !r.done;
  const here = stationed(r),
    wind = weather(r),
    ward = wards[r.id],
    event = circuits[ward.kind],
    end = wind.remaining === 1;
  const change = (c) => save({ ...office, cup: c });
  function pause(v) {
    stop(v);
    route(null);
    leave(false);
  }
  function play(a, byPath = false) {
    if (!active) return;
    if (!byPath) route(null);
    if (a === 'crew0' && !here) {
      move(target(r));
      return;
    }
    const after = raceMove(cup, a);
    if (after === cup) return;
    const next = after.race;
    say('');
    if (next.done || stationed(next)) route(null);
    if (next.done) sound?.shot('door-open');
    else if (next.correct > r.correct) sound?.shot('word-added');
    else if (next.player.pos !== r.player.pos) sound?.shot(ward.kind === 0 ? 'water' : 'step');
    latest.current.run = next;
    change(after);
  }
  function move(to) {
    if (!active || here) return;
    if (to === r.player.pos) return route(null);
    if (!course(r.id).open.has(to)) {
      route(null);
      say('That way is blocked. Follow the dots to the gold pennant.');
      return;
    }
    say('');
    route(to);
  }
  latest.current = { run: r, play };
  useControls(active, play, pause, () => (leaving ? pause(false) : close()));
  useEffect(() => {
    if (!active || here || auto == null) return;
    if (r.player.pos === auto) {
      route(null);
      return;
    }
    let a = steer(r, auto);
    // Guided travel respects red gates and braces on the gust beat.
    if (ward.kind !== 2 && end) a = 'guard';
    const id = setTimeout(
      () => latest.current.run === r && latest.current.play(a, true),
      reducedMotion ? 30 : 267
    );
    return () => clearTimeout(id);
  }, [r, active, here, auto, ward.kind, end, reducedMotion]);
  if (leaving)
    return (
      <>
        <h3>Leave this race?</h3>
        <p>No club gains ground when you leave an unfinished race.</p>
        <div className="op-line">
          <button onClick={() => pause(false)}>Keep racing</button>
          <button onClick={() => change({ ...cup, race: null })}>End attempt</button>
        </div>
      </>
    );
  return (
    <>
      <div className="op-line">
        <b>You {r.player.score}/3</b>
        <span>
          {clubs[r.rival].name} {r.bot.score}/3
        </span>
        <span>{limit - r.beats} left</span>
        {!r.done && <button onClick={() => pause(active)}>{paused ? 'Resume' : 'Pause'}</button>}
      </div>
      <div className="op-layout">
        <section>
          <RoomImage wear run={r} move={move} draw={renderRace} paused={paused} />
          {!r.done && (
            <div className="op-line op-status">
              <span>
                {ward.kind === 2
                  ? 'Gates ' + (wind.red ? 'closed' : 'open')
                  : (ward.kind === 0 ? 'Current ' : 'Wind ') + wind.dir + ' in ' + wind.remaining}
              </span>
              <b>Facing {r.player.dir}</b>
              <span>{r.player.boost ? 'Boost in ' + r.player.boost : 'Boost ready'}</span>
            </div>
          )}
        </section>
        <section>
          {r.done ? (
            <>
              <h3>{r.done}</h3>
              <p>{r.prompt}</p>
              <small>
                {r.beats} beats · {r.correct} signals · {r.slips} retries
              </small>
              <button className="op-primary" onClick={() => change({ ...cup, race: null })}>
                Route board
              </button>
            </>
          ) : (
            <>
              {here ? (
                <Signal r={r} play={play} paused={paused} />
              ) : (
                <>
                  <h3>{event.ride} to the gold pennant</h3>
                  <p>{event.clue}</p>
                  <button
                    className="op-primary"
                    disabled={paused}
                    onClick={() => (auto != null ? route(null) : move(target(r)))}
                  >
                    {auto == null ? 'Follow the dots' : 'Stop here'}
                  </button>
                  <div className="cis-keys">
                    {['guard', 'up', 'dash', 'left', 'rest', 'right'].map((a, i) => (
                      <button
                        key={a}
                        disabled={paused || (a === 'dash' && !!r.player.boost)}
                        onClick={() => play(a)}
                      >
                        {['Brace', 'Up', 'Boost', 'Left', 'Wait', 'Right'][i]}
                      </button>
                    ))}
                    <span />
                    <button disabled={paused} onClick={() => play('down')}>
                      Down
                    </button>
                  </div>
                  <p>
                    Arrows move · Space boosts forward · C braces · R waits · 1 follows the dots
                  </p>
                  <small>{clubs[r.club].perk}</small>
                </>
              )}
              <p className="op-report" role="status">
                {paused ? 'Paused. Resume when ready.' : info || r.prompt}
              </p>
              <button
                onClick={() => {
                  pause(true);
                  leave(true);
                }}
              >
                Leave race
              </button>
            </>
          )}
        </section>
      </div>
    </>
  );
}
