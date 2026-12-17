import { select as chooseKeeper, current as activeJob } from './keeperJobs.js';
import { useMemo, useRef, useState } from 'react';
import { Keeper } from './Keeper.jsx';
import { letter } from './stewardship.js';
import { readLook } from '../shell/looks.js';
import { FieldWord, Memory } from './FieldWords.jsx';
import { TrailBoard, Still } from './TrailBoard.jsx';
import { features, maps, atFeature } from './grounds.js';
import { snapshot, photograph, pin, photoLimit } from './album.js';
import { nextTide, restore, sites } from './field.js';
import { teams } from './rangers/benefit.js';
import { getTrailBonuses } from './companion.js';
import {
  aid,
  animalId,
  changeZone,
  checkGate,
  cleanBank,
  compost,
  entries,
  environment,
  finishVisit,
  gates,
  harvest,
  homeOf,
  invite,
  isDomestic,
  leadId,
  nextTrack,
  offerChoices,
  plant,
  plantNames,
  prepareRelease,
  restartTrail,
  saddle,
  selectSite,
  selectTrail,
  shortestLap,
  startLap,
  takeAlong,
  trace,
  trailGoal,
  waterGarden,
  wildlife,
  zone,
} from './wildlife.js';

function Album({ s, save, back }) {
  const [serial, select] = useState(null);
  const current = s.reserve.photos.find((p) => p.serial === serial) ?? s.reserve.photos[0];
  return (
    <>
      <div className="fg-row">
        <strong>
          Camera roll · {s.reserve.photos.length}/{photoLimit}
        </strong>
        <button onClick={back}>Back to trail</button>
      </div>
      {!current ? (
        <p>Take a photograph on a trail. Try a different tide for a change of light.</p>
      ) : (
        <>
          <Still view={current} download />
          <div className="fg-row">
            <strong>
              {current.guest ? wildlife[current.guest].name + ' · ' : ''}
              {sites[current.site]}
            </strong>
            <button aria-pressed={!!current.pinned} onClick={() => save(pin(s, current.serial))}>
              {current.pinned ? 'Unpin' : 'Pin picture'}
            </button>
          </div>
          <small>
            Pinned photographs stay in the book. When the roll fills up, the oldest unpinned view
            makes way for a new one.
          </small>
          <div className="fg-album">
            {s.reserve.photos.map((p) => (
              <button
                key={p.serial}
                aria-pressed={p.serial === current.serial}
                onClick={() => select(p.serial)}
              >
                <Still view={p} />
                {p.pinned ? 'Pinned · ' : ''}
                {p.guest ? wildlife[p.guest].name : sites[p.site]} · {p.serial}
              </button>
            ))}
          </div>
        </>
      )}
    </>
  );
}
function Habitat({ s, save, view, back }) {
  const z = zone(s),
    [kind, setKind] = useState(0),
    [message, show] = useState('');
  const stats = environment(s);
  const [guides, gardeners] = teams(s);
  function edit(next, text) {
    save(next);
    show(text);
  }
  function waitTide() {
    const next = nextTide(s);
    edit(
      next,
      next.reserve.gardenAwards.length > s.reserve.gardenAwards.length
        ? 'Four different blooms. A garden ribbon for this shore!'
        : 'The tide has turned. Check the new growth.'
    );
  }
  return (
    <>
      <div className="fg-row">
        <strong>{sites[s.site]} · Garden</strong>
        <button onClick={back}>Back to trail</button>
      </div>
      <div className="fg-trail-grid">
        <div>
          <Still view={{ ...view, goal: maps[s.site].items.garden }} />
          <div className="fg-row">
            <FieldWord id="hadiqa" />
            <strong>{stats.health}/12 habitat</strong>
          </div>
          <p>
            Water {stats.water}/4 · Reeds {stats.shade}/4 · Flower types {stats.mix}/4
          </p>
          <p className="fg-small">
            Frequent outings disturb the bank. Rest a tide or clear litter to recover. Clean water
            adds size marks. Reeds widen the net’s ring. Mixed blooms draw insects.
          </p>
          {guides + gardeners > 0 && (
            <p className="fg-small">
              Ranger rota · {z.localOutings ?? 0} outings here.
              {guides > 0 &&
                ' Visitors have a guide every ' + (guides === 2 ? 'second' : 'fourth') + ' outing.'}
              {gardeners > 0 &&
                ' The beds get water every ' + (gardeners === 2 ? 'second' : 'fourth') + ' outing.'}
            </p>
          )}
          <div className="fg-row">
            <button
              disabled={!z.pressure}
              onClick={() => edit(cleanBank(s), 'Cleared the bank and composted loose leaves.')}
            >
              Clear bank
            </button>
            <button
              disabled={stats.shade === 4}
              onClick={() => edit(restore(s), 'New reeds planted in the shallows.')}
            >
              Plant reeds
            </button>
          </div>
        </div>
        <div>
          <div className="fg-row">
            <label>
              Seed{' '}
              <select value={kind} onChange={(e) => setKind(Number(e.target.value))}>
                {plantNames.map((name, i) => (
                  <option key={name} value={i}>
                    {name}
                  </option>
                ))}
              </select>
            </label>
            <span>Compost · {z.compost}</span>
          </div>
          <div className="fg-beds">
            {z.plots.map((plot, i) => (
              <div className="fg-bed" key={i}>
                <strong>
                  {i + 1} · {plot ? plantNames[plot[0]] : 'Empty'}
                </strong>
                {plot ? (
                  <>
                    <small>
                      {['Seed', 'Sprout', 'Flowering'][plot[1]]}
                      {plot[2] ? ' · Wet' : ''}
                    </small>
                    {plot[1] === 2 ? (
                      <button
                        onClick={() =>
                          edit(
                            harvest(s, i),
                            'Collected ' + plantNames[plot[0]] + ' and composted the stalks.'
                          )
                        }
                      >
                        Harvest
                      </button>
                    ) : (
                      <button
                        disabled={!z.compost}
                        onClick={() => edit(compost(s, i), 'Compost has helped this bed grow.')}
                      >
                        Compost
                      </button>
                    )}
                  </>
                ) : (
                  <button
                    onClick={() =>
                      edit(
                        plant(s, i, kind),
                        plantNames[kind] + ' planted. Water it before the next tide.'
                      )
                    }
                  >
                    Sow {i + 1}
                  </button>
                )}
              </div>
            ))}
          </div>
          <div className="fg-row">
            <button
              disabled={!z.plots.some((p) => p && !p[2] && p[1] < 2)}
              onClick={() =>
                edit(waterGarden(s), 'All beds watered. Turn the tide to watch them grow.')
              }
            >
              Water beds
            </button>
            <button onClick={waitTide}>Next tide</button>
          </div>
          <p role="status" className="fg-caption">
            {message ||
              'Sow four different seeds. Water before each of two tides, then leave all four blooming for a ribbon.'}
          </p>
          <small>
            Harvested {z.harvest} · {s.reserve.gardenAwards.length}/6 garden ribbons
          </small>
        </div>
      </div>
    </>
  );
}

