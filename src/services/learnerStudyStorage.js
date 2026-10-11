import { LEARNER_STUDY_LIMITS as L, learnerStudyBytes, learnerStudyValidate } from './learnerStudyState.js';
export function learnerStudyStorage({mode,indexedDB=globalThis.indexedDB}) {
 if(!['normal','demo'].includes(mode))throw Error('Unknown study mode');
 let connection;
 const open=()=>connection||=new Promise((resolve,reject)=>{
  if(!indexedDB){reject(Error('Study storage unavailable. Original game saving still works.'));return;}
  let abandoned=false;const r=indexedDB.open('learnerStudy-v1-'+mode,1);
  r.onupgradeneeded=()=>{r.result.createObjectStore('sessions',{keyPath:'id'});r.result.createObjectStore('meta');};
  r.onerror=()=>reject(r.error);r.onblocked=()=>{abandoned=true;reject(Error('Close the other study window and retry.'));};
  r.onsuccess=()=>{if(abandoned){r.result.close();return;}r.result.onversionchange=()=>{r.result.close();connection=null;};resolve(r.result);};
 }).catch(e=>{connection=null;throw e;});
 return {
  async read(){const db=await open();return new Promise((resolve,reject)=>{
   const t=db.transaction(['sessions','meta'],'readonly'),a=t.objectStore('sessions').getAll(),b=t.objectStore('meta').get('generation');let rows,generation;
   a.onsuccess=()=>{try{rows=a.result.map(s=>learnerStudyValidate(s,mode));}catch(e){reject(e);}};b.onsuccess=()=>generation=b.result||0;
   t.oncomplete=()=>resolve({rows,generation});t.onabort=t.onerror=()=>reject(t.error||Error('Study records could not be read.'));
  });},
  async put(session,generation){learnerStudyValidate(session,mode);const db=await open();return new Promise((resolve,reject)=>{
   const t=db.transaction(['sessions','meta'],'readwrite'),s=t.objectStore('sessions'),r=t.objectStore('meta').get('generation');
   r.onsuccess=()=>{if((r.result||0)!==generation){reject(Error('Study was erased in another operation. Stale capture was not restored.'));t.abort();return;}
    const all=s.getAll();all.onsuccess=()=>{try{const rows=all.result.map(v=>learnerStudyValidate(v,mode)).filter(v=>v.id!==session.id);
     if(rows.length+1>L.sessions||rows.reduce((n,x)=>n+learnerStudyBytes(x),0)+learnerStudyBytes(session)>L.bytes)throw Error('Study storage is full. Export or erase your study before capturing more.');s.put(structuredClone(session));
    }catch(e){reject(e);t.abort();}};
   };
   t.oncomplete=()=>resolve();t.onabort=t.onerror=()=>reject(t.error||Error('Study update was not saved. Earlier records remain.'));
  });},
  // Explicit future participant Erase gesture only. Never clears a game or voice database.
  async erase(){const db=await open();return new Promise((resolve,reject)=>{
   const t=db.transaction(['sessions','meta'],'readwrite'),m=t.objectStore('meta'),r=m.get('generation');let generation;
   r.onsuccess=()=>{generation=(r.result||0)+1;m.put(generation,'generation');t.objectStore('sessions').clear();};
   t.oncomplete=()=>resolve(generation);t.onabort=t.onerror=()=>reject(t.error||Error('Study erase could not finish.'));
  });},
  async close(){if(connection){const db=await connection;db.close();connection=null;}},
 };
}
