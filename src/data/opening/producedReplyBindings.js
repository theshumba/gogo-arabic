import{freshCoastalArrival,coastalArrivalConversation,coastalArrivalTurn,coastalArrivalLine}from'../oasis/coastalArrival.js';
import{coastalArrivalInitial,coastalArrivalRevised,COASTAL_ARRIVAL_VARIANTS}from'../oasis/coastalArrivalWork.js';
import{canonicalCoastalArrivalCommand}from'../oasis/coastalArrivalCommands.js';
import{learnerVoiceModel}from'../../services/learnerVoiceModels.js';
export const PRODUCED_REPLY_PHASES=['welcome-talk','arrival-talk','manifest-talk','clarify-talk','change-talk','correction-talk','receipt-talk','account-talk','report-talk'];
export function producedReplyDefinition(key){
 const parts=key?.split(':');if(parts?.length!==4||parts[0]!=='coastalArrival'||!COASTAL_ARRIVAL_VARIANTS.includes(parts[1])||!PRODUCED_REPLY_PHASES.includes(parts[2])||!/^\d+$/.test(parts[3]))throw Error('Unknown authored reply context');
 const s={...freshCoastalArrival(),variant:parts[1],phase:parts[2],turn:Number(parts[3]),original:coastalArrivalInitial(parts[1]),current:coastalArrivalRevised(parts[1])},c=coastalArrivalConversation(s),t=coastalArrivalTurn(s);if(!t||String(s.turn)!==parts[3])throw Error('Unknown authored turn');
 const ids=[...new Set([t.prompt,...t.choices,t.repeat,c.turns[s.turn+1]?.prompt].filter(Boolean))],models=Object.fromEntries(ids.map(id=>{const m=learnerVoiceModel(id),line=coastalArrivalLine(id);if(!line?.ar||line.ar!==m.ar)throw Error('Authored text differs from canonical model');return[id,{...m,en:line.en}];}));
 return Object.freeze({key,scope:'coastalArrival',phase:s.phase,variant:s.variant,conversation:c.id,turn:s.turn,map:c.map,person:c.person,words:[...c.words],prompt:t.prompt,answer:t.answer,choices:[...t.choices],clarification:t.repeat||t.prompt,followup:c.turns[s.turn+1]?.prompt||null,models,binding:JSON.stringify([key,ids.map(id=>[id,models[id].binding])]),review:'native/qualified acceptable variants pending'});
}
// Reuse actual district physical/predecessor/chosen-modality guards, without dispatching its help or answer command.
export function producedReplyCoastalBinding(root,moment,{demo=false,physical={}}={}){
 const s=root.oasisJourney?.coastalArrival,c=s&&coastalArrivalConversation(s),t=s&&coastalArrivalTurn(s),o=demo?{...root.opening,...root.demo?.opening,profile:root.demo?.profile}:root.opening;
 if(!c||!t||moment?.id!==c.person||moment?.map!==c.map)return null;
 const authoritative=canonicalCoastalArrivalCommand(root,{type:'help',id:c.id,turn:s.turn,revision:s.revision},demo,physical);if(!authoritative)return null;
 const definition=producedReplyDefinition('coastalArrival:'+s.variant+':'+s.phase+':'+s.turn),readTaught=definition.words.every(id=>Boolean(o.words?.[id]?.modalities?.read?.taughtAt)),practised=t.choices.every(id=>s.practised.includes(id));
 const contextToken=JSON.stringify([definition.key,s.revision,o.profile||'beginner',readTaught,practised,o.map,o.position.x,o.position.y,o.position.dir]);
 return{...definition,contextToken,revision:s.revision,profile:o.profile||'beginner',readTaught,practised,independentAllowed:!demo&&o.profile!=='beginner'&&readTaught&&practised,mode:demo?'demo':'normal'};
}
