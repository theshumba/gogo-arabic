import { Invitation, RequestDesk, StationBook } from './RequestDesk.jsx';
import { Cabinet, Miniature } from './Cabinet.jsx';
import { useEffect, useRef, useState } from 'react';
import { jobs } from './occupations.js';
import { Tabs, count } from './Atelier.jsx';
import { service, clips, availablePartners } from './service.js';
import { lessons } from './lessons.js';
import { rankFor, capstone, dayWork, invited } from './careerMastery.js';
import { referral } from './skills.js';
import { toDate } from '../town/town.js';
import { readHousehold } from '../household/ledger.js';
import { WorkshopRoom, useRoom } from './WorkshopRoom.jsx';
import { WorkCard } from './WorkCard.jsx';
import './workshop.css';

const medal = ['Open', 'Bronze', 'Silver', 'Gold'];
const names = { chapter: 'Story', daily: 'Daily', trial: 'Master trial', practice: 'Replay' };
function readDate() {
  try {
    return readHousehold().town;
  } catch {
    return { day: 0, period: 0 };
  }
}
function Plan({ d, state, s, send, today, act, client }) {
  const { job, story, r, master } = d;
  const [partner, pair] = useState(job.partnerId);
  const [duo, share] = useState(false);
  const [choice, replay] = useState(() => Math.max(0, r.stamps.findIndex(Boolean)));
  const [mode, change] = useState(() => (r.complete < 3 ? 'chapter' : master ? 'daily' : 'trial'));
  const daily = dayWork[today % 7];
  const ally = jobs[partner];
  const joined = referral(state.books[partner]);
  const open = r.complete < 3;
  const more = r.complete > 0;
  const cards = lessons(story.id);
  const list = clips(r, mode, choice);
  const available = [...(open ? ['chapter'] : ['trial']), ...(more ? ['daily', 'practice'] : [])];
  const storyMode = mode === 'chapter';
  return (
    <div className="cr-stack">
      {available.length > 1 && (
        <div className="cr-row">
          {available.map((k) => (
            <button key={k} aria-pressed={mode === k} onClick={() => change(k)}>
              {names[k]}
            </button>
          ))}
        </div>
      )}
      {storyMode && (
        <>
          <small>
            {client} · Chapter {r.complete + 1} of 3
          </small>
          <h3>{story.title}</h3>
          <p>{story.requests[r.complete]}</p>
        </>
      )}
      {mode === 'daily' && (
        <>
          <small>
            {toDate(today)} · {r.lastDay < today ? 'First delivery bonus' : 'Bonus collected'}
          </small>
          <h3>{daily[0]}</h3>
          <p>
            {daily[1]} New orders follow the calendar in Town. The first one each day adds five
            tokens, three specialism XP and two career XP.
          </p>
        </>
      )}
      {mode === 'trial' && (
        <>
          <small>
            {master ? 'Mastered' : 'Three work cards'} · {count(r.attempts, 'attempt')}
          </small>
          <h3>{story.capstone}</h3>
          <p>
            {master
              ? 'Try for gold.'
              : 'Earn silver or finish the trial three times to keep these benefits.'}
          </p>
          <p>{capstone(story.id).text}</p>
        </>
      )}
      {mode === 'practice' && (
        <>
          <h3>Choose a finished card</h3>
          <select
            aria-label="Finished work card"
            value={choice}
            onChange={(e) => replay(Number(e.target.value))}
          >
            {cards.map(({ titles }, i) =>
              r.stamps[i] ? (
                <option key={i} value={i}>
                  {titles[0]} · {medal[r.stamps[i]]}
                </option>
              ) : null
            )}
          </select>
          <p>Try a new layout. Your best seal stays on the original card.</p>
        </>
      )}
      <div className="ws-brief">
        <small>{count(list.length, 'bench card')} · two Arabic labels and a final check</small>
        {list.map((i) => (
          <p key={i}>{cards[i].titles[0]}</p>
        ))}
      </div>
      {s.energy ? (
        <button
          data-first
          className="cr-primary"
          onClick={() => send('start', { day: today, mode, choice, partner, duo })}
        >
          {storyMode
            ? 'Start chapter ' + (r.complete + 1)
            : mode === 'trial'
              ? 'Begin trial'
              : mode === 'practice'
                ? 'Play work card'
                : 'Take daily order'}{' '}
          · 1 energy
        </button>
      ) : (
        <button data-first className="cr-primary" onClick={() => act('rest')}>
          Rest and begin a new shift
        </button>
      )}
      <div className="cr-row">
        <button aria-pressed={!duo} onClick={() => share(false)}>
          Solo
        </button>
        <button aria-pressed={duo} onClick={() => share(true)}>
          Two players · pass device
        </button>
      </div>
      <details>
        <summary>
          Pair with {ally.title} · {joined ? 'trained' : 'in training'}
        </summary>
        <select
          aria-label="Workshop partner"
          value={partner}
          onChange={(e) => pair(Number(e.target.value))}
        >
          {availablePartners(state, job).map((j) => (
            <option value={j.index} key={j.title}>
              {j.title}
              {job.partnerId === j.index ? ' · usual partner' : ''}
            </option>
          ))}
        </select>
        <p>
          Both trades earn XP and tokens. A second player takes the partner desk and adds one more
          XP to that trade.
        </p>
        <p>
          {joined ? 'Active' : 'At 3 career XP'} · {invited[ally.district][2]}
          {ally.index === job.partnerId
            ? ' Your usual trained partner allows one more move per card.'
            : ''}
        </p>
        <p>Train another trade to 3 XP to invite them instead.</p>
      </details>
    </div>
  );
}
function Dispatch({ d, send, client }) {
  const { grade, r, other, run, story } = d;
  return (
    <div className="cr-stack">
      <small>{client} · Dispatch</small>
      <h3>
        {medal[grade.score]} · {story.title}
      </h3>
      <p>
        {count(grade.used, 'move')} · {count(run.misses, 'correction')}
      </p>
      <p>
        Earn {grade.tokens} tokens, {grade.xp} career XP and {grade.local} specialism XP.
      </p>
      <p>
        {other.title} receives {grade.help} career XP and {count(grade.gift, 'token')}.
      </p>
      {run.mode === 'chapter' && r.complete === 0 && (
        <strong>Collect {story.tool} from the next shift.</strong>
      )}
      <button data-first className="cr-primary" onClick={() => send('dispatch')}>
        Sign and deliver
      </button>
    </div>
  );
}
function Receipt({ d, send, go }) {
  const { r, story, job } = d;
  const a = r.last;
  return (
    <div className="cr-stack">
      <small>
        {medal[a.score]} · {names[a.mode]} · {toDate(a.day)}
      </small>
      <div className="ws-token">
        {r.complete === 3 && <Miniature id={story.id} />}
        <h3>{story.title}</h3>
      </div>
      {a.mode === 'chapter' && (
        <p>
          {a.n === 3
            ? story.outcome
            : a.n === 1
              ? story.tool +
                ' is yours. Visit Specialist kit before the first card to use a tool free.'
              : story.requests[a.n]}
        </p>
      )}
      {a.newSeal && (
        <>
          <strong>Mastered · {story.capstone}</strong>
          <p>{capstone(story.id).text}</p>
        </>
      )}
      {a.mode === 'trial' && !d.master && (
        <p>
          Win silver or complete {count(3 - r.attempts, 'more trial')} to learn {story.capstone}.
        </p>
      )}
      <div className="ws-brief">
        <strong>
          {job.title} · +{a.xp} career XP · +{a.tokens} tokens
        </strong>
        <p>
          {job.specs[d.spec]} · +{a.local} specialism XP
        </p>
        <p>
          {jobs[a.partner].title} · +{a.help} career XP · +{count(a.gift, 'token')}
        </p>
        {a.fresh && <p>First delivery bonus included.</p>}
      </div>
      <button data-first className="cr-primary" onClick={() => send('close')}>
        Back to the order book
      </button>
      <button onClick={() => go('Skills')}>Train {job.specs[d.spec]}</button>
    </div>
  );
}
function Detour({ d, send, room }) {
  const { story, r, run, job, info, other } = d;
  const here = room.present?.id,
    kit = here === 7,
    tea = here === 6;
  const ready = !!r.complete && run && run.step <= 1 && !run.kit && run.boards[0].toolAt < 0;
  return (
    <div className="cr-stack">
      {room.present && (
        <>
          <small>
            {room.present.name} · {room.present.piece}
          </small>
          {kit ? (
            <>
              <h3>{story.tool}</h3>
              <p>
                {!r.complete
                  ? 'Earn this tool in the first chapter.'
                  : run?.kit
                    ? 'Packed for this shift.'
                    : 'Take the specialist tool before using your first card. Its first use there costs no ' +
                      job.resource.toLowerCase() +
                      '.'}
              </p>
              {ready && (
                <button data-first onClick={() => send('kit')}>
                  Pack {story.tool}
                </button>
              )}
            </>
          ) : tea ? (
            <>
              <h3>Tea by the window</h3>
              <p>
                {run?.tea
                  ? 'Tea served.'
                  : 'Tea restores up to two ' + job.resource.toLowerCase() + ' once per shift.'}
              </p>
              {run && !run.tea && (
                <button data-first onClick={() => send('tea')}>
                  Take tea · {info.power} / {info.cap}
                </button>
              )}
            </>
          ) : here === 3 ? (
            <p>
              {room.map.crew.find((n) => n.k === 3)?.actor.name} can help with the{' '}
              {other?.title.toLowerCase() || job.partner.toLowerCase()} handover.
            </p>
          ) : here === 0 ? (
            <p>{story.requests[Math.min(r.complete, 2)]}</p>
          ) : (
            <p>
              {
                [
                  '',
                  'Collect the first Arabic label here.',
                  'Make the first work card here.',
                  '',
                  'Check the pair of labels here.',
                  'Sign for completed work here.',
                ][here]
              }
            </p>
          )}
        </>
      )}
      <p>
        Next stop · <strong>{room.target.name}</strong> at the {room.target.piece.toLowerCase()}.
      </p>
      {room.walking ? (
        <small>The path is marked in gold. Choose Arrive now to skip the walk.</small>
      ) : (
        <small>Follow the gold marker or choose Walk to {room.target.name} below the room.</small>
      )}
    </div>
  );
}
function File({ d, go }) {
  const { story, r, master, spec, job } = d;
  return (
    <details className="ws-dossier">
      <summary>
        {job.specs[spec]} · {rankFor(r.xp)} · {r.xp} XP · {r.stamps.filter(Boolean).length}/10 cards
      </summary>
      <div className="cr-stack">
        <strong>
          {story.title} · {r.complete}/3 chapters
        </strong>
        {story.requests.slice(0, r.complete).map((x, i) => (
          <p key={i}>{x}</p>
        ))}
        {r.complete === 3 && <p>{story.outcome}</p>}
        <strong>
          {story.capstone} · {master ? 'Active' : 'Complete the master trial'}
        </strong>
        <p>{capstone(story.id).text}</p>
        <small>
          Specialism XP · 8 restores an extra resource at Stock. 20 teaches an extra XP to the other
          trade. 40 grants a hint per work card. 75 grants a career XP for each card.
        </small>
        {lessons(story.id).map(({ titles }, i) => (
          <div key={i} className="cr-row cr-ends">
            <p>{titles[0]}</p>
            <small>{medal[r.stamps[i]]}</small>
          </div>
        ))}
        <p>
          {r.shifts} {r.shifts === 1 ? 'delivery' : 'deliveries'} · {r.team} with two players ·{' '}
          {r.visits} daily bonuses
        </p>
        {dayWork.map(([name], i) => (
          <div className="cr-row cr-ends" key={i}>
            <p>{name}</p>
            <small>{medal[r.week[i]]}</small>
          </div>
        ))}
        <button onClick={() => go('Skills')}>Open the skill tree</button>
        <small>
          Workshop stories and task text are drafts. Arabic labels come from the game’s lesson
          cards. No story money or Arabic scores change here.
        </small>
      </div>
    </details>
  );
}
function Shift(props) {
  const { b, state, s, act, go } = props;
  const region = useRef(null);
  const [clock] = useState(readDate);
  const [confirm, set] = useState(false);
  const d = service(state, b);
  const { job, spec, r, run, step, grade, story } = d;
  const room = useRoom({ d, b, region, period: clock.period, shelf: state.shelf });
  const scroll = useRef(null);
  useEffect(() => {
    const key = run?.step ?? (r.last ? 'last' : 'new');
    const prev = scroll.current;
    scroll.current = { key, ready: room.ready };
    if (!prev || !window.matchMedia?.('(max-width:810px)').matches) return;
    if (prev.key === key && prev.ready === room.ready) return;
    if (room.ready && (run?.step != null || r.last)) {
      region.current?.querySelector('.ws-paper')?.scrollIntoView?.({ block: 'nearest' });
    } else if (!room.ready)
      region.current?.querySelector('.ws-picture')?.scrollIntoView?.({ block: 'start' });
  }, [run?.step, room.ready, r.last]);
  const client = (k) => room.map.crew.find((n) => n.k === k)?.actor.name;
  const send = (type, arg) => {
    act('workshop', { type, arg });
    set(false);
  };
  const a = { ...props, d, send, today: clock.day, client: client(0) };
  return (
    <div className="ws-desk" ref={region}>
      <div className="cr-stack ws-atlas">
        <div className="cr-row cr-ends">
          <strong>{job.specs[spec]}</strong>
          <small>
            {toDate(clock.day)} · {s.energy} energy · {job.resource} {d.info.power}/{d.info.cap}
          </small>
        </div>
        <WorkshopRoom room={room} />
        <Invitation {...{ state, act }} station={room.present?.id} />
        <StationBook state={state} station={room.present?.id} />
      </div>
      <div className="cr-stack ws-paper">
        {run && (
          <div className="cr-row cr-ends">
            <small>
              {run.duo ? (step.partner ? 'Player two · ' : 'Player one · ') : ''}
              {step.partner ? d.other.title : job.title} ·{' '}
              {step.station === 3 ? client(3) : story.title}
            </small>
            <small>
              Step {run.step + 1}/{d.route.length} · {medal[grade.score]}
            </small>
          </div>
        )}
        <div className="cr-ticket cr-stack" data-work-task>
          {!room.ready ? (
            <Detour {...{ d, send, room }} />
          ) : !run ? (
            r.last ? (
              <Receipt {...{ d, send, go }} />
            ) : (
              <Plan {...a} />
            )
          ) : step.kind === 'send' ? (
            <Dispatch d={d} send={send} client={client(5)} />
          ) : (
            <WorkCard key={run.step} {...{ d, b, send }} />
          )}
        </div>
        {run && (
          <details>
            <summary>Shift notes · {d.other.title}</summary>
            <p>
              {run.mode === 'chapter'
                ? story.requests[r.complete]
                : run.mode === 'daily'
                  ? dayWork[run.day % 7][1]
                  : d.master
                    ? capstone(story.id).text
                    : r.complete === 3
                      ? story.outcome
                      : story.requests[Math.max(0, r.complete - 1)]}
            </p>
            {grade.desks.map(({ lesson, log, limit, allowance }, i) => (
              <p key={i}>
                {lesson.titles[0]} · {log.actions.length}/{limit} moves · {log.hints}/{allowance}{' '}
                hints.
              </p>
            ))}
            <p>
              Gold allows {count(grade.free, 'label correction')} and the move and hint allowances
              above. Extra moves and hints together cost one grade. Extra corrections cost another.
              No time limit.
            </p>
            <p>
              {grade.joined
                ? invited[d.other.district][2]
                : 'Earn 3 XP with this partner for a new benefit.'}
            </p>
            {confirm ? (
              <div className="cr-row">
                <button onClick={() => send('cancel')}>Leave this shift without pay</button>
                <button onClick={() => set(false)}>Keep working</button>
              </div>
            ) : (
              <button onClick={() => set(true)}>End this shift early</button>
            )}
          </details>
        )}
        <File {...{ d, go }} />
        <Cabinet {...{ state, d, act }} />
      </div>
    </div>
  );
}
export default function Workshop(props) {
  const [clock] = useState(readDate);
  if (props.state.requests?.open)
    return <RequestDesk key={props.state.career} {...props} period={clock.period} />;
  return (
    <section className="ws cr-stack">
      <Tabs {...props} />
      <Shift key={props.b.focus} {...props} />
    </section>
  );
}
