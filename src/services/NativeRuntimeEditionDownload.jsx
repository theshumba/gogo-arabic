import {useEffect,useState} from 'react';
import WorldContentPacksConnectedDownload from '../components/Opening/WorldContentPacksConnectedDownload.jsx';
// Uses the existing transaction/UI and original public backup route, not a second save/cache.
export default function NativeRuntimeEditionDownload({host,onClose,onContinue,onBackup}) {
  const [selected,setSelected]=useState([]),[manifest,setManifest]=useState(null),[error,setError]=useState(''),[checking,setChecking]=useState(true),[stale,setStale]=useState(false);
  const map=host.currentMap(),choices=host.modelChoices();
  useEffect(()=>{let live=true;host.pendingDownload(map).then(value=>{if(live){setManifest(value);if(value)setSelected(value.models.map(row=>row.id));}})
    .catch(failure=>{if(live){setError(failure.message);setStale(true);}}).finally(()=>{if(live)setChecking(false);});return()=>{live=false;};},[host,map]);
  const begin=()=>host.downloadManifest(map,selected).then(value=>{setManifest(value);setError('');}).catch(failure=>setError(failure.message));
  const cancelEarlier=()=>host.createDownload().cancel(host.edition.packs[host.edition.maps[map].district].id)
    .then(()=>{setStale(false);setError('');setManifest(null);setSelected([]);}).catch(failure=>setError(failure.message));
  return <section role="dialog" aria-label="Keep this place on this device">
    <h2>Keep this place on this device</h2>
    <p>Keep this district’s pictures. Choose the teaching voices you want to keep too.</p>
    {!manifest&&!stale&&!checking&&<><details><summary>Choose teaching voices, {selected.length} selected</summary>
      {choices.map(row=><label key={row.id}><input type="checkbox" checked={selected.includes(row.id)}
        disabled={!selected.includes(row.id)&&selected.length>=64}
        onChange={event=>setSelected(ids=>event.target.checked?[...ids,row.id]:ids.filter(id=>id!==row.id))}/>
        <span lang="ar" dir="rtl">{row.ar}</span> · {row.en}</label>)}
    </details><button onClick={begin}>Keep these pictures and voices</button></>}
    {error&&<p role="alert">{error} Your progress and completed downloads are unchanged.</p>}
    {stale&&<button onClick={cancelEarlier}>Cancel the earlier unfinished download</button>}
    {manifest&&<WorldContentPacksConnectedDownload key={manifest.version} storage={host.storage} baseURL={host.baseURL}
      manifest={manifest} isPackInUse={host.isPackInUse} onContinue={onContinue} onBackUp={onBackup} onImport={onBackup}/>}
    <button onClick={onClose}>Return to this place</button>
  </section>;
}
