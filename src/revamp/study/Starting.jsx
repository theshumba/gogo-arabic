import { useEffect, useState, useRef } from 'react';
import { modes, skills, backgrounds, books, topics, freshStart, safeStart } from './starting.js';
import './study.css';

export default function Starting({ initial, onSave, onBack }) {
  const [p, set] = useState(() => (initial ? safeStart(initial) : freshStart()));
  const ref = useRef();
  const adjust = (k, v) => set((s) => ({ ...s, [k]: v }));
  useEffect(() => {
    ref.current?.focus({ preventScroll: true });
    const key = (e) => {
      if (e.key === 'Escape' && !e.repeat) {
        e.preventDefault();
        onBack();
      }
    };
    window.addEventListener('keydown', key);
    return () => window.removeEventListener('keydown', key);
  }, [onBack]);
  const number = (k, label, values) => (
    <label>
      {label}
      <select aria-label={label} value={p[k]} onChange={(e) => adjust(k, Number(e.target.value))}>
        {values.map((s, i) => (
          <option key={s} value={i}>
            {s}
          </option>
        ))}
      </select>
    </label>
  );
  return (
    <div className="study-room" role="dialog" aria-label="My Arabic" aria-modal="true">
      <form
        className="ppanel study-sheet study-start"
        onSubmit={(e) => {
          e.preventDefault();
          onSave(p);
        }}
      >
        <div className="desk-line">
          <h2 className="ptitle">My Arabic</h2>
          <button type="button" className="pbtn" onClick={onBack} ref={ref}>
            Back
          </button>
        </div>
        <p>Tell the village how to help. You can change your answers any time.</p>
        <div className="study-prefs">
          {modes.map((k) => number(k, skills[k][0], skills[k].slice(1)))}
          {number('background', 'My starting point', backgrounds)}
          {p.background === 3 && (
            <>
              {number('book', 'My book', books)}
              <label>
                Last chapter I reached
                <input
                  min="1"
                  max="999"
                  type="number"
                  value={p.chapter}
                  onChange={(e) => adjust('chapter', e.target.value ? Number(e.target.value) : '')}
                  required
                />
              </label>
            </>
          )}
          <label>
            First thing I want to try
            <select
              aria-label="First thing I want to try"
              value={p.topic}
              onChange={(e) => adjust('topic', e.target.value)}
            >
              {topics.map(([title, k]) => (
                <option key={k} value={k}>
                  {title}
                </option>
              ))}
            </select>
          </label>
          <label>
            New words in the story
            <select
              aria-label="New words in the story"
              value={p.prompts}
              onChange={(e) => adjust('prompts', e.target.value)}
            >
              <option value="auto">Use my answers above</option>
              <option value="read">Ask in writing</option>
              <option value="listen">Ask by ear when available</option>
            </select>
          </label>
          <label className="desk-check">
            <input
              type="checkbox"
              checked={p.examples}
              onChange={(e) => adjust('examples', e.target.checked)}
            />
            Show meanings and how to say phrases
          </label>
        </div>
        <p className="study-note">
          Your book or qualification helps us start a conversation. Everyone earns the manuscript
          pages in the story. The long table has optional practice for each skill.
        </p>
        <div className="desk-line">
          <button type="button" className="pbtn" onClick={onBack}>
            Leave as it was
          </button>
          <button type="submit" className="pbtn primary">
            Use these choices
          </button>
        </div>
      </form>
    </div>
  );
}
