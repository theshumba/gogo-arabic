import {useMemo,useEffect} from 'react';
import {PLAY_MODE} from '../../services/playMode.js';
import {cloudContinuityController,cloudContinuityListeners} from '../../services/cloudContinuityController.js';
import {cloudContinuitySaveBridge} from '../../services/cloudContinuitySave.js';
import {cloudContinuityStorage} from '../../services/cloudContinuityStorage.js';
import {cloudContinuityTransport} from '../../services/cloudContinuityTransport.js';
import {cloudContinuityRegister} from '../../services/cloudContinuityBoundary.js';
import CloudContinuityPanel from './CloudContinuityPanel.jsx';
// No VITE env or invented backend URL silently enables accounts. Root must supply the validated configured cohort.
export default function CloudContinuityConnected({configured=false,sourceCohort}){
 const c=useMemo(()=>PLAY_MODE==='normal'&&configured?cloudContinuityController({mode:PLAY_MODE,sourceCohort,transport:cloudContinuityTransport({mode:PLAY_MODE,configured}),storage:cloudContinuityStorage({mode:PLAY_MODE}),save:cloudContinuitySaveBridge()}):null,[configured,sourceCohort]);
 useEffect(()=>{if(!c)return;const off=cloudContinuityRegister(c),cleanup=cloudContinuityListeners(c,window);return()=>{off();cleanup();};},[c]);
 if(PLAY_MODE==='demo')return null;
 return <CloudContinuityPanel controller={c} configured={configured}/>;
}
