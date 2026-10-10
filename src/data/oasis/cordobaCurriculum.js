const source='asset-library/data/arabic/kaikki-wiktionary/kaikki.org-dictionary-Arabic.jsonl';
const word=(ar,tr,en,lemma,line,sense)=>({ar,tr,en,lemma,source:`${source}:${line}`,sense,icon:'journal',review:'pending-native-review',attribution:'Wiktionary contributors via Kaikki, CC BY-SA 4.0 and GFDL; original English teaching gloss'});
export const CORDOBA_WORDS={
 sadaa:word('سَدَاةٌ','sadāh','warp','سداة',4759,'warp (of a fabric)'),
 nasij:word('نَسِيجٌ','nasīj','textile','نسيج',62216,'textile, fabric, material'),
 mighzal:word('مِغْزَلٌ','miḡzal','spindle','مغزل',62201,'spindle'),
 makkuk:word('مَكُّوكٌ','makkūk','weaver’s shuttle','مكوك',63836,'weaver’s shuttle'),
};
export const CORDOBA_TALK_WORDS={request:['qumash','num_3','tawdih'],spin:['mighzal','khayt','qutn'],plan:['sadaa','makkuk','nawl'],dyecheck:['sibgh','maa','nasij'],correction:['jaaf','tawdih','mawid']};
// Optional destination definitions never enlarge any main campaign trial or scholar bank.
export const CORDOBA_LEXICON_SHA256='21109d073ba3c433d47f5621b8547268d1814f930c97c1d5da52d479a4dab549';
