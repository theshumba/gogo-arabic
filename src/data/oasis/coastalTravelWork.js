// Finite route-board work and actual stop confirmations. No cargo, repairs or invented voyage.
export const COASTAL_TRAVEL_VARIANTS=['court-first','home-first'];
export const COASTAL_TRAVEL_WORK_STEPS=['record-original','choose-first-turn','visit-first-stop','post-correction','choose-revised-turn','visit-revised-stop'];
export const coastalTravelFirst=v=>v==='court-first'?'court':v==='home-first'?'home':null;
export const coastalTravelOldLast=v=>v==='court-first'?'home':v==='home-first'?'court':null;
export const coastalTravelFirstTurn=v=>v==='court-first'?'left':v==='home-first'?'right':null;
export const freshCoastalTravelWork=()=>({version:1,variant:null,tasks:[],original:null,current:null,firstVisited:null,finalVisited:null,originalDate:null,currentDate:null,reported:false});
export function validateCoastalTravelWork(v){
 if(v===undefined)return freshCoastalTravelWork();const fail=()=>{throw Error('Invalid Travel itinerary work. Your current game has not changed.');};
 if(!v||typeof v!=='object'||Array.isArray(v)||Object.keys(v).sort().join('|')!==Object.keys(freshCoastalTravelWork()).sort().join('|')||v.version!==1||![null,...COASTAL_TRAVEL_VARIANTS].includes(v.variant)||typeof v.reported!=='boolean'||!Array.isArray(v.tasks)||v.tasks.length>6||v.tasks.some((id,i)=>id!==COASTAL_TRAVEL_WORK_STEPS[i]))fail();
 const n=v.tasks.length,started=v.variant!==null;
 if(v.original!==(started?coastalTravelOldLast(v.variant):null)||v.current!==(started?(n>=4?'logbook':v.original):null)||v.originalDate!==(started?'yesterday-morning':null)||v.currentDate!==(started?(n>=4?'yesterday-evening':v.originalDate):null)||v.firstVisited!==(n>=3?coastalTravelFirst(v.variant):null)||v.finalVisited!==(n===6?'logbook':null)||!started&&n||v.reported&&n!==6)fail();
 return {...v,tasks:[...v.tasks]};
}
export function coastalTravelWorkStock(work){const w=validateCoastalTravelWork(work),n=w.tasks.length;return {routeMarkers:{tray:2-(n>=2?1:0)-(n>=5?1:0),firstBoard:n>=2?1:0,revisedBoard:n>=5?1:0},retainedOriginalSheet:w.variant?1:0,postedRevisionSheet:n>=4?1:0,firstVisit:w.firstVisited,finalVisit:w.finalVisited,departed:false};}
export function applyCoastalTravelWorkEvent(s,e){
 if(!e)return false;
 if(e.type==='begin'&&s.variant===null&&COASTAL_TRAVEL_VARIANTS.includes(e.variant)){s.variant=e.variant;s.original=coastalTravelOldLast(e.variant);s.current=s.original;s.originalDate='yesterday-morning';s.currentDate=s.originalDate;return true;}
 const n=s.tasks.length;
 if(e.type==='report'&&n===6&&!s.reported){s.reported=true;return true;}
 if(e.type!=='work'||e.id!==COASTAL_TRAVEL_WORK_STEPS[n]||e.workRevision!==n||!s.variant)return false;
 if(n===0&&(e.destination!==s.original||e.date!==s.originalDate)||n===1&&e.direction!==coastalTravelFirstTurn(s.variant)||n===2&&e.destination!==coastalTravelFirst(s.variant)||n===3&&(e.destination!=='logbook'||e.date!=='yesterday-evening')||n===4&&e.direction!=='straight'||n===5&&(e.destination!=='logbook'||e.date!==s.currentDate))return false;
 s.tasks.push(e.id);if(n===2)s.firstVisited=coastalTravelFirst(s.variant);if(n===3){s.current='logbook';s.currentDate='yesterday-evening';}if(n===5)s.finalVisited='logbook';return true;
}
