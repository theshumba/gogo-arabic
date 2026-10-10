import {PALACE_GALLERY_WORDS} from './palaceGalleryWords.js';
import {PALACE_GALLERY_STUDIES} from './palaceGalleryCurriculum.js';
const contexts={
 "Diacritics": "The written marks guide the reading of a fully-vowelled fictional specimen. They are read with the whole wording, rather than as a substitute for meaning.",
 "Vowel": "The heard vowel belongs to the word in its complete specimen. Compare the attested book forms in their different contexts.",
 "Damma": "The damma represents the short u sound. The first book form ends with the attested nominative nunation form, rather than a bare isolated u mark.",
 "Fatha": "The fatha represents the short a sound. Book and line both have attested accusative forms in the narrative comparisons.",
 "Kasra": "The kasra represents the i sound. Hear the attested book form after from in the source specimen.",
 "Tanwin": "Nunation is represented in the attested indefinite book and line forms. These are forms of canonical earlier words, not new word allocations.",
 "Shadda": "The shadda is a distinct written mark. This contextual diagram refers to the mark, rather than introducing a new passage comparison gate.",
 "Inflection": "Word ending inflection is represented by the three explicitly attested book forms. Compare each form in its complete fictional sentence.",
 "Accusative": "The selected dictionary sense is accusative case. The exact book and line forms used in the reading action are separately attested as accusative.",
 "Genitive": "The selected sense is genitive case. The exact indefinite book form in the source example is separately attested as genitive.",
 "Singular": "Singular refers to a form for one item. The fictional specimen introduces one book, rather than an unspecified stack.",
 "Plural": "Plural is a form denoting multiples. This optional comparison diagram is distinct from the actual singular book in the first specimen.",
 "Pronunciation": "Pronunciation is the way a word is uttered. Hear the complete model in its passage before comparing its form and meaning.",
 "Comparison": "A comparison checks a full original specimen against its candidate wording, noun form and meaning on the supported desk.",
 "Difference": "The amended narrative changes the object between book and line. Keeping the same accusative ending does not make their meanings identical.",
 "Matching": "Matching connects the actual complete specimen to its correct noun form and meaning. All passage and form models must finish before the comparison is recorded.",
 "Analysis": "Analysis examines the parts of the complete account together. The ending alone does not prove what the reader read.",
 "Clarity": "Clarity concerns a clearly understood account. The correction remains separate from the retained earlier wording.",
 "Passage": "A passage is a short portion of text. All three two-sentence specimens here are original fiction, not historical or scripture quotations.",
 "Grammar": "Grammar concerns the structure of language. These support examples use attested word forms; the whole specimen must be compared with its wording and meaning.",
 "Wording": "Wording is the exact formulation of the specimen. The original book/line wording stays visible after the later correction.",
 "Accuracy": "Accuracy is represented by three checked originals and one checked amendment, without silently replacing the earlier record.",
 "Inference": "An inference must follow the retained comparison evidence. No guess establishes the object of the reading action."
};
export const PALACE_GALLERY_TEACHING=Object.fromEntries(Object.keys(PALACE_GALLERY_WORDS).map(id=>[id,{map:Object.keys(PALACE_GALLERY_STUDIES).find(map=>PALACE_GALLERY_STUDIES[map].words.includes(id)),icon:'palaceGallery-word-'+id.slice('palaceGallery'.length),context:contexts[id.slice('palaceGallery'.length)],contextSupportOnly:true,review:'pending-qualified-review'}]));
export const PALACE_GALLERY_WORD_ART=Object.fromEntries(Object.values(PALACE_GALLERY_TEACHING).map(row=>[row.icon,{w:32,h:24,original:'scripts/palaceGalleryStudy.py'}]));
export function palaceGalleryTeachingDefinition(id,word=PALACE_GALLERY_WORDS[id]){
 const canonical=PALACE_GALLERY_WORDS[id],row=PALACE_GALLERY_TEACHING[id];if(!canonical||!row||!word||!Object.keys(canonical).every(key=>word[key]===canonical[key]))return null;
 return {...word,icon:row.icon,teachingContext:row.context};
}
const exactKeys=(v,keys)=>v&&typeof v==='object'&&!Array.isArray(v)&&Object.keys(v).sort().join('|')===[...keys].sort().join('|');
export function validatePalaceGalleryTeaching(teaching=PALACE_GALLERY_TEACHING,assets=PALACE_GALLERY_WORD_ART){
 const ids=Object.keys(PALACE_GALLERY_WORDS);if(!exactKeys(teaching,ids)||!exactKeys(assets,ids.map(id=>PALACE_GALLERY_TEACHING[id].icon)))return false;
 return ids.every(id=>{const row=teaching[id],canonical=PALACE_GALLERY_TEACHING[id],asset=assets[canonical.icon];return exactKeys(row,['map','icon','context','contextSupportOnly','review'])&&Object.keys(canonical).every(key=>row[key]===canonical[key])&&exactKeys(asset,['w','h','original'])&&asset.w===32&&asset.h===24&&asset.original==='scripts/palaceGalleryStudy.py';});
}
