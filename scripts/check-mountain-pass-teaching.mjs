// Validate contextual teaching bindings without registering words or writing learning evidence.
import fs from 'node:fs';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {MOUNTAIN_PASS_WORDS as words,MOUNTAIN_PASS_STUDIES as studies} from '../src/data/oasis/mountainPassCurriculum.js';
import {MOUNTAIN_PASS_TEACHING as teaching,MOUNTAIN_PASS_WORD_ART as art,mountainPassTeachingDefinition as define} from '../src/data/oasis/mountainPassTeaching.js';
const draftPath='docs/complete-game/mountain-pass-content-draft.json',draft=JSON.parse(fs.readFileSync(draftPath));
const original=structuredClone(words),bindings=[];
assert.equal(Object.keys(words).length,39);
assert.deepEqual(Object.keys(teaching).sort(),Object.keys(words).sort());
assert.equal(Object.keys(art).length,39);
for(const[id,word]of Object.entries(words)){
 const context=teaching[id],definition=define(id,word);
 assert(studies[context.map].words.includes(id));assert.equal(definition.icon,context.icon);
 assert.deepEqual(art[definition.icon],{w:32,h:24,original:'scripts/build-mountain-pass-word-art.py'});
 assert.equal(context.review,'pending-qualified-review');assert(context.contextSupportOnly);
 assert.equal(definition.teachingContext,context.context);assert.equal(typeof context.context,'string');assert(context.context.length>20);
 for(const key of ['ar','tr','en','review'])assert.equal(definition[key],draft.words[id][key],id+':'+key);
 for(const key of ['ar','tr','en','source','review','teachingFormAdaptation'])assert.equal(definition[key],word[key],id+':'+key);
 assert.equal(definition.source,draftPath+':words.'+id);
 bindings.push({id,map:context.map,icon:definition.icon,exactSourceDefinition:true});
}
assert.deepEqual(words,original);assert.equal(define('missing',words.tansiq),null);assert.equal(define('tansiq',null),null);
assert.equal(define('toString',words.tansiq),null);assert.equal(define('__proto__',words.tansiq),null);
assert.equal(new Set(bindings.map(v=>v.icon)).size,39);
const paths=['scripts/check-mountain-pass-teaching.mjs','src/data/oasis/mountainPassCurriculum.js','src/data/oasis/mountainPassTeaching.js',draftPath];
const result={bindings,sourceHashes:Object.fromEntries(paths.map(p=>[p,createHash('sha256').update(fs.readFileSync(p)).digest('hex')])),sourceDefinitionsUnchanged:true,learningEvidenceWritten:false,playerRegistered:false,qualifiedReview:'pending',releaseReady:false};
fs.writeFileSync('.local/complete-game-evidence/mountain-pass-teaching-definition-check.json',JSON.stringify(result,null,2)+'\n');
console.log(JSON.stringify({validatedContextualDefinitions:bindings.length,sourceDefinitionsUnchanged:true,learningEvidenceWritten:false,playerRegistered:false}));