function Register({ s, save, back }) {
  return (
    <>
      <div className="fg-row">
        <strong>
          Tracks &amp; Wings · {Object.keys(s.reserve.book).length}/{entries.length}
        </strong>
        <button onClick={back}>Back to trail</button>
      </div>
      <p>Choose a trail to follow. Domestic animals may join you. Wild animals always stay free.</p>
      <div className="fg-notes">
        {entries.map((id) => {
          const record = s.reserve.book[id],
            profile = wildlife[id];
          return (
            <article key={id}>
              <strong>
                {profile.name} · {sites[homeOf(id)]}
              </strong>
              <p>{record ? profile.after : profile.signs[0]}</p>
              <small>
                {record ? 'Visits · ' + record.visits : 'Track missing'}
                {record?.rescued ? ' · Rescued and released' : ''}
              </small>
              <div className="fg-actions">
                <button
                  disabled={!!s.reserve.cup}
                  onClick={() => {
                    save(selectTrail(s, id));
                    back();
                  }}
                >
                  Track {profile.name.toLowerCase()}
                </button>
                {record && isDomestic(id) && (
                  <button
                    onClick={() => {
                      save(takeAlong(s, id));
                      back();
                    }}
                  >
                    Take along
                  </button>
                )}
              </div>
            </article>
          );
        })}
      </div>
    </>
  );
}

