import {NATIVE_WORDS} from './roadCurriculum.js';
export const GARDEN_OF_HARMONY_WORD_IDS=["nabta", "maa", "khubz", "dayf", "zill", "ghilaf", "nuskha", "qissa", "salla", "badhra", "turab", "hadiqa", "hikaya", "masar", "tabaq", "hissa", "sijill", "miad", "jadwal", "waraqa"];
export const GARDEN_OF_HARMONY_WORDS=Object.fromEntries(GARDEN_OF_HARMONY_WORD_IDS.map(id=>{if(!NATIVE_WORDS[id])throw Error('Unknown canonical garden reuse '+id);return[id,NATIVE_WORDS[id]];}));
// Zero new definitions and zero campaign/mastery/FSRS allocation.
