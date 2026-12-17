import { useState, useEffect, useRef } from 'react';
import { letters, slips, terms, seasonNames, supper } from './letters.js';
import {
  letterAction,
  coachFor,
  hooks,
  lineup,
  nextSlip,
  share,
  setTable,
  segment,
  tally,
} from './season.js';
import { athletes, modes, sideCount, styles } from '../athletes.js';
import { approaches } from '../circuit/tactics.js';
import { paintWharf, viewport } from './wharf.js';
import { loadArt } from '../courtArt.js';
import { useSettings, textTiming } from '../../shell/settings.js';
import { ground } from '../grounds/maps.js';
import { lanes } from '../court.js';
import { courses } from '../match.js';
import './sash.css';

function Quay({ bag, config, shared = null }) {
  const c = useRef(null);
  const still = useSettings().reducedMotion;
  const [missing, hide] = useState(false);
  const prizes = hooks(bag);
  const i = config.pennant,
    stop = segment(i);
  useEffect(() => {
    const g = c.current.getContext('2d');
    let id,
      open = true,
      actors = null;
    const side = sideCount(config.format);
    const frame = {
      stop,
      ...hooks(bag),
      gold: config.picks[0],
      blue: config.picks[side],
      queue: [config.picks.slice(1, side), config.picks.slice(side + 1, side * 2)],
      phase: i % 3,
      places: shared === null ? null : supper.slice(0, shared).map(([position]) => position),
    };
    let n = 0;
    const draw = () => paintWharf(g, actors, frame, n++ % 48);
    draw();
    loadArt()
      .then((img) => {
        if (!open) return;
        actors = img.people;
        draw();
        if (!still)
          id = setInterval(() => {
            if (!document.hidden) draw();
          }, 145);
      })
      .catch(() => {
        if (open) hide(true);
      });
    return () => {
      open = false;
      clearInterval(id);
    };
  }, [config, bag, stop, still, i, shared]);
  return (
    <>
      <canvas
        className="sash-quay"
        width={viewport[0]}
        height={viewport[1]}
        ref={c}
        role="img"
        aria-label={
          (shared === null ? 'The quay in ' : 'The table in ') +
          seasonNames[Math.floor(stop / 2)].toLowerCase() +
          ' · ' +
          prizes.cloth.length +
          ' pennants and ' +
          prizes.won.length +
          ' brass caps.'
        }
      />
      {missing && <small>Team portraits unavailable. You can still play.</small>}
    </>
  );
}

