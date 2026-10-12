import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import {boatyardAuthoredTurnSequence,assertBoatyardAuthoredTurns} from './boatyardAuthoredTurns.mjs';

const file=process.env.GOGO_AUTHORED_TURN_CANDIDATE||'scripts/coastalBoatyardNormalJourney.mjs';
const source=await fs.readFile(file,'utf8');
const before="assert.equal((await h.leaf()).phase,'reported');",after='assert.equal(work.length,7);';
assert.equal(source.split(before).length-1,1);assert.equal(source.split(after).length-1,1);
const start=source.indexOf(before)+before.length,end=source.indexOf(after,start);
const check=new Function('assert','turns','variant','assertBoatyardAuthoredTurns',source.slice(start,end));
const records=variant=>boatyardAuthoredTurnSequence(variant).map(turn=>({...turn,mode:'selected',actualEndedModels:true,assisted:true,speakingAssessed:false}));

for(const variant of ['two-piece','three-piece']){
 test('Actual story assertion accepts every authored '+variant+' reply',()=>check(assert,records(variant),variant,assertBoatyardAuthoredTurns));
 test('Actual story assertion rejects an invented 26-turn '+variant+' record',()=>{
  const turns=records(variant);turns.push({...turns[0]},{...turns[1]});
  assert.throws(()=>check(assert,turns,variant,assertBoatyardAuthoredTurns));
 });
}
test('Authored guard rejects omissions, duplicate replies, reordering and a wrong answer',()=>{
 const expected=records('two-piece');
 for(const mutate of [a=>a.pop(),a=>a[3]={...a[2]},a=>a.reverse(),a=>a[10].model='cbOnePiece']){
  const turns=structuredClone(expected);mutate(turns);assert.throws(()=>assertBoatyardAuthoredTurns(turns,'two-piece'));
 }
});
test('Different cloth answers retain their variant identity',()=>{
 assert.throws(()=>assertBoatyardAuthoredTurns(records('two-piece'),'three-piece'));
 assert.throws(()=>boatyardAuthoredTurnSequence('unregistered'));
});
test('Incomplete models and unsupported interaction records cannot pass',()=>{
 for(const [key,value] of [['actualEndedModels',false],['mode','seeded'],['assisted',false],['speakingAssessed',true]]){
  const turns=records('two-piece');turns[0][key]=value;assert.throws(()=>assertBoatyardAuthoredTurns(turns,'two-piece'));
 }
});
