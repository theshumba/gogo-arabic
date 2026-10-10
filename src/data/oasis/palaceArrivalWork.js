// Finite desk work, no carried cargo, rewards, word strength or manuscript pages.
export const PALACE_ARRIVAL_VARIANTS=['library-first','garden-first'];
export const palaceArrivalFirstOffice=v=>v==='library-first'?'library':v==='garden-first'?'garden':null;
export const palaceArrivalSecondOffice=v=>v==='library-first'?'garden':v==='garden-first'?'library':null;
export const palaceArrivalTopic=office=>office==='library'?'book-copy':office==='garden'?'garden-door':null;
export const freshPalaceArrivalWork=()=>({version:1,variant:null,inspected:false,firstFiled:false,firstReceived:false,amended:false,retainedOld:false,secondFiled:false,secondReceived:false,reported:false});
export function validatePalaceArrivalWork(v){
 if(v===undefined)return freshPalaceArrivalWork();
 const fail=()=>{throw Error('Invalid Palace Arrival work. Your current game has not changed.');};
 if(!v||typeof v!=='object'||Array.isArray(v)||Object.keys(v).sort().join('|')!==Object.keys(freshPalaceArrivalWork()).sort().join('|')||v.version!==1||![null,...PALACE_ARRIVAL_VARIANTS].includes(v.variant)||Object.keys(v).filter(k=>!['version','variant'].includes(k)).some(k=>typeof v[k]!=='boolean'))fail();
 const order=['inspected','firstFiled','firstReceived','amended','retainedOld','secondFiled','secondReceived','reported'];
 if(v.variant===null&&order.some(k=>v[k])||order.some((k,i)=>v[k]&&order.slice(0,i).some(prior=>!v[prior])))fail();
 return {...v};
}
export function applyPalaceArrivalWorkEvent(s,e){
 if(!e)return false;
 if(e.type==='begin'&&s.variant===null&&PALACE_ARRIVAL_VARIANTS.includes(e.variant)){s.variant=e.variant;return true;}
 if(e.type==='inspect-files'&&s.variant&&!s.inspected&&e.firstTopic===palaceArrivalTopic(palaceArrivalFirstOffice(s.variant))&&e.secondTopic===palaceArrivalTopic(palaceArrivalSecondOffice(s.variant))){s.inspected=true;return true;}
 if(e.type==='file-first'&&s.inspected&&!s.firstFiled&&e.office===palaceArrivalFirstOffice(s.variant)&&e.topic===palaceArrivalTopic(e.office)){s.firstFiled=true;return true;}
 if(e.type==='acknowledge-first'&&s.firstFiled&&!s.firstReceived){s.firstReceived=true;return true;}
 if(e.type==='amend-entry'&&s.firstReceived&&!s.amended&&e.office===palaceArrivalSecondOffice(s.variant)){s.amended=true;return true;}
 if(e.type==='retain-correction'&&s.amended&&!s.retainedOld){s.retainedOld=true;return true;}
 if(e.type==='file-second'&&s.retainedOld&&!s.secondFiled&&e.office===palaceArrivalSecondOffice(s.variant)&&e.topic===palaceArrivalTopic(e.office)){s.secondFiled=true;return true;}
 if(e.type==='acknowledge-second'&&s.secondFiled&&!s.secondReceived){s.secondReceived=true;return true;}
 if(e.type==='report'&&s.secondReceived&&!s.reported){s.reported=true;return true;}
 return false;
}