const mode = (c) => modes.find(([v]) => v === c.format)[1];
function Arabic({ text }) {
  const settings = useSettings(),
    { wordMs } = textTiming(settings);
  return (
    <span lang="ar" dir="rtl" className="ba-lang sash-line">
      {text.split(' ').map((part, j) => (
        <span
          key={j}
          style={
            settings.reducedMotion
              ? undefined
              : { animationName: 'sash-wake', animationDelay: j * wordMs + 'ms' }
          }
        >
          {j ? ' ' : ''}
          {part}
        </span>
      ))}
    </span>
  );
}
function request(s) {
  return s.rule === 'gates'
    ? 'How many lanes should close at once?'
    : s.rule === 'lights'
      ? 'What should the lit tower be worth?'
      : s.rule === 'events'
        ? 'Which extra task do they want?'
        : 'How many tokens does each runner start with?';
}
function choices(s) {
  // Preserve the ordering through a return. A wrong choice gets a full
  // explanation before the learner decides the actual match terms.
  return terms[s.rule]
    .map((row, j) => ({ row, j }))
    .sort((a, b) => ((a.j * 31 + s.course * 5) % 13) - ((b.j * 31 + s.course * 5) % 13));
}
function Invoice({ league, config, change, play }) {
  const i = config.pennant,
    s = slips[i],
    q = league.sash[i];
  const signed = q?.guess != null;
  const [translation, translate] = useState(q?.read === false);
  const [review, expand] = useState(false);
  const paper = letters[segment(i)],
    [reply, say] = terms[s.rule][s.target];
  const answer = (n) => change(letterAction(league, i, n));
  const [style, plan, counter] = approaches[config.rival];
  const player = athletes[config.picks[0]];
  const open = s.format === 'open',
    host = athletes[config.picks[sideCount(s.format)]];
  const kept = q?.choice === s.target;
  const tryStart = useRef(null);
  function accept(value) {
    answer(value);
    requestAnimationFrame(() => tryStart.current?.focus({ preventScroll: true }));
  }
  function hint() {
    if (!translation && !signed) answer('help');
    translate(!translation);
  }
  const termsOpen = !signed || review;
  return (
    <section className="sash-paper" aria-label="Letter">
      <div className="sash-paperhead">
        <b>{athletes[paper.speaker].name}</b>
        <span>
          {i + 1} / {slips.length}
        </span>
      </div>
      <Arabic text={s.ar} />
      {translation && <p>{s.en}</p>}
      <button className="sash-text" onClick={hint}>
        {translation ? 'Fold the English' : 'Read in English'}
      </button>
      {signed && (
        <div className="sash-answered">
          <p role="status">
            {q.guess !== s.target
              ? 'They asked for a different rule.'
              : q.read
                ? 'You matched the request on your own.'
                : 'You found the rule.'}
          </p>
          <div className="sash-reply">
            <Arabic text={say} />
            <strong>{reply}</strong>
          </div>
        </div>
      )}
      {termsOpen && (
        <>
          <h3>{signed ? 'Agree on a rule for both sides' : request(s)}</h3>
          <div className="sash-choices">
            {choices(s).map(({ row: [name, ar], j }) => (
              <button
                key={j}
                onClick={() => {
                  accept(j);
                  expand(false);
                }}
                aria-pressed={signed ? q.choice === j : undefined}
              >
                <span className="ba-lang" dir="rtl" lang="ar">
                  {ar}
                </span>
                <span>{name}</span>
              </button>
            ))}
          </div>
        </>
      )}
      {signed ? (
        <div>
          <div className="sash-row">
            <b>{kept ? 'Agreed as requested' : 'Agreed · ' + terms[s.rule][q.choice][0]}</b>
            <button aria-expanded={review} className="sash-text" onClick={() => expand(!review)}>
              {review ? 'Keep these terms' : 'Change terms'}
            </button>
          </div>
          <div className="sash-row">
            <span>
              {player.name} <b>vs</b> {host.name}
            </span>
            <button
              className="sash-text"
              onClick={() => change({ ...league, draft: { ...league.draft, calm: !config.calm } })}
            >
              {config.calm ? 'Calm turns' : 'Live play'}
            </button>
          </div>
          <button ref={tryStart} className="ba-main sash-play" onClick={() => play(i)}>
            {q.last ? 'Play again' : 'Play'} · {mode(config)}
          </button>
          <small>
            {open
              ? 'Six run alone. For the sash only your score against Blue matters.'
              : 'Light towers to score. Beat Blue to take three points.'}{' '}
            {q.last ? 'Only a better score changes the series.' : ''}
          </small>
          <details className="sash-tip">
            <summary>Pitch, runners and difficulty</summary>
            <p>
              {ground(s.course).title} · {courses[s.course].weather}
            </p>
            {!open && (
              <p>
                <strong>{style}</strong> · {plan} {counter}
              </p>
            )}
            {config.response >= 0 && (
              <p>
                {open ? 'Blue aims for ' : 'Two runners will head for '}
                {config.response === 4 ? 'the lit tower' : lanes[config.response].name} at the
                start.
              </p>
            )}
            <p>
              {open ? 'Runners' : 'Gold'} ·{' '}
              {config.picks
                .slice(0, open ? 6 : sideCount(s.format))
                .map((id) => athletes[id].name)
                .join(', ')}
            </p>
            {!open && (
              <p>
                Blue ·{' '}
                {config.picks
                  .slice(sideCount(s.format))
                  .map((id) => athletes[id].name)
                  .join(', ')}
              </p>
            )}
            {host.id !== paper.speaker && (
              <p>{host.name} leads Blue for the writer. Your draft and bans take priority.</p>
            )}
            <label>
              Rival level{' '}
              <select
                value={config.difficulty}
                onChange={(e) =>
                  change({
                    ...league,
                    draft: { ...league.draft, difficulty: Number(e.target.value) },
                  })
                }
              >
                {styles.map((name, j) => (
                  <option key={j} value={j}>
                    {name}
                  </option>
                ))}
              </select>
            </label>
            <small>
              To change the Gold runners choose Teams, then Draft and bans. These races leave the
              ranked table alone.
            </small>
          </details>
        </div>
      ) : (
        <small>Choose what they asked for. You can negotiate after you answer.</small>
      )}
    </section>
  );
}
function scoreline(row) {
  return row ? row.gold + ' to ' + row.blue : '';
}
export function SashResult({ league, config, jump }) {
  const i = config.pennant,
    current = league.sash[i],
    stop = segment(i);
  if (!current?.last) return null;
  const series = tally(league.sash, stop * 3, 3);
  const last = current.last;
  const next = nextSlip(league.sash);
  return (
    <section className="sash-finish" aria-label="The borrowed sash">
      <div className="sash-row">
        <strong>
          {letters[stop].club} · {series.points} / 9
        </strong>
        <span>Gold against Blue · {scoreline(last)}</span>
      </div>
      {series.complete && <p>{letters[stop].closing}</p>}
      <div className="sash-row">
        <button className="ba-main" onClick={() => jump(next)}>
          {next === 24 ? 'Unfold the sash' : 'Next letter'}
        </button>
        <button onClick={() => jump(i)}>Rematch with new terms</button>
      </div>
    </section>
  );
}
function SeasonBook({ bag, go }) {
  const prizes = hooks(bag),
    next = nextSlip(bag);
  return (
    <section className="sash-season">
      <div className="sash-row">
        <h3>Letters and results</h3>
        <button className="ba-main" onClick={() => go(next)}>
          {next === 24 ? 'Unfold the sash' : 'Next letter'}
        </button>
      </div>
      <p>
        Earn three points for a win over Blue and one for a draw. Finishing three races earns the
        cloth. Win five points for its brass cap, ten across two clubs for a season cup. Only the
        best result in each race counts.
      </p>
      {seasonNames.map((name, j) => {
        const season = tally(bag, j * 6, 6);
        return (
          <section key={name} className="sash-quarter">
            <h3>
              {name} · {season.points} / 18 {prizes.cups.includes(j) ? '· Cup won' : ''}
            </h3>
            <div className="sash-pairs">
              {letters.slice(j * 2, j * 2 + 2).map((b) => {
                const score = tally(bag, b.stop * 3, 3);
                return (
                  <div key={b.stop}>
                    <strong>
                      {b.club} · {score.points} / 9{' '}
                      {prizes.won.includes(b.stop)
                        ? '· Brass cap'
                        : score.complete
                          ? '· Pennant'
                          : ''}
                    </strong>
                    <div className="sash-index">
                      {b.slips.map((s) => {
                        const record = bag[s.index];
                        return (
                          <button
                            key={s.index}
                            disabled={s.index > next}
                            onClick={() => go(s.index)}
                          >
                            <strong>{mode(s)}</strong>
                            <small>
                              {scoreline(record?.best) ||
                                (s.index === next ? 'Open letter' : 'Sealed')}
                            </small>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        );
      })}
    </section>
  );
}
function AtTable({ league, change, config, records }) {
  const { shared, helped } = setTable(league.supper, league.sash);
  const { points, read } = tally(league.sash);
  const { won, cups } = hooks(league.sash);
  const step = supper[shared],
    done = !step;
  const [hint, translate] = useState(false);
  const [alert, report] = useState('');
  function send(value) {
    if (value === 'help') {
      translate(!hint);
      change(share(league, value));
      return;
    }
    const next = share(league, value);
    if (next.supper.shared === shared)
      report(
        'That boat needs its bread a little later. Try the next clue in English if you need it.'
      );
    else {
      translate(false);
      report(next.supper.shared === 6 ? '' : 'One more family can sit down.');
    }
    change(next);
  }
  return (
    <div className="sash-panes">
      <section>
        <Quay bag={league.sash} config={config} shared={shared} />
        {!done && (
          <div className="sash-plates" aria-label="Boats from left to right">
            {Array.from({ length: 6 }, (_, i) => {
              const taken = supper.slice(0, shared).some(([x]) => x === i);
              return (
                <button
                  key={i}
                  aria-label={'Boat ' + (i + 1) + (taken ? ' served' : '')}
                  onClick={() => send(i)}
                  disabled={taken}
                >
                  {i + 1}
                </button>
              );
            })}
          </div>
        )}
        {step && (
          <div className="sash-paper">
            <strong>Share the fourth loaf · {shared} / 6</strong>
            <Arabic key={shared} text={step[1]} />
            <p role="status">{alert}</p>
            {hint && <p>{step[2]}</p>}
            <button className="sash-text" onClick={() => send('help')}>
              {hint ? 'Fold the English' : 'Read in English'}
            </button>
          </div>
        )}
      </section>
      <section className="sash-table-end">
        <h3>{done ? 'A seat by the water' : 'The fourth loaf'}</h3>
        <p>{letters[7].closing}</p>
        {done ? (
          <div className="sash-paper">
            <Arabic text="أَكَلْنَا مِنْ رَغِيفٍ وَاحِدٍ، وَبَقِيَ عِنْدَنَا مَكَانٌ لَكَ." />
            <p>We ate from one loaf, and there’s still a place for you.</p>
            <p>
              {helped
                ? 'You shared the loaf with a little help.'
                : 'You served every family on the first try.'}
            </p>
          </div>
        ) : (
          <p>
            Each stitched boat stands for a family. The old woman tells you where to put the bread.
            Choose a boat under the cloth, numbered from the left.
          </p>
        )}
        <p>
          {points} / 72 points · {read} / 24 first readings
        </p>
        <p>
          {won.length} / 8 brass caps · {cups.length} / 4 season cups
        </p>
        <button onClick={records}>See each meeting</button>
      </section>
    </div>
  );
}
export default function Sash({ league, change, play, initial }) {
  const latest = nextSlip(league.sash);
  const [index, changePage] = useState(initial == null ? latest : Math.min(initial, latest));
  const [reading, book] = useState(false);
  const root = useRef(null);
  const i = Math.min(index, slips.length - 1);
  const note = slips[i],
    row = letters[segment(i)];
  const config = lineup(league, i),
    event = hooks(league.sash);
  const part = tally(league.sash, row.stop * 3, 3);
  const meet = league.sash[i];
  const old = meet?.last;
  const solo = config.format === 'open';
  const order = coachFor(league.sash, i);
  const title = index === slips.length ? 'The end of the season' : row.title;
  function jump(n) {
    changePage(n);
    book(false);
    root.current?.closest('.relay')?.scrollTo?.(0, 0);
  }
  return (
    <div className="sash" ref={root}>
      <div className="sash-row sash-top">
        <strong>The borrowed sash · {event.cloth.length} / 8</strong>
        <button onClick={() => book(!reading)}>
          {reading ? 'Back to the quay' : 'Season book'}
        </button>
      </div>
      {reading ? (
        <SeasonBook bag={league.sash} go={jump} />
      ) : index === slips.length ? (
        <AtTable league={league} change={change} config={config} records={() => book(true)} />
      ) : (
        <>
          <div className="sash-panes">
            <section className="sash-visit">
              <Quay bag={league.sash} config={config} />
              <div className="sash-days">
                {row.slips.map((s) => (
                  <button
                    key={s.index}
                    aria-pressed={s.index === i}
                    disabled={s.index > latest}
                    onClick={() => jump(s.index)}
                  >
                    <strong>{mode(s)}</strong>
                    <small>
                      {scoreline(league.sash[s.index]?.best) ||
                        (s.index === latest ? 'Your next race' : 'Sealed')}
                    </small>
                  </button>
                ))}
              </div>
              <div className="sash-kicker">
                {seasonNames[row.season]} · {row.club} · {part.points} / 9
              </div>
              <h3>{title}</h3>
              <p>{row.opening}</p>
              {part.complete && <p>{row.closing}</p>}
            </section>
            <Invoice key={i} league={league} config={config} change={change} play={play} />
          </div>
          <div className="sash-report">
            <div>
              <strong>{solo ? 'A race for six' : approaches[order.style][0]}</strong>
              <p>
                {order.reason}{' '}
                {config.response >= 0
                  ? (solo ? 'Blue aims for ' : 'Their pair will open at ') +
                    (config.response === 4 ? 'the lit tower.' : lanes[config.response].name + '.')
                  : !solo
                    ? approaches[order.style][1]
                    : 'Run for yourself. Stay ahead of Blue.'}
              </p>
            </div>
            {old ? (
              <div>
                <strong>Last match · {scoreline(old)}</strong>
                <p>Your best result stays in the book.</p>
                <button className="ba-main" onClick={() => jump(latest)}>
                  {latest === 24 ? 'Unfold the sash' : 'Next letter'}
                </button>
              </div>
            ) : (
              <div>
                <strong>
                  {note.leg === 0
                    ? 'First meeting'
                    : note.leg === 1
                      ? 'At the halfway post'
                      : 'The return'}
                </strong>
                <p>
                  {note.leg === 0
                    ? 'Finish all three races to raise a pennant. A loss still opens the next letter.'
                    : note.leg === 1
                      ? 'The first race told them where to look. Try another approach.'
                      : 'Five points across the three races earns a brass cap.'}
                </p>
              </div>
            )}
          </div>
        </>
      )}
    </div>
  );
}
