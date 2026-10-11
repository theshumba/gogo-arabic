import { useEffect, useState } from 'react';
import WorldContentPacksDownload from '../components/Opening/WorldContentPacksDownload.jsx';
import { createWorldContentPacksDownload } from './worldContentPacksDownload.js';
import { nativeOfflineIntegrationNetwork } from './nativeOfflineIntegrationTransport.js';
export default function NativeOfflineIntegrationConnectedDownload({ storage, baseURL, manifest, onContinue, onBackUp, onImport, isPackInUse }) {
  const [snapshot, setSnapshot] = useState(null), [error, setError] = useState('');
  const [controller] = useState(() => createWorldContentPacksDownload({ storage, baseURL, fetch: nativeOfflineIntegrationNetwork(manifest.sourceCohort), onChange: setSnapshot, isPackInUse }));
  useEffect(() => { let live = true; controller.read().then(value => { if (live) setSnapshot(value); }).catch(error => { if (live) setError(error.message); });
    return () => { live = false; controller.pause(manifest.id); }; }, [controller, manifest.id]);
  return error ? <section role="alert"><p>{error} Your completed downloads and progress are unchanged.</p><button onClick={onBackUp}>Back up my progress</button></section> :
    <WorldContentPacksDownload manifest={manifest} controller={controller} storageState={snapshot} onContinue={onContinue} onBackUp={onBackUp} onImport={onImport}/>;
}
