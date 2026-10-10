import {WORDS as FIRST_WORDS} from '../../../experiments/five/shared/data.js';
import {NATIVE_WORDS as WORDS} from '../oasis/roadCurriculum.js';
import {GROVE_NUMBERS} from '../oasis/groveCurriculum.js';
// Answers are compared only with words taught in the question's modality.
export function taughtOpeningDistractors(opening,id,modality){
 if(!WORDS[id]||!['read','listen'].includes(modality))return [];
 const pool=WORDS[id].quantity?GROVE_NUMBERS:FIRST_WORDS[id]?Object.keys(FIRST_WORDS):Object.keys(WORDS).filter(other=>!WORDS[other].quantity);
 const label=other=>String(WORDS[other][modality==='listen'?'en':'ar']).normalize('NFKC').trim().toLowerCase(),seen=new Set([label(id)]);
 return pool.filter(other=>{
  if(other===id||WORDS[other].icon===WORDS[id].icon||!opening.words?.[other]?.taughtAt||!opening.words[other].modalities?.[modality]?.taughtAt||seen.has(label(other)))return false;
  seen.add(label(other));return true;
 });
}
