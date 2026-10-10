// Finite player work. Source consequences cannot create currency, words, facts or pages.
export const COASTAL_ARRIVAL_VARIANTS=['warehouse-first','court-first'];
export const coastalArrivalInitial=v=>v==='warehouse-first'?'warehouse':v==='court-first'?'court':null;
export const coastalArrivalRevised=v=>v==='warehouse-first'?'court':v==='court-first'?'warehouse':null;
export const freshCoastalArrivalWork=()=>({version:1,variant:null,checked:false,revised:false,correctionConfirmed:false,tasks:[],held:null,reported:false});
const STEPS=['take-one','deliver-one','take-two','deliver-two'];
export function validateCoastalArrivalWork(v){
 if(v===undefined)return freshCoastalArrivalWork();
 const fail=()=>{throw new Error('Invalid Coastal Arrival work. Your current game has not changed.');};
 if(!v||typeof v!=='object'||Array.isArray(v)||Object.keys(v).sort().join(',')!==Object.keys(freshCoastalArrivalWork()).sort().join(',')||v.version!==1||![null,...COASTAL_ARRIVAL_VARIANTS].includes(v.variant)||['checked','revised','correctionConfirmed','reported'].some(k=>typeof v[k]!=='boolean')||!Array.isArray(v.tasks)||v.tasks.length>4||v.tasks.some((id,i)=>id!==STEPS[i]))fail();
 const n=v.tasks.length,held=n===1?'one':n===3?'two':null;
 if(v.held!==held||v.variant===null&&(n||v.checked||v.revised||v.correctionConfirmed||v.reported)||n&&!v.checked||v.revised&&(n<2)||v.correctionConfirmed&&!v.revised||n>2&&!v.correctionConfirmed||v.reported&&n!==4)fail();
 return {...v,tasks:[...v.tasks]};
}
export function coastalArrivalCargoLocation(work,id){
 const n=work.tasks.length;
 if(id==='one')return n===0?'rack':n===1?'held':coastalArrivalInitial(work.variant);
 if(id==='two')return n<3?'rack':n===3?'held':coastalArrivalRevised(work.variant);
 return null;
}
export function applyCoastalArrivalWorkEvent(s,e){
 if(!e)return false;
 if(e.type==='begin'&&s.variant===null&&COASTAL_ARRIVAL_VARIANTS.includes(e.variant)){s.variant=e.variant;return true;}
 if(e.type==='check-manifest'&&s.variant&&!s.checked&&!s.tasks.length&&e.count===2&&e.destination===coastalArrivalInitial(s.variant)){s.checked=true;return true;}
 if(e.type==='revise-manifest'&&s.tasks.length===2&&!s.revised&&e.destination===coastalArrivalRevised(s.variant)){s.revised=true;return true;}
 if(e.type==='confirm-correction'&&s.revised&&!s.correctionConfirmed){s.correctionConfirmed=true;return true;}
 const n=s.tasks.length;
 if(e.type==='take-crate'&&s.checked&&[0,2].includes(n)&&e.id===(n===0?'one':'two')&&!s.held&&(n===0||s.correctionConfirmed)){s.tasks.push(STEPS[n]);s.held=e.id;return true;}
 if(e.type==='deliver-crate'&&[1,3].includes(n)&&e.id===s.held&&e.destination===(n===1?coastalArrivalInitial(s.variant):coastalArrivalRevised(s.variant))){s.tasks.push(STEPS[n]);s.held=null;return true;}
 if(e.type==='report'&&s.tasks.length===4&&s.correctionConfirmed&&!s.reported){s.reported=true;return true;}
 return false;
}
