import {COASTAL_ISLETS_WORDS} from './coastalIsletsWords.js';
import {COASTAL_ISLETS_STUDIES} from './coastalIsletsCurriculum.js';
const contexts={
  "maalam": "The raised landmark has a distinguishing stone notch or net crossbar that must be observed, not guessed.",
  "barrLand": "The dry land footpath stays above the water beside the moored ferry.",
  "bidaya": "The first route mark begins at the ferry stop before the shelter visit.",
  "hadba": "The low hill rises beside the dry islet path.",
  "nihaya": "The final route mark confirms the actual return at the ferry stop.",
  "dawaran": "The mounted direction arrow rotates while its fixed support stays in place.",
  "inikas": "The water reflects the stationary landmark without adding another physical landmark.",
  "uluw": "The raised stone is higher than the low dry path beside it.",
  "khalij": "A curved shore encloses a bay beside the ferry stop.",
  "maslak": "A continuous dry path connects the ferry stop and shelter junction.",
  "tajwif": "The visible cavity in the stone distinguishes the watch shelter landmark.",
  "dihliz": "The cabin corridor joins its doorway to the supported route account.",
  "uqda": "A tied knot joins the net to its supported crossbar.",
  "diffa": "The shore separates the dry walking path from the water.",
  "hasaa": "One pebble lies beside the supported stone landmark.",
  "amud": "Two upright poles support the fisher’s net crossbar.",
  "dhakira": "The retained instruction remains beside the observed feature in the memory account.",
  "madiq": "A narrow strait separates two shore outlines on the supported route map.",
  "masabb": "The river mouth widens where the mapped stream reaches the bay.",
  "nutu": "A stone protrusion projects outward, unlike the inward cavity.",
  "muhadhat": "The drawn feature aligns with the observed stone or crossbar.",
  "inhidar": "A sloping path descends from the hill towards the shore.",
  "talimat": "The supported instruction names the outward direction and the landmark clue."
};
const mapOf=id=>Object.keys(COASTAL_ISLETS_STUDIES).find(map=>COASTAL_ISLETS_STUDIES[map].words.includes(id));
export const COASTAL_ISLETS_TEACHING=Object.fromEntries(Object.entries(contexts).map(([id,context])=>[id,{map:mapOf(id),context,icon:'coastalIslets-word-'+id,illustration:'scripts/coastalIsletsWordArt.py',review:'pending-qualified-review',contextSupportOnly:true}]));
export const COASTAL_ISLETS_WORD_ART=Object.fromEntries(Object.keys(contexts).map(id=>['coastalIslets-word-'+id,{w:32,h:24,original:'scripts/coastalIsletsWordArt.py'}]));
const keys=(value,expected)=>value&&typeof value==='object'&&!Array.isArray(value)&&Object.keys(value).sort().join('|')===[...expected].sort().join('|');
export function validateCoastalIsletsTeaching(teaching=COASTAL_ISLETS_TEACHING,assets=COASTAL_ISLETS_WORD_ART){
 const ids=Object.keys(COASTAL_ISLETS_WORDS);if(!keys(teaching,ids)||!keys(assets,ids.map(id=>'coastalIslets-word-'+id)))return false;
 return ids.every(id=>{const row=teaching[id],asset=assets['coastalIslets-word-'+id];return keys(row,['map','context','icon','illustration','review','contextSupportOnly'])&&row.map===mapOf(id)&&row.context===contexts[id]&&row.icon==='coastalIslets-word-'+id&&row.illustration==='scripts/coastalIsletsWordArt.py'&&row.review==='pending-qualified-review'&&row.contextSupportOnly===true&&keys(asset,['w','h','original'])&&asset.w===32&&asset.h===24&&asset.original===row.illustration;});
}
export function coastalIsletsTeachingDefinition(id,word=COASTAL_ISLETS_WORDS[id]){if(!Object.hasOwn(COASTAL_ISLETS_WORDS,id)||!word||!validateCoastalIsletsTeaching()||!Object.entries(COASTAL_ISLETS_WORDS[id]).every(([key,value])=>word[key]===value))return null;const context=COASTAL_ISLETS_TEACHING[id];return {...word,icon:context.icon,teachingContext:context.context};}

// Familiar definitions retain their existing forms, glosses and IDs. Only these new contexts are authored.
export const COASTAL_ISLETS_REUSE_CONTEXTS={ittijah:'The canonical direction word names the outward or return direction.',sijill:'The canonical record word describes the observation account.',tasheeh:'The canonical correction word contrasts the retained instruction with a corrected report.'};
