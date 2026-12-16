import { useMemo, useState } from 'react';
import { latestPlate, plateSummary } from './dishLabels.js';
import { byRecipe, seedBank } from './catalog.js';
import { fromCrop } from './pickings.js';
import { houseCall, tastingRooms, replyFor, placeCards } from './tableCall.js';
import { Pick } from './Common.jsx';
import { Vocabulary } from './StreetPanel.jsx';
import { WORDS } from '../../data/opening/learning.js';

function PlaceCard({ meal }) {
  const [shown, reveal] = useState('');
  const [count, advance] = useState(0);
  const cards = placeCards(byRecipe[meal.name], meal.plate);
  const shift = (meal.day + meal.name.length) % cards.length;
  const options = [...cards.slice(shift), ...cards.slice(0, shift)];
  const goal = cards[count];
  const correct = shown && cards[count - 1] === shown;
  return (
    <div className="hs-form">
      <small role="status">
        {goal
          ? 'Place cards · Find “' + WORDS[goal].en + '” · ' + count + '/3'
          : 'All three matched. Tap a card to read it again.'}
      </small>
      <div className="hs-row hs-word-choices">
        {options.map((id) => (
          <button
            key={id}
            aria-pressed={id === shown}
            onClick={() => {
              reveal(id);
              if (goal === id) advance(count + 1);
            }}
          >
            <bdi dir="rtl" lang="ar">
              {WORDS[id].ar}
            </bdi>
          </button>
        ))}
      </div>
      {shown && (
        <>
          <Vocabulary id={shown} />
          {goal && (
            <small>
              {correct ? 'Matched. Try the next card.' : 'Read that one again, then try another.'}
            </small>
          )}
        </>
      )}
    </div>
  );
}
function thanks(call) {
  return call.gift
    ? 'Take home ' + call.count + ' ' + call.gift.toLowerCase()
    : call.memory?.giftDay
      ? 'Already thanked you today'
      : '';
}

export function MealNote({ farm, meal, navigate }) {
  const msg = farm.suppers?.[farm.privateGuest?.id];
  const crop = meal.plate?.picking?.name;
  return (
    <div className="hs-form">
      {meal.plate && <small>{plateSummary(meal.plate)}</small>}
      {msg?.day === farm.day && msg.plate.name === meal.name && (
        <div className="hs-plate-note">
          <p>
            {farm.privateGuest.guest.name} · {replyFor(msg)}
          </p>
          {msg.gift && (
            <strong>
              In your pantry · +{msg.count} {msg.gift}
            </strong>
          )}
        </div>
      )}
      <PlaceCard key={meal.day + meal.name} meal={meal} />
      {seedBank[crop] && (
        <button onClick={() => navigate('Garden', 'Plant', null, crop)}>Grow {crop} again</button>
      )}
    </div>
  );
}
export function SharedOffer({ farm, name }) {
  const guest = farm.privateGuest;
  const plate = latestPlate(farm, name);
  if (!guest) return plate ? <small>{plateSummary(plate)}</small> : null;
  const call = houseCall(farm, { id: farm.privateRoom, host: guest.guest }, name);
  return (
    <>
      {plate && <small>{plateSummary(plate)}</small>}
      {call.gift && (
        <p>
          {call.favourite ? 'A favourite' : 'On today’s menu'} · {thanks(call)}
        </p>
      )}
    </>
  );
}
export function MealMemory({ farm, host }) {
  const memory = farm.suppers?.[host.id];
  if (!memory || memory.day === farm.day) return null;
  return (
    <details>
      <summary>
        At the table with {host.name} · {memory.visits} {memory.visits === 1 ? 'day' : 'days'}
      </summary>
      <p>
        {memory.plate.name} on day {memory.day}
      </p>
      {memory.plate.picking && <p>From your harvest · {fromCrop(memory.plate.picking)}</p>}
      <p>{replyFor(memory)}</p>
    </details>
  );
}
export function CarryDish({ farm, name, enterDoor }) {
  const options = useMemo(() => tastingRooms(farm, name), [farm, name]);
  const [chosen, pick] = useState('');
  const plate = latestPlate(farm, name);
  const order = options.find((r) => key(r) === chosen) || options[0];
  function key({ door }) {
    return door.place + ' ' + (door.i + 1);
  }
  return (
    <div className="hs-plate-note">
      {plate && <small>{plateSummary(plate)}</small>}
      {order && (
        <div className="hs-carry">
          <Pick
            label="Neighbour"
            numeric
            options={options.map((r) => r.door.host.name + ' · ' + r.door.id + ' · ' + key(r))}
            onChange={(i) => pick(key(options[i]))}
            selected={options.indexOf(order)}
          />
          <p>
            {order.door.id} · {order.category} today{order.favourite ? ' · Favourite food' : ''}
          </p>
          {order.gift ? (
            <strong>{thanks(order)}</strong>
          ) : !order.prepared ? (
            <small>Handmade dishes or your own harvest can earn pantry gifts.</small>
          ) : null}
          <button
            onClick={() =>
              enterDoor(order.door.place, order.door.i, null, { name, at: order.spot.i })
            }
          >
            Take to {order.door.host.name}
          </button>
        </div>
      )}
    </div>
  );
}
