import { SashResult } from './pennant/Sash.jsx';
import { tagged } from './pennant/season.js';
import Chase from './grounds/Chase.jsx';
import { AwayResult, Scout } from './grounds/Trips.jsx';
import { awayGame } from './grounds/away.js';
import Practice from './circuit/Practice.jsx';
import { Analysis } from './circuit/Almanac.jsx';
import { Broadcast, FixtureList, Track } from './circuit/Broadcast.jsx';
import { RunnerLog } from './circuit/FieldOffice.jsx';
import { useMemo, useState, useEffect } from 'react';
import { replay, seasons } from './arena.js';
import { athletes, teamColours, modes } from './athletes.js';
import { gameLength, frameLength } from './court.js';
import { badges, club, commend, rankOf, seasonGames, standing, standings } from './scoreboard.js';
import { ScoreView, TeamStats } from './Pitch.jsx';
import { courses } from './match.js';
const outcome = (entry) =>
  entry.result.winner == null ? 'Level finish' : teamColours[entry.result.winner] + ' win';
export function Table({ league: l, watch }) {
  const rows = standings(l);
  const top = Object.keys(l.kudos).sort((a, b) => l.kudos[b] - l.kudos[a]);
  return (
    <div className="ba-columns">
      <section>
        <h3>
          {seasons[l.year % 4]} · Season {l.year + 1}
        </h3>
        <p>
          {standing(l.ranking)} · {l.ranking} rating · Place {rankOf(l)} of 7
        </p>
        {rows.map((row) => (
          <div
            className={'ba-line ba-position' + (row.id === null ? ' ba-you' : '')}
            key={row.id ?? 'me'}
          >
            <b>
              {rows.findIndex((r) => r.points === row.points) + 1} ·{' '}
              {row.id === null ? 'You' : club(l.year, row.id)}
            </b>
            <span>{row.points} pts</span>
          </div>
        ))}
        <p>
          Ranked fixture {l.week + 1} of {seasonGames}. Three points for a win, one for a draw.
          Every opponent is a local bot.
        </p>
        <small>
          Ratings rise by 25 for a win and four for a draw. A defeat costs 12. Standings reset each
          season. Your rating stays.
        </small>
      </section>
      <section>
        <h3>Your record</h3>
        <p>
          {l.won} wins in {l.played} matches, including practice.
        </p>
        <p>
          {l.table.length
            ? 'This season · ' +
              l.table
                .map((r) => (r.points === 0 ? 'Loss' : r.points === 1 ? 'Draw' : 'Win'))
                .join(' · ')
            : 'Choose Ranked to begin a season.'}
        </p>
        {l.draft.ranked && <Chase league={l} />}
        <Scout year={l.year} log={l.table} watch={watch} />
        <FixtureList year={l.year} log={l.table} />
        {l.previous.map((entry) => (
          <details className="ba-box" key={entry.year}>
            <summary>
              Season {entry.year + 1} · Place {entry.place} · {entry.rating} rating
            </summary>
            {entry.log?.length ? (
              <>
                <Scout year={entry.year} log={entry.log} watch={watch} />
                <FixtureList year={entry.year} log={entry.log} />
              </>
            ) : (
              <p>Only the final ranking was recorded for this season.</p>
            )}
          </details>
        ))}
        <h3>Commendations</h3>
        {!top.length ? (
          <p>Thank a runner at the end of a match.</p>
        ) : (
          top.map((id) => (
            <div className="ba-line" key={id}>
              {athletes[id]?.name}
              <span>{l.kudos[id]}</span>
            </div>
          ))
        )}
        <p>Private to this save. No chat or contact with other people.</p>
      </section>
    </div>
  );
}

