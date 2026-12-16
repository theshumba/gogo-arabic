import { activeSeconds } from './active.js';
import { useRef } from 'react';
import { useNavKeys } from './keys.js';

/**
 * The pause menu (approved mockup "Pause menu"): the world dimmed behind, a parchment column of
 * wood buttons, and a small card with where you are. Only items that are unlocked are passed in.
 */
export function PauseMenu({ items, onPick, onClose, status }) {
  const ref = useRef(null);
  useNavKeys(ref, { onBack: onClose, axis: 'vertical' });
  return (
    <div className="pause">
      <div className="pause-dim" onPointerDown={(e) => { e.stopPropagation(); onClose(); }} />
      <div className="pause-wrap journey-menu">
        <div className="ppanel pause-list" role="menu" aria-label="Paused" ref={ref}>
          <h2 className="ptitle">Paused</h2>
          <button type="button" role="menuitem" data-nav data-nav-first className="pbtn pause-item" onClick={onClose}>
            <span>Continue</span><span className="kchip">Esc</span>
          </button>
          {items.map((item) => (
            <button type="button" role="menuitem" data-nav key={item.id} className="pbtn pause-item" onClick={() => onPick(item.id)}>
              <span>{item.label}</span>{item.ar && <span className="ar" lang="ar">{item.ar}</span>}
            </button>
          ))}
        </div>
        {status && (
          <div className="ppanel pause-status" aria-label="Right now">
            <div className="plabel">Right now</div>
            <div className="pause-place">{status.label}{status.labelAr && <span className="ar" lang="ar">{status.labelAr}</span>}</div>
            <div className="pause-rule" /><p className="pause-count">{status.next}</p>
            {status.supper && <><div className="pause-rule"/><div className="plabel">Seven evenings · {status.supper.count}/7</div>
              <p className="pause-count">{status.supper.next?'Sit down with Mum. There’s a new story to tell.':status.supper.later?.task || 'Your seven words are in your bag.'}</p></>}
            {activeSeconds()>0 && <p className="pause-count">Arabic preview sample · {activeSeconds().toFixed(1)} s on this save</p>}
            <div className="pause-count">{status.words} {status.words === 1 ? 'word' : 'words'} met · {status.due} to review</div>
          </div>
        )}
      </div>
    </div>
  );
}
