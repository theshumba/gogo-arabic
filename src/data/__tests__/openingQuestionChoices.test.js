import {describe,it,expect} from 'vitest';
import {taughtOpeningDistractors} from '../opening/questionChoices.js';
const taught=(modality='listen')=>({taughtAt:1000,primary:modality,modalities:{[modality]:{taughtAt:1000}}});
describe('Taught-only question choices',()=>{
 it('offers no unknown distractor for the first taught word',()=>expect(taughtOpeningDistractors({words:{khubz:taught()}},'khubz','listen')).toEqual([]));
 it('uses taught listening words, excluding unheard, absent and reading-only candidates',()=>{const words={basal:taught(),jazar:taught(),tamatim:{heardAt:1000},batatis:taught('read')};expect(taughtOpeningDistractors({words},'basal','listen')).toEqual(['jazar']);});
 it('requires the practiced reading record rather than treating a profile as evidence',()=>{const words={basal:taught('read'),jazar:taught(),tamatim:taught('read')};expect(taughtOpeningDistractors({profile:'reader',words},'basal','read')).toEqual(['tamatim']);});
 it('keeps first-hour and number comparisons in their established groups',()=>{const words={khubz:taught(),maa:taught(),basal:taught(),num_2:taught(),num_4:taught()};expect(taughtOpeningDistractors({words},'khubz','listen')).toEqual(['maa']);expect(taughtOpeningDistractors({words},'num_2','listen')).toEqual(['num_4']);});
 it('accepts either explicitly taught modality and never duplicates a target or shared illustration',()=>{const record=taught();record.modalities.read={taughtAt:2000};const words={basal:record,jazar:record};expect(taughtOpeningDistractors({words},'basal','read')).toEqual(['jazar']);expect(taughtOpeningDistractors({words},'basal','other')).toEqual([]);expect(taughtOpeningDistractors({words},'missing','read')).toEqual([]);});
});
