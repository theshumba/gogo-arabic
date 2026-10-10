import{PALACE_SCHOLAR_WORD_ALLOCATION,PALACE_SCHOLAR_NEW_WORDS}from'./palaceScholarCurriculum.js';
export const palaceScholarStudyTarget=id=>PALACE_SCHOLAR_WORD_ALLOCATION[id]?.studyPlaces[0]||null;
export function palaceScholarRegisteredWord(id,registered){const w=registered?.[id],canonical=PALACE_SCHOLAR_NEW_WORDS[id];return w&&(!canonical||Object.keys(canonical).every(k=>w[k]===canonical[k]))?w:null;}
