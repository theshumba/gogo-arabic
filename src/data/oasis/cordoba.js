import {cordobaTalks,CORDOBA_LINES,CORDOBA_READINGS} from './cordobaLines.js';
export {CORDOBA_LINES,CORDOBA_READINGS};
export const CORDOBA_PAGES=['oasis_village','ancient_library','desert_marketplace','farmland','bedouin_camp','mountain_village','coastal_port','royal_palace'];
export const CORDOBA_VARIANTS=['changed-place','changed-time'];
export const CORDOBA_PHASES=['idle','request','spin','wind','plan','weave','dyecheck','dye','inspect','correction','dry','allocate','report','remembered'];
export const CORDOBA_PEOPLE=['cordobalayla','cordobazayn','cordobasara','cordobahakim','cordobamuna','cordobahind'];
export function cordobaAvailable(root,demo=false){if(demo===true)return true;const c=root?.oasisJourney?.campaign,e=c?.ending;return Boolean(c?.pages?.length===8&&new Set(c.pages).size===8&&CORDOBA_PAGES.every(id=>c.pages.includes(id))&&e?.id==='manuscript-ending'&&e.version===1&&e.completed===true&&e.pagesObserved?.length===8&&new Set(e.pagesObserved).size===8&&CORDOBA_PAGES.every(id=>e.pagesObserved.includes(id)));}
export const freshCordoba=()=>({version:1,phase:'idle',variant:null,revision:0,turn:0,heard:false,supported:false,models:[],clarified:false,practised:[],replies:[],repetitions:0,work:{threadStock:6,wound:0,threadUsed:0,blank:0,wet:0,ready:0,waterStock:6,waterUsed:0,pigmentStock:3,pigmentUsed:0,inspected:[],corrected:false,olderRetained:false,delivered:{salma:0,hind:0}},reported:false,reward:false,readingModels:[],readings:[],returns:[],demoSkips:[]});
export const cordobaConversation=s=>cordobaTalks(s?.variant)[s?.phase]||null;
export const cordobaTurn=s=>cordobaConversation(s)?.turns[s.turn]||null;
export const cordobaObjective=(s=freshCordoba())=>({idle:'Layla keeps two household requests at the shared cloth desk.',request:'Keep Salma’s two pieces and Hind’s one piece separate.',spin:'Ask Zayn about the supported spindle and the finite thread stock.',wind:'Wind all six exercise units once at Zayn’s bench.',plan:'Ask Sara about warp, shuttle and the three-panel plan.',weave:'Use the six wound units once to make three exercise panels.',dyecheck:'Ask Hakim about the water account and the limits of this exercise.',dye:'Use the retained six water units and three pigment units once.',inspect:'Inspect the east sample and west sample independently before trusting the old account.',correction:'Ask Muna what changed. Keep the old account beside the checked correction.',dry:'Check the three supported drying samples; a future promise still needs another inspection.',allocate:'Place two ready panels on Salma’s supported shelf and one on Hind’s shelf.',report:'Return to Layla and report the conserved materials and separate deliveries.',remembered:'Both households have their pieces. Revisit four supported accounts and the workshop people.'}[s.phase]);
export function cordobaLedger(work){return {thread:work.threadStock+work.wound+work.threadUsed,water:work.waterStock+work.waterUsed,pigment:work.pigmentStock+work.pigmentUsed,panels:work.blank+work.wet+work.ready+work.delivered.salma+work.delivered.hind};}
export function applyCordobaEvent(current,e){
 let s;try{s=validateCordoba(current,{demo:true});}catch{return false;}if(!e||e.revision!==s.revision)return false;
 let changed=false;const advance=phase=>{s.phase=phase;s.turn=0;s.heard=false;s.supported=false;s.models=[];s.clarified=false;};const t=cordobaTurn(s),c=cordobaConversation(s);
 if(e.type==='start'&&s.phase==='idle'&&CORDOBA_VARIANTS.includes(e.variant)){s.variant=e.variant;advance('request');changed=true;}
 if(t&&e.turn===s.turn){
  if(e.type==='hear'&&e.line===t.prompt&&!s.heard){s.heard=true;changed=true;}
  if(e.type==='support'&&!s.supported){s.supported=true;changed=true;}
  if(e.type==='model'&&s.heard&&t.choices.includes(e.line)&&!s.models.includes(e.line)){s.models.push(e.line);changed=true;}
  if(e.type==='clarify'&&s.heard&&e.line===t.prompt){s.clarified=true;s.repetitions=Math.min(100000,s.repetitions+1);changed=true;}
  if(e.type==='reply'&&s.heard&&s.models.length===2&&(!t.clarification||s.clarified)&&t.choices.includes(e.selected)&&['selected-listen','selected-read','written'].includes(e.mode)&&(e.mode!=='written'||t.familiarWrite&&s.practised.includes(e.selected))){
   const correct=e.selected===t.answer;s.replies.push({phase:s.phase,turn:s.turn,selected:e.selected,mode:e.mode,correct,assisted:true,demo:e.demo===true});s.replies=s.replies.slice(-96);
   if(correct&&!s.practised.includes(e.selected))s.practised.push(e.selected);
   if(correct){const n=s.turn+1;advance(n===c.turns.length?c.next:s.phase);if(n<c.turns.length)s.turn=n;if(s.phase==='dry'){s.work.corrected=true;s.work.olderRetained=true;}}
   changed=true;
  }
 }
 const w=s.work;
 if(e.type==='wind'&&s.phase==='wind'&&e.units===6){w.threadStock=0;w.wound=6;advance('plan');changed=true;}
 if(e.type==='weave'&&s.phase==='weave'&&e.panels===3&&e.units===6){w.wound=0;w.threadUsed=6;w.blank=3;advance('dyecheck');changed=true;}
 if(e.type==='dye'&&s.phase==='dye'&&e.water===6&&e.pigment===3){w.waterStock=0;w.waterUsed=6;w.pigmentStock=0;w.pigmentUsed=3;w.blank=0;w.wet=3;advance('inspect');changed=true;}
 if(e.type==='inspect'&&s.phase==='inspect'&&['east','west'].includes(e.sample)&&!w.inspected.includes(e.sample)){w.inspected.push(e.sample);if(w.inspected.length===2)advance('correction');changed=true;}
 if(e.type==='dry'&&s.phase==='dry'&&e.checked===3&&w.corrected&&w.olderRetained){w.wet=0;w.ready=3;advance('allocate');changed=true;}
 if(e.type==='deliver'&&s.phase==='allocate'&&['salma','hind'].includes(e.recipient)&&w.delivered[e.recipient]===0&&e.panels===(e.recipient==='salma'?2:1)&&w.ready>=e.panels){w.ready-=e.panels;w.delivered[e.recipient]=e.panels;if(!w.ready)advance('report');changed=true;}
 if(e.type==='report'&&s.phase==='report'){s.reported=true;s.reward=true;advance('remembered');changed=true;}
 const r=CORDOBA_READINGS.find(r=>r.id===e.id);
 if(s.reported&&r&&e.type==='reading-model'&&r.models.includes(e.line)&&!s.readingModels.includes(r.id+':'+e.line)){s.readingModels.push(r.id+':'+e.line);changed=true;}
 if(s.reported&&r&&e.type==='reading'&&r.models.every(line=>s.readingModels.includes(r.id+':'+line))&&e.selected===r.answer&&!s.readings.includes(r.id)){s.readings.push(r.id);changed=true;}
 if(e.type==='return'&&s.reported&&CORDOBA_PEOPLE.includes(e.person)&&!s.returns.includes(e.person)){s.returns.push(e.person);changed=true;}
 if(!changed)return false;s.revision++;try{Object.assign(current,validateCordoba(s,{demo:true}));return true;}catch{return false;}
}
export function validateCordoba(value,{demo=false}={}){
 if(value===undefined)return freshCordoba();const fail=()=>{throw new Error('This Córdoba workshop account is invalid. Your current game has not changed.');};
 const exact=(x,y)=>x&&typeof x==='object'&&!Array.isArray(x)&&Object.keys(x).sort().join(',')===Object.keys(y).sort().join(',');
 if(!exact(value,freshCordoba())||value.version!==1||!CORDOBA_PHASES.includes(value.phase)||value.variant!==null&&!CORDOBA_VARIANTS.includes(value.variant))fail();
 const s=JSON.parse(JSON.stringify(value)),f=freshCordoba(),w=s.work;if(!exact(w,f.work)||!exact(w.delivered,f.work.delivered))fail();
 for(const k of ['revision','turn','repetitions'])if(!Number.isSafeInteger(s[k])||s[k]<0||s[k]>100000)fail();
 for(const k of ['heard','supported','clarified','reported','reward'])if(typeof s[k]!=='boolean')fail();for(const k of ['corrected','olderRetained'])if(typeof w[k]!=='boolean')fail();
 for(const k of Object.keys(f.work).filter(k=>typeof f.work[k]==='number'))if(!Number.isInteger(w[k])||w[k]<0||w[k]>6)fail();
 if(![0,2].includes(w.delivered.salma)||![0,1].includes(w.delivered.hind))fail();
 const list=(v,ids,max=ids.length)=>{if(!Array.isArray(v)||v.length>max||new Set(v).size!==v.length||v.some(id=>!ids.includes(id)))fail();};
 const all=Object.keys(CORDOBA_LINES),rids=CORDOBA_READINGS.map(r=>r.id),rmodels=CORDOBA_READINGS.flatMap(r=>r.models.map(line=>r.id+':'+line));
 list(s.models,all,2);list(s.practised,all);list(w.inspected,['east','west']);list(s.readingModels,rmodels);list(s.readings,rids);list(s.returns,CORDOBA_PEOPLE);list(s.demoSkips,CORDOBA_PHASES);
 if(!Array.isArray(s.replies)||s.replies.length>96)fail();
 if(!demo&&(s.demoSkips.length||s.replies.some(r=>r.demo)))fail();for(const r of s.replies){if(!exact(r,{phase:0,turn:0,selected:0,mode:0,correct:0,assisted:0,demo:0})||!cordobaTalks(s.variant)[r.phase]?.turns[r.turn]?.choices.includes(r.selected)||r.correct!==(cordobaTalks(s.variant)[r.phase].turns[r.turn].answer===r.selected)||r.assisted!==true||typeof r.demo!=='boolean'||!['selected-listen','selected-read','written'].includes(r.mode))fail();}
 if(s.phase==='idle'&&JSON.stringify(w)!==JSON.stringify(f.work))fail();if(CORDOBA_PHASES.indexOf(s.phase)<4&&(w.threadStock!==6||w.wound!==0))fail();if(['plan','weave'].includes(s.phase)&&(w.threadStock!==0||w.wound!==6))fail();
 const ledger=cordobaLedger(w),made=w.threadUsed===6;if(ledger.thread!==6||ledger.water!==6||ledger.pigment!==3||ledger.panels!==(made?3:0)||![0,6].includes(w.threadUsed)||![0,6].includes(w.waterUsed)||![0,3].includes(w.pigmentUsed)||w.waterUsed!==2*w.pigmentUsed)fail();
 const index=CORDOBA_PHASES.indexOf(s.phase);if((index>=6)!==made||(index>=8)!==(w.waterUsed===6)||(index>=10)!==w.corrected||w.corrected!==w.olderRetained||index>=9&&w.inspected.length!==2||index<8&&w.inspected.length||index<11&&(w.ready||w.delivered.salma||w.delivered.hind)||index>=12&&w.delivered.salma+w.delivered.hind!==3)fail();
 if(index>=6&&index<8&&(w.blank!==3||w.wet!==0)||index>=8&&index<11&&(w.blank!==0||w.wet!==3)||index>=11&&(w.blank!==0||w.wet!==0||w.ready!==3-w.delivered.salma-w.delivered.hind)||index===8&&w.inspected.length===2)fail();
 const answers=Object.values(cordobaTalks(s.variant)).flatMap(c=>c.turns.map(t=>t.answer));if(s.practised.some(id=>!answers.includes(id))||s.replies.some(r=>r.mode==='written'&&(!cordobaTalks(s.variant)[r.phase].turns[r.turn].familiarWrite||!r.correct)))fail();
 if((s.phase==='remembered')!==s.reported||s.reward!==s.reported||!s.reported&&(s.readingModels.length||s.readings.length||s.returns.length)||s.readings.some(id=>!CORDOBA_READINGS.find(r=>r.id===id).models.every(line=>s.readingModels.includes(id+':'+line))))fail();
 const t=cordobaTurn(s);if(t? s.turn>=4||s.models.some(id=>!t.choices.includes(id))||s.models.length&&!s.heard||s.clarified&&!s.heard : s.turn||s.heard||s.models.length||s.supported||s.clarified)fail();
 if(s.phase==='idle'&&(s.variant!==null||s.revision||s.replies.length||s.practised.length)||s.phase!=='idle'&&!s.variant)fail();return s;
}