export function Review({ entry: e, back, saveMark, scout = false }) {
  const frames = useMemo(
      () => replay({ config: e.config, orders: e.orders }),
      [e.config, e.orders]
    ),
    [at, set] = useState(0),
    [playing, play] = useState(false),
    [aim, select] = useState(0),
    [speed, change] = useState(1),
    [track, toggle] = useState(false);
  function jump(beat, follow) {
    play(false);
    set(beat);
    if (follow >= 0) select(follow);
  }
  const g = frames[at];
  useEffect(() => {
    if (!playing) return;
    const handle = setInterval(
      () => set((old) => Math.min(gameLength, old + 1)),
      frameLength / speed
    );
    return () => clearInterval(handle);
  }, [playing, speed]);
  useEffect(() => {
    if (at === gameLength) play(false);
  }, [at]);
  return (
    <>
      <div className="ba-line">
        <strong>Replay · {courses[e.config.course].name}</strong>
        {scout && <small>Club scouting · Notes last until you leave this replay.</small>}
        <button onClick={back}>{scout ? 'Back to standings' : 'Back to replays'}</button>
      </div>
      <div className="ba-field">
        <div>
          <ScoreView
            game={g}
            aim={aim}
            select={select}
            playing={playing}
            speed={speed}
            trace={track ? <Track frames={frames} aim={aim} at={at} /> : null}
          />
          <input
            type="range"
            className="ba-scrub"
            min="0"
            max={gameLength}
            value={at}
            aria-label="Replay beat"
            onChange={(ev) => {
              play(false);
              set(Number(ev.target.value));
            }}
          />
          <div className="ba-line">
            <button
              onClick={() => {
                if (at === gameLength) set(0);
                play(!playing);
              }}
            >
              {playing ? 'Pause replay' : 'Play replay'}
            </button>
            <button onClick={() => change(speed === 4 ? 0.25 : speed * 2)}>Speed ×{speed}</button>
            <button
              onClick={() => {
                play(false);
                set((old) => Math.min(gameLength, old + 1));
              }}
            >
              Next beat
            </button>
          </div>
          <p>{g.feed[0]?.note || 'Drag the slider to any point in the match.'}</p>
          <Broadcast
            frames={frames}
            entry={e}
            at={at}
            aim={aim}
            jump={jump}
            track={track}
            toggle={toggle}
            saveMark={(...values) => {
              play(false);
              saveMark(...values);
            }}
          />
        </div>
        <div>
          <h3>
            {outcome(e)} · {e.score.join(' / ')}
          </h3>
          <TeamStats game={g} aim={aim} select={select} />
          <RunnerLog g={g} p={g.people[aim]} />
          {g.meet && <Practice g={frames.at(-1)} seat={aim} key={aim} />}
        </div>
      </div>
    </>
  );
}
export function Replays({ league, watch, change }) {
  return (
    <>
      <h3>Last five matches</h3>
      <p>Choose a replay, then select a runner to follow. Replays never affect your record.</p>
      {league.saved && (
        <div className="ba-line ba-position">
          <strong>
            Kept · {courses[league.saved.config.course].name} · {league.saved.score.join(' / ')}
          </strong>
          <button onClick={() => watch(-1)}>Play kept match</button>
        </div>
      )}
      <p>Keep one match beyond the last five. Keeping another replaces it.</p>
      {!league.results.length && <p>Play a match or watch a practice game to start the archive.</p>}
      {league.results.map((e, i) => (
        <div key={i} className="ba-line ba-position">
          <span>
            <strong>
              {courses[e.config.course].name} · {outcome(e)}
            </strong>
            <small>
              {modes.find(([key]) => key === e.config.format)[1]} · {e.score.join(' / ')} ·{' '}
              {tagged(e.config)
                ? 'Sash'
                : awayGame(e.config)
                  ? 'Away'
                  : e.config.ranked
                    ? 'Ranked'
                    : e.config.watching
                      ? 'Watched'
                      : 'Practice'}
            </small>
          </span>
          <div className="ba-line">
            <button onClick={() => change({ ...league, saved: e })}>Keep match {i + 1}</button>
            <button onClick={() => watch(i)}>Replay {i + 1}</button>
          </div>
        </div>
      ))}
    </>
  );
}
export function EndCard({ g, league, change, watch, again, back, desk, sash, table }) {
  const [seat, pick] = useState(1),
    [id, set] = useState(0);
  const r = league.results[0];
  return (
    <>
      <h3>
        {outcome(r)} · {r.score.join(' / ')}
      </h3>
      <p>
        {g.config.watching
          ? 'Spectator match'
          : g.config.format === 'open'
            ? 'You placed ' + g.result.place + ' of 6.'
            : g.result.winner === 0
              ? 'Your team held the lead at the whistle.'
              : g.result.winners.includes(0)
                ? 'Both teams finished level.'
                : 'The blue team held the lead at the whistle.'}{' '}
        {g.config.ranked ? 'Rating ' + league.ranking + ' · ' + standing(league.ranking) : ''}
      </p>
      {g.config.ranked && <Chase league={league} wrap watch={table} />}
      {tagged(g.config) && <SashResult league={league} config={g.config} jump={sash} />}
      <div className="ba-line">
        {awayGame(g.config) && <AwayResult league={league} g={g} desk={desk} />}
        {!tagged(g.config) && (
          <button className="ba-main" onClick={again}>
            {awayGame(g.config) ? 'Rematch' : g.config.ranked ? 'Next fixture' : 'Play another'}
          </button>
        )}
        <button onClick={() => watch(0)}>Watch replay</button>
        <button onClick={back}>Return to teams</button>
      </div>
      <div className="ba-field">
        <section>
          <ScoreView game={g} aim={seat} select={pick} playing={false} />
          <RunnerLog g={g} p={g.people[seat]} />
          <p>Choose a runner to thank. This stays on this device.</p>
          {r.commend ? (
            <p role="status">
              {athletes[r.commend.id].name} · {badges[r.commend.label]}
            </p>
          ) : (
            <div className="ba-line">
              <select aria-label="Praise" value={id} onChange={(e) => set(Number(e.target.value))}>
                {badges.map((name, i) => (
                  <option value={i} key={i}>
                    {name}
                  </option>
                ))}
              </select>
              <button disabled={seat === 0} onClick={() => change(commend(league, seat, id))}>
                Thank {athletes[g.people[seat].id].name}
              </button>
            </div>
          )}
        </section>
        <section>
          <TeamStats game={g} aim={seat} select={pick} />
          <Analysis g={g} p={g.people[seat]} />
          {g.meet && <Practice g={g} seat={0} />}
        </section>
      </div>
    </>
  );
}
