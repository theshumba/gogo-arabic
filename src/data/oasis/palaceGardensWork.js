export const PALACE_GARDENS_VARIANTS=['east-work','west-work'];
export const palaceGardensOldRoute=v=>v==='east-work'?'east':v==='west-work'?'west':null;
export const palaceGardensNewRoute=v=>v==='east-work'?'west':v==='west-work'?'east':null;
export const palaceGardensPlanLine=(route,corrected=false)=>route==='east'?(corrected?'pgaEastCorrection':'pgaEastPlan'):route==='west'?(corrected?'pgaWestCorrection':'pgaWestPlan'):null;
export const freshPalaceGardensWork=()=>({version:1,variant:null,inspections:[],fountainClosed:false,watered:[],unitsRemaining:2,reservedRoute:null,retainedOriginal:false,reviewed:false,reported:false});
export function palaceGardensInspections(s){return ['east','west'].map(route=>({id:route,map:'palaceGardensWater',object:'palaceGardens-'+route+'-inspection-card',models:['pga'+(route==='east'?'East':'West')+'Closed','pga'+(route==='east'?'East':'West')+'Open'],answer:'pga'+(route==='east'?'East':'West')+(route===palaceGardensOldRoute(s.variant)?'Closed':'Open'),words:['palaceGardensInspection','palaceGardensMaintenance',route==='east'?'sharq':'gharb']}));}
export const palaceGardensCareSpecs=[{id:'west',map:'palaceGardensSeed',object:'palaceGardens-west-bed'},{id:'east',map:'palaceGardensSeed',object:'palaceGardens-east-bed'}];
const keys=Object.keys(freshPalaceGardensWork()),exact=v=>v&&typeof v==='object'&&!Array.isArray(v)&&Object.keys(v).sort().join('|')===[...keys].sort().join('|');
export function validatePalaceGardensWork(v){if(v===undefined)return freshPalaceGardensWork();const fail=()=>{throw Error('Invalid Gardens stewardship record. Your current game has not changed.');};if(!exact(v)||v.version!==1||![null,...PALACE_GARDENS_VARIANTS].includes(v.variant)||['fountainClosed','retainedOriginal','reviewed','reported'].some(k=>typeof v[k]!=='boolean')||!Array.isArray(v.inspections)||!Array.isArray(v.watered)||[v.inspections,v.watered].some(a=>new Set(a).size!==a.length||a.some(id=>!['east','west'].includes(id)))||v.unitsRemaining!==2-v.watered.length||![null,'east','west'].includes(v.reservedRoute)||v.variant===null&&(v.inspections.length||v.fountainClosed||v.watered.length||v.reservedRoute||v.retainedOriginal||v.reviewed||v.reported)||v.fountainClosed&&v.inspections.length!==2||v.watered.length&&!v.fountainClosed||v.reservedRoute&&(v.watered.length!==2||v.reservedRoute!==palaceGardensNewRoute(v.variant))||v.retainedOriginal&&!v.reservedRoute||v.reviewed&&!v.retainedOriginal||v.reported&&!v.reviewed)fail();return {...v,inspections:[...v.inspections],watered:[...v.watered]};}
export function applyPalaceGardensWorkEvent(s,e){if(!e)return false;
 if(e.type==='begin'&&s.variant===null&&PALACE_GARDENS_VARIANTS.includes(e.variant)){s.variant=e.variant;return true;}
 if(e.type==='inspect'&&s.variant&&!s.fountainClosed){const spec=palaceGardensInspections(s).find(x=>x.id===e.id);if(spec&&!s.inspections.includes(e.id)&&e.selected===spec.answer){s.inspections.push(e.id);return true;}}
 if(e.type==='close-fountain'&&s.inspections.length===2&&!s.fountainClosed){s.fountainClosed=true;return true;}
 if(e.type==='water-bed'&&s.fountainClosed&&['west','east'].includes(e.id)&&!s.watered.includes(e.id)&&e.units===1&&s.unitsRemaining>0){s.watered.push(e.id);s.unitsRemaining--;return true;}
 if(e.type==='reserve-route'&&s.watered.length===2&&!s.reservedRoute&&e.route===palaceGardensNewRoute(s.variant)){s.reservedRoute=e.route;return true;}
 if(e.type==='retain-original'&&s.reservedRoute&&!s.retainedOriginal){s.retainedOriginal=true;return true;}
 if(e.type==='review-plan'&&s.retainedOriginal&&!s.reviewed){s.reviewed=true;return true;}
 if(e.type==='report'&&s.reviewed&&!s.reported){s.reported=true;return true;}return false;
}
