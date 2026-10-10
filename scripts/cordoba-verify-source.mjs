import {readFileSync,writeFileSync,mkdirSync} from 'node:fs';
import {createHash} from 'node:crypto';
import assert from 'node:assert/strict';
import {CORDOBA_WORDS,CORDOBA_LEXICON_SHA256} from '../src/data/oasis/cordobaCurriculum.js';
import {NATIVE_WORDS} from '../src/data/oasis/roadCurriculum.js';
const path='asset-library/data/arabic/kaikki-wiktionary/kaikki.org-dictionary-Arabic.jsonl',bytes=readFileSync(path),sha=v=>createHash('sha256').update(v).digest('hex');assert.equal(sha(bytes),CORDOBA_LEXICON_SHA256);const lines=bytes.toString().split('\n'),words={};
for(const[id,w]of Object.entries(CORDOBA_WORDS)){assert(!NATIVE_WORDS[id],'Reuse an existing canonical word ID');assert(!Object.values(NATIVE_WORDS).some(x=>x.ar===w.ar),'Reuse an existing canonical Arabic form');const n=Number(w.source.split(':').at(-1)),row=JSON.parse(lines[n-1]);assert.equal(row.word,w.lemma);assert.equal(row.pos,'noun');assert(row.forms.some(f=>f.form===w.ar&&f.tags.includes('indefinite')&&f.tags.includes('nominative')));assert(row.senses.some(s=>s.glosses?.includes(w.sense)));words[id]={ar:w.ar,lemma:w.lemma,line:n,lineSHA256:sha(lines[n-1]),sense:w.sense,formsVerified:true,attribution:w.attribution,nativeReview:'pending'};}
const out='.local/complete-game-evidence/cordoba';mkdirSync(out,{recursive:true});writeFileSync(out+'/lexical.json',JSON.stringify({sourceOnly:true,source:path,sha256:sha(bytes),words,productionWrites:0,campaignWordsAdded:0},null,2));console.log(JSON.stringify({exactLocalWords:Object.keys(words).length,campaignWordsAdded:0}));
