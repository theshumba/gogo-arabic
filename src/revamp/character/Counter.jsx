import { useState } from 'react';
import { WORDS } from '../../data/opening/learning.js';
import { CardWord } from './delivery.jsx';
import { label, home, good } from './HarbourDesk.jsx';
import {
  merchantWord,
  station,
  region,
  waypoints,
  press,
  restSeat,
  ground,
  stopAt,
  point,
  sector,
  path,
} from './quays.js';
import { materials, effects } from './equipment.js';
import { commissionFor } from './commissions.js';
import { replay, puzzle, guide } from './bench.js';
import {
  ready,
  openSlots,
  solved,
  canCollect,
  labels,
  unavailable,
  activeEquipment,
  includes,
  destination,
  walking,
} from './journey.js';
import { ToolArt, actionText } from './Cabinet.jsx';

function Collect({ t, place, act }) {
  const [wrong, select] = useState(null),
    [translations, reveal] = useState(false);
  const id = place.id;
  return (
    <div>
      <h3>Find the label for {good(id)}</h3>
      <div className="wc-labels" aria-label="Arabic supply labels">
        {labels(t, id).map((word, i) => (
          <button
            key={word}
            data-task={i === 0 ? '' : undefined}
            onClick={() => (word === place.name ? act({ kind: 'collect', word }) : select(word))}
          >
            <bdi lang="ar" dir="rtl">
              {WORDS[word].ar}
            </bdi>
            {translations && (
              <small>
                {WORDS[word].tr} · {WORDS[word].en}
              </small>
            )}
          </button>
        ))}
      </div>
      {wrong && (
        <div className="wc-message" role="status">
          You found another label. Try again.
          <CardWord id={wrong} />
        </div>
      )}
      <button onClick={() => reveal(!translations)} aria-pressed={translations}>
        {translations ? 'Hide meanings' : 'Show meanings'}
      </button>
    </div>
  );
}
function Bench({ t, act }) {
  const [help, show] = useState(false);
  const game = puzzle(t.id),
    state = replay(game, t.moves),
    hint = guide(game, t.moves);
  return (
    <>
      <h3>{game.title}</h3>
      <p>{game.aim}</p>
      <div className="wc-sample" aria-live="polite">
        {game.read(state).map((s, i) => (
          <span key={i} data-swatch={s}>
            {s}
          </span>
        ))}
      </div>
      <div className="wc-options">
        {game.buttons.map((button, index) => (
          <button
            key={button}
            data-task=""
            disabled={replay(game, [...t.moves, index]) == null}
            onClick={() => act({ kind: 'move', index })}
          >
            {button}
          </button>
        ))}
      </div>
      <div className="wc-options">
        <button data-task="" disabled={!t.moves.length} onClick={() => act({ kind: 'undo' })}>
          Undo
        </button>
        <button disabled={!t.moves.length} onClick={() => act({ kind: 'reset' })}>
          Restart
        </button>
        <button aria-pressed={help} onClick={() => show(!help)}>
          Hint
        </button>
      </div>
      {help && (
        <p className="wc-message" role="status">
          {hint.undo
            ? 'Undo ' + hint.undo + ' move' + (hint.undo === 1 ? '' : 's') + ' first. '
            : ''}
          Try {game.buttons[hint.route[0]]}.
        </p>
      )}
      {t.assist > 0 && (
        <button onClick={() => act({ kind: 'assist' })}>Guide one step · {t.assist} left</button>
      )}
    </>
  );
}
function Dispatch({ t, act }) {
  const job = commissionFor(t.id);
  return (
    <>
      <h3>Who should receive it?</h3>
      <CardWord id={job.word} />
      <div className="wc-list">
        {job.choices.map((option, index) => {
          const distance = path(t.pos, station(option.to).position).length;
          return (
            <button
              key={option.to}
              data-task={index === 0 ? '' : undefined}
              onClick={() => act({ kind: 'choose', index })}
            >
              <b>{option.label}</b>
              <small>
                {home(option.to)} · {distance} steps or more · {2 + t.scrap}{' '}
                {materials[option.material].toLowerCase()}
              </small>
            </button>
          );
        })}
      </div>
    </>
  );
}
export function Counter({ p, goal, go, act }) {
  const work = p.work,
    t = work.active,
    job = commissionFor(t.id),
    place = stopAt(t.pos);
  if (t.choice !== -1 && t.pos === goal.position)
    return (
      <>
        <h3>
          {label(goal)} · {job.choices[t.choice].label}
        </h3>
        <CardWord id={job.word} />
        <button data-task="" className="wc-main" onClick={() => act({ kind: 'deliver' })}>
          Hand over the {good(t.id)}
        </button>
      </>
    );
  if (place?.kind === 'stall' && canCollect(p, t, place.id))
    return <Collect key={place.key} t={t} place={place} act={act} />;
  if (place === press(t.id) && t.choice === -1) {
    if (t.bag.length)
      return (
        <>
          <h3>{label(place)}</h3>
          <button data-task="" className="wc-main" onClick={() => act({ kind: 'unload' })}>
            Put {t.bag.map(good).join(' and ')} on the shelf
          </button>
        </>
      );
    if (ready(t)) return solved(t) ? <Dispatch t={t} act={act} /> : <Bench t={t} act={act} />;
  }
  return (
    <>
      {place?.kind === 'seat' && (
        <>
          <h3>Rest and service</h3>
          <p>Fill the pack, repair every fitted aid and mend scuffs for free.</p>
          <button onClick={() => act({ kind: 'service' })}>Service the pack</button>
        </>
      )}
      {place?.kind === 'stall' && <CardWord id={place.name} />}
      {place?.kind === 'bench' && place !== press(t.id) && (
        <p>
          This bench serves {waypoints[place.quarter].title.toLowerCase()}. Your order belongs at
          the {press(t.id).name.toLowerCase()}.
        </p>
      )}
      {place?.kind === 'stall' &&
        t.choice === -1 &&
        [...job.needs, job.extra].includes(place.id) &&
        !includes(t, place.id) &&
        !openSlots(p, t) && <p>Bag full. Leave your supplies at the workbench and come back.</p>}
      <button data-task="" className="wc-main wc-go" onClick={() => go(goal)}>
        Walk to {label(goal)}
        <small>
          {goal.kind === 'stall'
            ? t.choice === -1
              ? 'Find ' + good(goal.id)
              : 'Bring ' + good(t.id)
            : 'Leave supplies and make the order'}
        </small>
      </button>
    </>
  );
}
export function Cargo({ p, go }) {
  const w = p.work,
    t = w.active,
    job = commissionFor(t.id),
    space = openSlots(p, t);
  return (
    <div className="wc-ledger">
      <h3>{job.title}</h3>
      <p>{job.brief}</p>
      {t.choice !== -1 ? (
        <>
          <CardWord id={job.word} />
          <p>
            {job.choices[t.choice].label} · {home(job.choices[t.choice].to)}
          </p>
        </>
      ) : (
        <>
          <div className="wc-line">
            <b>
              Bag · {t.bag.length} / {t.bag.length + space}
            </b>
            <button disabled={t.pos === press(t.id).position} onClick={() => go(press(t.id))}>
              {press(t.id).name}
            </button>
          </div>
          {[...job.needs, job.extra].map((id) => (
            <div className="wc-line wc-row" key={id}>
              <div>
                <small>
                  {id === job.extra ? 'Optional · ' : ''}
                  {home(id)}
                </small>
                {canCollect(p, t, id) && t.pos === station(id).position ? (
                  <b>{good(id)}</b>
                ) : (
                  <CardWord id={merchantWord(id)} />
                )}
              </div>
              {t.shelf.includes(id) ? (
                <b>On shelf</b>
              ) : t.bag.includes(id) ? (
                <b>In bag</b>
              ) : (
                <button
                  disabled={!space || t.pos === station(id).position}
                  onClick={() => go(station(id))}
                >
                  {t.pos === station(id).position ? 'Here' : 'Find ' + good(id)}
                </button>
              )}
            </div>
          ))}
        </>
      )}
      {(t.choice === -1 || t.shelf.includes(job.extra)) && (
        <small>
          {t.shelf.includes(job.extra)
            ? 'Extra delivery packed.'
            : 'Bring the optional supply before choosing an address'}{' '}
          · 2 extra {materials[(t.id + 2) % 4].toLowerCase()} and 15 points.
        </small>
      )}
    </div>
  );
}
export function Toolkit({ p, go, act, tools }) {
  const { work: w } = p,
    t = w.active;
  const equipped = activeEquipment(p, w).filter(Boolean);
  const seat = restSeat(waypoints[sector(...point(t.pos))].people[0]);
  return (
    <>
      <div className="wc-line">
        <button onClick={tools}>Change aids</button>
        <button onClick={() => act({ kind: 'rest' })}>Take a break</button>
        <button disabled={t.pos === seat.position} onClick={() => go(seat)}>
          Find service bench
        </button>
      </div>
      <p>
        Breaks restore energy, add 2 charge and clear 4 heat. You rest automatically at zero energy.
      </p>
      <div className="wc-stock">
        <span>{t.drive} free steps</span>
        <span>{t.safe} safe stones</span>
        <span>{t.pads} pads</span>
        <span>{t.scuffs} scuffs</span>
        <span>{t.assist} guides</span>
        <span>{t.scrap} offcuts</span>
      </div>
      {equipped.length === 0 ? (
        <p>
          You can finish every order on foot with an empty toolkit. Try a set in Aids to cushion
          deliveries or carry more.
        </p>
      ) : (
        <div className="wc-list">
          {equipped.map((tool) => {
            const reason = unavailable(p, t, tool);
            return (
              <div key={tool.uid}>
                <button
                  disabled={!!reason}
                  onClick={() => act({ kind: 'use', slot: tool.slot })}
                  className="wc-use"
                >
                  <ToolArt {...tool} />
                  <span>
                    <b>{tool.label}</b> · {effects[tool.effect][0]}
                    <small>{actionText(tool)}</small>
                    <small>
                      {tool.cost} charge · +{tool.heat} heat · {Math.max(0, tool.life - tool.wear)}{' '}
                      left
                    </small>
                  </span>
                </button>
                {reason && <small>{reason}</small>}
              </div>
            );
          })}
        </div>
      )}
    </>
  );
}

