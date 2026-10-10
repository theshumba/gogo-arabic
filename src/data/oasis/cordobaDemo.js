import {freshCordoba,CORDOBA_PHASES,CORDOBA_VARIANTS,cordobaConversation,cordobaTurn,applyCordobaEvent} from './cordoba.js';
import {CORDOBA_SPACES,CORDOBA_ARRIVAL} from './cordobaPlaces.js';
import {cordobaNear} from './cordobaCommands.js';
export const CORDOBA_DEMO_MOMENTS=CORDOBA_PHASES.map(id=>({id,title:id,review:'source-preset-only-pending-human-review'}));
export function skipCordobaStep(s){const phase=s.phase,fire=e=>applyCordobaEvent(s,{...e,revision:s.revision});if(['idle','remembered'].includes(phase))return false;
 if(cordobaConversation(s)){while(s.phase===phase){const t=cordobaTurn(s);if(!s.heard)fire({type:'hear',line:t.prompt,turn:s.turn});for(const line of t.choices)if(!s.models.includes(line))fire({type:'model',line,turn:s.turn});if(t.clarification&&!s.clarified)fire({type:'clarify',line:t.prompt,turn:s.turn});if(!fire({type:'reply',turn:s.turn,selected:t.answer,mode:'selected-read',demo:true}))return false;}}
 else if(phase==='inspect'){for(const sample of ['east','west'])if(!s.work.inspected.includes(sample))fire({type:'inspect',sample});}
 else if(phase==='allocate'){for(const recipient of ['salma','hind'])if(!s.work.delivered[recipient])fire({type:'deliver',recipient,panels:recipient==='salma'?2:1});}
 else if(!fire({wind:{type:'wind',units:6},weave:{type:'weave',units:6,panels:3},dye:{type:'dye',water:6,pigment:3},dry:{type:'dry',checked:3},report:{type:'report'}}[phase]))return false;
 if(!s.demoSkips.includes(phase))s.demoSkips.push(phase);return true;
}
export function cordobaDemoMoment(id,variant='changed-place'){if(!CORDOBA_PHASES.includes(id)||!CORDOBA_VARIANTS.includes(variant))throw new Error('Unknown Córdoba source preset');const s=freshCordoba();if(id==='idle')return s;applyCordobaEvent(s,{type:'start',variant,revision:0});let budget=20;while(s.phase!==id&&budget--){if(!skipCordobaStep(s))throw new Error('Córdoba source preset cannot advance');}if(s.phase!==id)throw new Error('Unreachable Córdoba preset');return s;}
export const cordobaDemoTarget=phase=>({idle:'cordobalayla',request:'cordobalayla',spin:'cordobazayn',wind:'cordoba-thread-bench',plan:'cordobasara',weave:'cordoba-loom',dyecheck:'cordobahakim',dye:'cordoba-vats',inspect:'cordoba-east-sample',correction:'cordobamuna',dry:'cordoba-rack',allocate:'cordoba-salma-shelf',report:'cordobalayla',remembered:'cordobalayla'}[phase]);
export function cordobaDemoPose(id){const target=cordobaDemoTarget(id);for(const[map,s]of Object.entries(CORDOBA_SPACES)){const p=[...s.people,...s.objects].find(p=>p.id===target);if(p)return {map,position:{x:p.x,y:p.y+(p.h||1),dir:'up'}};}return structuredClone(CORDOBA_ARRIVAL);}
export function canonicalCordobaSkip(root,e,demo=false){const s=root?.oasisJourney?.cordoba;return demo===true&&s&&e?.revision===s.revision&&e.phase===s.phase&&!root.time?.isPaused&&cordobaNear(root,cordobaDemoTarget(s.phase),true)?{type:'skip',phase:s.phase,revision:s.revision}:null;}
