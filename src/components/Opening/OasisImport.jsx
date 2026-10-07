import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { COURTYARD_SOURCE_KEY, previewCourtyardImport } from '../../data/oasis/life.js';
import { importCourtyard } from '../../store/slices/oasisLifeSlice.js';
import { store } from '../../store/store.js';
export default function OasisImport({ onImported }) {
  const dispatch = useDispatch(), minute = useSelector((state) => state.time.totalGameMinutes);
  const [source, setSource] = useState(null), [error, setError] = useState('');
  const preview = (text) => { try { setSource({ text, ...previewCourtyardImport(text, minute) }); setError(''); } catch (failure) { setSource(null); setError(failure.message); } };
  return <div><p>Bring the original courtyard's stock and work history into this connected workyard. The original record stays where it is, and you can undo this import.</p>
    <button onClick={() => { try { const text = localStorage.getItem(COURTYARD_SOURCE_KEY); if (text) preview(text); else { setSource(null); setError('No original courtyard record was found in this browser.'); } } catch { setSource(null); setError('This browser could not read the original courtyard record.'); } }}>Show original courtyard record</button>
    <label>Courtyard save file <input type="file" accept="application/json,.json" onChange={async (event) => { const file = event.target.files?.[0]; if (!file) return; try { if (file.size > 100000) throw new Error('This courtyard file is too large.'); preview(await file.text()); } catch (failure) { setSource(null); setError(failure.message); } }} /></label>
    {error && <p role="status">{error}</p>}
    {source && <><p>{source.summary}</p><p>The current world time stays unchanged. Words heard in the courtyard do not become assessed learning records.</p>
      <button onClick={() => { try { dispatch(importCourtyard({ text: source.text, minute: store.getState().time.totalGameMinutes, at: Date.now() })); onImported(); } catch (failure) { setError(failure.message); } }}>Bring this work into the connected workyard</button></>}
  </div>;
}
