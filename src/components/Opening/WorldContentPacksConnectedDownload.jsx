import { useState, useEffect } from 'react';
import WorldContentPacksDownload from './WorldContentPacksDownload.jsx';
import { createWorldContentPacksDownload } from '../../services/worldContentPacksDownload.js';
// Additive host candidate, no shared screen registration. Storage lives outside normal/demo learning state.
export default function WorldContentPacksConnectedDownload({
  storage,
  baseURL,
  manifest,
  onContinue,
  onBackUp,
  onImport,
  isPackInUse,
}) {
  const [snapshot, setSnapshot] = useState(null),
    [error, setError] = useState('');
  const [controller] = useState(() =>
    createWorldContentPacksDownload({ storage, baseURL, onChange: setSnapshot, isPackInUse })
  );
  useEffect(() => {
    let live = true;
    controller
      .read()
      .then((s) => {
        if (live) setSnapshot(s);
      })
      .catch((e) => {
        if (live) setError(e.message);
      });
    return () => {
      live = false;
      controller.pause(manifest.id);
    };
  }, [controller, manifest.id]);
  if (error)
    return (
      <section role="alert">
        <p>{error} Your saved progress is unchanged.</p>
        <button onClick={onBackUp}>Back up my progress</button>
        <button onClick={onImport}>Restore a backup file</button>
      </section>
    );
  return (
    <WorldContentPacksDownload
      manifest={manifest}
      controller={controller}
      storageState={snapshot}
      onContinue={onContinue}
      onBackUp={onBackUp}
      onImport={onImport}
    />
  );
}
