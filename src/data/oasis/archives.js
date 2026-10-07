import {normalizeModelReply} from '../opening/modelReply.js';
import {DEPARTURE_LINES} from './caravanDeparture.js';
const line=(ar,en)=>({ar,en,source:'original fictional Library dated-record exercise; docs/complete-game/library-archives.md',review:'pending-native-review'});
export const ARCHIVES_LINES={
 arSource:line('مَا الْمَصْدَرُ؟','What is the source?'),arDate:line('مَا التَّارِيخُ؟','What is the date?'),
 arWhere:line('أَيْنَ الْكِتَابُ فِي هٰذَا السِّجِلِّ؟','Where is the book in this record?'),
 arRead:line('مَا الْخَبَرُ فِي هٰذَا السِّجِلِّ؟','What is the report in this record?'),
 arHouseSource:line('هٰذِهِ وَثِيقَةُ الْبَيْتِ.','This is the house document.'),
 arLibrarySource:line('هٰذِهِ وَثِيقَةُ الْمَكْتَبَةِ.','This is the Library document.'),
 arMarketSource:line('هٰذِهِ وَثِيقَةُ السُّوقِ.','This is the market document.'),
 arToday:line('الْيَوْمَ','today'),arHouse:line('الْكِتَابُ فِي الْبَيْتِ.','The book is in the house.'),
 arLibrary:line('الْكِتَابُ فِي الْمَكْتَبَةِ.','The book is in the Library.'),
 arYesterdayRecord:line('التَّارِيخُ: أَمْسِ. الْكِتَابُ فِي الْبَيْتِ.','Date: yesterday. The book is in the house.'),
 arTodayRecord:line('التَّارِيخُ: الْيَوْمَ. الْكِتَابُ فِي الْمَكْتَبَةِ.','Date: today. The book is in the Library.'),
 arWrongYesterday:line('التَّارِيخُ: الْيَوْمَ. الْكِتَابُ فِي الْبَيْتِ.','Date: today. The book is in the house.'),
 arWrongToday:line('التَّارِيخُ: أَمْسِ. الْكِتَابُ فِي الْمَكْتَبَةِ.','Date: yesterday. The book is in the Library.'),
 arComplete:line('هٰذِهِ وَثِيقَةٌ كَامِلَةٌ.','This is a complete document.'),
 arIncomplete:line('هٰذِهِ وَثِيقَةٌ نَاقِصَةٌ.','This is an incomplete document.'),
 arCorrect:line('هٰذَا خَبَرٌ صَحِيحٌ.','This is a correct report.'),
 arOld:line('هٰذَا سِجِلٌّ قَدِيمٌ.','This is an old register.'),
 arBlueSeal:line('هٰذَا خَتْمٌ أَزْرَقُ.','This is a blue seal.'),
 arRedSeal:line('هٰذَا خَتْمٌ أَحْمَرُ.','This is a red seal.'),
};
export const ARCHIVE_ACCOUNTS=[
 {id:'house',map:'archivesource',name:'The guest-house source',image:'source-house',source:'arHouseSource',sources:['arMarketSource','arHouseSource'],date:'ams',dates:['ams','arToday'],place:'arHouse',places:['arLibrary','arHouse'],record:'arYesterdayRecord',records:['arYesterdayRecord','arWrongYesterday'],words:['wathiqa','masdar','tarikh','sijill','ams','yawm','kitab','bayt','dayf','ism']},
 {id:'library',map:'archivegallery',name:'The Library return source',image:'source-library',source:'arLibrarySource',sources:['arLibrarySource','arHouseSource'],date:'arToday',dates:['ams','arToday'],place:'arLibrary',places:['arLibrary','arHouse'],record:'arTodayRecord',records:['arWrongToday','arTodayRecord'],words:['wathiqa','masdar','tarikh','sijill','ams','yawm','kitab','maktaba']},
];
export const ARCHIVE_READING=[
 {id:'complete',words:['wathiqa','kamil','naqis'],models:['arIncomplete','arComplete'],answer:'arComplete',hint:'Choose the description of the document after its missing edge has been restored.'},
 {id:'report',words:['khabar','sahih','sijill','qadim'],models:['arCorrect','arOld'],answer:'arCorrect',hint:'Choose the line that describes a correct report, rather than an old register.'},
 {id:'yesterday',words:['ams','yawm','kitab','bayt'],models:['arWrongYesterday','arYesterdayRecord'],answer:'arYesterdayRecord',hint:'Choose the complete dated entry for yesterday’s house source.'},
 {id:'today',words:['ams','yawm','kitab','maktaba'],models:['arTodayRecord','arWrongToday'],answer:'arTodayRecord',hint:'Choose the complete dated entry for today’s Library source.'},
];
export const ARCHIVE_STAMPS=[{id:'blue',line:'arBlueSeal'},{id:'red',line:'arRedSeal'}];
export const freshArchives=()=>({phase:'idle',inspected:[],uncovered:false,restored:false,confirmed:[],turn:0,heard:false,models:[],supported:false,replayed:false,repetitions:0,practised:[],ordered:[],readings:[],readingModels:{},stamp:null,discovery:false,returns:[],attempts:[]});
export const archiveAccount=s=>ARCHIVE_ACCOUNTS[s.confirmed.length]||null;
export function archiveTurn(s){const a=archiveAccount(s);if(!a)return null;return [
 {prompt:'arSource',answer:'dpRepeat',choices:['dpRepeat','shukran'],repeat:'arSource',cue:'Ask Hisham to repeat the source question. You will hear it again.'},
 {prompt:'arSource',answer:a.source,choices:a.sources,cue:'Identify the source that you visited.'},
 {prompt:'arDate',answer:a.date,choices:a.dates,cue:'Use the date on the restored source.'},
 {prompt:'arWhere',answer:a.place,choices:a.places,cue:'Read where the book belongs in this dated record.'},
 {prompt:'arRead',answer:a.record,choices:a.records,cue:'Read the complete dated report, using the models first.'},
 {prompt:'arRead',answer:a.record,choices:[...a.records].reverse(),cue:'Confirm the familiar dated report. You can write before opening current help.'},
 ][s.turn]||null;}
