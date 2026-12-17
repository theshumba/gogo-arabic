import { Reader } from './Reader.jsx';
import { useEffect, useRef, useState } from 'react';
import { decode, readCharacter, writeCharacter, loadout, saveOutfit, origins } from './profile.js';
import { keepScore } from './round.js';
import { Mirror, Outfit, Colours, Fit, Origins, Gear, Rail } from './Tailor.jsx';
import { Rounds, Delivery } from './delivery.jsx';
import { useWardrobePad } from './wardrobePad.js';
import { HarbourDesk } from './HarbourDesk.jsx';
import { journey } from './journey.js';
import Harbour from './Harbour.jsx';
import './wardrobe.css';
import './harbour.css';
import Loom, { Wearing } from './thread/Loom.jsx';

const tabs = [
  'Outfit',
  'Colours',
  'Fit',
  'Origins',
  'Aids',
  'Rail',
  'Deliveries',
  'Harbour',
  'Loom',
];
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
  const [sailing, sail] = useState(false),
    [first, chooseFirst] = useState(null);
  const [pattern, choosePattern] = useState(null);
  function visit(id = null) {
    choosePattern(id);
    turn('Loom');
    report('');
  }
  const ref = useRef(null);
  useWardrobePad(ref);
  const dirty = JSON.stringify(p) !== JSON.stringify(saved);
  const ready = loadout(p).ok,
    hasOrder = !!p.work.active;
  function change(next) {
    set(next);
    report('');
  }
  const edit = (delta) => change({ ...p, fit: { ...p.fit, ...delta } });
  function commit(next) {
    if (JSON.stringify(decode(readCharacter())) !== JSON.stringify(decode(saved))) {
      report('Another window changed your wardrobe. Close and reopen to use the latest copy.');
      return false;
    }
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
    if (ok) set(next);
    return ok;
  }
  function saveWork(work) {
    if (!commit({ ...saved, work })) return false;
    change({ ...p, work });
    return true;
  }
  function sew(sewing) {
    if (!commit({ ...saved, sewing })) return false;
    change({ ...p, sewing });
    return true;
  }
  function board(id = null) {
    chooseFirst(id);
    turn('Harbour');
    sail(false);
  }
  function tools() {
    turn('Aids');
    sail(false);
  }
  function start(id) {
    if (!ready) return;
    if (!p.work.active) {
      const work = journey(p, p.work, { kind: 'begin', id });
      if (!work.active || !saveWork(work)) return;
    }
    sail(true);
    ref.current.scrollTop = 0;
  }
  function close() {
    if (dirty) ask(true);
    else onClose();
  }
  useEffect(() => {
    if (round || sailing) return;
    function onKey(e) {
      if (e.code === 'Escape' && !e.repeat && e.target.tagName !== 'SELECT') {
        if (confirm) ask(false);
        else if (dirty) ask(true);
        else onClose();
      }
    }
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [round, sailing, confirm, dirty, onClose]);
  useEffect(() => {
    ref.current.scrollTop = 0;
  }, [page, round, sailing, confirm, hasOrder]);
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
        {sailing ? (
          <Harbour
            p={p}
            saveWork={saveWork}
            start={start}
            back={() => board()}
            tools={tools}
            notice={notice}
          />
        ) : round ? (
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
              {!confirm && page === 'Loom' && (
                <button onClick={() => turn('Outfit')}>Mirror</button>
              )}
              {!confirm && page !== 'Loom' && (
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
                  Your outfit has unsaved changes. Saved sets, loom work, tools, commissions and
                  delivery records will stay on this device.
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
                        if (label === 'Loom') choosePattern(null);
                        report('');
                      }}
                    >
                      {label}
                    </button>
                  ))}
                </nav>
                {page === 'Loom' ? (
                  <Loom
                    p={p}
                    first={pattern}
                    save={sew}
                    edit={edit}
                    harbour={board}
                    delivery={(id) => {
                      choose(id);
                      turn('Deliveries');
                    }}
                    fit={(full) => {
                      turn('Outfit');
                      show(full ? 'emote' : 'walk');
                    }}
                  />
                ) : (
                  <div className="wc-layout">
                    <aside>
                      <Mirror w={{ ...p.fit, tools: p.kit }} action={action} change={show} />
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
                      <Wearing p={p} open={visit} />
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
                      {page === 'Outfit' && (
                        <Outfit
                          w={p.fit}
                          edit={edit}
                          origin={p.origin}
                          visit={() => visit()}
                          sewing={p.sewing}
                        />
                      )}
                      {page === 'Colours' && <Colours w={p.fit} edit={edit} />}
                      {page === 'Fit' && (
                        <>
                          <Fit w={p.fit} edit={edit} show={show} />
                          <Reader p={p} change={change} />
                        </>
                      )}
                      {page === 'Origins' && (
                        <Origins show={show} p={p} change={change} go={board} visit={visit} />
                      )}
                      {page === 'Aids' && (
                        <Gear p={p} change={change} saveWork={saveWork} go={() => board()} />
                      )}
                      {page === 'Harbour' && (
                        <HarbourDesk
                          p={p}
                          first={first}
                          start={start}
                          tools={tools}
                          saveWork={saveWork}
                        />
                      )}
                      {page === 'Rail' && <Rail p={p} change={change} hang={hang} />}
                      {page === 'Deliveries' && (
                        <>
                          {!!p.sewing.records[circuit] && (
                            <button onClick={() => visit(circuit)}>Back to the loom</button>
                          )}
                          <Rounds p={p} circuit={circuit} choose={choose} begin={begin} />
                          <button onClick={() => board()}>Longer orders at the harbour</button>
                        </>
                      )}
                    </section>
                  </div>
                )}
              </>
            )}
          </>
        )}
      </div>
    </div>
  );
}
