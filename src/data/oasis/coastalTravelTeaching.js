import {COASTAL_TRAVEL_WORDS} from './coastalTravelWords.js';
import {COASTAL_TRAVEL_STUDIES} from './coastalTravelCurriculum.js';
const contexts={
  "mawdi": "The marked current position is distinct from the next destination on the supported route board.",
  "taqwim": "The calendar compares the earlier planned morning with the recorded evening meeting.",
  "tawaqquf": "The pause marker leaves the two route arrows unchanged, rather than claiming another arrival.",
  "iyab": "The return arrow brings the completed itinerary account back to the travel office.",
  "ittijah": "A compass-like direction arrow points from the junction towards the named place.",
  "iqtirah": "The dotted route is a suggestion, while the completed route keeps solid arrival marks.",
  "iltiqa": "Two people meet at one marked appointment place; this is the remembered meeting.",
  "dhahabGoing": "The outward arrow leaves the travel office for the first confirmed stop.",
  "tasjil": "The dated logbook gains a supported registration mark beside the appointment.",
  "kharita": "The map shows connected places and directions, not a completed journey.",
  "taghyir": "The revised destination changes while the first completed stop remains fixed.",
  "tawjih": "The guide points directly to the route card while explaining which turn reaches the first stop.",
  "sabil": "A continuous walkable way links two distinct places, with a supported sign beside it.",
  "ilan": "The announcement has a supported notice board, distinct from the old private appointment sheet.",
  "irshad": "The guide points to the junction choice before a route marker is placed.",
  "tanaqqul": "A traveller moves between successive marked places, unlike a map without visited stops.",
  "tabur": "Three waiting figures form a queue beside the office entrance; no new visit is counted.",
  "maqsid": "The goal marker is the final intended stop, distinct from the current position.",
  "istifsar": "A question bubble joins a traveller’s question to the guide’s route board.",
  "rubban": "The captain is shown at a supported ship’s helm in the remembered meeting diagram.",
  "mughadara": "A proposed departure arrow leaves the port, but no departure is recorded in this district.",
  "munataf": "A curved road changes direction at one bend.",
  "muftaraq": "Three roads meet at the junction where the two finite route choices are set.",
  "tasalsul": "Numbered first and second marks preserve the order of the two confirmed visits."
};
const mapOf=id=>Object.keys(COASTAL_TRAVEL_STUDIES).find(map=>COASTAL_TRAVEL_STUDIES[map].words.includes(id));
export const COASTAL_TRAVEL_TEACHING=Object.fromEntries(Object.entries(contexts).map(([id,context])=>[id,{map:mapOf(id),context,icon:'coastalTravel-word-'+id,illustration:'scripts/coastalTravelWordArt.py',review:'pending-qualified-review',contextSupportOnly:true}]));
export const COASTAL_TRAVEL_WORD_ART=Object.fromEntries(Object.keys(contexts).map(id=>['coastalTravel-word-'+id,{w:32,h:24,original:'scripts/coastalTravelWordArt.py'}]));
const keys=(value,expected)=>value&&typeof value==='object'&&!Array.isArray(value)&&Object.keys(value).sort().join('|')===[...expected].sort().join('|');
export function validateCoastalTravelTeaching(teaching=COASTAL_TRAVEL_TEACHING,assets=COASTAL_TRAVEL_WORD_ART){
 const ids=Object.keys(COASTAL_TRAVEL_WORDS);if(!keys(teaching,ids)||!keys(assets,ids.map(id=>'coastalTravel-word-'+id)))return false;
 return ids.every(id=>{const row=teaching[id],asset=assets['coastalTravel-word-'+id];return keys(row,['map','context','icon','illustration','review','contextSupportOnly'])&&row.map===mapOf(id)&&row.context===contexts[id]&&row.icon==='coastalTravel-word-'+id&&row.illustration==='scripts/coastalTravelWordArt.py'&&row.review==='pending-qualified-review'&&row.contextSupportOnly===true&&keys(asset,['w','h','original'])&&asset.w===32&&asset.h===24&&asset.original===row.illustration;});
}
export function coastalTravelTeachingDefinition(id,word=COASTAL_TRAVEL_WORDS[id]){if(!Object.hasOwn(COASTAL_TRAVEL_WORDS,id)||!word||!validateCoastalTravelTeaching()||!Object.entries(COASTAL_TRAVEL_WORDS[id]).every(([key,value])=>word[key]===value))return null;const context=COASTAL_TRAVEL_TEACHING[id];return {...word,icon:context.icon,teachingContext:context.context};}

// Familiar definitions retain their existing forms, glosses and IDs. Only these new contexts are authored.
export const COASTAL_TRAVEL_REUSE_CONTEXTS={ishara:'The existing sign/signal word identifies the supported junction sign.',mulahaza:'The existing observation word identifies the witness account.',muwafaqa:'The existing approval word concerns keeping the corrected account beside the original.',dalil:'The existing evidence word concerns dated records and actual visit marks; it is not replaced with a guidebook definition.'};
