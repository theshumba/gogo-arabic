import { useRef, useState } from 'react';
import { useSettings, writeSettings, TEXT_SPEEDS, TEXT_SPEED_ORDER } from './settings.js';
import { Offline } from '../keepsake/Offline.jsx';
import { offlineEdition } from '../keepsake/offline.js';
import { Shelf } from '../keepsake/Shelf.jsx';
import { useNavKeys } from './keys.js';

function Switch({ id, label, note, on, onToggle }) {
  return (
    <button type="button" role="switch" aria-checked={on} data-nav className="srow" data-setting={id} onClick={onToggle}>
      <span className="srow-text"><span className="srow-label">{label}</span>{note && <span className="srow-note">{note}</span>}</span>
      <span className={`toggle${on ? ' on' : ''}`} aria-hidden="true" />
    </button>
  );
}

/** Settings (approved mockup), only the ones that really change the game. */
export function SettingsScreen({ sound, onClose, over, opening, onRestore }) {
  const [shelf, setShelf] = useState(false);
  const ref = useRef(null);
  const settings = useSettings();
  const [muted, setMuted] = useState(Boolean(sound?.muted));
  const speedAt = TEXT_SPEED_ORDER.indexOf(settings.textSpeed);
  const setSpeed = (delta) => {
    const next = TEXT_SPEED_ORDER[Math.min(TEXT_SPEED_ORDER.length - 1, Math.max(0, speedAt + delta))];
    writeSettings({ textSpeed: next });
  };
  const cycleSpeed = (e) => {
    // A tap on the left third slows the text, anywhere else speeds it up; at the end it wraps round.
    const box = e.currentTarget.getBoundingClientRect();
    const left = e.detail > 0 && e.clientX < box.left + box.width / 3;
    if (left) setSpeed(-1);
    else if (speedAt === TEXT_SPEED_ORDER.length - 1) writeSettings({ textSpeed: TEXT_SPEED_ORDER[0] });
    else setSpeed(1);
  };
  useNavKeys(ref, {
    active: !shelf,
    onBack: onClose,
    axis: 'vertical',
    onKey: (e, el) => {
      if (el?.dataset.setting !== 'textSpeed' || !['ArrowLeft', 'ArrowRight'].includes(e.code)) return false;
      e.preventDefault();
      setSpeed(e.code === 'ArrowLeft' ? -1 : 1);
      return true;
    },
  });
  const toggleSound = () => { sound?.setMuted(!muted); setMuted(!muted); };

  if (shelf==='offline') return <Offline over={over} onClose={()=>setShelf(false)}/>;
  if (shelf) return <Shelf over={over} opening={opening} onClose={()=>setShelf(false)} onRestore={onRestore}/>;
  return (
    <div className={over ? 'screen-dim' : 'screen-night'}>
      <div className="ppanel settings" ref={ref} role="dialog" aria-label="Settings">
        <h1 className="ptitle">Settings <span className="ptitle-ar-inline" lang="ar">الْإِعْدَادَاتُ</span></h1>
        <div className="srows">
          <Switch id="sound" label="Game sound" note="Turn off voices, footsteps and background sound to play quietly with text." on={!muted} onToggle={toggleSound} />
          <div className="srow srow-pick">
            <span className="srow-text"><span className="srow-label" id="speed-label">Text speed</span><span className="srow-note">How fast English lines appear. Arabic always comes in word by word.</span></span>
            <button type="button" className="pick" data-nav data-setting="textSpeed" aria-labelledby="speed-label speed-value" onClick={cycleSpeed}>
              <i className="tri tri-l" aria-hidden="true" /><span id="speed-value">{TEXT_SPEEDS[settings.textSpeed].label}</span><i className="tri tri-r" aria-hidden="true" />
            </button>
          </div>
          <Switch id="calmTrials" label="Trials without a timer first" note="Every trial offers the calm way first. You can still choose a timer." on={settings.calmTrials} onToggle={() => writeSettings({ calmTrials: !settings.calmTrials })} />
          <Switch id="largeText" label="Larger text" note="Bigger letters in the text box, menus and word book." on={settings.largeText} onToggle={() => writeSettings({ largeText: !settings.largeText })} />
          <Switch id="reducedMotion" label="Reduce motion" note="Text appears at once. No fades, flicker or swimming fish." on={settings.reducedMotion} onToggle={() => writeSettings({ reducedMotion: !settings.reducedMotion })} />
          {offlineEdition()&&<button type="button" data-nav className="srow" onClick={()=>setShelf('offline')}><span className="srow-text"><span className="srow-label">Offline play</span><span className="srow-note">Keep pictures, voices and the game on this device.</span></span><i className="tri tri-r" /></button>}
        </div>
        <div className="settings-actions">{opening && <button type="button" className="pbtn" data-nav onClick={()=>setShelf(true)}>Journey copies</button>}<button type="button" className="pbtn primary" data-nav onClick={onClose}>Back</button></div>
      </div>
    </div>
  );
}
