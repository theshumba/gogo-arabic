import { useEffect, useState } from 'react';
import { manuscriptSlots, pagesEarned, pageById, MANUSCRIPT_AR, MANUSCRIPT_PAGES } from '../../story/manuscript.js';
import { PageCard } from '../PageEarned.jsx';
import './manuscript.css';

// The manuscript book (approved mockup "The manuscript book"): eight pages in story order. An earned page
// shows its world, its master and what it stands for, and opens to be read again; a page whose world
// is open is a blank sheet with the world's name; the rest wait quietly.
function Slot({ slot, onOpen }) {
  if (slot.state === 'earned') {
    return (
      <button type="button" className="ms-slot earned" onClick={() => onOpen(slot.id)} aria-label={`Page ${slot.n}, the ${slot.world}, from ${slot.who}. Read it again.`}>
        <span className="ms-slot-num">Page {slot.n}</span>
        <span className="ms-slot-body">
          <span className="ms-slot-ar" lang="ar" dir="rtl">{slot.whoAr}</span>
          <span className="ms-slot-world">{slot.world}</span>
          <span className="ms-slot-who">{slot.who}</span>
          <span className="ms-slot-line">{`"${slot.line}"`}</span>
        </span>
        <span className="ms-seal-sm" lang="ar" aria-hidden="true">{slot.numeral}</span>
      </button>
    );
  }
  return (
    <div className={`ms-slot ${slot.state}`}>
      <span className="ms-slot-num">Page {slot.n}</span>
      {slot.state === 'reached'
        ? <span className="ms-slot-world ms-slot-middle">{slot.world}</span>
        : <span className="ms-slot-quiet">not yet</span>}
    </div>
  );
}

function ManuscriptBook({ opening, onClose }) {
  const [reading, setReading] = useState(null);
  const slots = manuscriptSlots(opening);
  const earned = pagesEarned(opening);
  const page = reading && pageById(reading);
  useEffect(() => {
    const onKey = (e) => {
      if (!['Escape', 'KeyX'].includes(e.code)) return;
      if (reading) setReading(null); else onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [reading, onClose]);
  const total = MANUSCRIPT_PAGES.length;
  return (
    <div className="ms-veil" role="dialog" aria-label="Manuscript">
      <div className="ms-sheet">
        <button type="button" className="ms-close" aria-label="Close" onClick={onClose}>X</button>
        <div className="ms-head">
          <span className="ms-title">Manuscript</span>
          <span className="ms-title-ar" lang="ar" dir="rtl">{MANUSCRIPT_AR}</span>
          <span className="ms-count">{earned} of {total} pages</span>
        </div>
        {page ? (
          <div className="ms-reread">
            <PageCard page={page} />
            <p className="ms-reread-next">{page.next}</p>
            <div className="ms-foot"><button type="button" className="btn" onClick={() => setReading(null)}>Back to the book</button></div>
          </div>
        ) : (
          <>
            <div className="ms-grid">{slots.map((slot) => <Slot key={slot.id} slot={slot} onOpen={setReading} />)}</div>
            <div className="ms-foot">
              <p className="ms-hint">{earned === total
                ? 'The manuscript is whole. Go back and visit anyone you like: they will be glad to see you.'
                : 'Each world ends with a master scholar. Pass their challenge and they give you that world\'s page.'}</p>
              <button type="button" className="btn" onClick={onClose}>Back</button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default {
  id: 'manuscript',
  order: 20,
  label: 'Manuscript',
  ar: MANUSCRIPT_AR,
  unlocked: (opening) => pagesEarned(opening) > 0,
  Panel: ManuscriptBook,
};
