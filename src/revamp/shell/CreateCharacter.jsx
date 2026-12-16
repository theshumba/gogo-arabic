import { useEffect, useRef, useState } from 'react';
import { PLAYER_LOOKS, DIRECTIONS, CAST_URL, frameRect, lookById } from './looks.js';
import Starting from '../study/Starting.jsx';
import { useNavKeys } from './keys.js';

let atlas = null;
const loadAtlas = () => {
  if (!atlas) {
    atlas = new Promise((resolve, reject) => {
      const img = new Image();
      img.onload = () => resolve(img);
      img.onerror = reject;
      img.src = CAST_URL;
    });
  }
  return atlas;
};

// One 16x24 walking frame of the cast atlas, drawn crisp and scaled up by CSS.
export function Sprite({ row, dir = 'down', step = 0, className = '' }) {
  const canvas = useRef(null);
  useEffect(() => {
    let live = true;
    loadAtlas().then((img) => {
      const ctx = live && canvas.current?.getContext('2d');
      if (!ctx) return;
      const r = frameRect(row, dir, step);
      ctx.imageSmoothingEnabled = false;
      ctx.clearRect(0, 0, 16, 24);
      ctx.drawImage(img, r.x, r.y, r.w, r.h, 0, 0, 16, 24);
    }).catch(() => {});
    return () => { live = false; };
  }, [row, dir, step]);
  return <canvas ref={canvas} width={16} height={24} className={`sprite ${className}`} aria-hidden="true" />;
}

// Walking in place: four steps, eight frames each at sixty a second (half a Platinum step).
const STEP_MS = (1000 * 8) / 60;

/** Create your character (approved mockup): big preview on the left, the looks on the right. */
export function CreateCharacter({ initial, still, onDone, onBack }) {
  const ref = useRef(null);
  const begin = useRef(null);
  const [pick, setPick] = useState(lookById(initial).id);
  const [turn, setTurn] = useState(0);
  const [step, setStep] = useState(0);
  const look = lookById(pick);
  const dir = DIRECTIONS[turn];
  const [openStart, setOpenStart] = useState(false);
  const [start, setStart] = useState(null);
  useNavKeys(ref, { onBack, active:!openStart });

  useEffect(() => {
    if (still) { setStep(0); return undefined; }
    const timer = setInterval(() => setStep((s) => (s + 1) % 4), STEP_MS * 2);
    return () => clearInterval(timer);
  }, [still]);

  const choose = (id, e) => {
    // A key press on the look already chosen moves on to Begin.
    if (id === pick && e?.detail === 0) begin.current?.focus();
    setPick(id);
  };

  if (openStart) return <Starting initial={start} onBack={()=>setOpenStart(false)} onSave={p=>{setStart(p);setOpenStart(false)}}/>;
  return (
    <div className="screen-night">
      <div className="ppanel create" ref={ref} role="dialog" aria-label="Create your character">
        <div className="create-side">
          <div className="create-stage">
            <div className="create-floor" />
            <Sprite row={look.row} dir={dir} step={still ? 0 : step} className="create-big" />
          </div>
          <div className="create-turn">
            <button type="button" className="chip" aria-label="Turn left" onClick={() => setTurn((t) => (t + 1) % 4)}><i className="tri tri-l" /> turn</button>
            <button type="button" className="chip" aria-label="Turn right" onClick={() => setTurn((t) => (t + 3) % 4)}>turn <i className="tri tri-r" /></button>
          </div>
        </div>
        <div className="create-main">
          <h1 className="ptitle">Create your character</h1>
          <div className="ptitle-ar" lang="ar" dir="rtl">أَنْشِئْ شَخْصِيَّتَكَ</div>
          <div className="plabel">Your look</div>
          <div className="look-grid" role="radiogroup" aria-label="Your look">
            {PLAYER_LOOKS.map((l) => (
              <button type="button" key={l.id} role="radio" aria-checked={l.id === pick} data-nav data-nav-first={l.id === pick ? '' : undefined}
                className={`look${l.id === pick ? ' on' : ''}`} onClick={(e) => choose(l.id, e)} onFocus={() => setPick(l.id)}>
                <Sprite row={l.row} className="look-sprite" />
                <span>{l.label}</span>
              </button>
            ))}
          </div>
          <p className="pnote">You can begin straight away. My Arabic lets you choose what help you want.</p>
          <div className="create-actions">
            <button type="button" className="pbtn" onClick={onBack}>Back</button>
            <button type="button" className="pbtn" data-nav onClick={()=>setOpenStart(true)}>My Arabic</button>
            <button type="button" ref={begin} className="pbtn primary" data-nav onClick={() => onDone(pick,start)}>Begin <i className="tri tri-r" /></button>
          </div>
        </div>
      </div>
    </div>
  );
}
