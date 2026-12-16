import { useEffect, useState } from 'react';
import { carried, bagUnlocked } from '../../bag.js';
import { WORDS } from '../../../data/opening/learning.js';
import { invitations } from '../../story/supper.js';
import { voiceFor, quiet, playWord } from '../sound.js';
import './bag.css';

// The bag (approved mockup "Bag"): what the player is carrying right now, each thing with its Arabic
// word when the game already teaches one, and who it is for. Things leave the bag when they are handed
// on. No shop and no chests here: chests are earned, never sold.
const ITEMS = `${import.meta.env.BASE_URL}assets/revamp/ui/items/`;
// The bag always shows at least this many places, empty ones dashed, so it reads as a bag with room.
const SLOTS = 8;

function Icon({ item, size }) {
  return <img className={`bag-icon bag-icon-${size}`} src={`${ITEMS}${item.icon}.png`} alt="" />;
}

function BagPanel({ opening, onClose, sound }) {
  const items = carried(opening?.facts || {});
  if(opening.facts?.supperBook)items.push({id:'supper',icon:'notes',en:'Seven evenings',word:'safha',count:1,text:invitations.map(row=>WORDS[row[2]].ar).join(' · ')});
  const [selectedId, setSelectedId] = useState(items[0]?.id || null);
  const selected = items.find((i) => i.id === selectedId) || items[0] || null;
  const word = selected?.word && WORDS[selected.word];

  useEffect(() => {
    const onKey = (e) => {
      if (['Escape', 'KeyX'].includes(e.code)) { onClose(); return; }
      const step = { ArrowLeft: -1, ArrowUp: -1, ArrowRight: 1, ArrowDown: 1 }[e.code];
      if (!step || !items.length) return;
      e.preventDefault();
      const i = Math.max(0, items.indexOf(selected));
      const next = items[(i + step + items.length) % items.length];
      if (next !== selected) { sound?.shot?.('page'); setSelectedId(next.id); }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose, items, selected, sound]);

  return (
    <div className="bag" role="dialog" aria-label="Bag">
      <div className="bag-frame">
        <div className="bag-head">
          <span className="bag-title">Bag <span lang="ar">حَقِيبَةٌ</span></span>
          <span className="bag-count">{items.length === 1 ? '1 thing carried' : `${items.length} things carried`}</span>
          <button type="button" className="bag-x" aria-label="Close the bag" onClick={onClose}>X</button>
        </div>
        <div className="bag-body">
          <div className="bag-page bag-list">
            {items.length ? (
              <div className="bag-grid">
                {items.map((item) => (
                  <button type="button" key={item.id} className={`bag-slot${item === selected ? ' on' : ''}`}
                    onClick={() => { if (item !== selected) sound?.shot?.('page'); setSelectedId(item.id); }}>
                    <Icon item={item} size="slot" />
                    {item.word && WORDS[item.word] && <span className="bag-slot-ar" lang="ar">{WORDS[item.word].ar}</span>}
                    <span className="bag-slot-en">{item.en}{item.count > 1 ? ` x${item.count}` : ''}</span>
                  </button>
                ))}
                {Array.from({ length: Math.max(0, SLOTS - items.length) }, (_, i) => <span key={`empty-${i}`} className="bag-slot empty" aria-hidden="true" />)}
              </div>
            ) : <p className="bag-empty">Nothing to carry right now. When someone gives you something to take to someone else, it waits here.</p>}
          </div>
          <div className="bag-page bag-detail">
            {selected ? (
              <>
                <Icon item={selected} size="big" />
                {word && <div className="bag-big-ar" lang="ar">{word.ar}</div>}
                {word && <div className="bag-say">{word.tr}</div>}
                <div className="bag-name">{selected.en}{selected.count > 1 ? ` x${selected.count}` : ''}</div>
                <p className="bag-line">{selected.text}</p>
              </>
            ) : null}
            <div className="bag-actions">
              {word && <button hidden={quiet()||!voiceFor(selected.word,word.ar)} type="button" className="btn btn-dark" onClick={() => playWord(selected.word, word.ar)}>Hear it</button>}
              <button type="button" className="btn" onClick={onClose}>Back</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default {
  id: 'bag',
  order: 30,
  label: 'Bag',
  ar: 'حَقِيبَةٌ',
  // Joins the menu the first time the story hands the player something to carry.
  unlocked: (opening) => !!opening?.facts?.supperBook || bagUnlocked(opening?.facts || {}),
  Panel: BagPanel,
};
