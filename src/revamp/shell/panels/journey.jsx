import { readStart, skills, modes } from '../../study/starting.js';
import { useEffect } from 'react';
import { WORDS } from '../../../data/opening/learning.js';
import { journeyNumbers, nextStep, anyLearned, PROFILES } from '../journey.js';
import './manuscript.css';
import './journey.css';

// Your journey (approved mockup "Profile and level"): who you are as a learner in plain words and how
// far you have come, every number counted from the save.
function Stat({ label, value, of, note, tone }) {
  const share = of ? Math.min(1, value / of) : null;
  return (
    <div className="jy-stat">
      <div className="jy-stat-label">{label}</div>
      <div className="jy-stat-value">{value}{of != null && <small> of {of}</small>}</div>
      {share != null && <div className={`jy-bar${tone ? ` ${tone}` : ''}`}><i style={{ width: `${Math.round(share * 100)}%` }} /></div>}
      <div className="jy-stat-note">{note}</div>
    </div>
  );
}

function Journey({ opening, onClose }) {
  const n = journeyNumbers(opening);
  const who = PROFILES[n.profile];
  const path = readStart();
  useEffect(() => {
    const onKey = (e) => { if (['Escape', 'KeyX'].includes(e.code)) onClose(); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);
  return (
    <div className="ms-veil" role="dialog" aria-label="Your journey">
      <div className="ms-sheet jy-sheet">
        <button type="button" className="ms-close" aria-label="Close" onClick={onClose}>X</button>
        <div className="jy-layout">
          <div className="jy-side">
            <div className="jy-figure"><div className="jy-sprite" role="img" aria-label="You" /></div>
            <div className="jy-who">{who.title}</div>
            <div className="jy-pills"><span className="jy-pill">{n.pages} / {n.pagesTotal} pages</span><span className="jy-pill">{n.learned} learned</span></div>
          </div>
          <div className="jy-main">
            <div className="ms-head"><span className="ms-title">Your journey</span><span className="ms-title-ar" lang="ar" dir="rtl">{WORDS.rihla.ar}</span></div>
            <div className="jy-profile"><div className="jy-stat-label">How the game speaks to you</div><p>{path?modes.map(k=>skills[k][path[k]+1]).join(' · '):who.text}</p></div>
            <div className="jy-stats">
              <Stat label="Words met" value={n.heard} note="Met in the world and kept in your word book." />
              <Stat label="Words learned" value={n.learned} of={n.heard} tone="good" note="Taught, practised and coming back in reviews." />
              <Stat label="Trials passed" value={n.trialsPassed} of={n.trialsTotal} note="One at the end of every district." />
              <Stat label="Manuscript pages" value={n.pages} of={n.pagesTotal} note="One from the master scholar of every world." />
            </div>
            <div className="jy-next">{nextStep(n)}</div>
            <div className="ms-foot"><button type="button" className="btn" onClick={onClose}>Back</button></div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default {
  id: 'journey',
  order: 30,
  label: 'Your journey',
  ar: WORDS.rihla.ar,
  unlocked: anyLearned,
  Panel: Journey,
};
