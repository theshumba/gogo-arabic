import { useRef, useEffect, useState } from 'react';
import { MealArt } from './MealArt.jsx';
import { roomLabels, pieceName, seasons, wallPieces, styling, byRecipe } from './catalog.js';
import { drawPiece } from './fittings.js';
import { drawWalker } from './walk.js';
import { loadArt } from './paint.js';
import { groceryPrices } from './cooking.js';
import { inks, swatch, tools } from './pixels.js';
import { visits, visiting, suggestion, readyRoom, exampleFor, labelFor } from './requests.js';
import { Arabic, Tabs, Pick } from './Common.jsx';

function Memento({ plan, memory }) {
  const ref = useRef(null);
  useEffect(() => {
    const canvas = ref.current,
      g = canvas.getContext('2d');
    const { r, box, tile, dot, gem } = tools(g);
    const { cream, edge, sand, linen, ink, shade, glint, gold } = inks;
    const wall = swatch(memory?.wallpaper ?? 9),
      wood = swatch(memory?.floor ?? 17);
    r(0, 0, 128, 80, wood);
    tile(0, 0, 128, 26, memory?.wall ?? 1, wall, cream);
    r(0, 0, 128, 24, shade);
    box(0, 23, 128, 6, sand);
    for (let y = 29; y < 80; y += 9) {
      r(0, y, 128, 1, edge);
      r(0, y + 1, 128, 1, linen);
      for (let x = y % 2 ? 0 : -16; x < 128; x += 32) {
        r(x, y, 1, 9, edge);
        r(x + 3, y + 5, 11, 1, shade);
      }
    }
    box(45, 4, 38, 21, edge);
    const isDark = ['Dusk', 'Night'].includes(memory?.light);
    r(47, 6, 34, 16, isDark ? inks.night : inks.air);
    for (let j = 0; j < 6; j++) {
      dot(49 + j * 6, 8 + (j % 3) * 2, glint);
      r(47 + j * 6, 18 - (j % 4), 4, (j % 4) + 4, isDark ? ink : sand);
    }
    r(63, 6, 2, 17, edge);
    r(46, 14, 36, 2, edge);
    box(44, 23, 40, 4, sand);
    for (const x of [37, 91]) gem(x, 14, gold);
    const example = (use) => pieceName(exampleFor(use).s, plan.id % 10, (plan.id + 2) % 20);
    const pieces = memory?.items || [example(plan.use), example(plan.near)];
    pieces.forEach((item, n) => {
      if (n && item === pieces[0]) return;
      g.save();
      g.translate(n ? 76 : 4, 17);
      drawPiece(g, { item });
      g.restore();
    });
    box(13, 65, 102, 10, edge);
    tile(15, 67, 98, 6, 3, wall, cream);
    let active = true;
    loadArt().then((art) => {
      if (active) drawWalker(canvas, art, plan.guest.row, { x: 64, y: 60 });
    });
    return () => {
      active = false;
    };
  }, [plan, memory]);
  return (
    <canvas
      ref={ref}
      className="hs-memento"
      width="128"
      height="80"
      role="img"
      aria-label={(memory ? 'Album miniature' : 'Suggested corner') + ' · ' + plan.title}
    />
  );
}
function ToRoom({ plan, act, navigate, farm }) {
  const status = readyRoom(farm, plan);
  const invite = () => {
    if (!act({ type: 'invite', id: plan.id })) return;
    if (status.pair) navigate(plan.place, 'Welcome', status.centre);
    else {
      const sample = exampleFor(status.centre == null ? plan.use : plan.near);
      navigate(plan.place, 'Furnish', status.target ?? status.centre, sample.shape);
    }
  };
  return (
    <button className="hs-primary" onClick={invite}>
      {status.pair ? 'Walk to' : 'Prepare'} {roomLabels[plan.place].toLowerCase()}
    </button>
  );
}
function Description({ plan }) {
  const first = exampleFor(plan.use),
    other = exampleFor(plan.near);
  return (
    <>
      <strong>
        {plan.guest.name} · {plan.guest.job}
      </strong>
      <p>{plan.request}</p>
      <p>
        {labelFor(plan.use)} next to {labelFor(plan.near).toLowerCase()}. Try{' '}
        {first.shape.toLowerCase()} and {other.shape.toLowerCase()}, or a set with both uses.
      </p>
      <p>
        Finish · {plan.touch} · Bring 1 {plan.food}
      </p>
    </>
  );
}
export default function Visitors({ farm, act, navigate, focusName }) {
  const [chosen, select] = useState(() =>
    focusName && visits[focusName] ? Number(focusName) : suggestion(farm).id
  );
  const plan = visits[chosen],
    season = Math.floor(chosen / 7);
  const memory = farm.guestBook[chosen];
  const present = visiting(farm, plan.place);
  const total = Object.keys(farm.guestBook).length;
  const today = (farm.day - 1) % visits.length;
  return (
    <>
      <div className="hs-row hs-sides">
        <h3>Visitors’ book</h3>
        <strong>
          {total} / {visits.length} visits
        </strong>
        <button onClick={() => select(today)}>Today’s suggestion</button>
      </div>
      <p>
        Choose any season. Set out two neighbouring pieces, then walk over with something from the
        pantry. Each guest brings a thank-you gift once.
      </p>
      <div className="hs-split">
        <div className="hs-form">
          <Tabs
            label="Visit season"
            options={seasons}
            chosen={seasons[season]}
            pick={(s) => select(7 * seasons.indexOf(s))}
          />
          <div className="hs-guest-list">
            {visits.slice(season * 7, season * 7 + 7).map((p) => (
              <button key={p.id} aria-pressed={p === plan} onClick={() => select(p.id)}>
                <span>{p.title}</span>
                <small>
                  {farm.guestBook[p.id] ? 'Day ' + farm.guestBook[p.id].day : roomLabels[p.place]}
                </small>
              </button>
            ))}
          </div>
        </div>
        <div className="hs-ticket hs-form">
          <Memento {...{ plan, memory }} />
          <small>
            {memory ? 'Remembered on day ' + memory.day : 'Suggested corner'} ·{' '}
            {roomLabels[plan.place]}
          </small>
          <h3>{plan.title}</h3>
          {memory ? (
            <>
              <strong>{plan.guest.name}</strong>
              <p>{plan.after}</p>
              <small>Gift received · 2 {plan.gift}</small>
              {memory.dish && (
                <div className="hs-row hs-feature hs-shared">
                  <MealArt recipe={byRecipe[memory.dish]} />
                  <div>
                    <strong>Shared {memory.dish}</strong>
                    <button onClick={() => navigate('Kitchen', 'Cookbook', null, memory.dish)}>
                      Make it again
                    </button>
                  </div>
                </div>
              )}
              <button
                onClick={() =>
                  navigate(plan.place, 'Welcome', present?.id === plan.id ? present.at : memory.at)
                }
              >
                Revisit the room
              </button>
            </>
          ) : (
            <>
              <Description plan={plan} />
              <small>Gift · 2 {plan.gift}</small>
              <ToRoom {...{ plan, act, navigate, farm }} />
            </>
          )}
        </div>
      </div>
    </>
  );
}

