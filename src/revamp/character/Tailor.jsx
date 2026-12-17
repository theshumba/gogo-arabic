import { FamilyMemory } from './FamilyMemory.jsx';
import { headdresses, mantles, carries } from './thread/needle.js';
import { cards, silks } from './thread/patterns.js';
import { useEffect, useRef, useState } from 'react';
import { useSettings } from '../shell/settings.js';
import {
  covers,
  robes,
  stitches,
  footwear,
  baggage,
  aids,
  gestures,
  idles,
  stances,
  outfit,
  outfitNames,
  dyes,
  skinTones,
  hairTones,
  directions,
  draw,
} from './tailor.js';
import { DisplayCase, ToolDesk } from './Cabinet.jsx';
import { atelier, studioW, studioH } from './atelier.js';
import { hems, edges, badges, familyFit } from './finishes.js';
import {
  origins,
  slots,
  skills,
  perks,
  item,
  loadout,
  bonuses,
  fitGear,
  chooseOrigin,
  wearOutfit,
  mastered,
} from './profile.js';
import { CardWord } from './delivery.jsx';

function Pick({ label, values, value, set }) {
  return (
    <label>
      {label}
      <select aria-label={label} value={value} onChange={(e) => set(+e.target.value)}>
        {values.map((name, i) => (
          <option key={name} value={i}>
            {name}
          </option>
        ))}
      </select>
    </label>
  );
}
function FitSelect({ field, label, names, w, edit }) {
  return <Pick label={label} values={names} value={w[field]} set={(n) => edit({ [field]: n })} />;
}
function Thumb({ fit, side = 'down' }) {
  const ref = useRef(null);
  useEffect(() => {
    const g = ref.current.getContext('2d');
    g.clearRect(0, 0, 16, 24);
    draw(g, fit, 0, 0, side);
  }, [fit, side]);
  return <canvas ref={ref} width={16} height={24} className="wc-thumb" aria-hidden="true" />;
}

export function Mirror({ w, action, change }) {
  const canvas = useRef();
  const [dir, face] = useState(0);
  const still = useSettings().reducedMotion;
  useEffect(() => {
    const g = canvas.current.getContext('2d');
    let frame = still && action === 'emote' ? 1 : 0;
    const render = () => atelier(g, w, directions[dir], action, frame);
    render();
    if (still || (action === 'idle' && !w.idle)) return;
    const timer = setInterval(
      () => {
        frame = (frame + 1) % 4;
        render();
      },
      action === 'walk' ? (1000 * 8) / 60 : action === 'idle' ? 470 : 290
    );
    return () => clearInterval(timer);
  }, [action, w, dir, still]);
  return (
    <>
      <canvas
        className="wc-portrait"
        width={studioW}
        height={studioH}
        ref={canvas}
        aria-label={'Outfit preview, facing ' + directions[dir]}
      />
      <div className="wc-turn">
        <button onClick={() => face([1, 3, 0, 2][dir])} aria-label="Turn left">
          Left
        </button>
        <button
          onClick={() => change(action === 'walk' ? 'idle' : 'walk')}
          aria-pressed={action === 'walk'}
        >
          Walk
        </button>
        <button
          onClick={() => {
            face(0);
            change(action === 'emote' ? 'idle' : 'emote');
          }}
          aria-pressed={action === 'emote'}
        >
          {gestures[w.gesture]}
        </button>
        <button onClick={() => face([2, 0, 3, 1][dir])} aria-label="Turn right">
          Right
        </button>
      </div>
    </>
  );
}

const basics = [
  ['cover', 'Head covering', covers],
  ['robe', 'Clothes', robes],
  ['pattern', 'Stitching', stitches],
  ['foot', 'Footwear', footwear],
  ['pack', 'Baggage', baggage],
  ['support', 'Mobility aids', aids],
  ['outer', 'Work layer', hems],
  ['edge', 'Head trim', edges],
  ['badge', 'Personal stitch', badges],
  ['wrap', 'Overwrap', headdresses],
  ['mantle', 'Shoulder drape', mantles],
  ['spool', 'Silk dye', silks.map(([name]) => name)],
  ['carry', 'At your side', carries],
];
export function Outfit({ w, edit, origin = 0, visit, sewing, preview = false }) {
  return (
    <>
      <div className="wc-line">
        <h2>Choose a starting look</h2>
        {!preview && <CardWord id="qumash" />}
      </div>
      <div className="wc-cuts">
        {outfitNames.map((name, i) => (
          <button key={name} onClick={() => edit({ ...outfit(i), support: w.support })}>
            <Thumb fit={outfit(i)} />
            {name}
          </button>
        ))}
      </div>
      <div className="wc-line">
        <button onClick={() => edit(familyFit(w, origin))}>
          Try {origins[origin].name} workwear
        </button>
        <button onClick={() => edit({ outer: 0, edge: 0, badge: 0, wrap: 0, mantle: 0, carry: 0 })}>
          Clear work layers
        </button>
      </div>
      {visit && (
        <div className="wc-line">
          <button onClick={visit} className="wc-main">
            {sewing?.active
              ? 'Resume weaving'
              : w.signature
                ? cards[w.signature - 1].name + ' · Loom'
                : 'Sew a signature hem'}
          </button>
          {!!w.signature && (
            <button onClick={() => edit({ signature: 0, reverse: 0 })}>Remove hem</button>
          )}
        </div>
      )}
      <p>
        Starting looks change clothes, fit and poses. Community workwear keeps your size, skin tone
        and supports.
      </p>
      <div className="wc-fields">
        {basics.map(([field, label, names]) => (
          <FitSelect key={field} {...{ field, label, names, w, edit }} />
        ))}
      </div>
    </>
  );
}

