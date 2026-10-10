// Finite supported account assembly and one conserved world portfolio, never an eighth page or ending.
export const PALACE_AUDIENCE_VARIANTS=['reversed-order','overclaimed-ending'];
export const PALACE_AUDIENCE_EARLIER_PAGES=['oasis_village','ancient_library','desert_marketplace','farmland','bedouin_camp','mountain_village','coastal_port'];
export const palaceAudienceOriginal=v=>v==='reversed-order'?'paOriginalReversed':v==='overclaimed-ending'?'paOriginalOverclaimed':null;
export const palaceAudienceCorrection=v=>v==='reversed-order'?'paSequenceCorrection':v==='overclaimed-ending'?'paCountCorrection':null;
export const freshPalaceAudienceWork=()=>({version:1,variant:null,inspections:[],clarified:false,correction:null,retainedOriginal:false,assembledPages:[],eighthSlot:null,held:null,placed:false,acknowledged:false,reviewed:false,reported:false});
export const palaceAudienceInspections=s=>[
{id:'original',map:'palaceAudienceManuscript',object:'palaceAudience-original-card',models:['paOriginalReversed','paOriginalOverclaimed'],answer:palaceAudienceOriginal(s.variant),words:['palaceAudienceFile','palaceCouncilClaim','waraqa'],hint:'Read the retained original exactly; it is the draft claim, not a verified outcome.'},
{id:'sequence',map:'palaceAudienceTeachers',object:'palaceAudience-sequence-card',models:['paGardenBeforeCouncil','paCouncilBeforeGarden'],answer:'paGardenBeforeCouncil',words:['palaceAudienceSequence','palaceAudienceExperience','palaceCouncilVerification','dalil'],hint:'The actual predecessor chain places Gardens before Council. Keep the sequence intact.'},
{id:'pages',map:'palaceAudienceHall',object:'palaceAudience-page-notice-card',models:['paSevenOnly','paEightAlready'],answer:'paSevenOnly',words:['palaceAudienceCompleteness','palaceAudienceFrame','nuskha','kitab'],hint:'Seven genuinely earned earlier pages are available. The eighth slot is empty, and the ending is not acquired.'}
];
const exact=(v,keys)=>v&&typeof v==='object'&&!Array.isArray(v)&&Object.keys(v).sort().join('|')===[...keys].sort().join('|');
export function validatePalaceAudienceWork(v){if(v===undefined)return freshPalaceAudienceWork();const fail=()=>{throw Error('Invalid Audience work. Your current game has not changed.');};if(!exact(v,Object.keys(freshPalaceAudienceWork()))||v.version!==1||![null,...PALACE_AUDIENCE_VARIANTS].includes(v.variant)||['clarified','retainedOriginal','placed','acknowledged','reviewed','reported'].some(k=>typeof v[k]!=='boolean')||v.eighthSlot!==null||![null,'portfolio'].includes(v.held)||!Array.isArray(v.inspections)||v.inspections.length>3||v.inspections.some((id,i)=>id!==['original','sequence','pages'][i])||!Array.isArray(v.assembledPages)||![0,7].includes(v.assembledPages.length)||v.assembledPages.some((id,i)=>id!==PALACE_AUDIENCE_EARLIER_PAGES[i])||v.correction!==null&&v.correction!==palaceAudienceCorrection(v.variant))fail();
if(v.variant===null&&(v.inspections.length||v.clarified||v.correction||v.assembledPages.length||v.held||v.placed)||v.clarified&&v.inspections.length!==3||Boolean(v.correction)!==v.retainedOriginal||v.correction&&!v.clarified||v.assembledPages.length&&!v.correction||v.held&&(!v.assembledPages.length||v.placed)||v.placed&&(!v.assembledPages.length||v.held)||v.acknowledged&&!v.placed||v.reviewed&&!v.acknowledged||v.reported&&!v.reviewed)fail();return {...v,inspections:[...v.inspections],assembledPages:[...v.assembledPages]};}
export function applyPalaceAudienceWorkEvent(s,e){if(!e)return false;if(e.type==='begin'&&s.variant===null&&PALACE_AUDIENCE_VARIANTS.includes(e.variant)){s.variant=e.variant;return true;}
if(e.type==='inspect'&&s.inspections.length<3&&e.id===['original','sequence','pages'][s.inspections.length]&&e.selected===palaceAudienceInspections(s)[s.inspections.length].answer){s.inspections.push(e.id);return true;}
if(e.type==='clarify'&&s.inspections.length===3&&!s.clarified){s.clarified=true;return true;}
if(e.type==='amend-account'&&s.clarified&&!s.correction&&e.selected===palaceAudienceCorrection(s.variant)&&e.keepOriginal===true){s.correction=e.selected;s.retainedOriginal=true;return true;}
if(e.type==='assemble'&&e.selected==='paAssembly'&&s.correction&&!s.assembledPages.length&&Array.isArray(e.pages)&&e.pages.length===7&&e.pages.every((id,i)=>id===PALACE_AUDIENCE_EARLIER_PAGES[i])&&e.eighthSlot===null){s.assembledPages=[...e.pages];return true;}
if(e.type==='take-account'&&s.assembledPages.length===7&&!s.held&&!s.placed){s.held='portfolio';return true;}
if(e.type==='place-account'&&s.held==='portfolio'&&!s.placed){s.held=null;s.placed=true;return true;}
if(e.type==='acknowledge'&&s.placed&&!s.acknowledged){s.acknowledged=true;return true;}
if(e.type==='review'&&s.acknowledged&&!s.reviewed){s.reviewed=true;return true;}
if(e.type==='report'&&s.reviewed&&!s.reported){s.reported=true;return true;}return false;}
export const palaceAudiencePortfolioLocation=s=>s.placed?'audience':s.held==='portfolio'?'held':'manuscript';
