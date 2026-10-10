import { useRef, useState } from 'react';
import { COURTYARD_CAMPAIGN_MAX_BYTES } from '../../services/courtyardCampaignBoundary.js';
export default function CourtyardCampaignImport({
  controller,
  onChanged = () => {},
  downloadFile,
}) {
  const [preview, setPreview] = useState(null),
    [error, setError] = useState(''),
    [busy, setBusy] = useState(false),
    sequence = useRef(0);
  const clear = () => {
    setPreview(null);
    controller.clearPreview();
  };
  const perform = async (fn) => {
    setBusy(true);
    setError('');
    try {
      await fn();
      onChanged();
    } catch (e) {
      setError(e.message);
    } finally {
      setBusy(false);
    }
  };
  const show = (fn) => {
    sequence.current++;
    clear();
    setError('');
    try {
      setPreview(fn());
    } catch (e) {
      setError(e.message);
    }
  };
  const visit = controller.state()?.visit;
  return (
    <section aria-label="Courtyard campaign connection">
      <p>
        The connected bakery uses the original courtyard work. Copying its stock and work history is
        your choice. The original save stays separate.
      </p>
      <button disabled={busy} onClick={() => show(() => controller.previewDevice())}>
        Show original courtyard record
      </button>
      <label>
        Courtyard save file{' '}
        <input
          disabled={busy}
          type="file"
          accept="application/json,.json"
          onChange={async (e) => {
            const file = e.target.files?.[0],
              token = ++sequence.current;
            clear();
            setError('');
            if (!file) return;
            try {
              if (file.size > COURTYARD_CAMPAIGN_MAX_BYTES)
                throw Error('This courtyard file is too large.');
              const text = await file.text();
              if (token === sequence.current) setPreview(controller.previewFile(text));
            } catch (failure) {
              if (token === sequence.current) setError(failure.message);
            }
          }}
        />
      </label>
      {preview && (
        <>
          <p>{preview.summary}</p>
          <p>
            This copies physical work only. Old labels do not grant hearing, taught words,
            independent recall, speaking, trials or manuscript pages. The current world clock stays
            unchanged.
          </p>
          <button
            disabled={busy}
            onClick={() =>
              perform(() => {
                controller.commit();
                setPreview(null);
              })
            }
          >
            Copy this work into my workyard
          </button>
          <button
            disabled={busy}
            onClick={() => {
              sequence.current++;
              clear();
            }}
          >
            Cancel this copy
          </button>
        </>
      )}
      <button
        disabled={busy}
        onClick={() => perform(() => downloadFile(controller.exportOriginal()))}
      >
        Export original courtyard save
      </button>
      {controller.state()?.copy && (
        <>
          <button
            disabled={busy}
            onClick={() => perform(() => downloadFile(controller.exportCopy()))}
          >
            Export copied courtyard record
          </button>
          <button
            disabled={busy}
            onClick={() =>
              perform(() => {
                controller.undoCopy();
                clear();
              })
            }
          >
            Restore workyard from before copy
          </button>
        </>
      )}
      {!visit && (
        <button disabled={busy} onClick={() => perform(() => controller.route('enter'))}>
          Visit the connected bakery
        </button>
      )}
      {visit?.phase === 'visiting' && (
        <button disabled={busy} onClick={() => perform(() => controller.route('return'))}>
          Return to where I was
        </button>
      )}
      {visit && visit.phase !== 'visiting' && (
        <p>The route is waiting for a safe arrival. Your return point is retained.</p>
      )}
      {error && <p role="status">{error}</p>}
    </section>
  );
}