const dyesFor = [
  ['head', 'Headwear', dyes],
  ['body', 'Clothes', dyes],
  ['trim', 'Trim', dyes],
  ['boot', 'Shoes', dyes],
  ['skin', 'Skin', skinTones],
  ['hair', 'Hair', hairTones],
];
export function Colours({ w, edit, preview = false }) {
  const [slot, select] = useState(1);
  const [field, label, options] = dyesFor[slot];
  const selected = options[w[field]][0];
  const visibleHair = [1, 4].includes(w.cover);
  return (
    <>
      <div className="wc-line">
        <h2>Dye table</h2>
        {!preview && <CardWord id="lawn" />}
      </div>
      <div className="wc-parts">
        {dyesFor.map(([field, label, tones], i) => (
          <button aria-pressed={slot === i} onClick={() => select(i)} key={i}>
            <i aria-hidden="true" style={{ '--wc-swatch': tones[w[field]][1] }} />
            {label}
          </button>
        ))}
      </div>
      <h3>
        {label} · {selected}
      </h3>
      <div className="wc-swatches">
        {options.map(([name, tone, shadow], i) => (
          <button key={name} aria-pressed={w[field] === i} onClick={() => edit({ [field]: i })}>
            <i style={{ '--wc-swatch': tone, '--wc-fold': shadow }} /> {name}
          </button>
        ))}
      </div>
      {field === 'skin' && <p>The same tone is used for your face and hands.</p>}
      {field === 'hair' && !visibleHair && (
        <p>This look covers the hair. Choose a kufi or short hair to see this colour.</p>
      )}
      {field === 'head' && w.cover === 4 && (
        <p>Short hair uses the hair palette. Choose headwear to use this dye.</p>
      )}
      {field === 'trim' && <p>Trim appears in stitching, cuffs, accessories and garment panels.</p>}
    </>
  );
}

const sliders = [
  ['height', 'Height', ['Short', 'Medium', 'Tall']],
  ['width', 'Cut', ['Slim', 'Regular', 'Roomy']],
  ['hem', 'Hem', ['Ankle', 'Long', 'Bordered']],
  ['cuff', 'Cuffs', ['Plain', 'Single band', 'Double band']],
  ['fold', 'Drape', ['Short', 'Medium', 'Long']],
  ['detail', 'Embroidery', ['None', 'Hem', 'Hem and band', 'Full pattern']],
];
export function Fit({ w, edit, show, preview = false }) {
  return (
    <>
      <div className="wc-line">
        <h2>Fit and movement</h2>
        {!preview && <CardWord id="ibra" />}
      </div>
      <div className="wc-fields">
        {sliders.map(([key, label, names]) => (
          <label className="wc-slider" key={key}>
            <span className="wc-line">
              <span>{label}</span>
              <small>{names[w[key]]}</small>
            </span>
            <input
              type="range"
              min="0"
              max={names.length - 1}
              value={w[key]}
              aria-label={label}
              aria-valuetext={names[w[key]]}
              onKeyDown={(e) => {
                // Gameplay also captures the arrows. Reserve them for the focused slider.
                const sign = { ArrowLeft: -1, ArrowDown: -1, ArrowUp: 1, ArrowRight: 1 }[e.key];
                if (!sign) return;
                e.preventDefault();
                e.stopPropagation();
                edit({ [key]: Math.max(0, Math.min(names.length - 1, w[key] + sign)) });
              }}
              onChange={(e) => edit({ [key]: +e.target.value })}
            />
          </label>
        ))}
        <FitSelect
          field="stance"
          label="Signature pose"
          names={stances}
          w={w}
          edit={(delta) => {
            edit(delta);
            show('idle');
          }}
        />
        <FitSelect
          field="idle"
          label="When resting"
          names={idles}
          w={w}
          edit={(delta) => {
            edit(delta);
            show('idle');
          }}
        />
        <FitSelect
          field="gesture"
          label="Greeting"
          names={gestures}
          w={w}
          edit={(delta) => {
            edit(delta);
            show('emote');
          }}
        />
      </div>
      <p>
        Turn to see the stitching. Drape affects long coverings. Your greeting plays when you choose
        Wear and greet.
      </p>
    </>
  );
}

