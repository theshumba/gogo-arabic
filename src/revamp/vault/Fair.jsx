import { useMemo, useState } from 'react';
import { readHousehold } from '../household/ledger.js';
import { calendar, festivalDate } from '../town/festival.js';
import { neighbours, times, toDate, initial } from '../town/town.js';
import {
  allowedDay,
  stagesFor,
  token,
  crests,
  supplies,
  daysOf,
  fairStory,
  fairOrder,
  honours,
} from './fairRuns.js';
import { commissions } from './commissions.js';
import { plans, court } from './headworks.js';
import { benefits } from './dockets.js';
import { rules, law } from './fieldRules.js';
import { startJob } from './service.js';
import Canal from './Canal.jsx';
import { Label } from './ControlFloor.jsx';

function currentTown() {
  try {
    return readHousehold().town;
  } catch {
    return initial();
  }
}
const fairEntry = (week, day) => calendar[(week % 4) * 7 + day];
function getHelp(town, week, day) {
  const event = fairEntry(week, day);
  return {
    friend: (town.friends[event.host]?.points ?? 0) > 0,
    host: festivalDate(town, event.index) === week * 7 + day,
  };
}
export function Delivery({ c }) {
  const { week, day, side } = c.fair;
  const event = fairEntry(week, day);
  const [name, hint] = day === 6 ? crests[week % 4] : supplies[token(week, day, side)];
  return (
    <article className="op-blueprint">
      <div className="op-line">
        <b>{event.title}</b>
        <Label id={event.word} />
      </div>
      <p>{fairStory(week, day)[3]}</p>
      <p>
        {day === 6 ? 'Permanent crest' : 'This week’s supply'} · {name}
      </p>
      <small>{hint}</small>
    </article>
  );
}
function Week({ s, begin, edit, town, week, Instructions, Common }) {
  const d = s.headworks;
  const days = daysOf(d, week);
  const today = town.day - 7 * week;
  const start =
    allowedDay(d, week, today) && today >= 0 && today < 7 ? today : days.findIndex((v) => !v);
  const [index, pick] = useState(start < 0 ? 6 : start);
  const [side, change] = useState(0);
  const event = fairEntry(week, index),
    member = neighbours[event.host];
  const previous = days[index];
  const make = (i) =>
    fairOrder({ week, day: index, side: i, ...getHelp(town, week, index) }, s.config);
  const c = make(previous?.side ?? side),
    r = startJob(c, benefits(d, c));
  const available = allowedDay(d, week, index);
  const suppliesSent = days.slice(0, 6).filter(Boolean).length;
  const rooms = stagesFor(c);
  const { charge, lantern, clock, rail } = r.rebuilt.bonus;
  return (
    <div className="op-layout">
      <section>
        <div className="op-line">
          <h3>
            {event.fair} · {days.filter(Boolean).length}/7
          </h3>
          <small>Town today · {toDate(town.day)}</small>
        </div>
        <p>
          Help the first six hosts in any order. Each supply helps with the rest of the week. Finish
          the last visit to earn a crest that stays with your crew.
        </p>
        <Canal
          week={week}
          days={days}
          index={index}
          pick={(i) => {
            pick(i);
            change(0);
          }}
        />
        <div className="hw-appointments">
          {days.map((done, i) => {
            const e = fairEntry(week, i);
            return (
              <button
                key={i}
                aria-pressed={index === i}
                onClick={() => {
                  pick(i);
                  change(0);
                }}
              >
                {i + 1} · {e.title}
                <small>
                  {done
                    ? 'Delivered · ' + done.beats + ' beats'
                    : today === i
                      ? 'Today'
                      : i === 6
                        ? 'Final visit'
                        : e.street + ' Lane'}
                </small>
              </button>
            );
          })}
        </div>

        <small>
          With supplies and crests · +{charge} charge · +{rail} safety · +{lantern} warning · +
          {clock} live beats
        </small>
        <details>
          <summary>How Town helps</summary>
          <p>
            Each new week in Town opens a fresh route. You can always return to earlier weeks.
            Cistern work leaves the clock and purse alone.
          </p>
          <p>
            Friends in Town offer one extra safety point on their visit. Attending the fair there
            adds 15 starting charge on the matching day’s visit. Your workshop gear and existing
            district repairs still apply.
          </p>
          <p>
            Repeated crests do not stack. The first six calls pay one bolt each. The last one pays
            full repair rewards.
          </p>
        </details>
      </section>
      <section>
        <div className="op-line">
          <h3>{event.title}</h3>
          <Label id={event.word} />
        </div>
        <p>
          {member.name} · {event.street} Lane · {times[event.period]}
        </p>
        <p>{fairStory(week, index)[2]}</p>
        {c.fair.friend && <small>Friend · One extra safety point. </small>}
        {c.fair.host && <small>Fair visit · 15 extra charge. </small>}
        {previous ? (
          <Delivery c={c} />
        ) : available ? (
          <>
            <h3>
              {c.size} people · {rooms} {rooms === 1 ? 'room' : 'rooms'}
            </h3>
            <p>
              {index === 6
                ? 'Either route earns the same crest.'
                : 'Choose your route and the supply it brings.'}
            </p>
            {[0, 1].map((i) => {
              const alt = make(i),
                card = commissions[alt.machine];
              const reward = index === 6 ? crests[week % 4] : supplies[token(week, index, i)];
              return (
                <button
                  key={i}
                  className="op-choice"
                  aria-pressed={side === i}
                  onClick={() => change(i)}
                >
                  {card.name} · {reward[0]}
                  <small>{reward[1]}</small>
                </button>
              );
            })}
            <p>
              {plans[court(c).plan][0]} · {rules[law(r)][0]}
            </p>
            <Instructions r={r} />
            <Common c={c} edit={edit} />
            <button className="op-primary" onClick={() => begin(c)}>
              Help {member.name}
            </button>
          </>
        ) : (
          <p>Finish the first six visits. {suppliesSent}/6 supplies have arrived.</p>
        )}
      </section>
    </div>
  );
}
export default function Fair({ s, week: current, select, ...props }) {
  const [town] = useState(currentTown);
  const now = Math.floor(town.day / 7),
    week = current ?? now;
  const d = s.headworks,
    awards = honours(d);
  const weeks = useMemo(() => {
    // Keep the selector compact even in a long-running household.
    const set = new Set(Object.keys(d.weeks).map(Number));
    for (let v = now; v >= 0 && v > now - 16; v--) set.add(v);
    set.add(week);
    return [...set].sort((a, b) => b - a);
  }, [d, week, now]);
  return (
    <>
      <div className="op-line">
        <button onClick={() => select(week - 1)} disabled={week === 0}>
          Earlier
        </button>
        <label>
          Town week
          <select value={week} onChange={(e) => select(+e.target.value)}>
            {weeks.map((w) => (
              <option value={w} key={w}>
                {w + 1} · {fairEntry(w, 0).fair}
                {w === now ? ' · Current' : ''}
              </option>
            ))}
          </select>
        </label>
        <button onClick={() => select(week + 1)} disabled={week >= now}>
          Later
        </button>
        <details>
          <summary>Crests · {awards.filter(Boolean).length}/4</summary>
          {crests.map(([name, text], i) => (
            <p key={i}>
              {name} · {awards[i] ? 'Earned' : 'Open'}
              <br />
              {text}
            </p>
          ))}
        </details>
      </div>
      <Week key={week} {...props} {...{ s, week, town }} />
    </>
  );
}
