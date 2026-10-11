import { useEffect, useRef, useState } from 'react';
import { learnerStudyJourneys } from '../../services/learnerStudyRegistry.js';
import { learnerStudyRandomID } from '../../services/learnerStudyBoundary.js';
export default function LearnerStudyPanel({ start, stop, pause, reading, tick, exportStudy, erase, assessment, source }) {
 const [consent,setConsent]=useState(false),[row,setRow]=useState(null),[note,setNote]=useState(''),[busy,setBusy]=useState(false),[paused,setPaused]=useState(false),[readingOn,setReading]=useState(false);
 const [teacher,setTeacher]=useState(false),[task,setTask]=useState('new-prompt'),[journey,setJourney]=useState('village'),[prompt,setPrompt]=useState(''),[observation,setObservation]=useState(''),[date,setDate]=useState(''),[label,setLabel]=useState('not-assessed');
 const mounted=useRef(true);useEffect(()=>{mounted.current=true;return()=>{mounted.current=false;};},[]);
 useEffect(()=>{if(!row)return;const timer=setInterval(()=>{const r=tick();if(r)setRow(r);},5000);return()=>clearInterval(timer);},[!!row,tick]);
 const run=async(fn)=>{if(busy)return;setBusy(true);setNote('');try{const message=await fn();if(mounted.current)setNote(message||'');}catch(e){if(mounted.current)setNote(e.message);}finally{if(mounted.current)setBusy(false);}};
 return <details><summary>Optional local play study</summary>
  <p>Keep real elapsed play and reading separate from pauses, hidden windows, demo and repeated routes. This does not assess Arabic. No microphone, names, account or upload is used.</p>
  <label><input type="checkbox" checked={consent} onChange={e=>{setConsent(e.target.checked);if(!e.target.checked){stop();setRow(null);}}}/>I choose to keep a study of my own play on this device</label>
  {!row&&<button disabled={!consent||busy} onClick={()=>run(async()=>{setRow(await start());return 'Capture started. Reading time is kept separately; very long intervals may need an acknowledgement.';})}>Start my local study</button>}
  {row&&<>
   <p>Source: {row.source}. Active play: {Math.floor(row.times.playing/1000)} seconds. Reading panel: {Math.floor(row.times.reading/1000)} seconds. Speaking remains unassessed.</p>
   <button onClick={()=>{setPaused(!paused);pause(!paused);}}>{paused?'Resume study':'Pause study'}</button>
   <button onClick={()=>{setReading(!readingOn);reading(!readingOn);}}>{readingOn?'Finish reading':'I am reading now'}</button>
   <button onClick={()=>{stop();setRow(null);}}>Stop my study</button>
   {row.source==='participant-declared'&&row.mode==='normal'&&<details><summary>Add a teacher’s supplied observation</summary>
    <p>Only enter an assessment a human actually conducted. Omit names. Qualification and identity are not verified here. These fields stay empty until supplied, and grant no game evidence.</p>
    <label><input type="checkbox" checked={teacher} onChange={e=>setTeacher(e.target.checked)}/>I confirm a human teacher conducted this task and supplied these observations</label>
    <label>Task<select value={task} onChange={e=>setTask(e.target.value)}><option value="new-prompt">New prompt</option><option value="retention">Later retention</option></select></label>
    <label>Authored journey<select value={journey} onChange={e=>setJourney(e.target.value)}>{Object.values(learnerStudyJourneys).map(d=><option key={d.id} value={d.id}>{d.name}</option>)}</select></label>
    <label>Prompt supplied by teacher<input value={prompt} maxLength={1000} onChange={e=>setPrompt(e.target.value)}/></label>
    <label>Observed date<input type="date" value={date} onChange={e=>setDate(e.target.value)}/></label>
    <label>Teacher’s observation<textarea value={observation} maxLength={1500} onChange={e=>setObservation(e.target.value)}/></label>
    <label>Teacher’s label<select value={label} onChange={e=>setLabel(e.target.value)}><option value="not-assessed">Not assessed</option><option value="needs-support">Needs support</option><option value="independent-observed">Independent in this observed task</option></select></label>
    <button disabled={!teacher||busy} onClick={()=>run(async()=>{await assessment({id:learnerStudyRandomID(),origin:'user-supplied-teacher-claim',qualifiedVerified:false,cefr:null,humanConfirmed:teacher,task,journey,prompt,observation,observedDate:date,label});setPrompt('');setObservation('');setTeacher(false);return 'Teacher-supplied claim retained separately. No competence or qualification was inferred.';})}>Keep the supplied observation</button>
   </details>}
  </>}
  <button disabled={busy} onClick={()=>run(async()=>{await exportStudy();return 'Study export prepared. Original game saves are separate.';})}>Export my local study</button>
  <button disabled={busy} onClick={()=>run(async()=>{await erase();setRow(null);setConsent(false);return 'Only this mode’s local study was erased. Game saves and voice clips are unchanged.';})}>Erase my local study</button>
  <p role="status">{note}</p>
 </details>;
}