export function Stats({ p }) {
  const counts = bonuses({ ...p, enabled: true });
  return (
    <div className="wc-stats">
      {skills.map((key) => (
        <span key={key}>
          {key} <b>+{counts[key]}</b>
        </span>
      ))}
    </div>
  );
}
export function Origins({ p, change, go, visit, show }) {
  const home = origins[p.origin];
  return (
    <>
      <div className="wc-line">
        <h2>Where you grew up</h2>
        <CardWord id="bayt" />
      </div>
      <p>Choose a community and the skills you learnt there. You can change your story later.</p>
      <Pick
        label="Community"
        value={p.origin}
        values={origins.map((h) => h.name)}
        set={(n) => change(chooseOrigin(p, n))}
      />
      <div className="wc-detail">
        <h3>{home.name}</h3>
        <p>{home.story}</p>
        <p>
          <b>+2 {skills[home.primary]}</b> · {perks[home.primary]}
        </p>
        <p>
          <b>+1 {skills[home.secondary]}</b> · {perks[home.secondary]}
        </p>
      </div>
      <div className="wc-line">
        <button onClick={() => change(chooseOrigin(p, (p.origin + 23) % 24))}>Previous</button>
        <span>
          {p.origin + 1} / {origins.length}
        </span>
        <button onClick={() => change(chooseOrigin(p, (p.origin + 1) % 24))}>Next</button>
      </div>
      <div className="wc-line">
        <button onClick={() => change({ ...p, fit: familyFit(p.fit, p.origin) })}>
          Try family workwear
        </button>
        <button onClick={() => go(p.origin)}>Visit their harbour stall</button>
        <button onClick={() => visit(p.origin)}>
          {p.sewing.active ? 'Resume weaving' : 'Sew ' + cards[p.origin].name}
        </button>
      </div>
      <FamilyMemory p={p} change={change} show={show} />
      <h3>Skills with your aids</h3>
      <Stats p={p} />
    </>
  );
}

export function Gear({ p, change, saveWork, go }) {
  const [i, select] = useState(0);
  const part = slots[i],
    current = item(p, i),
    load = loadout(p);
  return (
    <>
      <div className="wc-line">
        <h2>Wearable aids</h2>
        <span>{mastered(p)}/24 routes</span>
      </div>
      <div className="wc-fields">
        {['power', 'heat'].map((k) => (
          <div key={k} className="wc-meter" data-high={load[k] > load.cap[k]}>
            <span>
              {k} {load[k]} / {load.cap[k]}
            </span>
            <progress max={load.cap[k]} value={load[k]} />
          </div>
        ))}
      </div>
      <div className="wc-equipment">
        {slots.map((s, j) => (
          <button key={j} aria-pressed={i === j} onClick={() => select(j)}>
            {s.name}
            <small>{item(p, j)?.label || 'Empty'}</small>
          </button>
        ))}
      </div>
      <DisplayCase p={p} i={i} change={change} />
      <div className="wc-fields">
        <label>
          {part.wear}
          <select value={p.kit[i]} onChange={(e) => change(fitGear(p, i, +e.target.value))}>
            <option value="-1">No aid</option>
            {part.items.map((a) => (
              <option key={a.id} value={a.id}>
                {a.label} · {skills[a.main]}
              </option>
            ))}
          </select>
        </label>
        {current && (
          <Pick
            label="Setting"
            values={['Standard', 'Boost', 'Dual']}
            value={p.level[i]}
            set={(n) => change(fitGear(p, i, p.kit[i], n))}
          />
        )}
      </div>
      {current ? (
        <div className="wc-detail">
          <b>
            {current.label} · {current.power} power · {current.heat} heat
          </b>
          <p>
            +{current.value} {skills[current.main]} · {perks[current.main]}
          </p>
          {!!current.support && (
            <p>
              +{current.support} {skills[current.second]} · {perks[current.second]}
            </p>
          )}
          <button onClick={() => change(fitGear(p, i, -1))}>Take off</button>
        </div>
      ) : (
        <p>Pick an aid for this slot. Boost and Dual increase its effect and cost.</p>
      )}
      {load.ok ? (
        <Stats p={p} />
      ) : (
        <p role="alert">Over the limit. Lower a setting or take off an aid.</p>
      )}
      <ToolDesk p={p} i={i} change={change} select={select} saveWork={saveWork} go={go} />
    </>
  );
}
export function Rail({ p, change, hang }) {
  return (
    <>
      <div className="wc-line">
        <h2>Outfit rail</h2>
        <CardWord id="haqiba" />
      </div>
      <p>
        Save six sets of clothes, poses and wearable aids. You keep your community and delivery
        records when you change.
      </p>
      <div className="wc-rail">
        {p.outfits.map((look, i) => (
          <div key={i} className="wc-detail">
            <b>Set {i + 1}</b>
            {look ? (
              <>
                <Thumb fit={look.fit} />
                <p>
                  {dyes[look.fit.body][0]} · {robes[look.fit.robe]}
                </p>
                <button onClick={() => change(wearOutfit(p, i))}>Try set {i + 1}</button>
              </>
            ) : (
              <p>Empty</p>
            )}
            <button disabled={!loadout(p).ok} onClick={() => hang(i)}>
              {look ? 'Replace' : 'Save'} set {i + 1}
            </button>
          </div>
        ))}
      </div>
    </>
  );
}
