import { WORDS } from '../../data/opening/learning.js';
import { FieldWord } from './FieldWords.jsx';
import { signed, request, stampJob, available, localHabitat } from './rooms.js';
import { companions, companionCare } from './companion.js';
import { selectTrail, wildlife } from './wildlife.js';
import { origin } from './keeperJobs.js';

function ShelfCard({ keys, show }) {
  return (
    <div className="y-inline y-word">
      {keys.map((k) => (
        <FieldWord key={k} id={k} explain={show} listen={false} />
      ))}
    </div>
  );
}
export default function Desk({ s, save, t, id, go, close }) {
  const day = t.day;
  const { hide, info, record: r, grid, answers, slips } = request(s, id, day);
  const done = signed(s, id, day);
  const { pressure, reeds } = localHabitat(s, id);
  const pet = companionCare(s, id);
  const put = (tile) => save(stampJob(s, id, day, tile));
  return (
    <div className="y-desk">
      <div className="fg-row">
        <strong>{info.title}</strong>
        <button onClick={close}>Shift board</button>
      </div>
      {hide ? (
        <p>
          {origin(id)} · Reeds {reeds}/4 · Disturbance {pressure}/8
        </p>
      ) : pet ? (
        <p>
          {companions[id].name} · Bond {pet.bond}/30 ·{' '}
          {pet.needs.some(Boolean) ? 'Waiting for care' : 'Rested'}
        </p>
      ) : null}
      {!available(s, id) ? (
        <>
          <p>
            {hide
              ? 'Visit the tracker first. Wild animals stay outside with the patrol.'
              : 'Meet this partner on a trail before helping in the shelter.'}
          </p>
          <button
            disabled={!!s.reserve.cup}
            onClick={() => {
              save(selectTrail(s, id));
              go('Trails');
            }}
          >
            Follow {wildlife[id].name.toLowerCase()} tracks
          </button>
          {s.reserve.cup && <p>Finish your cup at the shore to open tracking.</p>}
        </>
      ) : done ? (
        <div role="status" className="fg-caption">
          <strong>
            {hide ? 'Watch filed' : 'Order packed'} · {r.visits} visits
          </strong>
          <p>
            {hide
              ? 'The garden team cleared the bank, watered the plots and tended the reeds.'
              : 'The keeper takes care of your partner. Two extra turns are ready for today’s trials.'}
          </p>
          <p>
            {r.mistakes} corrections · {r.help ? 'Guided' : 'No hints'}
          </p>
          <small>Another request arrives tomorrow.</small>
        </div>
      ) : (
        <>
          <p>“{info.ask}”</p>
          <div className="fg-caption">
            <strong>
              {hide ? 'View' : 'Parcel'} {r.index + 1} / 3
            </strong>
            <ShelfCard keys={slips[r.index]} show={r.help} />
            <small>
              {hide ? 'Choose the view with both labels.' : 'Find the item and its count.'}
            </small>
          </div>
          <div className="y-shelves">
            {grid.map(([a, b], i) => (
              <button
                key={i}
                onClick={() => put(i)}
                disabled={answers.slice(0, r.index).includes(i)}
              >
                <strong>{WORDS[a].en}</strong>
                <br />
                {hide ? WORDS[b].en : b.slice(4)}
              </button>
            ))}
          </div>
          <div aria-live="polite">
            {r.mistakes > 0 ? <p>{r.mistakes} corrections · Check both labels.</p> : null}
          </div>
          {!r.help && <button onClick={() => put('help')}>Show meanings</button>}
          <p>
            {hide
              ? 'The gardeners will help here. They clear up to four marks, water the plots and restore a reed bed.'
              : 'Finish three parcels for a care visit and two extra turns in today’s trials.'}
          </p>
        </>
      )}
    </div>
  );
}
