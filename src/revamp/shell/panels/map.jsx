import { useEffect, useState } from 'react';
import LAYOUT from './map-layout.json';
import { WORLDS, worldOf, districtOf, reachedWorlds, districtDone, masterDone } from '../../atlas.js';
import './map.css';

// The world map (approved mockup "World map"): the eight worlds as one road across a parchment chart.
// Reached worlds are drawn and named, the current one carries the pin, later ones stay quiet shapes.
// The chart (scripts/revamp/art/world_map.py) is shown only at a whole-number scale. No fast travel.
const UI = `${import.meta.env.BASE_URL}assets/revamp/ui/`;
const [MW, MH] = LAYOUT.size;
const SIDE = 330;

function wholeScale() {
  if (typeof window === 'undefined') return { s: 1, wide: true };
  const vw = window.innerWidth, vh = window.innerHeight;
  const wide = vw >= 820;
  const w = wide ? vw - 32 - 28 - 8 - SIDE - 18 - 16 : vw - 16 - 20 - 8 - 8;
  const h = wide ? vh - 32 - 28 - 8 - 52 - 16 : vh * 0.4;
  return { s: Math.max(1, Math.min(4, Math.floor(Math.min(w / MW, h / MH)))), wide };
}

function useWholeScale() {
  const [fit, setFit] = useState(wholeScale);
  useEffect(() => {
    const onResize = () => setFit(wholeScale());
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);
  return fit;
}

function Tick({ done }) {
  return <img className="mp-tick" src={`${UI}${done ? 'map-tick' : 'map-box'}.png`} alt={done ? 'finished' : 'not finished yet'} />;
}

function WorldSheet({ world, opening, placeId, here, onClose }) {
  const index = WORLDS.indexOf(world);
  const standing = districtOf(placeId);
  const finished = world.districts.filter((d) => districtDone(opening, d)).length;
  return (
    <div className="mp-sheet">
      <div className="mp-sheet-scroll">
      <div className="mp-sheet-num">World {index + 1} of {WORLDS.length}{here ? ' · you are here' : ''}</div>
      <div className="mp-sheet-ar" lang="ar">{world.ar}</div>
      <div className="mp-sheet-en">{world.en}</div>
      <div className="mp-sheet-count">{finished} of {world.districts.length} districts finished</div>
      <ul className="mp-districts">
        {world.districts.map((d) => (
          <li key={d.id} className={`mp-district${districtDone(opening, d) ? ' done' : ''}`}>
            <Tick done={districtDone(opening, d)} />
            <span className="mp-district-names">
              {d.ar && <span className="mp-district-ar" lang="ar">{d.ar}</span>}
              <span className="mp-district-en">{d.en}</span>
            </span>
            {standing === d && <span className="mp-district-here">here</span>}
          </li>
        ))}
      </ul>
      <div className={`mp-master${masterDone(opening, world) ? ' done' : ''}`}>
        <Tick done={masterDone(opening, world)} />
        <span className="mp-district-names">
          <span className="mp-district-en">{world.master.who}&apos;s challenge <span lang="ar" className="mp-master-ar">{world.master.whoAr}</span></span>
          <span className="mp-master-note">{masterDone(opening, world) ? 'Passed: the manuscript page is yours.' : 'After all six districts.'}</span>
        </span>
      </div>
      </div>
      <div className="mp-actions"><button type="button" className="btn" onClick={onClose}>Back</button></div>
    </div>
  );
}

function MapPanel({ opening, placeId, onClose, sound }) {
  const reached = reachedWorlds(opening, placeId);
  const current = worldOf(placeId) || reached[reached.length - 1];
  const [selectedId, setSelectedId] = useState(current.id);
  const selected = reached.find((w) => w.id === selectedId) || current;
  const { s, wide } = useWholeScale();

  const pick = (id) => { if (id !== selectedId) sound?.shot?.('page'); setSelectedId(id); };
  useEffect(() => {
    const onKey = (e) => {
      if (['Escape', 'KeyX'].includes(e.code)) { onClose(); return; }
      const step = { ArrowLeft: -1, ArrowUp: -1, ArrowRight: 1, ArrowDown: 1 }[e.code];
      if (!step) return;
      e.preventDefault();
      const i = reached.indexOf(selected);
      const next = reached[(i + step + reached.length) % reached.length];
      if (next !== selected) { sound?.shot?.('page'); setSelectedId(next.id); }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose, reached, selected, sound]);

  const px = (v) => `${v * s}px`;
  const here = LAYOUT.worlds[current.id].here;
  return (
    <div className={`mp${wide ? ' mp-wide' : ''}`} role="dialog" aria-label="World map">
      <div className="mp-frame">
        <div className="mp-head">
          <span className="mp-title">Map <span lang="ar">خَرِيطَةٌ</span></span>
          <span className="mp-count">{reached.length} of {WORLDS.length} worlds reached</span>
          <button type="button" className="mp-x" aria-label="Close the map" onClick={onClose}>X</button>
        </div>
        <div className="mp-body" style={{ '--s': s, '--mp-side': `${SIDE}px` }}>
          <div className="mp-chart" style={{ width: px(MW), height: px(MH) }}>
            <img className="mp-layer" src={`${UI}world-map.png`} alt="" />
            {reached.map((w) => <img key={w.id} className="mp-layer" src={`${UI}world-map-${w.id}.png`} alt="" />)}
            <img className="mp-here" src={`${UI}map-here.png`} alt="You are here"
              style={{ left: px(here[0]), top: px(here[1]), width: px(LAYOUT.here[0]), height: px(LAYOUT.here[1]) }} />
            {reached.map((w) => {
              const [bx, by, bw, bh] = LAYOUT.worlds[w.id].box;
              return (
                <button type="button" key={w.id} className={`mp-hit${w === selected ? ' on' : ''}`} aria-label={`${w.en}: show its districts`}
                  aria-pressed={w === selected} onClick={() => pick(w.id)}
                  style={{ left: px(bx), top: px(by), width: px(bw), height: px(bh) }} />
              );
            })}
            {s >= 2 && reached.map((w) => {
              const [lx, ly] = LAYOUT.worlds[w.id].label;
              return (
                <div key={w.id} className={`mp-label${w === current ? ' here' : ''}${w === selected ? ' on' : ''}`} style={{ left: px(lx), top: px(ly) }}>
                  <span className="mp-label-ar" lang="ar">{w.ar}</span>
                  <span className="mp-label-en">{w.en}</span>
                </div>
              );
            })}
          </div>
          {!wide && (
            <div className="mp-journey">
              {WORLDS.map((w, i) => (reached.includes(w) ? (
                <button type="button" key={w.id} className={`mp-stop${w === selected ? ' on' : ''}${w === current ? ' here' : ''}`} onClick={() => pick(w.id)}>
                  <span className="mp-stop-n">{i + 1}</span><span className="mp-stop-ar" lang="ar">{w.ar}</span>
                </button>
              ) : <span key={w.id} className="mp-stop unknown" aria-label={`World ${i + 1}, not reached yet`}><span className="mp-stop-n">{i + 1}</span>not reached yet</span>))}
            </div>
          )}
          <WorldSheet world={selected} opening={opening} placeId={placeId} here={selected === current} onClose={onClose} />
        </div>
      </div>
    </div>
  );
}

export default {
  id: 'map',
  order: 40,
  label: 'Map',
  ar: 'خَرِيطَةٌ',
  // Useful once there is a second world on it: the Ancient Library is reached.
  unlocked: (opening) => reachedWorlds(opening).length > 1,
  Panel: MapPanel,
};
