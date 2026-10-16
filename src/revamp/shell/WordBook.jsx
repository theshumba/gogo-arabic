import { useEffect, useState } from 'react';
import { WORDS } from '../../data/opening/learning.js';
import { playWord } from './sound.js';

const ICONS = `${import.meta.env.BASE_URL}assets/opening/`;

// Heard: met in the world. Learned: taught through the see, hear, connect, practise steps and practised.
export function wordStatus(record) {
  if (!record?.heardAt) return null;
  const practised = record.modalities && Object.keys(record.modalities).length > 0;
  return record.taughtAt && practised ? 'learned' : 'heard';
}

function Icon({ id, size = 'card' }) {
  const [ok, setOk] = useState(true);
  if (!ok) return <div className={`wb-icon wb-icon-${size} wb-icon-missing`} />;
  return <img className={`wb-icon wb-icon-${size}`} src={`${ICONS}word-${id}.png`} alt="" onError={() => setOk(false)} />;
}

export function WordBook({ words, onClose }) {
  const found = Object.entries(words).filter(([id, record]) => WORDS[id] && record?.heardAt)
    .sort((a, b) => a[1].heardAt - b[1].heardAt);
  const [selected, setSelected] = useState(found[0]?.[0] || null);
  useEffect(() => {
    const onKey = (e) => { if (['Escape', 'KeyX'].includes(e.code)) onClose(); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);
  const word = selected && WORDS[selected];
  return (
    <div className="wb" role="dialog" aria-label="Word book">
      <div className="wb-page wb-list">
        <div className="wb-tabs"><span className="wb-tab on">Home <span lang="ar">بَيْتِي</span></span><span className="wb-count">{found.length} found</span></div>
        <div className="wb-grid">
          {found.map(([id, record], i) => (
            <button type="button" key={id} className={`wb-card${id === selected ? ' on' : ''}`} onClick={() => setSelected(id)}>
              <span className="wb-num">{String(i + 1).padStart(3, '0')}</span>
              <span className={`wb-status ${wordStatus(record)}`}>{wordStatus(record)}</span>
              <Icon id={id} />
              <span className="wb-ar" lang="ar">{WORDS[id].ar}</span>
              <span className="wb-en">{WORDS[id].en}</span>
            </button>
          ))}
          {found.length === 0 && <p className="wb-empty">Look at things around you. Each one you look at is written here.</p>}
        </div>
      </div>
      <div className="wb-page wb-detail">
        {word ? (
          <>
            <div className="wb-head"><Icon id={selected} size="big" /><div><div className="wb-big" lang="ar">{word.ar}</div><div className="wb-big-en">{word.en}</div></div></div>
            <p className="wb-say">{`"${word.tr}"`}</p>
            <p className="wb-note">{wordStatus(words[selected]) === 'learned' ? 'Learned. It will come back in your reviews.' : 'Heard in the world. You learn it properly when someone teaches you.'}</p>
            <div className="wb-actions"><button type="button" className="btn btn-dark" onClick={() => playWord(selected, word.ar)}>Hear it</button><button type="button" className="btn" onClick={onClose}>Back</button></div>
          </>
        ) : <div className="wb-actions"><button type="button" className="btn" onClick={onClose}>Back</button></div>}
      </div>
    </div>
  );
}

export function Menu({ items, onPick, onClose }) {
  useEffect(() => {
    const onKey = (e) => { if (['Escape', 'KeyX'].includes(e.code)) onClose(); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);
  return (
    <div className="menu" role="menu">
      {items.map((item) => (
        <button type="button" role="menuitem" key={item.id} className="menu-item" onClick={() => onPick(item.id)}>
          {item.label}<span className="ar" lang="ar">{item.ar}</span>
        </button>
      ))}
      <button type="button" role="menuitem" className="menu-item quiet" onClick={onClose}>Back to the game</button>
    </div>
  );
}
