import {PALACE_CHANCERY_WORDS} from './palaceChanceryWords.js';
import {PALACE_CHANCERY_STUDIES} from './palaceChanceryCurriculum.js';
const contexts={
 "Draft": "The original garden draft stays on its desk beside the changed-time body. Draft is an early written version, not a completed despatch.",
 "Envelope": "The envelope contains the collated letter. Its destination must agree with the full address.",
 "Body": "The body is the full invitation text between the greeting and the closing. The second body changes only its time.",
 "Text": "The text is the complete written language of this fictional letter, rather than its envelope or attachments.",
 "Invitation": "The library letter invites its recipient to morning reading. Receipt does not mean the reading has taken place.",
 "Despatch": "Despatch occurs at the mail desk after collation. It is separate from the recipient notification.",
 "Notification": "The notification confirms actual receipt of this letter and its exact attachment count.",
 "Mail": "Mail is the service for sending the two addressed letters, represented by the supported despatch desk.",
 "Greeting": "The modelled greeting begins the letter before the invitation body. It is not the closing.",
 "Scrutiny": "Scrutiny checks the complete address, body and actual attachment count before despatch.",
 "Sentence": "A sentence is a complete unit within the body. This diagram marks a whole line, without pretending to show Arabic script.",
 "Expression": "The polite expression is a familiar group of words within the authored greeting.",
 "Punctuation": "Punctuation marks divide the modelled written parts; a sentence ends with a full stop.",
 "Abbreviation": "An abbreviation is a shortened written form. The actual addresses here remain complete and unshortened.",
 "Editing": "Editing changes the garden invitation’s time while preserving its original draft and fixed recipient.",
 "Postscript": "A postscript follows the main letter text. This contextual example adds no new work gate or attachment.",
 "Stamp": "The postage stamp belongs on the envelope. The source work has no payment or invented postal charge.",
 "Formula": "A formula is a familiar set wording, such as the complete modelled closing used in both letters.",
 "Comment": "A comment is an explanatory note beside the draft, separate from the letter body itself.",
 "Correspondence": "Correspondence is an exchange of written letters. Despatch and acknowledgement remain distinct actions.",
 "Bracket": "A bracket encloses a side note within text. It does not change the formal recipient.",
 "Pronoun": "The familiar you forms refer to the library keeper and the garden officer in their respective modelled bodies.",
 "Style": "Writing style concerns how the complete respectful invitation is expressed, not its destination.",
 "Conciseness": "Conciseness expresses the invitation briefly while keeping its purpose and time clear."
};
export const PALACE_CHANCERY_TEACHING=Object.fromEntries(Object.keys(PALACE_CHANCERY_WORDS).map(id=>[id,{map:Object.keys(PALACE_CHANCERY_STUDIES).find(map=>PALACE_CHANCERY_STUDIES[map].words.includes(id)),icon:'palaceChancery-word-'+id.slice('palaceChancery'.length),context:contexts[id.slice('palaceChancery'.length)],contextSupportOnly:true,review:'pending-qualified-review'}]));
export const PALACE_CHANCERY_WORD_ART=Object.fromEntries(Object.values(PALACE_CHANCERY_TEACHING).map(row=>[row.icon,{w:32,h:24,original:'scripts/palaceChanceryStudy.py'}]));
export function palaceChanceryTeachingDefinition(id,word=PALACE_CHANCERY_WORDS[id]){
 const canonical=PALACE_CHANCERY_WORDS[id],row=PALACE_CHANCERY_TEACHING[id];if(!canonical||!row||!word||!Object.keys(canonical).every(key=>word[key]===canonical[key]))return null;
 return {...word,icon:row.icon,teachingContext:row.context};
}
const exactKeys=(v,keys)=>v&&typeof v==='object'&&!Array.isArray(v)&&Object.keys(v).sort().join('|')===[...keys].sort().join('|');
export function validatePalaceChanceryTeaching(teaching=PALACE_CHANCERY_TEACHING,assets=PALACE_CHANCERY_WORD_ART){
 const ids=Object.keys(PALACE_CHANCERY_WORDS);if(!exactKeys(teaching,ids)||!exactKeys(assets,ids.map(id=>PALACE_CHANCERY_TEACHING[id].icon)))return false;
 return ids.every(id=>{const row=teaching[id],canonical=PALACE_CHANCERY_TEACHING[id],asset=assets[canonical.icon];return exactKeys(row,['map','icon','context','contextSupportOnly','review'])&&Object.keys(canonical).every(key=>row[key]===canonical[key])&&exactKeys(asset,['w','h','original'])&&asset.w===32&&asset.h===24&&asset.original==='scripts/palaceChanceryStudy.py';});
}
