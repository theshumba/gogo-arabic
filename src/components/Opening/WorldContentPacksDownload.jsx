import { useState } from 'react';
// Guided optional storage flow. The caller owns the download service and existing public save controls.
export default function WorldContentPacksDownload({
  manifest,
  controller,
  storageState,
  onContinue,
  onBackUp,
  onImport,
}) {
  const [message, setMessage] = useState(''),
    [busy, setBusy] = useState(false),
    p = storageState?.packs?.[manifest.id],
    ready = [p?.active, p?.previous].some((edition) => edition?.version === manifest.version),
    done = p?.pending?.received?.length || 0,
    total = manifest.assets.length;
  const act = async (fn) => {
    setBusy(true);
    setMessage('');
    try {
      await fn();
    } catch (e) {
      setMessage(e.message);
    } finally {
      setBusy(false);
    }
  };
  return (
    <section className="worldContentPacks-download" aria-label="Download this place">
      <h2>Keep this place for offline play</h2>
      <p>
        This download includes this district’s pictures and {manifest.models.length} selected
        teaching voices. Your progress stays on this device.
      </p>
      <p>
        {ready
          ? 'This edition is ready offline.'
          : p?.active
            ? 'Your earlier download is retained for its game edition while this update finishes.'
            : 'Download this place before going offline.'}
      </p>
      {p?.pending && (
        <p role="status">
          {done} of {total} files saved.{' '}
          {p.pending.phase === 'paused'
            ? 'Paused. You can resume.'
            : p.pending.phase === 'failed'
              ? 'Interrupted. Your completed download is unchanged.'
              : ''}
        </p>
      )}
      <p>{Math.ceil(manifest.bytes / 1024)} KB for this selection.</p>
      {!ready && !busy && (
        <button
          onClick={() =>
            act(() =>
              p?.pending
                ? controller.resume(manifest.id)
                : controller.run(manifest, { expectedVersion: manifest.version })
            )
          }
        >
          {p?.pending ? 'Resume or retry' : 'Download this place'}
        </button>
      )}
      {busy && <button onClick={() => controller.pause(manifest.id)}>Pause download</button>}
      {p?.pending && !busy && (
        <button onClick={() => act(() => controller.cancel(manifest.id))}>
          Cancel unfinished update
        </button>
      )}
      {ready && <button onClick={onContinue}>Continue</button>}
      {message && <p role="alert">{message}</p>}
      <button onClick={onBackUp}>Back up my progress</button>
      <button onClick={onImport}>Restore a backup file</button>
    </section>
  );
}
