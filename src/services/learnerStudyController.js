import { learnerStudyCapture, learnerStudySource } from './learnerStudyCapture.js';
import { learnerStudyLifecycle, learnerStudyRandomID, learnerStudyPendingStart } from './learnerStudyBoundary.js';
import { learnerStudyExport } from './learnerStudyExport.js';
export function learnerStudyController({mode,cohort,storage,getState,env,onFault=()=>{}}) {
 let current=null,off=null,generation=0,pending=Promise.resolve(),alive=true,epoch=0,starting=null;
 const persist=()=>{
  if(!current)return pending;
  const captured=current,row=captured.snapshot(),g=generation;
  pending=pending.catch(()=>{}).then(()=>storage.put(row,g)).catch(e=>{captured.close('limit');onFault(e.message);throw e;});
  // Rejections remain visible to awaited Stop/Export; periodic persistence has its own error handler.
  pending.catch(()=>{});return pending;
 };
 return {
  async start(consent=true){
   if(!alive||!consent)throw Error('Choose study capture first.');if(current&&!current.snapshot().closed)return current.snapshot();
   if(starting)return starting;const token=++epoch,unregister=learnerStudyPendingStart(()=>{epoch++;});
   starting=(async()=>{const data=await storage.read();if(!alive||token!==epoch)throw Error('Study start was cancelled.');generation=data.generation;
   if(data.rows.length>=64)throw Error('Study storage is full. Export or erase your study before starting another.');
   current=learnerStudyCapture({mode,cohort,id:env.randomID?.()||learnerStudyRandomID(env.crypto),now:env.now,wallNow:env.wallNow,
    source:learnerStudySource({development:env.development,automation:env.automation,participantDeclared:true}),state:getState()});
   off?.();off=learnerStudyLifecycle(current,env);await persist();if(!alive||token!==epoch)throw Error('Study start was cancelled.');return current.snapshot();})();
   try{return await starting;}finally{starting=null;unregister();}
  },
  tick(){if(!current)return null;const r=current.snapshot();if(!r.closed)persist();return r;},
  pause(value){current?.flags({paused:!!value});},reading(value){current?.input();current?.flags({reading:!!value});},
  async stop(reason='user-stop'){epoch++;current?.close(reason);off?.();off=null;await persist();},
  async assessment(a){if(!current)throw Error('Start your study before adding a supplied observation.');current.assessment(a);await persist();},
  async export(){let unsaved=false;try{await persist();}catch{unsaved=true;}const saved=await storage.read();let rows=saved.rows;if(current&&generation===saved.generation){const row=current.snapshot();rows=rows.filter(r=>r.id!==row.id).concat(row);}const exported=JSON.parse(learnerStudyExport(rows,mode));exported.unsavedRecordIDs=unsaved&&current?[current.snapshot().id]:[];return JSON.stringify(exported,null,2);},
  async erase(){epoch++;current?.close('erase');off?.();off=null;current=null;
   // Finish queued earlier writes first. DB generation also rejects stale other-document writes.
   await pending.catch(()=>{});generation=await storage.erase();
  },
  async dispose(){alive=false;try{await this.stop('navigation');}finally{await storage.close();}},
 };
}
