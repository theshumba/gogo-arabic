// Finite fictional repair work, no currency, learning grants or real repair advice.
export const COASTAL_BOATYARD_VARIANTS=['two-piece','three-piece'];
export const coastalBoatyardPatchUnits=v=>v==='two-piece'?2:v==='three-piece'?3:null;
export const COASTAL_BOATYARD_WORK_STEPS=['take-kit','fit-plank','peg-plank','seal-seam','cut-patch','stitch-patch','mount-sail'];
export const freshCoastalBoatyardWork=()=>({version:1,variant:null,originalChecked:false,hullChecked:false,measured:false,revised:false,sailChecked:false,reported:false,tasks:[],held:null});
export function validateCoastalBoatyardWork(value){
 if(value===undefined)return freshCoastalBoatyardWork();
 const fail=()=>{throw Error('Invalid Boatyard work. Your current game has not changed.');};
 if(!value||typeof value!=='object'||Array.isArray(value)||Object.keys(value).sort().join('|')!==Object.keys(freshCoastalBoatyardWork()).sort().join('|')||value.version!==1||![null,...COASTAL_BOATYARD_VARIANTS].includes(value.variant)||['originalChecked','hullChecked','measured','revised','sailChecked','reported'].some(k=>typeof value[k]!=='boolean')||!Array.isArray(value.tasks)||value.tasks.length>7||value.tasks.some((id,i)=>id!==COASTAL_BOATYARD_WORK_STEPS[i]))fail();
 const n=value.tasks.length,held=n>=1&&n<4?'kit':n===5?'raw-patch':n===6?'stitched-patch':null;
 if(value.held!==held||value.variant===null&&(n||['originalChecked','hullChecked','measured','revised','sailChecked','reported'].some(k=>value[k]))||n&&!value.originalChecked||value.hullChecked&&n<4||value.measured&&!value.hullChecked||value.revised&&!value.measured||n>4&&!value.revised||value.sailChecked&&n!==7||value.reported&&!value.sailChecked)fail();
 return {...value,tasks:[...value.tasks]};
}
export function coastalBoatyardStock(work){
 const w=validateCoastalBoatyardWork(work),n=w.tasks.length,amount=coastalBoatyardPatchUnits(w.variant)||0;
 return {
  plank:{rack:n===0?1:0,held:n===1?1:0,installed:n>=2?1:0},
  pegs:{rack:n===0?2:0,held:n>=1&&n<3?2:0,installed:n>=3?2:0},
  wax:{rack:n===0?1:0,held:n>=1&&n<4?1:0,applied:n>=4?1:0},
  cloth:{rack:n<5?3:0,patch:n>=5&&n<7?amount:0,remnant:n>=5?3-amount:0,installed:n===7?amount:0},
  thread:{rack:n<6?1:0,stitched:n>=6?1:0},
 };
}
export function applyCoastalBoatyardWorkEvent(s,e){
 if(!e)return false;
 if(e.type==='begin'&&s.variant===null&&COASTAL_BOATYARD_VARIANTS.includes(e.variant)){s.variant=e.variant;return true;}
 if(e.type==='check-original'&&s.variant&&!s.originalChecked&&e.amount===1){s.originalChecked=true;return true;}
 const n=s.tasks.length;
 if(e.type==='hull-check'&&n===4&&!s.hullChecked){s.hullChecked=true;return true;}
 if(e.type==='measure-sail'&&s.hullChecked&&!s.measured&&e.amount===coastalBoatyardPatchUnits(s.variant)){s.measured=true;return true;}
 if(e.type==='revise-account'&&s.measured&&!s.revised){s.revised=true;return true;}
 if(e.type==='sail-check'&&n===7&&!s.sailChecked&&e.remnant===3-coastalBoatyardPatchUnits(s.variant)){s.sailChecked=true;return true;}
 if(e.type==='report'&&s.sailChecked&&!s.reported){s.reported=true;return true;}
 if(e.type!=='work'||e.id!==COASTAL_BOATYARD_WORK_STEPS[n]||e.workRevision!==n||!s.originalChecked||n>=4&&!s.revised||n===4&&e.amount!==coastalBoatyardPatchUnits(s.variant))return false;
 s.tasks.push(e.id);s.held=s.tasks.length<4?'kit':s.tasks.length===5?'raw-patch':s.tasks.length===6?'stitched-patch':null;return true;
}
