import {describe,it,expect} from 'vitest';
import {taughtOpeningDistractors} from './questionChoices.js';
import {NATIVE_WORDS as WORDS} from '../oasis/roadCurriculum.js';
const record={taughtAt:1700000000000,modalities:{listen:{taughtAt:1700000000000},read:{taughtAt:1700000000000}}};
describe('Taught questions have distinct visible answers',()=>{
 it('does not offer state and requirement under the same listening label',()=>{
  expect(WORDS.hala.en).toBe('condition');expect(WORDS.shart.en).toBe('condition');
  const o={words:{shart:record,hala:record,maa:record}};
  expect(taughtOpeningDistractors(o,'shart','listen')).not.toContain('hala');
  expect(taughtOpeningDistractors(o,'shart','listen')).toContain('maa');
  expect(taughtOpeningDistractors(o,'shart','read')).toContain('hala');
 });
 it('keeps every full-campaign candidate list unique in the displayed modality',()=>{
  const o={words:Object.fromEntries(Object.keys(WORDS).map(id=>[id,record]))};
  for(const modality of ['listen','read'])for(const id of Object.keys(WORDS)){
   const keys=[id,...taughtOpeningDistractors(o,id,modality)].map(k=>WORDS[k][modality==='listen'?'en':'ar'].normalize('NFKC').trim().toLowerCase());
   expect(new Set(keys).size,modality+':'+id).toBe(keys.length);
  }
 });
});
