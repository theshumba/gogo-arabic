import {freshNativeDialogue,clearNativeDialogue,applyNativeDialogue,validateNativeDialogue,uniqueNativeId as add} from './boundedNativeDialogue.js';
import {freshPalaceArrivalWork,validatePalaceArrivalWork,applyPalaceArrivalWorkEvent,PALACE_ARRIVAL_VARIANTS,palaceArrivalFirstOffice,palaceArrivalSecondOffice,palaceArrivalTopic} from './palaceArrivalWork.js';
import {PALACE_ARRIVAL_OFFICES,PALACE_ARRIVAL_RETURNS} from './palaceArrivalPlaces.js';
export {PALACE_ARRIVAL_LINES,palaceArrivalLine} from './palaceArrivalLines.js';
export const PALACE_ARRIVAL_PHASES=['idle','welcome-talk','find-petitioner','petition-talk','find-clerk','register-talk','clarify-talk','inspect-files','file-first','find-first-recipient','first-receipt-talk','find-clerk-again','correction-talk','correction-repeat-talk','file-second','find-second-recipient','second-receipt-talk','find-assessor','account-talk','find-gatekeeper','report-talk','reported'];
const TASK='two-written-petitions-correct-one-office-retain-receipt-not-decision';
const rank=s=>PALACE_ARRIVAL_PHASES.indexOf(s.phase);
const phase=(s,p)=>{s.phase=p;s.revision=PALACE_ARRIVAL_PHASES.indexOf(p);s.turn=0;clearNativeDialogue(s);};
export const freshPalaceArrival=()=>({version:1,phase:'idle',variant:null,revision:0,...freshNativeDialogue(),readingModels:{},readings:[],returns:[],rested:false,personal:null,demoSkips:[],work:freshPalaceArrivalWork()});
const turn=(prompt,answer,other,extra={})=>({prompt,answer,choices:[answer,other],...extra});
const talkPhases={welcome:'welcome-talk',petition:'petition-talk',register:'register-talk',clarification:'clarify-talk','first-receipt':'first-receipt-talk',correction:'correction-talk','correction-repeat':'correction-repeat-talk','second-receipt':'second-receipt-talk',account:'account-talk',report:'report-talk'};
export const PALACE_ARRIVAL_TALK_WORDS={
 welcome:['palaceArrivalReception','palaceArrivalGatekeeper','palaceArrivalPetition','palaceArrivalClerk','sijill'],
 petition:['palaceArrivalPetition','talab','mawdu','nuskha','kitab','bab','hadiqa','qarar'],
 register:['palaceArrivalRegister','palaceArrivalClerk','palaceArrivalPetition','mawdu','sijill','maktaba','hadiqa'],
 clarification:['palaceArrivalPetition','sijill','maktaba','hadiqa'],
 'first-receipt':['palaceArrivalPetition','jawab','qarar','maktaba','hadiqa'],
 correction:['palaceArrivalAmendment','palaceArrivalMargin','palaceArrivalPetition','sijill','tasheeh','maktaba','hadiqa'],
 'correction-repeat':['palaceArrivalAmendment','palaceArrivalPetition','sijill','maktaba','hadiqa'],
 'second-receipt':['palaceArrivalPetition','jawab','qarar','maktaba','hadiqa'],
 account:['palaceArrivalSummary','palaceArrivalStatement','palaceArrivalJustice','palaceArrivalPetition','dalil','jawab','qarar'],
 report:['palaceArrivalSummary','palaceArrivalSession','palaceArrivalJustice','palaceArrivalPetition','jawab','qarar','sijill'],
};
export function palaceArrivalConversation(s){
 if(!PALACE_ARRIVAL_VARIANTS.includes(s.variant))return null;
 const library=s.variant==='library-first',first=library?'paCopy':'paDoor',second=library?'paDoor':'paCopy',firstOffice=library?'paLibrary':'paGarden',secondOffice=library?'paGarden':'paLibrary',old=library?'paOldLibrary':'paOldGarden',wrongOld=library?'paOldGarden':'paOldLibrary',corrected=library?'paSecondGarden':'paSecondLibrary',wrongCorrection=library?'paSecondLibrary':'paSecondGarden';
 const spec=(id,map,person,turns,brief)=>({id,map,person,turns,words:PALACE_ARRIVAL_TALK_WORDS[id],brief});
 if(s.phase==='welcome-talk')return spec('welcome','palaceArrivalGate','palaceArrivalNadir',[turn('paFirst','paRead','paGuess'),turn('paWho','paClerk','paGatekeeper')],'Nadir welcomes you and asks you to read two requests before choosing offices.');
 if(s.phase==='petition-talk')return spec('petition','palaceArrivalCourt','palaceArrivalLayla',[turn('paFirstTopic',first,second),turn('paSecondTopic',second,first),turn('paDecisionQuestion','paPending','paGranted')],'Layla compares a book-copy request with a new garden-door request. Neither has been granted.');
 if(s.phase==='register-talk')return spec('register','palaceArrivalRegister','palaceArrivalRima',[turn('paFirstOffice',firstOffice,secondOffice),turn('paOldSecond',old,wrongOld),turn('paCompare','paBoth','paOnlyTitle')],'Rima’s original register repeats the first office for the second petition. Compare it with both subjects.');
 if(s.phase==='clarify-talk')return spec('clarification','palaceArrivalRegister','palaceArrivalRima',[turn(old,'paRepeat','paUnderstood',{repeat:old}),turn('paOldSecond',old,wrongOld)],'Ask Rima to repeat the original entry. Remembering the error does not make it correct.');
 if(s.phase==='first-receipt-talk'){const p=PALACE_ARRIVAL_OFFICES[palaceArrivalFirstOffice(s.variant)];return spec('first-receipt',p.map,p.person,[turn('paReceived','paReceipt','paApproval'),turn('paDecisionQuestion','paPending','paGranted')],'The first office acknowledges the actual filed petition. Receipt is not approval.');}
 if(s.phase==='correction-talk')return spec('correction','palaceArrivalRegister','palaceArrivalRima',[turn('paChanged',corrected,'paFirstChanged'),turn('paKeepQuestion','paKeep','paErase')],'Rima corrects only the second petition’s office. Keep the old register beside the amendment.');
 if(s.phase==='correction-repeat-talk')return spec('correction-repeat','palaceArrivalRegister','palaceArrivalRima',[turn(corrected,'paRepeat','paUnderstood',{repeat:corrected}),turn('paChanged',corrected,wrongCorrection)],'Clarify the amendment before registering the second petition under its own subject.');
 if(s.phase==='second-receipt-talk'){const p=PALACE_ARRIVAL_OFFICES[palaceArrivalSecondOffice(s.variant)];return spec('second-receipt',p.map,p.person,[turn('paReceived','paReceipt','paApproval'),turn('paDecisionQuestion','paPending','paGranted')],'The other office acknowledges the second petition after its corrected registration.');}
 if(s.phase==='account-talk')return spec('account','palaceArrivalAudit','palaceArrivalSami',[turn('paRetell','paFiledBoth','paFiledSame',{familiarWrite:true}),turn('paEvidenceQuestion','paEvidence','paGuessEvidence',{familiarWrite:true}),turn('paFairQuestion','paFair','paUnfair'),turn('paDecisionQuestion','paPending','paGranted')],'Sami asks for a formal summary based on both real acknowledgements, without claiming approval.');
 if(s.phase==='report-talk')return spec('report','palaceArrivalGate','palaceArrivalNadir',[turn('paRetell','paFiledBoth','paFiledSame',{familiarWrite:true}),turn('paKeepQuestion','paKeep','paErase'),turn('paDecisionQuestion','paPending','paGranted')],'Tell Nadir what was registered, retain the correction, and leave the decision pending.');
 return null;
}
export const palaceArrivalTurn=s=>palaceArrivalConversation(s)?.turns[s.turn]||null;
export function palaceArrivalReadings(s){
 const first=palaceArrivalFirstOffice(s.variant),second=palaceArrivalSecondOffice(s.variant),office=PALACE_ARRIVAL_OFFICES;
 return [
 {id:'original',map:'palaceArrivalRegister',object:'palaceArrival-old-register-card',models:['paOldLibrary','paOldGarden'],answer:first==='library'?'paOldLibrary':'paOldGarden',words:['sijill','maktaba','hadiqa'],hint:'Read the retained original entry, including its wrong second office.'},
 {id:'amendment',map:'palaceArrivalRegister',object:'palaceArrival-correction-card',models:['paSecondLibrary','paSecondGarden'],answer:second==='library'?'paSecondLibrary':'paSecondGarden',words:['palaceArrivalAmendment','maktaba','hadiqa'],hint:'The amendment changes only the second office. The first receipt remains exact.'},
 ...['library','garden'].map(id=>({id,map:office[id].map,object:office[id].receipt,models:['paLibraryReceipt','paGardenReceipt'],answer:id==='library'?'paLibraryReceipt':'paGardenReceipt',words:['palaceArrivalPetition','nuskha','kitab','hadiqa','bab'],hint:'Read the actual office acknowledgement. It proves receipt only.'})),
 ];
}
export function palaceArrivalObjective(s){const c=palaceArrivalConversation(s);if(c)return c.brief;return {idle:'Speak to Nadir at the Palace reception gate.','find-petitioner':'Meet Layla beside the two supported petition desks.','find-clerk':'Ask Rima in the register room about both office entries.','inspect-files':'Compare both petition subjects with the supported original register.','file-first':'At the first routing form, choose the first subject and its proper office.','find-first-recipient':'Visit the first office and obtain its acknowledgement.','find-clerk-again':'Return to Rima after the first acknowledgement.','file-second':'At the second routing form, use the retained correction and the second petition’s actual subject.','find-second-recipient':'Visit the corrected second office for its acknowledgement.','find-assessor':'Present the evidence to Sami in the account review room.','find-gatekeeper':'Return to Nadir with a fair summary.',reported:s.readings.length<4?'Revisit the four supported original, amended and acknowledgement readings.':'The two petition accounts are remembered. Revisit the six people and practise before Sami’s word trial.'}[s.phase]||'Return to the petition account.';}
const specFor=(variant,id)=>{const s=freshPalaceArrival();s.variant=variant;s.phase=talkPhases[id];return palaceArrivalConversation(s);};
function finish(s,id){
 const advance={welcome:'find-petitioner',petition:'find-clerk',register:'clarify-talk',clarification:'inspect-files','first-receipt':'find-clerk-again',correction:'correction-repeat-talk','correction-repeat':'file-second','second-receipt':'find-assessor',account:'find-gatekeeper',report:'reported'};
 const event={'first-receipt':{type:'acknowledge-first'},correction:{type:'amend-entry',office:palaceArrivalSecondOffice(s.variant)},'correction-repeat':{type:'retain-correction'},'second-receipt':{type:'acknowledge-second'},report:{type:'report'}}[id];
 if(event&&!applyPalaceArrivalWorkEvent(s.work,event))throw Error('Actual petition work must precede its acknowledgement or report.');
 phase(s,advance[id]);
}
export const palaceArrivalNextPerson=s=>({'find-petitioner':'palaceArrivalLayla','find-clerk':'palaceArrivalRima','find-first-recipient':PALACE_ARRIVAL_OFFICES[palaceArrivalFirstOffice(s.variant)]?.person,'find-clerk-again':'palaceArrivalRima','find-second-recipient':PALACE_ARRIVAL_OFFICES[palaceArrivalSecondOffice(s.variant)]?.person,'find-assessor':'palaceArrivalSami','find-gatekeeper':'palaceArrivalNadir'}[s.phase]);
const meetPhase={'find-petitioner':'petition-talk','find-clerk':'register-talk','find-first-recipient':'first-receipt-talk','find-clerk-again':'correction-talk','find-second-recipient':'second-receipt-talk','find-assessor':'account-talk','find-gatekeeper':'report-talk'};
export function validatePalaceArrival(v,{demo=false}={}){
 if(v===undefined)return freshPalaceArrival();
 const fail=()=>{throw Error('Invalid Palace Arrival save. Your current game has not changed.');};
 if(!v||typeof v!=='object'||Array.isArray(v)||Object.keys(v).sort().join('|')!==Object.keys(freshPalaceArrival()).sort().join('|')||v.version!==1||!PALACE_ARRIVAL_PHASES.includes(v.phase)||v.revision!==rank(v)||typeof v.rested!=='boolean'||![null,'read','summarise'].includes(v.personal))fail();
 const r=rank(v),w=validatePalaceArrivalWork(v.work);if(r===0?v.variant!==null:!PALACE_ARRIVAL_VARIANTS.includes(v.variant))fail();
 if(w.variant!==v.variant||w.inspected!==(r>=8)||w.firstFiled!==(r>=9)||w.firstReceived!==(r>=11)||w.amended!==(r>=13)||w.retainedOld!==(r>=14)||w.secondFiled!==(r>=15)||w.secondReceived!==(r>=17)||w.reported!==(r===21))fail();
 const choices=[...new Set(PALACE_ARRIVAL_VARIANTS.flatMap(variant=>Object.keys(talkPhases).flatMap(id=>specFor(variant,id).turns.flatMap(t=>t.choices))))];
 const c=palaceArrivalConversation(v),dialogue=validateNativeDialogue(v,c,{demo,fail,allChoices:choices,task:TASK,specForAttempt:a=>specFor(a?.variant,a?.id),attemptAllowed:a=>a.variant===v.variant&&a.revision===PALACE_ARRIVAL_PHASES.indexOf(talkPhases[a.id])&&a.revision<=r&&(a.revision<r||a.id===c?.id&&(a.turn<v.turn||a.turn===v.turn&&!a.correct))});
 const list=(a,allowed)=>{if(!Array.isArray(a)||new Set(a).size!==a.length||a.some(x=>!allowed.includes(x)))fail();return [...a];};
 if(!v.readingModels||typeof v.readingModels!=='object'||Array.isArray(v.readingModels))fail();
 const specs=palaceArrivalReadings(v),readings=list(v.readings,specs.map(s=>s.id)),returns=list(v.returns,Object.keys(PALACE_ARRIVAL_RETURNS)),demoSkips=list(v.demoSkips,PALACE_ARRIVAL_DEMO_SKIPS);
 const readingModels=Object.fromEntries(Object.entries(v.readingModels).map(([id,a])=>{const spec=specs.find(x=>x.id===id);if(!spec)fail();return [id,list(a,spec.models)];}));
 if(!demo&&demoSkips.length||r===0&&(dialogue.practised.length||dialogue.attempts.length||dialogue.repetitions)||r<21&&(readings.length||returns.length||Object.keys(readingModels).length||v.personal!==null)||readings.some(id=>readingModels[id]?.length!==2))fail();
 return {...v,...dialogue,work:w,readingModels,readings,returns,demoSkips};
}
export function applyPalaceArrivalEvent(s,e,{demo=false}={}){
 if(!e)return false;
 if(e.type==='skip')return demo?applyDemoSkip(s,e):false;
 if(e.type==='start'&&s.phase==='idle'&&PALACE_ARRIVAL_VARIANTS.includes(e.variant)){s.variant=e.variant;applyPalaceArrivalWorkEvent(s.work,{type:'begin',variant:e.variant});phase(s,'welcome-talk');return true;}
 if(e.type==='meet'&&e.person===palaceArrivalNextPerson(s)&&meetPhase[s.phase]){phase(s,meetPhase[s.phase]);return true;}
 if(e.type==='inspect-files'&&s.phase==='inspect-files'&&applyPalaceArrivalWorkEvent(s.work,e)){phase(s,'file-first');return true;}
 if(e.type==='file-first'&&s.phase==='file-first'&&applyPalaceArrivalWorkEvent(s.work,e)){phase(s,'find-first-recipient');return true;}
 if(e.type==='file-second'&&s.phase==='file-second'&&applyPalaceArrivalWorkEvent(s.work,e)){phase(s,'find-second-recipient');return true;}
 const c=palaceArrivalConversation(s),result=applyNativeDialogue(s,e,c,{demo,task:TASK});if(result.changed){if(result.finished)finish(s,c.id);return true;}
 const reading=palaceArrivalReadings(s).find(r=>r.id===e.id);
 if(e.type==='reading-model'&&s.phase==='reported'&&reading&&reading.models.includes(e.line)){s.readingModels[e.id]??=[];add(s.readingModels[e.id],e.line);return true;}
 if(e.type==='reading'&&s.phase==='reported'&&reading&&s.readingModels[e.id]?.length===2&&e.selected===reading.answer){add(s.readings,e.id);return true;}
 if(e.type==='return'&&s.phase==='reported'&&Object.hasOwn(PALACE_ARRIVAL_RETURNS,e.id)){add(s.returns,e.id);return true;}
 if(e.type==='rest'){s.rested=true;return true;}
 if(e.type==='personal'&&s.phase==='reported'&&['read','summarise'].includes(e.id)){s.personal=e.id;return true;}
 return false;
}
export const PALACE_ARRIVAL_DEMO_SKIPS=['welcome','petition','register','clarification','file-inspection','first-registration','first-receipt','correction','correction-repeat','second-registration','second-receipt','account','report','reading'];
const targets={welcome:'find-petitioner',petition:'find-clerk',register:'clarify-talk',clarification:'inspect-files','file-inspection':'file-first','first-registration':'find-first-recipient','first-receipt':'find-clerk-again',correction:'correction-repeat-talk','correction-repeat':'file-second','second-registration':'find-second-recipient','second-receipt':'find-assessor',account:'find-gatekeeper',report:'reported',reading:'reported'};
function applyDemoSkip(s,e){
 if(!PALACE_ARRIVAL_DEMO_SKIPS.includes(e.id)||e.variant!==undefined&&!PALACE_ARRIVAL_VARIANTS.includes(e.variant)||s.practised.length||s.attempts.length||s.variant&&e.variant&&s.variant!==e.variant)return false;
 if(s.phase==='idle')applyPalaceArrivalEvent(s,{type:'start',variant:e.variant||'library-first'},{demo:true});
 const target=PALACE_ARRIVAL_PHASES.indexOf(targets[e.id]);if(rank(s)>target)return false;
 while(rank(s)<target){const c=palaceArrivalConversation(s);if(c){finish(s,c.id);continue;}
  if(meetPhase[s.phase]){phase(s,meetPhase[s.phase]);continue;}
  if(s.phase==='inspect-files'){applyPalaceArrivalEvent(s,{type:'inspect-files',firstTopic:palaceArrivalTopic(palaceArrivalFirstOffice(s.variant)),secondTopic:palaceArrivalTopic(palaceArrivalSecondOffice(s.variant))},{demo:true});continue;}
  if(['file-first','file-second'].includes(s.phase)){const office=s.phase==='file-first'?palaceArrivalFirstOffice(s.variant):palaceArrivalSecondOffice(s.variant);applyPalaceArrivalEvent(s,{type:s.phase,office,topic:palaceArrivalTopic(office)},{demo:true});continue;}return false;
 }
 add(s.demoSkips,e.id);if(e.id==='reading'){s.readings=palaceArrivalReadings(s).map(r=>r.id);s.readingModels=Object.fromEntries(palaceArrivalReadings(s).map(r=>[r.id,[...r.models]]));}return true;
}
