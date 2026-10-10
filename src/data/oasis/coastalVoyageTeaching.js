import {COASTAL_VOYAGE_WORDS} from './coastalVoyageWords.js';
import {COASTAL_VOYAGE_STUDIES} from './coastalVoyageCurriculum.js';
const contexts={
  "usbu": "A seven-day row supports the fictional arrangement without creating real elapsed waiting.",
  "shahr": "One numbered fictional month contains the earlier and current day; no historical date is claimed.",
  "safar": "The actually traversed land journey stays distinct from future boarding.",
  "iqrar": "The council confirms the observed stop account after both real stamps.",
  "rukub": "The cabin boarding arrangement stays future while the visible boat remains moored.",
  "tasdiq": "A fixed stop stamp confirms passage only at its actual supported station.",
  "qudum": "The palace-road arrival marker changes only after physical arrival.",
  "murur": "The carried strip records passage through the two actually visited stops.",
  "rukhsa": "The fictional office permit supports its in-world stop without representing legal permission.",
  "rakib": "A passenger position belongs to future boarding, never a fabricated played sea journey.",
  "mada": "A bounded duration bar separates the completed account from the next planned period.",
  "tadarruj": "The first stamped stop precedes the second along the observed route.",
  "ibta": "A small incidental change in the next arrangement does not rewrite the observed stop order.",
  "muhla": "An extra period remains part of a named future arrangement, without forcing the player to wait.",
  "marsa": "The moored boat has a fixed anchorage beside the land departure route.",
  "mutataliya": "A progression of two observed stamps leads to actual land-road arrival.",
  "ghuduw": "The morning land-journey account uses an authored fictional time rather than the system clock.",
  "maal": "The completed outcome is actual palace-road arrival after both checked stops.",
  "rais": "The faceless captain explains the observed past account and next unplayed embarkation.",
  "mallah": "The sailor\u2019s station belongs to the moored vessel, without claiming an animated sea trip.",
  "qil": "The sail stays furled on the native moored boat.",
  "anjar": "A fixed anchor supports the boat remaining moored.",
  "majaz": "A clear native passage beside its supported rail joins the two physical stop approaches."
};
const mapOf=id=>Object.keys(COASTAL_VOYAGE_STUDIES).find(map=>COASTAL_VOYAGE_STUDIES[map].words.includes(id));
export const COASTAL_VOYAGE_TEACHING=Object.fromEntries(Object.entries(contexts).map(([id,context])=>[id,{map:mapOf(id),context,icon:'coastalVoyage-word-'+id,illustration:'scripts/coastalVoyageWordArt.py',review:'pending-qualified-review',contextSupportOnly:true}]));
export const COASTAL_VOYAGE_WORD_ART=Object.fromEntries(Object.keys(contexts).map(id=>['coastalVoyage-word-'+id,{w:32,h:24,original:'scripts/coastalVoyageWordArt.py'}]));
const keys=(value,expected)=>value&&typeof value==='object'&&!Array.isArray(value)&&Object.keys(value).sort().join('|')===[...expected].sort().join('|');
export function validateCoastalVoyageTeaching(teaching=COASTAL_VOYAGE_TEACHING,assets=COASTAL_VOYAGE_WORD_ART){
 const ids=Object.keys(COASTAL_VOYAGE_WORDS);if(!keys(teaching,ids)||!keys(assets,ids.map(id=>'coastalVoyage-word-'+id)))return false;
 return ids.every(id=>{const row=teaching[id],asset=assets['coastalVoyage-word-'+id];return keys(row,['map','context','icon','illustration','review','contextSupportOnly'])&&row.map===mapOf(id)&&row.context===contexts[id]&&row.icon==='coastalVoyage-word-'+id&&row.illustration==='scripts/coastalVoyageWordArt.py'&&row.review==='pending-qualified-review'&&row.contextSupportOnly===true&&keys(asset,['w','h','original'])&&asset.w===32&&asset.h===24&&asset.original===row.illustration;});
}
export function coastalVoyageTeachingDefinition(id,word=COASTAL_VOYAGE_WORDS[id]){if(!Object.hasOwn(COASTAL_VOYAGE_WORDS,id)||!word||!validateCoastalVoyageTeaching()||!Object.entries(COASTAL_VOYAGE_WORDS[id]).every(([key,value])=>word[key]===value))return null;const context=COASTAL_VOYAGE_TEACHING[id];return {...word,icon:context.icon,teachingContext:context.context};}

// Familiar IDs/forms retain their original canonical definitions.
export const COASTAL_VOYAGE_REUSE_CONTEXTS={khutta:'The retained earlier plan remains beside observed stops.',sijill:'The original account gains two actual ordered stop stamps.',haml:'One native itinerary strip is held during both visits.'};