function Race({ s, save, jump, end }) {
  const z = zone(s),
    lap = z.lap;
  const todo = gates.filter((id) => !lap.seen.includes(id));
  return (
    <>
      <p>Visit each marker once. Pick the shortest route.</p>
      <div className="fg-row">
        <strong>
          {lap.steps} steps · Target {lap.par}
        </strong>
        <button onClick={end}>Leave race</button>
      </div>
      <div className="fg-choices">
        {todo.map((id) => (
          <button key={id} onClick={() => jump(maps[s.site].items[id])}>
            {features[id][0]}
          </button>
        ))}
      </div>
      <p className="fg-small">Your best here · {s.reserve.runs[s.site] ?? 'No time yet'}</p>
      <button onClick={() => save(startLap(s))}>Start again</button>
    </>
  );
}
function TrailActions({ s, commit, jump, note, show, open, go, house }) {
  const z = zone(s),
    next = nextTrack(s),
    id = animalId(s),
    entry = wildlife[id],
    status = environment(s);
  const [name, word] = features[next] ?? [];
  const target = trailGoal(s);
  const finish = () => commit(finishVisit(s), entry.after);
  const last = s.reserve.lastLap;
  if (z.lap)
    return (
      <Race
        s={s}
        save={(step) => commit(step, '')}
        jump={jump}
        end={() => commit(changeZone(s, { lap: null }), 'Race stopped.')}
      />
    );
  if (s.reserve.cup)
    return (
      <p>
        Finish the active cup before following tracks.{' '}
        <button onClick={() => go('Shore')}>Return to cup</button>
      </p>
    );
  return (
    <>
      {note && (
        <p role="status" className="fg-caption">
          {note}
        </p>
      )}
      {z.step === 'tracks' && (
        <>
          <strong>
            {entry.name} · Track {z.found + 1} of 3
          </strong>
          {!note && (
            <p>
              {z.found ? entry.signs[z.found - 1] : z.slot ? entry.signs[0] : maps[s.site].hint}
            </p>
          )}
          <p>Find the {name.toLowerCase()}.</p>
          <div className="fg-row">
            <FieldWord id={word} />
            <button className="fg-gold" onClick={() => jump(target)}>
              Go to {name.toLowerCase()}
            </button>
          </div>
          <small>
            Tap a landmark or focus the path and use the arrow keys. Enter looks beside you.
          </small>
        </>
      )}
      {z.step === 'report' && (
        <>
          <strong>Poaching report</strong>
          <p>{entry.report}</p>
          <FieldWord id="uballigh" />
          <p>
            <button className="fg-gold" onClick={() => jump(target)}>
              Tell the keeper
            </button>
          </p>
        </>
      )}
      {z.step === 'recover' && (
        <>
          <p>
            The keeper needs a quiet release site. Clear the bank to at least three water points and
            plant reeds or grow a flower.
          </p>
          <p>
            Water {status.water}/4 · Reeds {status.shade}/4 · Blooms {status.bloom}/4
          </p>
          <div className="fg-row">
            <button onClick={() => open('Garden')}>Tend the bank</button>
            <button
              disabled={status.water < 3 || (!status.shade && !status.bloom)}
              onClick={() =>
                commit(
                  prepareRelease(s),
                  'The keeper brings the ' + entry.name.toLowerCase() + ' back to the shore.'
                )
              }
            >
              Ready for release
            </button>
          </div>
        </>
      )}
      {z.step === 'invite' && (
        <>
          <strong>
            {entry.name} · {isDomestic(id) ? 'Meet the keeper' : 'Leave room'}
          </strong>
          <p>{entry.story}</p>
          <div className="fg-listen">
            {offerChoices(id).map((choice) => (
              <button
                key={choice}
                onClick={() => {
                  const after = invite(s, choice);
                  if (after === s) show('Try another way. ' + entry.story);
                  else
                    commit(
                      after,
                      isDomestic(id)
                        ? 'The keeper calls the animal over.'
                        : 'Stay back and let the animal settle.'
                    );
                }}
              >
                {aid[choice][0]}
              </button>
            ))}
          </div>
        </>
      )}
      {z.step === 'watch' && (
        <>
          <strong>
            {entry.name} · {isDomestic(id) ? 'Earn trust' : 'Watch quietly'}
          </strong>
          <p>Take a photograph now or finish the keeper’s checklist to enter the sighting.</p>
          <Memory id={id} round={z.round} complete={finish} />
        </>
      )}
      {z.step === 'complete' && (
        <>
          <strong>{entry.name} · Recorded</strong>
          {!note && <p>{entry.after}</p>}
          <FieldWord id={entry.word} />
          <div className="fg-actions">
            {isDomestic(id) && (
              <button
                onClick={() =>
                  commit(
                    takeAlong(s, id),
                    'Your companion is ready. Check the Sanctuary after outings.'
                  )
                }
              >
                Take along
              </button>
            )}
            {house && (
              <button
                onClick={() => {
                  house.change('town', chooseKeeper(house.book.town, id));
                  go('Yard');
                }}
              >
                {activeJob(house.book.town)
                  ? 'Resume keeper route'
                  : isDomestic(id)
                    ? 'Visit the yard'
                    : 'Visit the hide'}
              </button>
            )}
            <button onClick={() => commit(restartTrail(s), '')}>Track again</button>
            <button onClick={() => open('Register')}>Next animal</button>
            <button onClick={() => go('Sanctuary', 'rangers')}>Ranger station</button>
          </div>
        </>
      )}
      {last?.site === s.site && (
        <small>
          Last race · {last.steps} steps ·{' '}
          {last.steps <= last.par ? 'Gold' : last.steps <= last.par + 5 ? 'Silver' : 'Bronze'}
        </small>
      )}
    </>
  );
}

