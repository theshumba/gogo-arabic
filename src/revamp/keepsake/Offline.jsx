import { useCallback, useRef, useState, useEffect } from 'react';
import {
  offlineEdition,
  capable,
  catalogue,
  offlineStatus,
  keepOffline,
  forgetOffline,
} from './offline.js';
import { useNavKeys } from '../shell/keys.js';

const mb = (bytes) => Math.ceil(bytes / 1e6) + ' MB';
function reportError(error) {
  if (error.name === 'AbortError') return 'Stopped. Your previous copy stays in place.';
  if (error.name === 'QuotaExceededError')
    return 'There is not enough room on this device. Your journey is safe.';
  return 'Download interrupted. Reconnect and try again. Your journey is safe.';
}
export function Offline({ onClose, over }) {
  const [edition] = useState(offlineEdition);
  const [saved, setSaved] = useState(null),
    [list, load] = useState(null);
  const [progress, update] = useState(null),
    [note, say] = useState(''),
    [confirm, ask] = useState(false);
  const current = useRef(null),
    ref = useRef(null),
    ready = useRef(false);
  const same = saved?.stamp === edition.stamp;
  const enabled = capable();
  const back = () => {
    if (progress) current.current?.abort();
    else if (confirm) ask(false);
    else onClose();
  };
  useNavKeys(ref, { onBack: back });
  const refresh = useCallback(async () => {
    if (!enabled) return;
    current.current?.abort();
    const ctrl = new AbortController();
    current.current = ctrl;
    say('Looking for your game…');
    try {
      const local = await offlineStatus(edition);
      if (!ready.current || ctrl.signal.aborted) return;
      setSaved(local);
      if (local?.stamp === edition.stamp) {
        say('Ready. You can open this page without a connection.');
        return;
      }
      const parts = await catalogue(edition, ctrl.signal);
      if (!ready.current || ctrl.signal.aborted) return;
      load(parts);
      say(
        local
          ? 'You have an earlier edition. Keep it or replace it with this one.'
          : 'Keep this page open while the game downloads.'
      );
    } catch {
      if (ready.current && !ctrl.signal.aborted)
        say('Reconnect and open the game again to get the latest copy.');
    }
  }, [edition, enabled]);
  useEffect(() => {
    ready.current = true;
    refresh();
    return () => {
      ready.current = false;
      current.current?.abort();
    };
  }, [refresh]);
  async function install() {
    if (!list || progress) return;
    const ctrl = new AbortController();
    current.current = ctrl;
    say('Packing the road…');
    update({ count: 0, total: list.count, ratio: 0 });
    try {
      const entry = await keepOffline(edition, list, ctrl.signal, (x) => {
        if (ready.current) update(x);
      });
      if (ready.current) {
        setSaved(entry);
        say('Ready. You can open this page without a connection.');
      }
    } catch (e) {
      if (ready.current) say(reportError(e));
    } finally {
      if (ready.current) update(null);
    }
  }
  async function remove() {
    ask(false);
    try {
      await forgetOffline(edition);
      if (ready.current) {
        setSaved(null);
        load(null);
        say('Offline copy removed. Your journey and settings stay here.');
      }
    } catch {
      if (ready.current) say('Could not remove the copy. Try closing other tabs of this game.');
    }
  }
  return (
    <div className={over ? 'screen-dim' : 'screen-night'}>
      <div className="ppanel settings keep-game" ref={ref} role="dialog" aria-label="Offline play">
        <h2 className="ptitle">Offline play</h2>
        {enabled ? (
          <>
            <p>
              Bring the whole road, pictures, voices and sounds with you. Your save stays in this
              browser.
            </p>
            {saved && (
              <p>
                On this device · {mb(saved.size)} · {saved.count.toLocaleString('en-GB')} files
              </p>
            )}
            {list && !same && (
              <p>
                Download · {mb(list.total)}
                <br />
                Space on this device · about {mb(list.size)}
              </p>
            )}
            <p role="status">
              {progress?.retry ? 'Trying that part again · ' + progress.retry + ' of 2' : note}
            </p>
            {progress && (
              <>
                <progress max="1" value={progress.ratio} />
                <p>
                  {progress.count} of {progress.total} files
                </p>
              </>
            )}
            <small>
              Bookmark this page. Clearing website data may remove your copy and your save. You can
              export your save under Journey copies.
            </small>
          </>
        ) : (
          <p>
            This browser cannot keep the game offline. Your save can still be exported in Journey
            copies.
          </p>
        )}
        {confirm ? (
          <>
            <p>
              Remove the downloaded game from this browser? You will need a connection next time.
              Your journey and its copies stay.
            </p>
            <div className="settings-actions">
              <button data-nav className="pbtn" onClick={back}>
                Keep it
              </button>
              <button data-nav className="pbtn danger" onClick={remove}>
                Remove copy
              </button>
            </div>
          </>
        ) : (
          <div className="settings-actions">
            <button data-nav data-nav-first className="pbtn" onClick={back}>
              {progress ? 'Cancel' : 'Back'}
            </button>
            {enabled &&
              !same &&
              !progress &&
              (list ? (
                <button data-nav className="pbtn primary" onClick={install}>
                  {saved ? 'Update offline copy' : 'Keep offline'}
                </button>
              ) : (
                <button data-nav className="pbtn primary" onClick={refresh}>
                  Check again
                </button>
              ))}
            {enabled && saved && !progress && (
              <button data-nav className="pbtn" onClick={() => ask(true)}>
                Remove download
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
