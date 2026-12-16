import { useState, useEffect, useMemo, useRef } from 'react';
import { WORDS } from '../../../data/opening/learning.js';
import { worlds, countMarks } from '../routes.js';
import { Token, Clue, Order } from '../FieldWords.jsx';
import { neighbourhoods } from '../ports/people.js';
import { memories } from './memories.js';
import { heading, compass } from './plan.js';
import { allowed, ruleFor, tileRules, helpPair, installed, orderFor, spares } from './local.js';
import { laneNames } from './care.js';
import { panel } from './pictures.js';

export function Tile({ world, index = -1, large = false }) {
  const ref = useRef(null);
  const surface = useMemo(() => panel(world), [world]);
  const full = index < 0,
    n = full ? 24 : 8;
  useEffect(() => {
    const g = ref.current?.getContext('2d');
    if (g)
      g.drawImage(
        surface,
        full ? 0 : 8 * (index % 3),
        full ? 0 : 8 * Math.floor(index / 3),
        n,
        n,
        0,
        0,
        n,
        n
      );
  }, [index, full, n, surface]);
  return (
    <canvas
      width={n}
      height={n}
      ref={ref}
      aria-hidden="true"
      className={large ? 'eq-picture eq-large' : 'eq-picture'}
    />
  );
}
function Mural({ q, send }) {
  const { world, data } = q,
    { pattern } = data;
  const [from, choose] = useState(null),
    [guide, assist] = useState(false);
  const rule = ruleFor(world),
    pair = guide ? helpPair(pattern, rule) : null;
  function tap(k) {
    if (from === null) {
      choose(k);
      return;
    }
    if (from !== k) send('swap', [from, k]);
    choose(null);
  }
  if (installed(pattern))
    return (
      <>
        <div className="eq-sign">
          <Tile world={world} large />
          <h3>A place on the wall</h3>
        </div>
        <p>The rest of the tiles can pave one walk. Your choice stays with this world.</p>
        <button className="ef-option" onClick={() => send('mount', 1)}>
          Open the garden path
          <small>
            Always open the recovery walk, plant both sides of the porch and add two habitat points,
            up to five.
          </small>
        </button>
        <button className="ef-option" onClick={() => send('mount', 2)}>
          Cover the weather crossing
          <small>Keep the crossing open in bad weather, light the porch and earn one fare.</small>
        </button>
      </>
    );
  return (
    <>
      <h3>Rebuild the picture</h3>
      <p>{tileRules[rule]} The small picture shows the finished wall.</p>
      <div className="eq-puzzle">
        <div className="eq-tesserae" role="group" aria-label="Wall pieces">
          {[...pattern].map((digit, i) => (
            <button
              key={i}
              className={pair?.includes(i) ? 'eq-guide' : ''}
              disabled={from !== null && !allowed(rule, from, i)}
              aria-pressed={from === i}
              aria-label={'Position ' + (i + 1) + ', piece ' + (Number(digit) + 1)}
              onClick={() => tap(i)}
            >
              <Tile world={world} index={Number(digit)} />
            </button>
          ))}
        </div>
        <Tile world={world} large />
      </div>
      <p aria-live="polite">
        {[...pattern].filter((n, i) => i === Number(n)).length}/9 in place
        {from === null ? '' : ' · Holding tile at position ' + (from + 1)}
      </p>
      <button
        className="ex-link"
        aria-pressed={guide}
        onClick={() => {
          assist(!guide);
          choose(null);
        }}
      >
        {guide ? 'Hide the guide' : 'Show a pair'}
      </button>
      {pair && (
        <small>
          Exchange positions {pair[0] + 1} and {pair[1] + 1}. Count from the top left, across each
          row.
        </small>
      )}
    </>
  );
}
function Sequence({ q, send }) {
  const ids = orderFor(q.world).slice(0, 3),
    [index, next] = useState(0),
    [note, tell] = useState(''),
    [help, show] = useState(false);
  const words = [ids[1], ids[2], ids[0]];
  if (q.world.seed % 2) words.reverse();
  return (
    <>
      <h3>Set the bench in order</h3>
      <p>{orderFor(q.world)[3]}</p>
      <div className="eq-verbs" role="group" aria-label="Workshop instructions">
        {['awwalan', 'thumma', 'akhiran'].map((id, j) => (
          <div key={id} className={j === index ? 'eq-current' : ''}>
            <Token id={id} show={help} />
            {j < index ? <Token id={ids[j]} show={help} /> : <span>{j + 1}</span>}
          </div>
        ))}
      </div>
      <div className="ef-labels">
        {words.map((word) => (
          <button
            className="ef-label"
            key={word}
            disabled={ids.indexOf(word) < index}
            onClick={() => {
              if (word !== ids[index])
                tell(WORDS[word].tr + ' means “' + WORDS[word].en + '”. What comes next?');
              else if (index === 2) send('sequence', ids.join(' '));
              else {
                next(index + 1);
                tell('');
              }
            }}
          >
            <Token id={word} show={help} />
          </button>
        ))}
      </div>
      <button className="ex-link" aria-pressed={help} onClick={() => show(!help)}>
        {help ? 'Hide meanings' : 'Show meanings'}
      </button>
      {note && <p role="status">{note}</p>}
    </>
  );
}
function Guide({ q, aim }) {
  const { world, aim: goal } = q;
  const station =
    goal.id < 4
      ? [heading[goal.id]]
      : goal.id >= 5 && goal.id < 9
        ? q.carrying
          ? q.sheet.delivery
          : q.sheet.station
        : [];
  const [show, help] = useState(false);
  if (!station.length)
    return (
      <button className="primary" onClick={() => aim(goal)}>
        Walk to {goal.name}
      </button>
    );
  const labels = goal.id < 4 ? compass : laneNames;
  return (
    <>
      <p>The next stop is marked with a bearing. North is up.</p>
      <Clue tags={station} />
      <div className="eq-direction">
        {labels.map((d, i) => {
          const pin = q.pins[i + (goal.id < 4 ? 0 : 5)];
          return (
            <button
              className={show && goal === pin ? 'primary' : ''}
              key={d}
              onClick={() => aim(pin)}
            >
              {d}
              <small>{pin.name}</small>
            </button>
          );
        })}
      </div>
      <button className="ex-link" aria-pressed={show} onClick={() => help(!show)}>
        {show ? 'Hide direction' : 'Highlight my stop'}
      </button>
      {q.here && q.here.id !== goal.id && q.here.id < 4 && (
        <p>
          {world.name} · You are at the {compass[q.here.id].toLowerCase()} workshop.
        </p>
      )}
    </>
  );
}
function PictureOrder({ q, send }) {
  const { world, memory, data } = q,
    reply = data.stage === 4;
  return (
    <>
      <div className="eq-sign">
        <Tile world={world} />
        <h3>{reply ? 'Recognise the old picture' : 'Find the right label'}</h3>
      </div>
      <p>
        {reply
          ? 'You have a visitor from ' +
            memory.name +
            '. Match the wall picture to hear their reply.'
          : '“' + memory.firstVisit + '” Choose the word for ' + WORDS[memory.word].en + '.'}
      </p>
      <Order
        labels={spares(world, world.seed + data.stage)}
        seed={world.seed + data.stage}
        answer={(word) => send(reply ? 'reply' : 'label', word)}
      />
    </>
  );
}
function Wall({ q, send, aim, rest, showRound }) {
  const { world, memory, here, data, visible, due } = q;
  if (data.stage === 5)
    return (
      <>
        <div className="eq-sign">
          <Tile world={world} large />
          <div>
            <Token id={memory.word} show />
            <small>On the wall at {memory.name}</small>
          </div>
        </div>
        <p>“{memory.reply}”</p>
        <p>{memory.host} · One sample and one fare earned.</p>
        <small>
          {data.choice === 1
            ? 'The recovery walk stays open.'
            : 'The covered crossing stays open in bad weather.'}
        </small>
        {!q.finished && (
          <button className="ef-option" onClick={showRound}>
            Take the back streets<small>{q.sheet.task}</small>
          </button>
        )}
        {here?.id !== 4 && <button onClick={() => aim(q.board.home)}>See the finished wall</button>}
      </>
    );
  if (data.stage === 4 && !due)
    return (
      <>
        <h3>The picture is up</h3>
        <p>
          {data.choice === 1
            ? 'The keepers put fresh flowers outside and opened the recovery walk.'
            : 'The new crossing stays open in any weather. Two lights mark the hall.'}
        </p>
        <p>Come back on another day to hear what people remembered.</p>
        <button className="primary" onClick={rest}>
          Rest until tomorrow
        </button>
        {!q.finished && (
          <button className="ef-option" onClick={showRound}>
            Work a shift instead
            <small>
              Bring supplies along the back streets. A completed shift advances the day.
            </small>
          </button>
        )}
      </>
    );
  if (!visible)
    return (
      <>
        <h3>
          {
            [
              'Speak to the keeper',
              'Find the first workshop',
              'Take the picture to the menders',
              'Bring the pieces home',
              'Find a witness',
            ][data.stage]
          }
        </h3>
        {data.stage === 1 && <p>“{memory.firstVisit}”</p>}
        <Guide q={q} aim={aim} />
      </>
    );
  if (data.stage === 0)
    return (
      <>
        <div className="eq-sign">
          <Tile world={world} />
          <h3>{memory.name}</h3>
        </div>
        <p>“{memory.firstVisit}”</p>
        <p>
          {memory.host} wants this memory back on the wall. Recover the picture from two workshops,
          then fit its pieces here.
        </p>
        <button className="primary" onClick={() => send('start')}>
          Help {memory.host.split(' ')[0]} restore the wall
        </button>
      </>
    );
  if (data.stage === 1 || data.stage === 4) return <PictureOrder q={q} send={send} />;
  if (data.stage === 2) return <Sequence q={q} send={send} />;
  return <Mural q={q} send={send} />;
}
function Care({ q, aim, send, wall }) {
  const {
    sheet,
    site,
    world,
    finished,
    carrying,
    weatherOrder,
    visible,
    step,
    stamp,
    marks,
    today,
  } = q;
  if (finished)
    return (
      <>
        <h3>{site.name} · cared for</h3>
        <p>{sheet.after}</p>
        <p>One fare earned, provisions filled and up to two habitat points restored.</p>
        <small>
          {countMarks(q.data.sealed)}/{world.sites.length} local routes complete. Other biomes here
          have their own calls.
        </small>
        <button className="ef-option" onClick={wall}>
          Return to the wall
        </button>
      </>
    );
  return (
    <>
      <h3>{sheet.task}</h3>
      <p>
        {site.name} · {world.flora} · {world.fauna}
      </p>
      {stamp ? (
        <>
          <p>
            Carry the {sheet.item} along the old service path. Collect each stamp on the ground
            before delivery.
          </p>
          <small>
            {step}/{marks.length} stamps · Next mark at {stamp.x}, {stamp.y}
          </small>
          <div className="ex-actions">
            {visible ? (
              <button className="primary" onClick={() => send('stamp', step)}>
                Stamp the route card
              </button>
            ) : (
              <button className="primary" onClick={() => aim(stamp)}>
                Follow the next stamp
              </button>
            )}
          </div>
        </>
      ) : !visible ? (
        <>
          <p>
            {carrying
              ? 'Bring the ' + sheet.item + ' to the receiving desk.'
              : sheet.label + ' at the dispatch counter.'}
          </p>
          <Guide q={q} aim={aim} />
        </>
      ) : !carrying ? (
        <>
          <p>
            {sheet.label}. Find the word for {sheet.item}.
          </p>
          <Order
            labels={[sheet.word, 'risala', 'khubz']}
            seed={site.seed}
            answer={(word) => send('collect', word)}
          />
        </>
      ) : (
        <>
          <p>
            {today.weather} · {weatherOrder[1]}. Pick the matching label to finish the shift.
          </p>
          <Order
            labels={[weatherOrder[0], 'qalam', 'miftah']}
            seed={site.seed + q.world.id}
            answer={(word) => send('deliver', word)}
          />
        </>
      )}
    </>
  );
}
const signs = ['adah', 'kharita', 'badhra', 'qumash'];
const work = [
  'I keep the tools on hooks by size.',
  'Maps dry here between sheets of clean paper.',
  'I put a spare seed in every school packet.',
  'The nursery uses the last strip of every roll for ties.',
];
function Neighbour({ q, send, go }) {
  const { here, world, data, today } = q;
  if (here?.id >= 5) {
    const keeper = memories[world.c * 25 + ((world.id + here.id - 4) % 25)];
    const known = !!(data.seen & (1 << (here.id - 5)));
    return (
      <div className="ef-companion">
        <small>
          {keeper.host} · {here.name}
        </small>
        <p>“{work[here.design]}”</p>
        {known ? (
          <>
            <p>“{keeper.firstVisit}”</p>
            <button onClick={() => go(worlds[keeper.id].sites[0])}>Visit {keeper.name}</button>
          </>
        ) : (
          <>
            <p>
              Find the word for {WORDS[signs[here.design]].en} to hear where this neighbour is from.
              Meet all four to earn a sample.
            </p>
            <Order
              labels={[
                signs[here.design],
                signs[(here.design + 1) % 4],
                signs[(here.design + 3) % 4],
              ]}
              seed={world.seed + here.id}
              answer={(word) => send('notice', signs.indexOf(word))}
            />
          </>
        )}
      </div>
    );
  }
  if (here && here.id < 4) {
    const member =
      here.id === 3
        ? memories[world.c * 25 + ((world.id + 8) % 25)]
        : neighbourhoods[world.c].people[(here.id + q.shift) % 3];
    return (
      <details className="ef-companion">
        <summary>
          Talk to {member.host || member.name} · {today.season}
        </summary>
        <p>{member.firstVisit || (data.choice || data.sealed ? member.later : member.first)}</p>
      </details>
    );
  }
  return null;
}
export default function Tasks({ q, aim, send, rest, go, spend }) {
  const lane = q.data.walk === 'care',
    count = countMarks(q.data.seen);
  return (
    <>
      <div className="ef-tabs">
        <button aria-pressed={!lane} onClick={() => send('task', 'wall')}>
          Wall picture
        </button>
        <button aria-pressed={lane} onClick={() => send('task', 'care')}>
          Back streets
        </button>
      </div>
      <div className="ex-kicker">{lane ? 'Neighbourhood care' : q.memory.host}</div>
      {lane ? (
        <Care q={q} aim={aim} send={send} wall={() => send('task', 'wall')} />
      ) : (
        <Wall q={q} send={send} aim={aim} rest={rest} showRound={() => send('task', 'care')} />
      )}
      <Neighbour q={q} send={send} go={go} />
      <details className="ef-companion">
        <summary>Paths &amp; neighbours · {count}/4</summary>
        <p>
          {q.board.air ? 'The weather crossing is open.' : q.weatherOrder[2]}{' '}
          {q.board.care ? 'The recovery path is open.' : 'The recovery path opens at 4/5 habitat.'}
        </p>
        <p>The four outer stalls hold travellers’ stories. Meet them to find the next quarter.</p>
        {q.pins.slice(5).map((p) => (
          <button className="ef-option" key={p.id} onClick={() => aim(p)}>
            {laneNames[p.id - 5]} · {p.name}
            {q.data.seen & (1 << (p.id - 5)) ? ' · Met' : ''}
          </button>
        ))}
        {count === 4 && <p>One sample earned for meeting all four.</p>}
        {q.here?.id === 4 && q.health < 5 && (
          <button disabled={!spend} onClick={() => send('tend')}>
            Tend the verge · 1 provision
          </button>
        )}
      </details>
    </>
  );
}
