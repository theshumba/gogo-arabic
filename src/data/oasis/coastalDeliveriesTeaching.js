import {COASTAL_DELIVERIES_WORDS} from './coastalDeliveriesWords.js';
import {COASTAL_DELIVERIES_STUDIES} from './coastalDeliveriesCurriculum.js';
const contexts={
  "adad": "Exactly one packet holds exactly one document, distinct from the two initial wrapper and binding portions.",
  "lifafa": "A wrapper surrounds the document; the wet damaged wrapper is replaced and retained separately.",
  "infisal": "The separated binding end is visible on the relay packet, while the document remains enclosed.",
  "taghlif": "Wrapping transforms the supported document and one wrapper into the one packet.",
  "wasla": "A connecting link joins the ribbon ends on the supported repair diagram.",
  "kamiyya": "The finite quantity board shows initial, active, unused and retired materials without producing more stock.",
  "rabta": "The band binds the wrapper around the one packet, rather than creating another packet.",
  "iada": "A repetition arrow returns to the exact current delivery instruction without adding another delivery.",
  "tawsil": "The carried packet reaches the changed receiving support, confirming actual delivering.",
  "hajiz": "The low railing beside the warehouse path has a clear walkable way around it.",
  "jafaf": "The dry replacement wrapper is kept distinct from the wet retired wrapper.",
  "tawsila": "The diagram shows one completed delivery between two supports, unlike a promised future trip.",
  "ribat": "The ribbon ties the packet; a slipped ribbon is replaced with the one spare and retained.",
  "muhtawa": "One document remains the packet content through preparation, repair, carrying and delivery.",
  "aaiq": "A path obstruction has a real gap beside it, rather than making the player walk through the rail.",
  "rafia": "The stationary quay crane has a fixed foot and hanging hook; it is not the held packet.",
  "ibtilal": "A dark wet patch appears on the inspected wrapper while its document content remains unchanged.",
  "rizma": "One bound packet can be on one support, held by the player or delivered, with one owner at a time.",
  "tamazzuq": "A torn outer wrapper edge is shown separately from the undamaged enclosed document.",
  "taawid": "Only the failed binding or wrapper is replaced; the removed piece remains in the retained-material tray.",
  "inzilaq": "The ribbon end slips away from its previous tie position during the authored relay inspection.",
  "mulsaq": "One corrected destination sticker attaches to the packet while the original dispatch remains on its support."
};
const mapOf=id=>Object.keys(COASTAL_DELIVERIES_STUDIES).find(map=>COASTAL_DELIVERIES_STUDIES[map].words.includes(id));
export const COASTAL_DELIVERIES_TEACHING=Object.fromEntries(Object.entries(contexts).map(([id,context])=>[id,{map:mapOf(id),context,icon:'coastalDeliveries-word-'+id,illustration:'scripts/coastalDeliveriesWordArt.py',review:'pending-qualified-review',contextSupportOnly:true}]));
export const COASTAL_DELIVERIES_WORD_ART=Object.fromEntries(Object.keys(contexts).map(id=>['coastalDeliveries-word-'+id,{w:32,h:24,original:'scripts/coastalDeliveriesWordArt.py'}]));
const keys=(value,expected)=>value&&typeof value==='object'&&!Array.isArray(value)&&Object.keys(value).sort().join('|')===[...expected].sort().join('|');
export function validateCoastalDeliveriesTeaching(teaching=COASTAL_DELIVERIES_TEACHING,assets=COASTAL_DELIVERIES_WORD_ART){
 const ids=Object.keys(COASTAL_DELIVERIES_WORDS);if(!keys(teaching,ids)||!keys(assets,ids.map(id=>'coastalDeliveries-word-'+id)))return false;
 return ids.every(id=>{const row=teaching[id],asset=assets['coastalDeliveries-word-'+id];return keys(row,['map','context','icon','illustration','review','contextSupportOnly'])&&row.map===mapOf(id)&&row.context===contexts[id]&&row.icon==='coastalDeliveries-word-'+id&&row.illustration==='scripts/coastalDeliveriesWordArt.py'&&row.review==='pending-qualified-review'&&row.contextSupportOnly===true&&keys(asset,['w','h','original'])&&asset.w===32&&asset.h===24&&asset.original===row.illustration;});
}
export function coastalDeliveriesTeachingDefinition(id,word=COASTAL_DELIVERIES_WORDS[id]){if(!Object.hasOwn(COASTAL_DELIVERIES_WORDS,id)||!word||!validateCoastalDeliveriesTeaching()||!Object.entries(COASTAL_DELIVERIES_WORDS[id]).every(([key,value])=>word[key]===value))return null;const context=COASTAL_DELIVERIES_TEACHING[id];return {...word,icon:context.icon,teachingContext:context.context};}

// Familiar definitions retain their existing forms, glosses and IDs. Only these new contexts are authored.
export const COASTAL_DELIVERIES_REUSE_CONTEXTS={haml:'Canonical carrying describes the one native world-held packet.',wijha:'Canonical destination identifies the original or corrected recipient.',wathiqa:'Canonical document remains the one enclosed content.',tasheeh:'Canonical correction keeps the original dispatch visible.'};
