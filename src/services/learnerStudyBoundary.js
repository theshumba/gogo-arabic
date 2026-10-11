const pendingStarts=new Set();
export function learnerStudyPendingStart(cancel){pendingStarts.add(cancel);return()=>pendingStarts.delete(cancel);}
const active=new Set();let context={reading:false,paused:false};
export function learnerStudyRegister(c){active.add(c);c.flags(context);return()=>active.delete(c);}
export function learnerStudyContext(next){context={...context,...next};for(const c of active)c.flags(context);}
export function learnerStudyStopAll(reason='recovery'){for(const cancel of pendingStarts)cancel();for(const c of active)c.close(reason);}
export const learnerStudyObserveMiddleware=store=>next=>action=>{
 if(['save/load','persist/REHYDRATE','persist/PURGE'].includes(action.type))learnerStudyStopAll('recovery');
 const before=store.getState(),result=next(action),after=store.getState();
 if(before.ui!==after.ui&&after.ui)learnerStudyContext({reading:!!(after.ui.dialogueOpen||after.ui.signOpen||after.ui.quizOpen),paused:!!after.ui.menuOpen});
 for(const c of active){try{c.observe(before,after,action);}catch{c.close('recovery');}}
 return result;
};
export function learnerStudyLifecycle(c,{document,window}){
 const hidden=()=>c.flags({hidden:document.visibilityState==='hidden'}),blur=()=>c.flags({away:true}),focus=()=>{c.flags({away:false});c.input();},input=()=>c.input(),exit=()=>c.close('navigation');
 document.addEventListener('visibilitychange',hidden);window.addEventListener('blur',blur);window.addEventListener('focus',focus);window.addEventListener('pagehide',exit);
 for(const e of ['pointerdown','keydown'])window.addEventListener(e,input);
 hidden();const off=learnerStudyRegister(c);
 return()=>{off();document.removeEventListener('visibilitychange',hidden);window.removeEventListener('blur',blur);window.removeEventListener('focus',focus);window.removeEventListener('pagehide',exit);for(const e of ['pointerdown','keydown'])window.removeEventListener(e,input);exit();};
}
export function learnerStudyRandomID(crypto=globalThis.crypto){return [...crypto.getRandomValues(new Uint8Array(16))].map(x=>x.toString(16).padStart(2,'0')).join('');}
