import { readBadges } from './benefits.js';
import { noteMilestones, wildlifeMilestones } from '../progress/trades.js';
import { useEffect, useState, useRef, useMemo } from 'react';
import { loadField, storageKey } from './field.js';
import './reserve.css';
import Ranch from './Pasture.jsx';
import Trails from './Trails.jsx';
import Outing from './Outing.jsx';
import Archive from './Archive.jsx';
import Museum from './Museum.jsx';
import Sanctuary from './Sanctuary.jsx';
import './wildlife.css';
import Yard from './Yard.jsx';
import Gallery from './circuit/Gallery.jsx';
import Circuit from './circuit/Circuit.jsx';
import { align } from './calendar.js';
import { useHousehold } from '../household/useHousehold.js';
import { nextDay } from '../town/town.js';
const screens = {
  Shore: Outing,
  Trails,
  Fish: Archive,
  Museum,
  Sanctuary,
  Paddock: Ranch,
  Yard,
  Trials: Yard,
  League: Circuit,
  Gallery,
};
export default function Reserve({ onClose, sound, entry, onSection, onActivity }) {
  const house = useHousehold();
  const [loaded, setState] = useState(loadField);
  const today = house.book.town;
  const state = useMemo(() => readBadges(align(loaded, today.day), today), [loaded, today]);
  const [destination, setDestination] = useState(entry);
  const [tab, setTab] = useState(
    () =>
      ({
        index: 'Fish',
        fish: 'Shore',
        paddocks: 'Paddock',
        shelter: 'Paddock',
        trail: 'Trails',
        sanctuary: 'Sanctuary',
        rangers: 'Sanctuary',
        rangerGarden: 'Trails',
        rangerTrail: 'Trails',
        museum: 'Museum',
        cabinets: 'Museum',
        fossils: 'Museum',
        shoreVisit: 'Shore',
        gardenVisit: 'Trails',
        yard: 'Yard',
        fieldTrials: 'Trials',
        league: 'League',
        gallery: 'Gallery',
      })[entry] ?? 'Shore'
  );
  const [lost, setLost] = useState(false);
  const container = useRef(null);
  const Current = screens[tab];
  function remember(name) {
    setDestination(name);
    onSection?.(name);
  }
  function go(next, focus) {
    setTab(next);
    remember(
      focus ||
        {
          Shore: 'fish',
          Fish: 'index',
          Paddock: 'paddocks',
          Trails: 'trail',
          Museum: 'museum',
          Yard: 'yard',
          Trials: 'fieldTrials',
          League: 'league',
          Gallery: 'gallery',
          Sanctuary: 'sanctuary',
        }[next]
    );
    container.current.scrollTop = 0;
    sound?.shot('page');
  }
  function advanceDay(base = state) {
    if (!house.change('town', nextDay(today))) return false;
    save(align(base, today.day + 1));
    return true;
  }
  function save(next) {
    setState(next);
    try {
      localStorage.setItem(storageKey, JSON.stringify(next));
      noteMilestones(wildlifeMilestones(next));
      setLost(false);
    } catch {
      setLost(true);
    }
  }
  useEffect(() => {
    const close = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', close);
    return () => window.removeEventListener('keydown', close);
  }, [onClose]);
  return (
    <section className="fg" role="dialog" aria-modal="true" aria-label="Field guide">
      <div
        className={
          tab === 'Sanctuary' && destination === 'rangers'
            ? 'fg-book fg-rangers'
            : tab === 'Paddock' && destination === 'shelter'
              ? 'fg-book fg-shelter'
              : tab === 'Museum' && destination === 'cabinets'
                ? 'fg-book fg-curator'
                : tab === 'League' || tab === 'Gallery'
                  ? 'fg-book fg-circuit'
                  : tab === 'Trails'
                    ? 'fg-book fg-wide'
                    : tab === 'Yard' || tab === 'Trials'
                      ? 'fg-book fg-yard'
                      : 'fg-book'
        }
        ref={container}
      >
        <header className="fg-row">
          <h2>Field guide</h2>
          <button onClick={onClose}>Back to game</button>
        </header>
        <nav>
          {Object.keys(screens).map((key) => (
            <button key={key} aria-pressed={key === tab} onClick={() => go(key)}>
              {key}
            </button>
          ))}
        </nav>
        {lost && <p role="alert">Storage unavailable. This visit cannot be saved.</p>}
        {house.warning && <p role="alert">{house.warning}</p>}
        {((tab === 'Shore' && destination === 'shoreVisit') ||
          (tab === 'Trails' && destination === 'gardenVisit')) && (
          <button className="fg-gold" onClick={() => go('Museum', 'cabinets')}>
            Return to six windows
          </button>
        )}
        {tab === 'Trails' && ['rangerGarden', 'rangerTrail'].includes(destination) && (
          <button className="fg-gold" onClick={() => go('Sanctuary', 'rangers')}>
            Back to ranger station
          </button>
        )}
        <Current
          key={tab}
          {...{ remember, destination, onActivity }}
          state={state}
          save={save}
          go={go}
          sound={sound}
          house={house}
          tab={tab}
          advanceDay={advanceDay}
        />
      </div>
    </section>
  );
}
