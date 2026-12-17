import { waters, rigs } from './beds.js';
import Hall from './museum/Hall.jsx';
import Brush from './museum/Brush.jsx';
import { saveRoom } from './museum/catalogue.js';
import './museum/hall.css';
import { useState } from 'react';
import { useSettings } from '../shell/settings.js';
import { FieldWord } from './FieldWords.jsx';
import Water from './Water.jsx';
import { SPECIES } from './catalogue.js';
import { fossils, excavate, gear, displayFish, sites, baits, poles } from './field.js';
import { insects } from './insects.js';
import { selectedTank, inspectExhibits, moveDisplay, certify } from './aquarium.js';
import { SwitchTank } from './Archive.jsx';
import { awardRank } from './wildlife.js';
import { letters, signedCount } from './stewardship.js';
import { cupWins } from './contests.js';
import { pieces, rotate } from './rubbings.js';

const engravings = [
  'M22 11C22 18 17 21 11 21C5 21 3 17 3 12S7 3 12 3Q19 3 19 10T13 17Q7 17 7 12T12 7Q15 7 15 11T11 13L11 10 M5 7L9 9 M12 3V7 M18 6L15 9 M6 18L9 15 M12 17V21',
  'M4 11Q4 2 12 3Q20 2 20 11Q19 21 12 21Q5 21 4 11ZM10 3V20M14 3V20M4 9H20M4 12H20M5 15H19M6 18H18',
  'M10 4L3 11Q3 18 12 21Q21 18 21 11L14 4ZM11 4L7 19M13 4L17 19M12 4V21M10 5L4 16M14 5L20 16',
  'M12 21V11L4 4M12 11L20 4M12 13L3 9M12 13L21 9M12 10V3M9 7L9 3M15 7V3M9 15H15M9 18H15M9 21H15',
  'M12 4Q20 4 20 12Q20 20 12 20Q4 20 4 12Q4 4 12 4ZM12 11L12 4M12 11L5 9M12 11L8 18M12 11L16 18M12 11L19 9 M8 12H9M15 12H16',
  'M12 21V10L7 5V3M12 12L17 7V3M12 15L4 11V7M12 17L20 13V8M8 20H16M7 13L4 15M17 15L21 17M9 7L12 4',
];
function Stamp({ id, part, turn = 0 }) {
  const full = part == null;
  const x = full ? 0 : 12 * (part % 2),
    y = full ? 0 : 12 * Math.floor(part / 2);
  return (
    <svg
      viewBox={full ? '0 0 24 24' : x + ' ' + y + ' 12 12'}
      style={{ transform: 'rotate(' + turn * 90 + 'deg)' }}
      aria-hidden="true"
    >
      <rect width="24" height="24" fill="var(--surface-panel-light)" />
      <path d="M1 1H23V23H1Z" fill="none" stroke="var(--surface-frame)" strokeWidth="1" />
      <path d={engravings[id]} stroke="var(--surface-frame)" strokeWidth="1.15" fill="none" />
      <path d="M1 4V1H4" strokeWidth="2" fill="none" stroke="var(--accent-dark)" />
    </svg>
  );
}
function FossilRoom({ s, save, mount }) {
  const [note, say] = useState(''),
    [selected, pick] = useState(
      () => s.excavated.find((id) => !s.reserve.rubbings?.includes(id)) ?? null
    );
  const [hint, help] = useState(false);
  const rub = s.reserve.rubbings ?? [];
  return (
    <>
      <strong>
        Fossil drawer · {s.excavated.length}/{fossils.length}
      </strong>
      {s.excavated.length < fossils.length && (
        <>
          <p>{note || 'Brush a square. Follow the distances until the fossil appears.'}</p>
          <Brush
            key={s.excavated.length}
            s={s}
            act={(i) => {
              const [next, info] = excavate(s, i);
              save(next);
              say(info);
              if (next.excavated.length > s.excavated.length) {
                pick(next.excavated.at(-1));
                help(false);
              }
            }}
          />
        </>
      )}
      {s.excavated.length > 0 && (
        <>
          <h3>
            Rubbing gallery · {rub.length}/{fossils.length}
          </h3>
          <p>Select a find. Rotate the quarters until the border and drawing match the stamp.</p>
          <div className="fg-stamps">
            {s.excavated.map((id) => (
              <button
                key={id}
                aria-pressed={id === selected}
                onClick={() => {
                  pick(id);
                  help(false);
                }}
              >
                <Stamp id={id} />
                <span>{fossils[id]}</span>
                {rub.includes(id) && <small>On display</small>}
              </button>
            ))}
          </div>
          {selected != null && (
            <div className="fg-row">
              <div className="fg-puzzle">
                {pieces(s, selected).map((turn, i) => (
                  <button
                    key={i}
                    aria-label={'Rotate piece ' + (i + 1)}
                    disabled={rub.includes(selected)}
                    onClick={() => save(rotate(s, selected, i))}
                  >
                    <Stamp id={selected} part={i} turn={turn} />
                  </button>
                ))}
              </div>
              <div className="fg-sample">
                <Stamp id={selected} />
                {rub.includes(selected) ? (
                  <>
                    <strong role="status">On display</strong>
                    <button onClick={() => mount(selected)}>Take to six windows</button>
                  </>
                ) : (
                  <button onClick={() => help(!hint)}>Hint</button>
                )}
              </div>
            </div>
          )}
          {hint && selected != null && !rub.includes(selected) && (
            <p>
              Quarter turns left, reading across ·{' '}
              {pieces(s, selected)
                .map((n) => (4 - n) % 4)
                .join(' · ')}
            </p>
          )}
        </>
      )}
    </>
  );
}
function Aquarium({ s, save, go }) {
  const { reducedMotion } = useSettings();
  const [selected, select] = useState(null);
  const tank = selectedTank(s),
    index = Math.max(0, tank.indexOf(selected)),
    chosen = tank[index];
  const rows = inspectExhibits(s, gear);
  return (
    <>
      <div className="fg-row">
        <strong>Mirror aquarium · {tank.length}/6</strong>
        <SwitchTank s={s} save={save} />
        <button onClick={() => go('Gallery')}>Projection room</button>
      </div>
      <Water state={s} still={reducedMotion} display highlight={chosen} />
      {chosen != null ? (
        <>
          <div className="fg-row">
            <select
              aria-label="Displayed fish"
              value={chosen}
              onChange={(e) => select(Number(e.target.value))}
            >
              {tank.map((id, i) => (
                <option value={id} key={id}>
                  {i + 1} · {SPECIES[id][0]}
                </option>
              ))}
            </select>
            <strong>{s.guide[chosen].best} marks</strong>
          </div>
          <small>
            <i>{SPECIES[chosen][1]}</i> · {waters(chosen)[0]} · {sites[gear(chosen).site]} ·{' '}
            {poles[gear(chosen).pole]} · {baits[gear(chosen).bait]}
            {s.guide[chosen].trophy ? ' · Trophy' : ''}
          </small>
          {s.guide[chosen].last && (
            <div className="fg-row">
              <small>
                Last lift · {s.guide[chosen].last.length} marks · {s.guide[chosen].last.score}/100 ·{' '}
                {s.guide[chosen].last.tide} tide · {rigs[s.guide[chosen].last.rig]?.name}
              </small>
              <FieldWord id={s.guide[chosen].last.weather} listen={false} />
            </div>
          )}
          <div className="fg-actions">
            {[-1, 1].map((d) => (
              <button
                key={d}
                disabled={tank[index + d] == null}
                onClick={() => {
                  select(chosen);
                  save(moveDisplay(s, index, d));
                }}
              >
                {d < 0 ? 'Earlier' : 'Later'}
              </button>
            ))}
            <button onClick={() => save(displayFish(s, chosen))}>Hide</button>
            <button onClick={() => go('Fish')}>Find fish</button>
          </div>
        </>
      ) : (
        <p>Record a fish on the shore and its shadow will swim here.</p>
      )}
      <small>
        Display entries from the fish list. Each halo shows the size of your best catch. Adding a
        seventh replaces the first.
      </small>
      <details>
        <summary>
          Curator challenges · {s.reserve.exhibits.length}/{rows.length}
        </summary>
        <p>
          Arrange this aquarium to meet a challenge. Open three exhibits for a wider ring on the
          shore.
        </p>
        {rows.map((r, i) => (
          <div className="fg-entry" key={r.name}>
            <div>
              <strong>{r.name}</strong>
              <small>{r.hint}</small>
            </div>
            {r.open ? (
              <strong>On display</strong>
            ) : (
              <button disabled={!r.ready} onClick={() => save(certify(s, i, gear))}>
                Open exhibit
              </button>
            )}
          </div>
        ))}
      </details>
    </>
  );
}
function Honours({ s }) {
  const rank = awardRank(s);
  return (
    <>
      <div className="fg-row">
        <strong>Field rank · {rank.name}</strong>
        <FieldWord id="riaya" />
      </div>
      <p>Each completed study advances your rank.</p>
      {rank.labels.map((label, i) => (
        <div className="fg-row" key={label}>
          <span>{label}</span>
          <progress max={rank.targets[i]} value={rank.scores[i]} />
          <strong>
            {rank.scores[i]} / {rank.targets[i]}
          </strong>
        </div>
      ))}
      <p>League cups · {cupWins(s)}/6</p>
      <details>
        <summary>
          Keeper’s letters · {signedCount(s)}/{letters.length}
        </summary>
        <p>Look for the keeper on each trail to help the village.</p>
        {letters.map(({ name, end }, i) => (
          <div className="fg-caption" key={name}>
            <strong>
              {name} · {sites[i]}
            </strong>
            <p>{s.reserve.zones[i]?.signed ? end : 'Waiting for your visit.'}</p>
          </div>
        ))}
      </details>
      <details>
        <summary>
          Insect studies · {s.bugs.length}/{insects.length}
        </summary>
        <p>{s.bugs.map((id) => insects[id]).join(' · ') || 'Use Find insects on the shore.'}</p>
      </details>
    </>
  );
}
export default function Museum(props) {
  const [room, setRoom] = useState(() =>
    props.destination === 'cabinets'
      ? 'Six windows'
      : props.destination === 'fossils'
        ? 'Fossils'
        : 'Aquarium'
  );
  function choose(name) {
    setRoom(name);
    props.remember?.(
      name === 'Six windows' ? 'cabinets' : name === 'Fossils' ? 'fossils' : 'museum'
    );
  }
  function mount(i) {
    props.save(saveRoom(props.state, props.house?.book?.farm, i, { type: 'choose', kind: 0 }));
    choose('Six windows');
  }
  return (
    <>
      <div className="fg-actions">
        {['Aquarium', 'Fossils', 'Six windows', 'Honours'].map((k) => (
          <button key={k} aria-pressed={room === k} onClick={() => choose(k)}>
            {k}
          </button>
        ))}
      </div>
      {room === 'Aquarium' ? (
        <Aquarium s={props.state} {...props} />
      ) : room === 'Fossils' ? (
        <FossilRoom s={props.state} {...props} mount={mount} />
      ) : room === 'Six windows' ? (
        <Hall {...props} openFossils={() => choose('Fossils')} />
      ) : (
        <Honours s={props.state} />
      )}
    </>
  );
}
