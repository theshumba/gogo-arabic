import { useCallback, useEffect, useRef, useState } from 'react';
import { useStore } from 'react-redux';
import { PLAY_MODE } from '../../services/playMode.js';
import { learnerStudyStorage } from '../../services/learnerStudyStorage.js';
import { learnerStudyController } from '../../services/learnerStudyController.js';
import cohort from '../../services/learnerStudyCohort.json' with { type: 'json' };
import LearnerStudyPanel from './LearnerStudyPanel.jsx';
export default function LearnerStudyConnected(){
 const store=useStore(),[fault,setFault]=useState(''),current=useRef(null);
 useEffect(()=>{
  const storage=learnerStudyStorage({mode:PLAY_MODE}),c=learnerStudyController({mode:PLAY_MODE,cohort:cohort.sha256,storage,getState:store.getState,
   env:{document,window,now:()=>performance.now(),wallNow:()=>Date.now(),crypto:globalThis.crypto,
    development:import.meta.env.DEV,automation:globalThis.navigator?.webdriver===true},onFault:setFault});
  current.current=c;return()=>{current.current=null;c.dispose().catch(()=>{});};
 },[store]);
 const tick=useCallback(()=>{const row=current.current?.tick();if(row&&row.times.uncertain>0)setFault('Uncertain intervals stay separate. Choose I am reading now to acknowledge a long reading break.');return row;},[]);
 const exportStudy=useCallback(async()=>{const text=await current.current.export(),url=URL.createObjectURL(new Blob([text],{type:'application/json'}));
  const a=document.createElement('a');a.href=url;a.download='gogo-local-study-'+PLAY_MODE+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),0);},[]);
 return <><LearnerStudyPanel start={()=>current.current.start(true)} stop={()=>current.current?.stop().catch(e=>setFault(e.message))} pause={v=>current.current?.pause(v)} reading={v=>current.current?.reading(v)} tick={tick}
  exportStudy={exportStudy} erase={()=>current.current.erase()} assessment={a=>current.current.assessment(a)}/>{fault&&<p role="status">{fault}</p>}</>;
}
