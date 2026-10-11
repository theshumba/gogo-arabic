import {useMemo,useEffect} from 'react';
import {PLAY_MODE,gameStorage} from '../../services/playMode.js';
import {readBackup} from '../../services/saveManager.js';
import {cloudContinuityProject} from '../../services/cloudContinuityPolicy.js';
import {cloudContinuityRegister} from '../../services/cloudContinuityBoundary.js';
import {cloudContinuityListeners} from '../../services/cloudContinuityController.js';
import {cloudSnapshotContinuationProject} from '../../services/cloudSnapshotContinuationPolicy.js';
import {cloudSnapshotContinuationController} from '../../services/cloudSnapshotContinuationController.js';
import {cloudSnapshotContinuationStorage} from '../../services/cloudSnapshotContinuationStorage.js';
import {cloudSnapshotContinuationTransport} from '../../services/cloudSnapshotContinuationTransport.js';
import {cloudSnapshotContinuationSave} from '../../services/cloudSnapshotContinuationSave.js';
import CloudContinuityConnected from './CloudContinuityConnected.jsx';
import CloudSnapshotContinuationPanel from './CloudSnapshotContinuationPanel.jsx';
// Semantic successor, not a frozen component edit. Accounts/services stay off until explicitly configured.
export default function CloudSnapshotContinuationConnected({configured=false,sourceCohort,observedLegacy={}}){const branch=(()=>{if(PLAY_MODE!=='normal')return 'demo';try{let continuation=false;for(let n=1;n<=3;n++){const raw=gameStorage.getItem('gogo_save_'+n);if(!raw)continue;try{cloudContinuityProject(raw);}catch{cloudSnapshotContinuationProject(raw);continuation=true;}}return continuation?'continuation':'legacy';}catch{return 'migration';}})(),c=useMemo(()=>configured&&branch==='continuation'?cloudSnapshotContinuationController({mode:PLAY_MODE,sourceCohort,transport:cloudSnapshotContinuationTransport({mode:PLAY_MODE,configured}),storage:cloudSnapshotContinuationStorage({mode:PLAY_MODE}),save:cloudSnapshotContinuationSave({mode:PLAY_MODE,storage:gameStorage,validatePublicBackup:readBackup})}):null,[configured,sourceCohort,branch]);useEffect(()=>{if(!c)return;const wrapper={...c,queue:(n,options)=>c.queue(n,{...options,legacyBase:observedLegacy[n]||options?.legacyBase||null})},off=cloudContinuityRegister(wrapper),stop=cloudContinuityListeners(c,window);return()=>{off();stop();};},[c,observedLegacy]);if(branch==='demo')return null;if(branch==='migration')return <p>This whole save needs a reviewed cloud migration. Keep its exact local public backup.</p>;if(branch==='legacy')return <CloudContinuityConnected configured={configured} sourceCohort={sourceCohort}/>;return <CloudSnapshotContinuationPanel controller={c} configured={configured} mode={PLAY_MODE} observedLegacy={observedLegacy} onExportOriginal={async(raw,slot)=>{const url=URL.createObjectURL(new Blob([raw],{type:'application/json'}));try{const a=document.createElement('a');a.href=url;a.download='gogo-exact-original-slot-'+slot+'.json';a.click();}finally{URL.revokeObjectURL(url);}}}/>;}
