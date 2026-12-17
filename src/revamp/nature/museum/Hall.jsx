import { useMemo, useState, useRef, useEffect } from 'react';
import { where, museumTotals, saveRoom } from './catalogue.js';
import { sites, track, gear } from '../field.js';
import { SPECIES } from '../catalogue.js';
import { selectSite } from '../wildlife.js';
import { insects, insectRoute, followBug } from '../insects.js';
import { headings } from './visitors.js';
import { lamps } from './window.js';
import Panorama from './Panorama.jsx';
import { Invitations, SchoolDay } from './Invitation.jsx';
import { Cataloguer } from './Cataloguer.jsx';

export default function Hall({ state, save, go, onActivity, openFossils, house }) {
  const site = where(state);
  const farm = house?.book?.farm;
  const [note, tell] = useState('');
  const [photo, setPhoto] = useState(false);
  const frame = useRef(null),
    choices = useRef(null),
    tour = useRef(null);
  const summary = useMemo(() => museumTotals(state, farm), [state, farm]);
  const hall = summary.rooms[site];
  const { room, labels, items, count, guest } = hall;
  const picture = useMemo(
    () => (photo ? { ...hall, items: hall.items.map((it) => ({ ...it, selected: false })) } : hall),
    [photo, hall]
  );
  function reveal(ref, focus = false) {
    const el = ref.current;
    if (!el) return;
    if (focus) el.focus({ preventScroll: true });
    const pane = el.closest('.fg-book');
    if (!pane) return;
    const y = el.getBoundingClientRect().top - pane.getBoundingClientRect().top;
    if (y < 5 || y > Math.max(40, pane.clientHeight * 0.22)) pane.scrollTop += y - 14;
  }
  useEffect(() => {
    reveal(frame);
  }, [site, photo]);
  function act(command) {
    const next = saveRoom(state, farm, site, command);
    if (!next || next === state) return;
    save(next);
    const { type, kind } = command;
    if (type === 'attach') {
      const name = hall.sources[kind].find((v) => v.id === command.id).name;
      tell(
        name +
          ' is on view.' +
          (count === 4 && room.shown[kind] == null ? ' A class can visit now.' : '')
      );
      requestAnimationFrame(() => reveal(frame, true));
    } else if (type === 'invite') {
      tell('The class is on the way.');
      requestAnimationFrame(() => reveal(choices, true));
    } else if (type === 'welcome') {
      tell(guest.thanks);
      requestAnimationFrame(() => reveal(frame, true));
    } else if (type === 'store') tell('Back in the notebook. You can put it on view again.');
    else if (type === 'pause') tell('Your display is back.');
    else if (type === 'swap') tell(headings[kind] + ' moved to case ' + (command.slot + 1) + '.');
    else if (type === 'choose' || type === 'enter') tell('');
  }
  function select(kind) {
    act({ type: 'choose', kind });
    setPhoto(false);
    requestAnimationFrame(() => reveal(choices, true));
  }
  function leave(kind) {
    const base = saveRoom(state, farm, site, { type: 'choose', kind });
    if (kind === 0) {
      save(base);
      openFossils();
      return;
    }
    if (kind === 3) {
      save(base);
      onActivity('homestead', 'press-' + site);
      return;
    }
    if (base.reserve.cup || (base.contest && base.contest.length < 3)) return;
    if (kind === 4) {
      save(selectSite(base, site));
      go('Trails', 'gardenVisit');
      return;
    }
    if (kind === 1) {
      const find = (known) =>
        SPECIES.findIndex((_, id) => gear(id).site === site && (!known || !base.guide[id]));
      const next = find(true);
      save(track(base, next < 0 ? find(false) : next));
    } else {
      const find = (known) =>
        insects.findIndex(
          (_, id) => insectRoute(id).site === site && (!known || !base.bugs.includes(id))
        );
      const next = find(true);
      save(followBug(base, next < 0 ? find(false) : next));
    }
    go('Shore', 'shoreVisit');
  }
  const selection = room.focus;
  return (
    <section className="mu-hall" aria-label="Six windows">
      <div ref={frame} tabIndex={-1} className="mu-head">
        <div className="mu-inline">
          <label>
            Window
            <select
              aria-label="Museum window"
              value={site}
              onChange={(e) => {
                save(saveRoom(state, farm, +e.target.value, { type: 'enter' }));
                tell('');
              }}
            >
              {sites.map((name, n) => (
                <option key={n} value={n}>
                  {name}
                </option>
              ))}
            </select>
          </label>
          <button aria-pressed={photo} onClick={() => setPhoto(!photo)}>
            {photo ? 'Keep arranging' : 'Photo'}
          </button>
        </div>
        <small>
          Here · {count}/5 · On view {summary.cases}/30 · Plant prints {summary.prints}/24 · School
          visits {summary.tickets}/12
        </small>
      </div>
      <div className={'mu-tables' + (photo ? ' mu-photo' : '')}>
        <div>
          <Panorama hall={picture} select={select} photo={photo} />
          {photo ? (
            <div className="mu-inline">
              {lamps.map((v, id) => (
                <button
                  key={v}
                  aria-pressed={room.light === id}
                  onClick={() => act({ type: 'lamp', id })}
                >
                  {v}
                </button>
              ))}
            </div>
          ) : (
            <>
              <div className="mu-select" aria-label="Cases from left to right">
                {items.map(({ kind }, i) => (
                  <button key={kind} onClick={() => select(kind)} aria-pressed={kind === selection}>
                    <span>
                      {i + 1} · {headings[kind]}
                    </span>
                    <small>
                      {labels[kind]?.name ??
                        (hall.sources[kind].length ? 'Ready to label' : 'Empty')}
                    </small>
                  </button>
                ))}
              </div>
              {!guest && count === 5 && (
                <button className="fg-gold" onClick={() => reveal(tour, true)}>
                  School visits · {room.tickets.length}/2
                </button>
              )}
            </>
          )}
        </div>
        {!photo && (
          <div className="mu-notes" ref={choices} tabIndex={-1}>
            <p className={note ? 'mu-status' : ''} role="status">
              {note}
            </p>
            {guest ? (
              <SchoolDay key={site + '-' + room.visit} {...{ hall, act }} />
            ) : (
              <Cataloguer
                key={[site, selection, room.shown[selection]].join('.')}
                {...{ hall, state, act, leave, onActivity }}
                advance={() => select(room.order.find((k) => room.shown[k] == null))}
              />
            )}
          </div>
        )}
      </div>
      {!guest && !photo && (
        <div ref={tour} tabIndex={-1}>
          <Invitations hall={hall} act={act} />
        </div>
      )}
    </section>
  );
}