export const archiveLine=(id,words)=>ARCHIVES_LINES[id]||DEPARTURE_LINES[id]||words[id];
export const writtenArchiveReply=(s,text,words)=>archiveTurn(s)?.choices.find(id=>normalizeModelReply(archiveLine(id,words)?.ar)===normalizeModelReply(text))||null;
const add=(a,id)=>{if(!a.includes(id))a.push(id);};
const clear=s=>{s.turn=0;s.heard=false;s.models=[];s.supported=false;s.replayed=false;};
export function applyArchivesEvent(s,e,demo=false){
 if(!e)return;const a=archiveAccount(s),spec=archiveTurn(s);
 if(e.type==='start'&&s.phase==='idle')s.phase='restoring';
 if(e.type==='inspect'&&['restoring','reading'].includes(s.phase)&&ARCHIVE_ACCOUNTS.some(a=>a.id===e.id))add(s.inspected,e.id);
 if(e.type==='uncover'&&s.phase==='restoring'&&s.inspected.length===2)s.uncovered=true;
 if(e.type==='restore'&&s.phase==='restoring'&&s.uncovered&&e.selected==='house'){s.restored=true;s.phase='reading';}
 if(s.phase==='reading'&&a&&spec&&s.inspected.includes(a.id)){
  if(e.type==='hear'&&e.id===a.id&&e.turn===s.turn)s.heard=true;
  if(e.type==='help'&&s.heard)s.supported=true;
  if(e.type==='model'&&s.heard&&spec.choices.includes(e.id)){s.supported=true;add(s.models,e.id);if(!demo)add(s.practised,e.id);}
  if(e.type==='replay'&&s.heard&&spec.repeat){s.replayed=true;s.repetitions=Math.min(30,s.repetitions+1);}
  if(e.type==='answer'&&e.id===a.id&&e.turn===s.turn&&s.heard&&spec.choices.includes(e.selected)&&['selected','written'].includes(e.mode)){
   if(e.mode==='selected'&&s.models.length!==2||e.mode==='written'&&!demo&&!spec.choices.every(id=>s.practised.includes(id))||spec.repeat&&e.selected===spec.answer&&!s.replayed)return;
   if(typeof e.token!=='string'||!e.token||e.token.length>160||s.attempts.some(a=>a.token===e.token)||!Number.isFinite(e.at)||e.at<=0)return;
   const correct=e.selected===spec.answer;if(!demo)s.attempts=[...s.attempts,{id:a.id,turn:s.turn,selected:e.selected,mode:e.mode,correct,supported:e.mode==='selected'||s.supported,token:e.token,at:e.at,task:'familiar-dated-record'}].slice(-60);
   if(correct){s.turn++;s.heard=false;s.models=[];s.supported=false;s.replayed=false;if(s.turn===6){s.confirmed.push(a.id);clear(s);if(s.confirmed.length===2)s.phase='ordering';}}else s.supported=true;
  }
 }
 if(e.type==='order'&&s.phase==='ordering'&&e.id===['house','library'][s.ordered.length]){s.ordered.push(e.id);if(s.ordered.length===2)s.phase='ready';}
 if(e.type==='file'&&s.phase==='ready')s.phase='filed';
 if(e.type==='return'&&s.phase==='filed'&&['gallery','conservation'].includes(e.id))add(s.returns,e.id);
 const r=ARCHIVE_READING.find(r=>r.id===e.id);
 if(e.type==='reading-model'&&r&&r.models.includes(e.line)){s.readingModels[e.id]??=[];add(s.readingModels[e.id],e.line);}
 if(e.type==='reading'&&r&&s.readingModels[e.id]?.length===2&&e.selected===r.answer)add(s.readings,e.id);
 if(e.type==='stamp'&&ARCHIVE_STAMPS.some(p=>p.id===e.id))s.stamp=e.id;
 if(e.type==='discover')s.discovery=true;
 if(e.type==='skip'&&demo){
  if(['restore','read','order'].includes(e.id)&&!['ready','filed'].includes(s.phase)){
   s.inspected=['house','library'];s.uncovered=true;s.restored=true;
   if(e.id==='restore'&&['idle','restoring'].includes(s.phase))s.phase='reading';
   if(['read','order'].includes(e.id)){s.confirmed=['house','library'];clear(s);s.phase='ordering';}
   if(e.id==='order'){s.ordered=['house','library'];s.phase='ready';}
  }
  if(e.id==='reading')s.readings=ARCHIVE_READING.map(r=>r.id);
 }
}
export function validateArchives(v){
 if(v===undefined)return freshArchives();const fail=()=>{throw new Error('This Archives record is invalid. Your current game has not changed.');};
 if(!v||!['idle','restoring','reading','ordering','ready','filed'].includes(v.phase)||!Number.isInteger(v.turn)||v.turn<0||v.turn>5||['uncovered','restored','heard','supported','replayed','discovery'].some(k=>typeof v[k]!=='boolean')||!Number.isInteger(v.repetitions)||v.repetitions<0||v.repetitions>30||v.stamp!==null&&!ARCHIVE_STAMPS.some(p=>p.id===v.stamp))fail();
 const list=(a,allowed)=>{if(!Array.isArray(a)||a.length>allowed.length||new Set(a).size!==a.length||a.some(id=>!allowed.includes(id)))fail();return [...a];};
 const ids=['house','library'],inspected=list(v.inspected,ids),confirmed=list(v.confirmed,ids),ordered=list(v.ordered,ids),readings=list(v.readings,ARCHIVE_READING.map(r=>r.id)),returns=list(v.returns,['gallery','conservation']);
 const spec=archiveTurn({...v,confirmed}),models=list(v.models,spec?.choices||[]),choices=[...new Set(ARCHIVE_ACCOUNTS.flatMap(a=>[...a.sources,...a.dates,...a.places,...a.records])),'dpRepeat','shukran'],practised=list(v.practised,choices);
 const before=['idle','restoring'].includes(v.phase),after=['ordering','ready','filed'].includes(v.phase);
 if(confirmed.some((id,i)=>id!==ids[i]||!inspected.includes(id))||ordered.some((id,i)=>id!==ids[i])||v.phase==='idle'&&(inspected.length||v.uncovered)||v.uncovered&&inspected.length!==2||v.restored&&!v.uncovered||before&&(v.restored||confirmed.length||v.turn||v.repetitions||practised.length)||!before&&!v.restored||v.phase==='reading'&&confirmed.length===2||after&&confirmed.length!==2||v.phase!=='reading'&&(v.turn||v.heard||models.length||v.supported||v.replayed)||!after&&ordered.length||v.phase==='ordering'&&ordered.length===2||['ready','filed'].includes(v.phase)&&ordered.length!==2||returns.length&&v.phase!=='filed'||models.length&&!v.supported||v.supported&&!v.heard||v.heard&&!inspected.includes(archiveAccount({...v,confirmed})?.id)||v.replayed&&(!spec?.repeat||!v.heard||!v.repetitions))fail();
 if(!v.readingModels||typeof v.readingModels!=='object'||Array.isArray(v.readingModels)||Object.keys(v.readingModels).some(id=>!ARCHIVE_READING.some(r=>r.id===id)))fail();
 const readingModels=Object.fromEntries(Object.entries(v.readingModels).map(([id,a])=>[id,list(a,ARCHIVE_READING.find(r=>r.id===id).models)]));
 if(!Array.isArray(v.attempts)||v.attempts.length>60||before&&v.attempts.length)fail();const tokens=new Set();
 const attempts=v.attempts.map(a=>{const index=ids.indexOf(a?.id),step=index<0?null:archiveTurn({confirmed:ids.slice(0,index),turn:a.turn});if(!step||!Number.isInteger(a.turn)||index>confirmed.length||index===confirmed.length&&a.turn>v.turn||!step.choices.includes(a.selected)||!['selected','written'].includes(a.mode)||a.correct!==(a.selected===step.answer)||typeof a.supported!=='boolean'||a.mode==='selected'&&!a.supported||typeof a.token!=='string'||!a.token||a.token.length>160||tokens.has(a.token)||!Number.isFinite(a.at)||a.at<=0)fail();tokens.add(a.token);return {id:a.id,turn:a.turn,selected:a.selected,mode:a.mode,correct:a.correct,supported:a.supported,token:a.token,at:a.at,task:'familiar-dated-record'};});
 return {phase:v.phase,inspected,uncovered:v.uncovered,restored:v.restored,confirmed,turn:v.turn,heard:v.heard,models,supported:v.supported,replayed:v.replayed,repetitions:v.repetitions,practised,ordered,readings,readingModels,stamp:v.stamp,discovery:v.discovery,returns,attempts};
}
export function archivesObjective(map,s=freshArchives(),facts={},campaign={pages:[]}){
 if(!['archivegate','archivegallery','archivesource','archiveconservation','archivestudy','librarymarketroad'].includes(map))return null;
 if(s.phase==='idle')return 'Meet the keeper at the return cabinet in the gate court.';
 if(s.phase==='restoring')return s.inspected.length<2?'Inspect the source desks in the gallery and source room.':'Fit the missing date edge at the conservation bench.';
 if(s.phase==='reading')return 'Read the two dated accounts with Hisham in the gallery.';
 if(s.phase==='ordering')return 'Put yesterday’s and today’s records in order at the gallery timeline.';
 if(s.phase==='ready')return 'File the accurate account at the gate return cabinet.';
 if(map==='librarymarketroad'&&facts.libraryMasterPassed&&campaign.pages?.includes('ancient_library'))return 'The eastern road leads to Qasim’s Caravan Market. The west road returns to the Archives.';
 if(facts.libraryMasterPassed)return campaign.pages?.includes('ancient_library')?'Your Library page is kept. Revisit the people, records and work you helped.':'Collect the second manuscript page from the scholar study folio.';
 if(facts.archivesPassed)return 'Meet Ilyas at the folio in the scholar study for the Library challenge.';
 return s.readings.length<4?'Study the four short records in the scholar’s study.':'Meet the keeper for the Archives word trial.';
}
