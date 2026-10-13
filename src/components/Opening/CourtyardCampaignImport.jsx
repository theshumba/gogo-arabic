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
        Your campaign workyard and the original courtyard stay separate. Choose a transfer file to compare their work. You can keep this workyard or deliberately copy the original, then undo the copy.
      </p>
      <p>To transfer from the original courtyard, open its export tool on the address you used, choose the same play mode and press Download.</p>
      <p><a href={'http://127.0.0.1:3001/tools/campaignCompleteCourtyardTransfer.html?mode='+controller.state()?.mode} target="_blank" rel="noopener">Export from 127.0.0.1:3001</a>{' · '}<a href={'http://localhost:3001/tools/campaignCompleteCourtyardTransfer.html?mode='+controller.state()?.mode} target="_blank" rel="noopener">Export from localhost:3001</a></p>
      <button disabled={busy} onClick={() => show(() => controller.previewDevice())}>
        Show courtyard record on this address
      </button>
      <label>
        Choose transfer file{' '}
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
          <h3>Original courtyard</h3><p>{preview.summary} {preview.sourceStock}</p><h3>Current campaign workyard</h3><p>{preview.targetSummary}</p><p>Source: {preview.transfer.sourceOrigin}. Mode: {preview.mode}. The exact source checksum has been checked.</p>
          <p>
            This copies physical work only. Old labels do not grant hearing, taught words,
            independent recall, speaking, trials or manuscript pages. The current world clock stays
            unchanged.
          </p>
          <button
            disabled={busy||controller.hasUndo()}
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
            Keep my current workyard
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
      {controller.hasUndo()&&!controller.state()?.copy&&<><p>This campaign still keeps the workyard from before an earlier copy. Restore it before copying another record.</p><button disabled={busy} onClick={()=>perform(()=>{controller.undoCopy();clear();})}>Restore workyard from before the earlier copy</button></>}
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
      {visit && visit.phase !== 'visiting' && <><p>The route is waiting for a safe arrival. Your return point is retained.</p><button disabled={busy} onClick={()=>perform(()=>controller.resumeRoute())}>Continue this courtyard route</button><button disabled={busy} onClick={()=>perform(()=>controller.cancelRoute())}>Keep my current place</button></>}
      {error && <p role="status">{error}</p>}
    </section>
  );
}
