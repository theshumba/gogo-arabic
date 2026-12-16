import { matchConfig, standings, club, rankOf, standing } from '../scoreboard.js';
import { athletes, sideCount } from '../athletes.js';
import { clubStyle, approaches } from '../circuit/tactics.js';
import { courses } from '../match.js';
import { fixtures } from './league.js';
import { ground } from './maps.js';

export default function Chase({ league, wrap = false, watch }) {
  const next = matchConfig(league);
  if (!next.ranked) return null;
  const rows = standings(league),
    me = rows.find((r) => r.id === null);
  const old = !league.week ? league.previous[0] : null;
  const week = league.week;
  const rival = rows.find((r) => r.id === week);
  const score = rows[0].points;
  const lead = rows.find((r) => r.id !== null);
  const course = ground(next.course);
  const level = league.ranking;
  const tier = [950, 1050, 1150, 1250].find((target) => level < target);
  const winsToNext = tier ? Math.ceil((tier - level) / 25) : 0;
  const form = league.table
    .flatMap((row, n) => fixtures(row, n))
    .filter((m) => m.a === week || m.b === week);
  const last = form.at(-1);
  const defeated =
    last && (last.a === week ? last.score[0] < last.score[1] : last.score[1] < last.score[0]);
  const style = approaches[clubStyle(next)];
  const lastRecord = league.table.at(-1);
  const ahead = me.points - lead.points;
  const tied = score === me.points && ahead === 0;
  const nextCaptain = athletes[next.picks[sideCount(next.format)]];
  const title = old
    ? 'Season ' +
      (old.year + 1) +
      (old.place === 1 ? ' · League winners' : ' · Place ' + old.place + ' of seven')
    : null;
  return (
    <section className="ba-story">
      {old && (
        <div className="ba-line">
          <b>{title}</b>
          <span>Finished on {old.rating}</span>
        </div>
      )}
      <div className="ba-line">
        <b>
          Season {league.year + 1} · {week + 1}/6 · {next.opponent}
        </b>
        <small>
          {rankOf(league)} of 7 · {me.points} pts
        </small>
      </div>
      {league.week > 0 && (
        <p>
          {Array.isArray(lastRecord.score)
            ? 'Last score ' + lastRecord.score.join(' / ') + '. '
            : ''}
          {tied
            ? 'Level with ' + club(league.year, lead.id) + ' at the top.'
            : ahead > 0
              ? ahead + ' points clear of ' + club(league.year, lead.id) + '.'
              : score - me.points + ' points behind ' + club(league.year, rows[0].id) + '.'}{' '}
          {Math.abs(me.points - rival.points) <= 2 && 'The next result could change the order.'}
        </p>
      )}
      <p>
        {tier
          ? winsToNext +
            (winsToNext === 1 ? ' win to ' : ' straight wins to ') +
            standing(tier) +
            ' at ' +
            tier +
            '.'
          : 'You are in the highest division.'}{' '}
        {old?.place === 1 ? 'Can you keep the title?' : ''}
      </p>
      <small>
        {courses[next.course].name} · {course.title} · {course.crossing}
      </small>
      <p>
        <b>{nextCaptain.name}</b> ·{' '}
        {next.format === 'open' ? 'Six runners race independently.' : style[0] + '. ' + style[2]}{' '}
        {course.advice}
      </p>
      {last && (
        <p>
          {next.opponent}{' '}
          {last.score[0] === last.score[1] ? 'drew with' : defeated ? 'lost to' : 'beat'}{' '}
          {club(league.year, last.a === week ? last.b : last.a)} in week {last.w + 1}.
        </p>
      )}
      {wrap && <button onClick={watch}>Scout the table</button>}
    </section>
  );
}
