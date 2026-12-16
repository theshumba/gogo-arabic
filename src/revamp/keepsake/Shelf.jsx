import { useEffect, useState, useRef } from 'react';
import { snapshot, encode, decode, restore, details, maxBytes } from './archive.js';
import { keep, take, slots } from './shelf.js';
import { hasSave } from '../shell/save.js';
import { useNavKeys } from '../shell/keys.js';

function describe(card) {
  return (
    card.place.replaceAll('-', ' ') +
    ' · ' +
    card.words +
    (card.words === 1 ? ' word' : ' words') +
    ' · ' +
    card.when
  );
}
const fail = 'Your browser could not save a copy here. Try Download instead.';
const name = (slot) => (slot === 'before' ? 'Before the last restore' : 'Copy ' + slot);
export function Shelf({ opening, onClose, onRestore, over }) {
  const [entries, setEntries] = useState([]),
    [message, setMessage] = useState(''),
    [pending, confirm] = useState(null),
    [busy, setBusy] = useState(false);
  const current = hasSave(opening);
  const root = useRef(null),
    file = useRef(null);
  function back() {
    if (pending) confirm(null);
    else onClose();
  }
  useNavKeys(root, { active: !busy, onBack: back });
  useEffect(() => {
    let live = true;
    slots()
      .then((items) => {
        if (live) setEntries(items);
      })
      .catch(() => {
        if (live) setMessage(fail);
      });
    return () => {
      live = false;
    };
  }, []);
  useEffect(() => {
    root.current?.querySelector('[data-nav-first]')?.focus({ preventScroll: true });
  }, [pending]);
  async function run(job) {
    if (busy) return;
    setMessage('');
    setBusy(true);
    try {
      await job();
    } catch (e) {
      setMessage(e.name === 'Error' ? e.message : fail);
    } finally {
      setBusy(false);
    }
  }
  function download() {
    run(async () => {
      const data = await encode(snapshot(opening));
      const url = URL.createObjectURL(new Blob([data], { type: 'application/json' }));
      const a = document.createElement('a');
      a.href = url;
      a.download = 'GoGo-Arabic-' + new Date().toISOString().slice(0, 10) + '.json';
      a.click();
      setTimeout(() => URL.revokeObjectURL(url), 30000);
      setMessage(
        'Keep this file private. It includes your progress and any writing stored in your journey.'
      );
    });
  }
  function inspect(lookup) {
    run(async () => {
      const incoming = await lookup();
      confirm({ incoming, label: describe(details(incoming)) });
    });
  }
  function readFile(e) {
    const item = e.target.files?.[0];
    e.target.value = '';
    if (!item) return;
    if (item.size > maxBytes) {
      setMessage('The file is too large. Choose a GoGo journey file.');
      return;
    }
    inspect(async () => decode(await item.text()));
  }
  function storeCopy(slot) {
    run(async () => {
      await keep(slot, snapshot(opening));
      setEntries(await slots());
      confirm(null);
      setMessage(name(slot) + ' is on the shelf. You can keep playing.');
    });
  }
  async function restoreNow() {
    run(async () => {
      const previous = snapshot(opening);
      if (current) await keep('before', previous);
      restore(pending.incoming, previous, onRestore);
    });
  }
  return (
    <div className={over ? 'screen-dim' : 'screen-night'}>
      <div
        ref={root}
        className="ppanel settings journey-shelf"
        role="dialog"
        aria-label="Journey copies"
      >
        <h1 className="ptitle">Journey copies</h1>
        {pending ? (
          <>
            <p>
              {pending.incoming
                ? 'Use this journey?'
                : 'Replace ' + name(pending.slot).toLowerCase() + '?'}
            </p>
            <p className="srow-note">{pending.label}</p>
            {pending.incoming && current && (
              <p>
                Your current journey will move to “Before the last restore”, replacing the previous
                backup there. This device keeps your settings.
              </p>
            )}
            <div className="settings-actions">
              <button data-nav data-nav-first disabled={busy} className="pbtn" onClick={back}>
                Cancel
              </button>
              <button
                data-nav
                disabled={busy}
                className="pbtn primary"
                onClick={pending.incoming ? restoreNow : () => storeCopy(pending.slot)}
              >
                {pending.incoming ? 'Use this journey' : 'Replace copy'}
              </button>
            </div>
          </>
        ) : (
          <>
            <p>
              Keep a copy in this browser or move it to another device with a file. Nothing is sent
              out.
            </p>
            {over && (
              <p className="srow-note">
                To load a copy, save and quit to the title, then open Settings.
              </p>
            )}
            <div className="srows">
              {entries.map(
                ({ slot, card }) =>
                  (slot !== 'before' || card) && (
                    <div key={slot} className="srow srow-pick">
                      <span className="srow-text">
                        <strong>{name(slot)}</strong>
                        <span className="srow-note">{card ? describe(card) : 'Empty'}</span>
                      </span>
                      {slot !== 'before' && current && (
                        <button
                          className="pbtn"
                          data-nav
                          disabled={busy}
                          onClick={() =>
                            card ? confirm({ slot, label: describe(card) }) : storeCopy(slot)
                          }
                        >
                          {card ? 'Replace' : 'Copy here'}
                        </button>
                      )}
                      {card && !over && (
                        <button
                          className="pbtn"
                          data-nav
                          disabled={busy}
                          onClick={() => inspect(() => take(slot))}
                        >
                          Load
                        </button>
                      )}
                    </div>
                  )
              )}
            </div>
            <input
              hidden
              type="file"
              accept="application/json,.json"
              ref={file}
              onChange={readFile}
            />
            <div className="settings-actions">
              {current && (
                <button className="pbtn" data-nav disabled={busy} onClick={download}>
                  Download
                </button>
              )}
              {!over && (
                <button
                  className="pbtn"
                  data-nav
                  disabled={busy}
                  onClick={() => file.current.click()}
                >
                  Open file
                </button>
              )}
              <button
                data-nav
                data-nav-first
                className="pbtn primary"
                disabled={busy}
                onClick={back}
              >
                Back
              </button>
            </div>
          </>
        )}
        {message && <p role="status">{message}</p>}
      </div>
    </div>
  );
}
