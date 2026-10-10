import { useState, useRef } from 'react';
import {
  courtyardCampaignReadBackup,
  COURTYARD_CAMPAIGN_BACKUP_MAX_BYTES,
} from '../../services/courtyardCampaignBackup.js';
export default function CourtyardCampaignRecovery({ storageGuard, mode, onRestore, downloadFile }) {
  const [exported, setExported] = useState(null),
    [offered, setOffered] = useState(null),
    [error, setError] = useState(''),
    [busy, setBusy] = useState(false);
  const sequence = useRef(0);
  const blocked = storageGuard.blockedRecord();
  if (!blocked) return null;
  return (
    <section aria-label="Preserved campaign recovery">
      <p>
        The saved campaign record could not be read. Its original bytes are preserved. Export them
        before restoring a valid campaign backup.
      </p>
      <button
        disabled={busy}
        onClick={() => {
          try {
            downloadFile({ filename: 'preserved-campaign-' + mode + '.json', text: blocked.raw });
            setExported(blocked.raw);
            setError('');
          } catch (e) {
            setError(e.message);
          }
        }}
      >
        Export preserved campaign record
      </button>
      <label>
        Valid campaign backup{' '}
        <input
          disabled={busy || exported === null}
          type="file"
          accept="application/json,.json"
          onChange={async (e) => {
            setOffered(null);
            const file = e.target.files?.[0],
              token = ++sequence.current;
            if (!file) return;
            try {
              if (file.size > COURTYARD_CAMPAIGN_BACKUP_MAX_BYTES)
                throw Error('This campaign backup is too large.');
              const text = await file.text();
              if (token !== sequence.current) return;
              setOffered(courtyardCampaignReadBackup(text, mode));
              setError('');
            } catch (failure) {
              if (token === sequence.current) setError(failure.message);
            }
          }}
        />
      </label>
      {offered && (
        <button
          disabled={busy}
          onClick={async () => {
            setBusy(true);
            try {
              await storageGuard.prepareExplicitRestore({
                exportedOriginal: exported,
                validatedBackup: offered.data,
              });
              await onRestore(offered.data);
            } catch (e) {
              setError(e.message);
            } finally {
              setBusy(false);
            }
          }}
        >
          Restore this validated campaign backup
        </button>
      )}
      {error && <p role="status">{error}</p>}
    </section>
  );
}
