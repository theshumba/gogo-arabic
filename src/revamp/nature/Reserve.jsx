import { noteMilestones, wildlifeMilestones } from '../progress/trades.js';
import { useEffect, useState, useRef } from 'react';
import { loadField, storageKey } from './field.js';
import './reserve.css';
import Ranch from './Pasture.jsx';
import Trails from './Trails.jsx';
import Outing from './Outing.jsx';
import Archive from './Archive.jsx';
import Museum from './Museum.jsx';
import Sanctuary from './Sanctuary.jsx';
import './wildlife.css';
const screens = { Shore: Outing, Trails, Fish: Archive, Museum, Sanctuary, Paddock: Ranch };
export default function Reserve({ onClose, sound, entry, onSection }) {
  const [state, setState] = useState(loadField);
  const [tab, setTab] = useState(
    () =>
      ({
        index: 'Fish',
        fish: 'Shore',
        paddocks: 'Paddock',
        trail: 'Trails',
        sanctuary: 'Sanctuary',
        museum: 'Museum',
      })[entry] ?? 'Shore'
  );
  const [lost, setLost] = useState(false);
  const container = useRef(null);
  const Current = screens[tab];
  function go(next) {
    setTab(next);
    onSection?.(
      {
        Shore: 'fish',
        Fish: 'index',
        Paddock: 'paddocks',
        Trails: 'trail',
        Museum: 'museum',
        Sanctuary: 'sanctuary',
      }[next]
    );
    container.current.scrollTop = 0;
    sound?.shot('page');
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
      <div className={tab === 'Trails' ? 'fg-book fg-wide' : 'fg-book'} ref={container}>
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
        <Current state={state} save={save} go={go} sound={sound} />
      </div>
    </section>
  );
}