function FinishRoom({ plan, place, farm, act }) {
  const needs = plan.finish.name === 'hang';
  const [slot, change] = useState(0);
  return (
    <>
      {needs && (
        <Pick
          label="Wall section"
          selected={slot}
          numeric
          onChange={change}
          options={styling(farm, place).hang.map((n, i) => i + 1 + ' · ' + wallPieces[n])}
        />
      )}
      <button onClick={() => act({ ...plan.finish, slot })}>Set {plan.touch.toLowerCase()}</button>
    </>
  );
}
function Host({ plan, farm, act, busy }) {
  const price = groceryPrices[plan.food];
  const [note, say] = useState('');
  function offer(name) {
    if (!act({ type: 'host', id: plan.id, name })) {
      say('Check the label. Your pantry is unchanged.');
    }
  }
  return (
    <div className="hs-form">
      <strong>Offer one from the pantry</strong>
      <Arabic name={plan.food} />
      <div className="hs-two">
        {plan.names.map((name) => (
          <button key={name} disabled={busy} onClick={() => offer(name)}>
            {name} × {farm.crops[name] || 0}
          </button>
        ))}
      </div>
      {!farm.crops[plan.food] && (
        <button disabled={farm.coins < price} onClick={() => act({ type: 'buy', name: plan.food })}>
          Buy {plan.food.toLowerCase()} · {price} coins
        </button>
      )}
      {note && <p role="status">{note}</p>}
    </div>
  );
}
export function GuestNote({ farm, place, index, act, navigate, walking, busy, controls }) {
  const plan = visits[farm.invitation],
    present = visiting(farm, place);
  if (!plan) {
    if (!present) return null;
    return (
      <section className="hs-ticket hs-form hs-company">
        <strong>{present.guest.name} · Here today</strong>
        <p>{present.after}</p>
        <small>Received 2 {present.gift}.</small>
        <div className="hs-row">
          {walking && present.at !== index && (
            <button disabled={busy} onClick={() => controls.current?.visit(present.at)}>
              {present.table != null ? 'Join at the table' : 'Walk to your visitor'}
            </button>
          )}
          <button onClick={() => navigate('Visitors', null, null, String(present.id))}>
            See visitors’ book
          </button>
        </div>
      </section>
    );
  }
  if (plan.place !== place)
    return (
      <button onClick={() => navigate('Visitors')}>
        Preparing {roomLabels[plan.place].toLowerCase()}
      </button>
    );
  const { centre, pair, target, dressed } = readyRoom(farm, plan, index);
  const item = exampleFor(centre == null ? plan.use : plan.near);
  return (
    <section className="hs-ticket hs-form hs-visit" aria-label="Invitation">
      <div className="hs-row hs-sides">
        <strong>{plan.title}</strong>
        <button onClick={() => act({ type: 'delayVisit' })}>Later</button>
      </div>
      <p>
        {plan.guest.name} · Gift of 2 {plan.gift}
      </p>
      {!pair ? (
        <>
          <p>
            {centre == null
              ? 'Find a ' + item.shape.toLowerCase() + '.'
              : 'Set a ' + item.shape.toLowerCase() + ' beside plot ' + (centre + 1) + '.'}
          </p>
          {target == null ? (
            <p>Move a piece to free up space first.</p>
          ) : (
            <button onClick={() => navigate(place, 'Furnish', target, item.shape)}>
              Find {item.shape.toLowerCase()} for plot {target + 1}
            </button>
          )}
        </>
      ) : !dressed ? (
        <FinishRoom {...{ plan, farm, place, act }} />
      ) : !walking ? (
        <button className="hs-primary" onClick={() => navigate(place, 'Welcome', centre)}>
          Walk to plot {centre + 1}
        </button>
      ) : index !== centre ? (
        <button disabled={busy} onClick={() => controls.current?.visit(centre)}>
          Walk to plot {centre + 1}
        </button>
      ) : (
        <Host key={plan.id} {...{ plan, act, farm, busy }} />
      )}
    </section>
  );
}
