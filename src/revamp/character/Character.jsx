import { useEffect, useRef, useState } from 'react';
import { readCharacter, writeCharacter, loadout, saveOutfit, origins } from './profile.js';
import { keepScore } from './round.js';
import { Mirror, Outfit, Colours, Fit, Origins, Gear, Rail } from './Tailor.jsx';
import { Rounds, Delivery } from './delivery.jsx';
import './wardrobe.css';

const tabs = ['Outfit', 'Colours', 'Fit', 'Origins', 'Aids', 'Rail', 'Deliveries'];
const storageIssue = 'This browser could not save changes. Your previous outfit is still in place.';
export default function Character({ onClose, sound }) {
  const [saved, setSaved] = useState(() => readCharacter());
  const [p, set] = useState(saved),
    [notice, report] = useState(''),
    [page, turn] = useState('Outfit');
  const [action, show] = useState('idle'),
    [confirm, ask] = useState(false);
  const [circuit, choose] = useState(0),
    [round, begin] = useState(null);
  const ref = useRef(null);
  const dirty = JSON.stringify(p) !== JSON.stringify(saved);
  const ready = loadout(p).ok;
  function change(next) {
    set(next);
    report('');
  }
  const edit = (delta) => change({ ...p, fit: { ...p.fit, ...delta } });
  function commit(next) {
    if (!writeCharacter(next)) {
      report(storageIssue);
      return false;
    }
    setSaved(next);
    return true;
  }
  function wear(greet = false) {
    if (!ready) return;
    const next = { ...p, enabled: true, wave: p.wave + Number(greet) };
    if (commit(next)) onClose();
  }
  function hang(i) {
    const next = saveOutfit(p, i);
    if (commit({ ...saved, outfits: next.outfits })) {
      set(next);
      report('Set ' + (i + 1) + ' saved on the rail.');
    }
  }
  function saveScore(result) {
    const next = keepScore(p, result);
    const ok = commit({ ...saved, scores: next.scores });
    set(next);
    return ok;
  }
  function close() {
    if (dirty) ask(true);
    else onClose();
  }
  useEffect(() => {
    if (round) return;
    function onKey(e) {
      if (e.code === 'Escape' && !e.repeat && e.target.tagName !== 'SELECT') {
        if (confirm) ask(false);
        else if (dirty) ask(true);
        else onClose();
      }
    }
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [round, confirm, dirty, onClose]);
  useEffect(() => {
    ref.current.scrollTop = 0;
  }, [page, round, confirm]);
  return (
    <div
      className="wc"
      onKeyDown={(e) => {
        if (e.target.tagName === 'SELECT') e.stopPropagation();
      }}
      role="dialog"
      aria-label="Wardrobe"
      ref={ref}
    >
      <div className="wc-page">
        {round ? (
          <Delivery
            initial={round}
            p={p}
            saveScore={saveScore}
            back={() => begin(null)}
            sound={sound}
          />
        ) : (
          <>
            <header className="wc-header">
              <h1>Wardrobe</h1>
              {!confirm && (
                <button className="wc-main" disabled={!ready} onClick={() => wear()}>
                  Wear outfit
                </button>
              )}
              <button onClick={() => (confirm ? ask(false) : close())}>
                {confirm ? 'Keep editing' : 'Close'}
              </button>
            </header>
            {!!notice && (
              <p role="status" className="wc-message">
                {notice}
              </p>
            )}
            {!ready && (
              <p role="alert" className="wc-message">
                Adjust the power or heat in Aids before wearing this set.
              </p>
            )}
            {confirm ? (
              <div className="wc-confirm">
                <h2>Leave the fitting room?</h2>
                <p>
                  Your outfit has unsaved changes. Saved sets and delivery records will stay on this
                  device.
                </p>
                <div className="wc-line">
                  <button onClick={onClose}>Discard changes</button>
                  <button className="wc-main" disabled={!ready} onClick={() => wear()}>
                    Wear outfit
                  </button>
                </div>
              </div>
            ) : (
              <>
                <nav aria-label="Wardrobe sections">
                  {tabs.map((label) => (
                    <button
                      key={label}
                      aria-pressed={page === label}
                      onClick={() => {
                        turn(label);
                        report('');
                      }}
                    >
                      {label}
                    </button>
                  ))}
                </nav>
                <div className="wc-layout">
                  <aside>
                    <Mirror w={p.fit} action={action} change={show} />
                    <p className="wc-origin">{origins[p.origin].name}</p>
                    <div className="wc-line">
                      <button className="wc-main" disabled={!ready} onClick={() => wear(true)}>
                        Wear and greet
                      </button>
                      <button
                        disabled={!dirty}
                        onClick={() => {
                          change(saved);
                          show('idle');
                        }}
                      >
                        Undo edits
                      </button>
                    </div>
                    {saved.enabled && (
                      <button
                        className="wc-original"
                        onClick={() => {
                          if (commit({ ...saved, enabled: false })) onClose();
                        }}
                      >
                        Return to starter look
                      </button>
                    )}
                  </aside>
                  <section>
                    {page === 'Outfit' && <Outfit w={p.fit} edit={edit} />}
                    {page === 'Colours' && <Colours w={p.fit} edit={edit} />}
                    {page === 'Fit' && <Fit w={p.fit} edit={edit} show={show} />}
                    {page === 'Origins' && <Origins p={p} change={change} />}
                    {page === 'Aids' && <Gear p={p} change={change} />}
                    {page === 'Rail' && <Rail p={p} change={change} hang={hang} />}
                    {page === 'Deliveries' && (
                      <Rounds p={p} circuit={circuit} choose={choose} begin={begin} />
                    )}
                  </section>
                </div>
              </>
            )}
          </>
        )}
      </div>
    </div>
  );
}
