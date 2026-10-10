import {SAMARKAND_WORDS} from './samarkandCurriculum.js';
export const SAMARKAND_CONTEXTS={fardiya:{context:'A tentative model explanation stays beside two clear results and one obscured result.',wordImage:'samarkand-word-fardiya'},istintaj:{context:'A conclusion must preserve the incomplete evidence and avoid claiming certainty.',wordImage:'samarkand-word-istintaj'}};
export function samarkandTeachingDefinition(id,row){const expected=SAMARKAND_WORDS[id],context=SAMARKAND_CONTEXTS[id];if(!expected||!context||row&&row.ar!==expected.ar)return null;return {...expected,teachingContext:context.context,wordImage:context.wordImage};}

export const SAMARKAND_WORD_ART=Object.fromEntries(Object.values(SAMARKAND_CONTEXTS).map(c=>[c.wordImage,{w:32,h:24,original:'scripts/samarkand-native-study.py',review:'private-original-pending-owner-review'}]));
