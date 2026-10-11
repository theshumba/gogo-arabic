import { useEffect, useState } from 'react';
import WorldContentPacksDownload from '../components/Opening/WorldContentPacksDownload.jsx';
import { nativeOfflineIntegrationApplyUpdate, nativeOfflineIntegrationWaitingDownload } from './nativeOfflineIntegrationRegistration.js';
import { IS_DEMO, modeURL } from './playMode.js';
export default function NativeOfflineIntegrationUpdatePrompt({ onDismiss }) {
  const [download, setDownload] = useState(null), [snapshot, setSnapshot] = useState(null), [error, setError] = useState('');
  useEffect(() => () => { download?.controller.pause(download.manifest.id); }, [download]);
  const act = async action => { try { setError(''); await action(); } catch (failure) { setError(failure.message); } };
  const backup = () => window.location.assign(modeURL(IS_DEMO ? 'demo' : 'normal', 'save-load'));
  return <section role="dialog" aria-label="Keep the updated place" style={{position:'fixed',inset:'10%',overflow:'auto',zIndex:9999,background:'var(--color-panel)',color:'var(--color-white)',padding:24}}>
    <h2>An offline update is available</h2><p>Keep the complete updated place before reopening your saved game.</p>
    {!download && <button onClick={() => act(async () => { const next = await nativeOfflineIntegrationWaitingDownload(setSnapshot); setSnapshot(await next.controller.read()); setDownload(next); })}>Prepare the updated place</button>}
    {download && <WorldContentPacksDownload manifest={download.manifest} controller={download.controller} storageState={snapshot} onContinue={() => act(nativeOfflineIntegrationApplyUpdate)} onBackUp={backup} onImport={backup}/>}
    <button onClick={() => act(nativeOfflineIntegrationApplyUpdate)}>Reopen the complete updated game</button>
    {error && <p role="alert">{error} Your saved game and earlier completed downloads are retained.</p>}<button onClick={onDismiss}>Keep playing this edition</button>
  </section>;
}
