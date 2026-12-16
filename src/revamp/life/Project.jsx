import { useState } from 'react';
import { sources, projectInfo } from './plans.js';
import { describe } from './workshop.js';
import { Pick } from './Common.jsx';

export function Pin({ kind, name, act, farm }) {
  const chosen = farm.project?.name === name && farm.project.kind === kind;
  return (
    <button
      aria-pressed={chosen}
      onClick={() => act({ type: 'plan', pin: chosen ? null : { kind, name } })}
    >
      {chosen ? 'Unpin' : 'Track supplies'}
    </button>
  );
}

export function Project({ act, farm, navigate }) {
  const [show, toggle] = useState(true),
    [selected, pick] = useState(null);
  const info = projectInfo(farm);
  if (!info) return null;
  const list = Object.keys(info.missing);
  const name = list.includes(selected) ? selected : list[0];
  const qty = info.missing[name];
  const source = name ? sources(farm, name, qty) : null;
  const go = (link) => (
    <button key={link.label} onClick={() => navigate(...link.to)}>
      {link.label}
    </button>
  );
  return (
    <section className="hs-plan hs-form" aria-label="Tracked supplies">
      <div className="hs-row hs-sides">
        <strong>{info.name}</strong>
        {!source ? (
          <button className="hs-primary" onClick={() => navigate(...info.to)}>
            Ready · {farm.project.kind === 'piece' ? 'Craft' : 'Cook'}
          </button>
        ) : (
          <>
            <span>
              {list.length} {list.length === 1 ? 'supply' : 'supplies'} left
            </span>
            <button aria-expanded={show} onClick={() => toggle(!show)}>
              {show ? 'Hide list' : 'Show list'}
            </button>
          </>
        )}
        <button onClick={() => act({ type: 'plan', pin: null })}>Unpin</button>
      </div>
      {source && show && (
        <>
          <p>Still needed · {describe(info.missing)}</p>
          <div className="hs-row">
            {list.length > 1 && (
              <Pick label="Find" options={list} selected={name} onChange={pick} />
            )}
            {[source.available, source.pending].filter(Boolean).map(go)}
            {source.cost > 0 && (
              <button
                disabled={farm.coins < source.cost}
                onClick={() => act({ type: 'buy', name, quantity: qty })}
              >
                Buy {qty} {name} · {source.cost} coins
              </button>
            )}
            <button onClick={() => navigate(...info.to)}>
              Back to {farm.project.kind === 'piece' ? 'design' : 'dish'}
            </button>
          </div>
        </>
      )}
    </section>
  );
}
