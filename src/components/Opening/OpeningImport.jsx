import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { availableOpeningExperiments, importOpeningExperiment, OPENING_VARIANTS } from '../../data/opening/import.js';
import { importOriginalOpening } from '../../store/slices/openingSlice.js';
import { openingProgress } from '../../data/opening/learning.js';

export default function OpeningImport({ onImported }) {
  const dispatch = useDispatch(), [sources] = useState(availableOpeningExperiments), [chosen, setChosen] = useState(null), [error, setError] = useState('');
  return <div>
    <h3>Bring over an original opening</h3>
    <p>Your original save and campaign stay kept. This replaces this opening, with an option to restore it. Old strength flags do not count as independent recall.</p>
    {sources.map((source) => <button key={source.variant} onClick={() => { setChosen(source); setError(''); }}>{source.label} save</button>)}
    {!sources.length && <p>No usable original opening save was found in this browser address. You can bring a progress file from the original opening.</p>}
    <label>Original opening progress file <input type="file" accept="application/json,.json" onChange={async (event) => {
      const file = event.target.files?.[0]; if (!file) return;
      setChosen(null); setError('');
      try {
        if (file.size > 100000) throw new Error('This progress file is too large.');
        const text = await file.text(), opening = importOpeningExperiment(text);
        setChosen({ variant: opening.imported.variant, opening, text }); setError('');
      } catch (failure) { setChosen(null); setError(failure.message); }
    }} /></label>
    {chosen && <><p>{OPENING_VARIANTS[chosen.variant]}: {openingProgress(chosen.opening).taught} village words taught, {chosen.opening.profile || 'level not yet chosen'}. {chosen.opening.facts.delivered ? 'Bread delivered.' : chosen.opening.facts.bread ? 'Carrying the bread.' : 'Before bread delivery.'} {chosen.opening.imported.safeArrivalChanged ? 'You will arrive on a clear square.' : ''}</p>
      <button onClick={() => {
        try { dispatch(importOriginalOpening({ text: chosen.text, variant: chosen.variant, at: Date.now() })); onImported(); } catch (failure) { setError(failure.message); }
      }}>Use this opening save</button></>}
    {error && <p role="alert">{error}</p>}
  </div>;
}
