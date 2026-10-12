import assert from 'node:assert/strict';
import {freshCoastalBoatyard,COASTAL_BOATYARD_PHASES,coastalBoatyardConversation} from '../src/data/oasis/coastalBoatyard.js';
import {COASTAL_BOATYARD_VARIANTS} from '../src/data/oasis/coastalBoatyardWork.js';

export function boatyardAuthoredTurnSequence(variant){
 assert(COASTAL_BOATYARD_VARIANTS.includes(variant),'Use an authored sail variant');
 return COASTAL_BOATYARD_PHASES.flatMap(phase=>{
  const conversation=coastalBoatyardConversation({...freshCoastalBoatyard(),variant,phase});
  return conversation?conversation.turns.map((turn,index)=>({conversation:conversation.id,turn:index,model:turn.answer})):[];
 });
}

export function assertBoatyardAuthoredTurns(turns,variant){
 assert(Array.isArray(turns),'Retain every actual completed conversation turn');
 assert.deepEqual(turns.map(({conversation,turn,model})=>({conversation,turn,model})),boatyardAuthoredTurnSequence(variant),'Actual replies must match every authored turn in order');
 for(const turn of turns){
  assert.equal(turn.actualEndedModels,true);
  assert(['selected','written'].includes(turn.mode));
  assert.equal(turn.assisted,true);
  assert.equal(turn.speakingAssessed,false);
 }
}