export default function Trails({ state: s, save, go, sound, house, destination }) {
  const board = useRef(null),
    container = useRef(null);
  const [travelling, setTravelling] = useState(false);
  const [page, setPage] = useState(
      ['gardenVisit', 'rangerGarden'].includes(destination) ? 'Garden' : 'Walk'
    ),
    [note, show] = useState(''),
    [dir, face] = useState(0);
  const [look] = useState(() => {
    try {
      return readLook().row;
    } catch {
      return 0;
    }
  });
  const view = useMemo(() => snapshot(s, look, dir), [s, look, dir]);
  const z = zone(s),
    m = maps[s.site],
    pet = getTrailBonuses(s),
    report = letter(s);
  const guest = animalId(s),
    other = m.guests[1 - z.slot];
  function commit(next, line) {
    save(next);
    show(line);
  }
  function open(key) {
    setTravelling(false);
    setPage(key);
    const scroll = container.current.closest('.fg-book');
    if (scroll) scroll.scrollTop = 0;
  }
  function back() {
    open('Walk');
    show('');
  }
  function move(next, target, heading) {
    face(heading);
    const name = atFeature(m, target);
    if (zone(next).lap) {
      const checked = checkGate(next, name);
      if (!zone(checked).lap)
        commit(checked, 'Finished in ' + checked.reserve.lastLap.steps + ' steps.');
      else commit(checked, '');
      return;
    }
    if (name === 'keeper' && z.step !== 'report' && !s.reserve.cup) {
      save(next);
      open('Keeper');
      return;
    }
    if (name === 'garden') {
      save(next);
      open('Garden');
      return;
    }
    if (name === 'pool' && target !== m.homes[z.slot]) {
      commit(next, 'The landing is clear. Visit Shore to cast a net.');
      return;
    }
    if (!name) {
      commit(next, target === m.homes[z.slot] ? wildlife[guest].signs[0] : '');
      return;
    }
    const [changed, text] = trace(next, name);
    if (changed !== next) sound?.shot('word-added');
    commit(changed, text);
  }
  function snap() {
    const after = photograph(s, view, board.current.frame());
    if (after === s) {
      show('All pictures are pinned. Unpin one in the album to make room.');
      return;
    }
    commit(after, 'Photograph ' + after.reserve.film + ' saved in the album.');
    sound?.shot('page');
  }
  return (
    <div className="fg-trails" ref={container}>
      {page === 'Keeper' ? (
        <Keeper s={s} save={save} view={view} go={go} sound={sound} open={open} back={back} />
      ) : page === 'Garden' ? (
        <Habitat s={s} save={save} view={view} back={back} />
      ) : page === 'Album' ? (
        <Album s={s} save={save} back={back} />
      ) : page === 'Register' ? (
        <Register s={s} save={save} back={back} />
      ) : (
        <>
          <div className="fg-row">
            <select
              aria-label="Trail"
              value={s.site}
              disabled={!!s.reserve.cup || !!z.lap || travelling}
              onChange={(e) => commit(selectSite(s, Number(e.target.value)), '')}
            >
              {sites.map((site, i) => (
                <option key={site} value={i}>
                  {site}
                </option>
              ))}
            </select>
            {!s.reserve.cup && !z.lap && (
              <button
                className={report.ready && !report.signed ? 'fg-gold' : ''}
                disabled={travelling}
                onClick={() => open('Keeper')}
              >
                Keeper’s letter{report.signed ? ' · Signed' : report.ready ? ' · Ready' : ''}
              </button>
            )}
            <button onClick={() => open('Register')}>Tracks &amp; Wings</button>
          </div>
          <div className="fg-trail-grid">
            <div>
              <TrailBoard
                ref={board}
                onTravel={setTravelling}
                s={s}
                view={view}
                sound={sound}
                onStop={move}
                onBump={() => show('The way is blocked. Try the open path.')}
              />
              <div className="fg-row">
                <button disabled={travelling} onClick={snap}>
                  Take photo
                </button>
                <button onClick={() => open('Album')}>Album · {s.reserve.photos.length}</button>
                <button onClick={() => open('Garden')}>Garden</button>
              </div>
            </div>
            <div>
              <fieldset className="fg-check" disabled={travelling}>
                <TrailActions
                  house={house}
                  key={s.site + '-' + guest}
                  s={s}
                  commit={commit}
                  jump={(target) => board.current.jump(target)}
                  note={note}
                  show={show}
                  open={open}
                  go={go}
                />
              </fieldset>
            </div>
          </div>
          {!z.lap && !s.reserve.cup && (
            <>
              <div className="fg-actions">
                <button onClick={() => commit(selectTrail(s, other), '')}>Track {other}</button>
                <button
                  onClick={() =>
                    commit(nextTide(s), 'The tide turns. The light changes every three tides.')
                  }
                >
                  Wait a tide
                </button>
                {pet.mount && (
                  <button onClick={() => commit(saddle(s), '')}>
                    {s.reserve.ride ? 'Dismount' : 'Ride ' + pet.name.toLowerCase()}
                  </button>
                )}
              </div>
              <p className="fg-small">
                {pet.id
                  ? pet.name + ' · ' + pet.role + (pet.trait ? ' · ' + pet.trait : '')
                  : wildlife[leadId(s)].name + ' · Visit Sanctuary for care.'}{' '}
                · Habitat {environment(s).health}/12
              </p>
              <details>
                <summary>
                  Survey race ·{' '}
                  {s.reserve.runs[s.site]
                    ? 'Best ' + s.reserve.runs[s.site] + ' steps'
                    : 'Four markers'}
                </summary>
                <p>
                  Find the shortest route through four landmarks. The keeper can do it in{' '}
                  {shortestLap(m)} steps. There is no time limit.
                </p>
                <button onClick={() => commit(startLap(s), '')}>Start survey race</button>
              </details>
            </>
          )}
        </>
      )}
    </div>
  );
}
