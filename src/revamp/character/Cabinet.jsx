import { useEffect, useRef, useState } from 'react';
import { slots, item, fitGear, skills } from './profile.js';
import { diagram, drawDevice } from './deviceArt.js';
import {
  materials,
  classes,
  paths,
  affordable,
  effects,
  equipment,
  improve,
  upgradeCost,
} from './equipment.js';
import { serviceCost, limits } from './journey.js';

export const listStock = (stock) =>
  stock.flatMap((amt, i) => (amt ? [amt + ' ' + materials[i].toLowerCase()] : [])).join(' · ') ||
  'No supplies';
const builds = [
  [
    'Porter',
    'More room and steady footing for the long quays.',
    [
      [1, 4],
      [2, 8],
      [3, 3],
      [4, 0],
    ],
  ],
  [
    'Keeper',
    'Carry fragile goods over uneven stones.',
    [
      [0, 9],
      [1, 0],
      [3, 5],
      [5, 7],
    ],
  ],
  [
    'Maker',
    'Use a bench guide and bring home more offcuts.',
    [
      [0, 6],
      [3, 6],
      [4, 7],
      [6, 9],
    ],
  ],
];
export function ToolArt({ slot, id, tier = 0 }) {
  const surface = useRef(null);
  useEffect(() => {
    const g = surface.current.getContext('2d');
    if (!g) return;
    g.clearRect(0, 0, diagram.w, diagram.h);
    drawDevice(g, slot, id, 0, 0, tier);
  }, [slot, id, tier]);
  return (
    <canvas
      aria-hidden="true"
      className="wc-tool"
      ref={surface}
      width={diagram.w}
      height={diagram.h}
    />
  );
}
export const actionText = (t) =>
  effects[t.effect][1] + (t.effect === 'room' ? '' : ' · ' + t.amount);
export function Inventory({ work }) {
  return (
    <div className="wc-stock" aria-label="Materials on hand">
      {materials.map((label, i) => (
        <span key={label}>
          <b>{work.stock[i]}</b> {label}
        </span>
      ))}
    </div>
  );
}
function Tune({ p, tool, saveWork }) {
  const [choice, plan] = useState(null);
  const { work } = p;
  const cost = upgradeCost(tool, choice);
  const preview =
    cost &&
    equipment(
      {
        ...work,
        parts: {
          ...work.parts,
          [tool.uid]: { path: choice === 3 ? tool.path : choice, master: choice === 3 },
        },
      },
      item(p, tool.slot),
      tool.slot
    );
  const service = serviceCost(work, tool);
  function buy() {
    const next = improve(work, tool, choice);
    if (next !== work && saveWork(next)) plan(null);
  }
  return (
    <div className="wc-detail wc-tune">
      <div className="wc-line">
        <ToolArt {...tool} />
        <div>
          <h3>{effects[tool.effect][0]}</h3>
          <small>
            {classes[tool.tier]} · {paths[tool.path]} · {tool.uses} uses
          </small>
        </div>
      </div>
      <p>
        {tool.description} {actionText(tool)}.
      </p>
      <div className="wc-stock">
        <span>{tool.cost} charge</span>
        <span>+{tool.heat} heat</span>
        <span>
          {Math.max(0, tool.life - tool.wear)} / {tool.life} uses left
        </span>
      </div>
      {tool.wear > 0 && (
        <>
          <button disabled={!service} onClick={() => service && saveWork(service)}>
            Repair for 1 {materials[tool.material].toLowerCase()}
          </button>
          <small>
            Free service at a blue harbour bench. Only the extra action needs a service.
          </small>
        </>
      )}
      {tool.tier < 2 && (
        <>
          <h3>{tool.tier === 0 ? 'Choose one upgrade path' : 'Finish the masterwork'}</h3>
          <Inventory work={work} />
          {tool.tier === 1 && !tool.uses && <p>Use this aid on a harbour commission first.</p>}
          <div className="wc-line wc-branches">
            {(tool.tier === 0 ? [1, 2] : [3]).map((i) => (
              <button
                key={i}
                aria-pressed={choice === i}
                onClick={() => plan(choice === i ? null : i)}
              >
                {i === 3 ? classes[2] : paths[i]}
                <small>
                  {i === 1
                    ? 'Save 1 charge each use'
                    : i === 2
                      ? '4 more uses per service'
                      : 'Finer mechanism'}
                </small>
                <small>{listStock(upgradeCost(tool, i))}</small>
              </button>
            ))}
          </div>
          {preview && (
            <>
              <p>
                After fitting · {preview.cost} charge · {preview.heat} heat · {preview.life} uses
                per service. {actionText(preview)}.
              </p>
              <button
                className="wc-main"
                disabled={!affordable(work, cost) || (choice === 3 && !tool.uses)}
                onClick={buy}
              >
                {affordable(work, cost)
                  ? 'Fit for ' + listStock(cost)
                  : 'Deliver orders for materials'}
              </button>
              <small>
                This spends materials now. The upgrade stays with this aid across outfits.
              </small>
            </>
          )}
        </>
      )}
    </div>
  );
}

export function DisplayCase({ p, i, change }) {
  const wear = slots[i];
  return (
    <div className="wc-cabinet">
      {wear.items.map((part) => {
        const tool = equipment(p.work, part, i);
        return (
          <button
            key={part.id}
            title={part.label + ' · ' + skills[part.main]}
            aria-pressed={p.kit[i] === part.id}
            onClick={() => {
              if (p.kit[i] !== part.id) change(fitGear(p, i, part.id));
            }}
          >
            <ToolArt {...tool} />
            <small>{part.label}</small>
          </button>
        );
      })}
    </div>
  );
}
export function ToolDesk({ p, i, change, select, saveWork, go }) {
  const current = equipment(p.work, item(p, i), i),
    cap = limits(p);
  return (
    <>
      {current && <Tune key={current.uid} p={p} tool={current} saveWork={saveWork} />}
      <details className="wc-detail">
        <summary>Try a complete tool set</summary>
        <p>
          This changes all seven slots in your fitting room. Clothing and supports stay in place.
        </p>
        <div className="wc-list">
          {builds.map(([name, about, parts]) => (
            <button
              key={name}
              onClick={() => {
                const clean = { ...p, kit: Array(7).fill(-1), level: Array(7).fill(0) };
                change(parts.reduce((next, [slot, id]) => fitGear(next, slot, id), clean));
                select(parts[0][0]);
              }}
            >
              <b>{name}</b> · {about}
              <small>{parts.map(([slot, id]) => slots[slot].items[id].label).join(' · ')}</small>
            </button>
          ))}
        </div>
      </details>
      <div className="wc-line">
        <button onClick={go}>Try at the harbour</button>
        <small>
          {cap.energy} energy · {cap.carry} parcel {cap.carry === 1 ? 'slot' : 'slots'}
        </small>
      </div>
    </>
  );
}
