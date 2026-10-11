import { LEARNER_STUDY_LIMITS as L, learnerStudyEmptyTimes } from './learnerStudyState.js';
// Each timestamp belongs to one document lifetime. Never subtract Date.now or world minutes.
export function learnerStudyClock(now) {
 let last=now(),input=last,readingSince=last,flags={hidden:false,away:false,paused:false,reading:false},fraction=0;
 const times=learnerStudyEmptyTimes();
 return {
  tick() {
   const current=now(),delta=current-last;last=current;
   if(!Number.isFinite(delta)||delta<0){fraction=0;return {times:{...times},fault:'Monotonic clock changed; interval excluded.'};}
   const exact=delta+fraction,ms=Math.floor(exact);fraction=exact-ms;
   let bucket=flags.hidden?'hidden':flags.away?'away':flags.paused?'paused':flags.reading?'reading':current-input>L.idleMs?'away':'playing';
   // Suspended timers do not establish visible attention or reading, even if the OS clock jumps.
   if(delta>L.tickGapMs&&['playing','reading'].includes(bucket))bucket='uncertain';
   if(flags.reading&&current-readingSince>L.readingCheckMs&&!flags.hidden&&!flags.away&&!flags.paused)bucket='uncertain';
   if(Object.values(times).reduce((n,x)=>n+x,0)+ms>L.sessionMs)return{times:{...times},fault:'Study session limit reached.'};
   times[bucket]+=ms;return{times:{...times},bucket};
  },
  set(change) {this.tick();const was=flags.reading;flags={...flags,...change};if(flags.reading&&!was)readingSince=now();},
  input(){this.tick();input=now();if(flags.reading)readingSince=input;},
  snapshot:()=>({...times}),
 };
}
