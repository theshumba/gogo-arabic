import { useState } from 'react';
import { SEA_OF_INK_DEMO_CHAPTERS } from '../../data/oasis/seaOfInkDemo.js';
import {
  SEA_OF_INK_DEMO_ACTION,
  SEA_OF_INK_RESET_ACTION,
} from '../../data/oasis/seaOfInkPlayer.js';
export default function SeaOfInkDemoControls({ demo = false, dispatch }) {
  const [chapter, setChapter] = useState('idle'),
    [variant, setVariant] = useState('workshop-first');
  if (!demo) return null;
  return (
    <>
      <label>
        Sea of Ink moment
        <select value={chapter} onChange={(e) => setChapter(e.target.value)}>
          {SEA_OF_INK_DEMO_CHAPTERS.map((c) => (
            <option key={c}>{c}</option>
          ))}
        </select>
      </label>
      <label>
        Witnessed instruction
        <select value={variant} onChange={(e) => setVariant(e.target.value)}>
          <option value="workshop-first">Workshop before reading islet</option>
          <option value="islet-first">Reading islet before workshop</option>
        </select>
      </label>
      <button
        onClick={() =>
          dispatch?.({ type: SEA_OF_INK_DEMO_ACTION, payload: { demo: true, chapter, variant } })
        }
      >
        Open this edition moment
      </button>
      <button
        onClick={() =>
          dispatch?.({ type: SEA_OF_INK_RESET_ACTION, payload: { demo: true, variant } })
        }
      >
        Reset only this edition
      </button>
    </>
  );
}
