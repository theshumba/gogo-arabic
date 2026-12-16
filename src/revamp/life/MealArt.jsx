import { useEffect, useRef } from 'react';
import { drawTable } from './mealPixels.js';
export function MealArt({ recipe, stage = 4 }) {
  const ref = useRef(null);
  useEffect(() => drawTable(ref.current.getContext('2d'), recipe, stage), [recipe, stage]);
  return <canvas className="hs-meal" width={128} height={86} ref={ref} aria-hidden="true" />;
}
