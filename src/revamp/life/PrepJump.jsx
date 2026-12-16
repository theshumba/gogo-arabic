import { useState } from 'react';
import { Pick } from './Common.jsx';
import { byRecipe } from './catalog.js';
import { prepProgress } from './prepBook.js';

function jump(farm, list, pantry, category) {
  let fallback = null;
  for (const recipe of list) {
    if (recipe.category !== category) continue;
    const { charge, short } = pantry.get(recipe);
    if (short || charge > farm.coins) continue;
    if (farm.prepDrafts?.[recipe.name]) continue;
    if (!charge) return recipe;
    if (!fallback || charge < pantry.get(fallback).charge) fallback = recipe;
  }
  return fallback;
}
export function PrepJump({ farm, list, pantry, start }) {
  const drafts = Object.keys(farm.prepDrafts || {}).reverse();
  const [selected, pick] = useState('');
  const name = drafts.includes(selected) ? selected : drafts[0];
  const pastry = jump(farm, list, pantry, 'Bakery'),
    drink = jump(farm, list, pantry, 'Drinks');
  if (!pastry && !drink && !name) return null;
  return (
    <>
      {name && (
        <div className="hs-plate-note">
          {drafts.length > 1 && (
            <Pick label="Saved boards" options={drafts} selected={name} onChange={pick} />
          )}
          <button className="hs-primary" onClick={() => start(byRecipe[name], true)}>
            Resume {name} · {prepProgress(byRecipe[name], farm.prepDrafts[name])}
          </button>
        </div>
      )}
      {(pastry || drink) && (
        <div className="hs-prep-jump">
          {[pastry, drink].map((item, i) => {
            if (!item) return null;
            const cost = pantry.get(item).charge;
            return (
              <button key={item.name} onClick={() => start(item, false)}>
                <strong>{i ? 'Measure a drink' : 'Fit a tray'}</strong>
                <small>
                  {item.name} · {cost ? cost + ' coins' : 'In stock'}
                </small>
              </button>
            );
          })}
        </div>
      )}
    </>
  );
}