export function StreetGuide({ p, trail, go, preferences }) {
  const w = p.work,
    t = w.active;
  const [choice, pick] = useState(t.id);
  const goal = destination(p, t);
  return (
    <>
      <b>Route to {label(goal)}</b>
      <p>Rough paving takes more energy and can scuff parcels.</p>
      <div className="wc-options">
        {[true, false].map((careful) => {
          const leg = careful === w.careful ? trail : path(t.pos, goal.position, careful);
          const stones = leg.filter((n) => ground(n) === 'rough').length;
          const result = walking(p, t, leg);
          return (
            <button
              key={String(careful)}
              aria-pressed={w.careful === careful}
              onClick={() => preferences({ careful })}
            >
              {careful ? 'Gentle' : 'Shortest'}
              <small>
                {leg.length} steps · {stones} rough
              </small>
              <small>
                {result.rests - t.rests} breaks · {result.scuffs - t.scuffs} scuffs
              </small>
            </button>
          );
        })}
      </div>
      <label>
        Pick a destination
        <select value={choice} onChange={(e) => pick(+e.target.value)}>
          {waypoints.map((d) => (
            <optgroup key={d.i} label={d.title}>
              {d.people.map((n) => (
                <option key={n} value={n}>
                  {home(n)} · {good(n)}
                </option>
              ))}
            </optgroup>
          ))}
        </select>
      </label>
      <div className="wc-options">
        <button disabled={station(choice).position === t.pos} onClick={() => go(station(choice))}>
          Visit stall
        </button>
        <button disabled={press(choice).position === t.pos} onClick={() => go(press(choice))}>
          {waypoints[region(choice)].bench}
        </button>
        <button disabled={restSeat(choice).position === t.pos} onClick={() => go(restSeat(choice))}>
          Rest bench
        </button>
      </div>
      <p>
        Arrow keys or WASD walk. E takes the first action. Escape stops the walk or returns to the
        wardrobe.
      </p>
      <p>
        On a controller, use the direction pad to walk and A to act. Shoulder buttons move through
        controls. Left and right change a selection. B returns to the street.
      </p>
      <small>
        Every order gives materials. The score remembers your best route. Steps, scuffs and breaks
        cost points. Hints and translations are free.
      </small>
    </>
  );
}
