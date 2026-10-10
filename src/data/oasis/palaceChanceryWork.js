// Ordered finite writing/collation, no carried cargo, payment, word strength or pages.
export const PALACE_CHANCERY_VARIANTS=['morning-to-evening','evening-to-morning'];
export const palaceChanceryOriginalBody=v=>v==='morning-to-evening'?'pcGardenMorning':v==='evening-to-morning'?'pcGardenEvening':null;
export const palaceChanceryRevisedBody=v=>v==='morning-to-evening'?'pcGardenEvening':v==='evening-to-morning'?'pcGardenMorning':null;
export const PALACE_CHANCERY_ATTACHMENTS={one:['reading-map'],two:['garden-plan','time-card']};
export const PALACE_CHANCERY_RECIPIENTS={one:'library',two:'garden'};
export const freshPalaceChanceryLetter=()=>({parts:[],attachments:[],collated:false,sent:false,acknowledged:false});
export const freshPalaceChanceryWork=()=>({version:1,variant:null,addressesChecked:false,amended:false,retainedOriginal:false,one:freshPalaceChanceryLetter(),two:freshPalaceChanceryLetter(),reported:false});
export const palaceChanceryParts=(s,id)=>['pcOpening',id==='one'?'pcReadingMorning':palaceChanceryRevisedBody(s.variant),'pcClosing'];
export const palaceChanceryPartSlot=s=>['opening','body','closing'][s.parts.length]||null;
const exact=(v,keys)=>v&&typeof v==='object'&&!Array.isArray(v)&&Object.keys(v).sort().join('|')===[...keys].sort().join('|');
export function validatePalaceChanceryWork(v){
 if(v===undefined)return freshPalaceChanceryWork();const fail=()=>{throw Error('Invalid Chancery work. Your current game has not changed.');};
 if(!exact(v,Object.keys(freshPalaceChanceryWork()))||v.version!==1||![null,...PALACE_CHANCERY_VARIANTS].includes(v.variant)||['addressesChecked','amended','retainedOriginal','reported'].some(k=>typeof v[k]!=='boolean'))fail();
 const letters={};for(const id of ['one','two']){const l=v[id],parts=palaceChanceryParts(v,id),attachments=PALACE_CHANCERY_ATTACHMENTS[id];
  if(!exact(l,Object.keys(freshPalaceChanceryLetter()))||['collated','sent','acknowledged'].some(k=>typeof l[k]!=='boolean')||!Array.isArray(l.parts)||l.parts.length>3||l.parts.some((p,i)=>p!==parts[i])||!Array.isArray(l.attachments)||l.attachments.length>attachments.length||l.attachments.some((p,i)=>p!==attachments[i])||l.attachments.length&&l.parts.length!==3||l.collated&&(l.parts.length!==3||l.attachments.length!==attachments.length)||l.sent&&!l.collated||l.acknowledged&&!l.sent)fail();
  letters[id]={...l,parts:[...l.parts],attachments:[...l.attachments]};
 }
 if(v.variant===null&&(v.addressesChecked||v.amended||v.retainedOriginal||v.reported||['one','two'].some(id=>v[id].parts.length))||v.one.parts.length&&!v.addressesChecked||v.amended&&!v.one.acknowledged||v.retainedOriginal&&!v.amended||v.two.parts.length&&!v.retainedOriginal||v.reported&&!v.two.acknowledged)fail();return {...v,...letters};
}
export function applyPalaceChanceryWorkEvent(s,e){
 if(!e)return false;
 if(e.type==='begin'&&s.variant===null&&PALACE_CHANCERY_VARIANTS.includes(e.variant)){s.variant=e.variant;return true;}
 if(e.type==='check-addresses'&&s.variant&&!s.addressesChecked&&e.one==='library'&&e.two==='garden'){s.addressesChecked=true;return true;}
 if(e.type==='amend-body'&&s.one.acknowledged&&!s.amended&&e.line===palaceChanceryRevisedBody(s.variant)){s.amended=true;return true;}
 if(e.type==='retain-original'&&s.amended&&!s.retainedOriginal){s.retainedOriginal=true;return true;}
 const id=e.letter,l=s[id];if(!['one','two'].includes(id)||!l)return e.type==='report'&&s.two.acknowledged&&!s.reported?(s.reported=true):false;
 if(id==='one'?!s.addressesChecked:s.retainedOriginal!==true)return false;
 if(e.type==='compose-part'&&l.parts.length<3&&e.slot===palaceChanceryPartSlot(l)&&e.line===palaceChanceryParts(s,id)[l.parts.length]){l.parts.push(e.line);return true;}
 if(e.type==='attach'&&l.parts.length===3&&l.attachments.length<PALACE_CHANCERY_ATTACHMENTS[id].length&&e.attachment===PALACE_CHANCERY_ATTACHMENTS[id][l.attachments.length]){l.attachments.push(e.attachment);return true;}
 if(e.type==='collate'&&!l.collated&&l.parts.length===3&&l.attachments.length===PALACE_CHANCERY_ATTACHMENTS[id].length&&e.recipient===PALACE_CHANCERY_RECIPIENTS[id]&&e.attachmentCount===l.attachments.length){l.collated=true;return true;}
 if(e.type==='despatch'&&l.collated&&!l.sent&&e.recipient===PALACE_CHANCERY_RECIPIENTS[id]){l.sent=true;return true;}
 if(e.type==='acknowledge'&&l.sent&&!l.acknowledged){l.acknowledged=true;return true;}
 return false;
}
