import {describe,it,expect} from 'vitest';
import {modelledReplyChoices} from '../opening/modelledReplyChoices.js';
import {bedouinDepartureConversation} from '../oasis/bedouinDeparture.js';
describe('Conversation reply positions',()=>{
 for(const order of ['blue','green'])for(const landmark of ['hill','valley'])it(order+' '+landmark+' cannot finish the plan by tapping one position',()=>{
  const s={order,lastLandmark:landmark,variant:order+'-'+landmark,revision:1,phase:'plan-talk'},c=bedouinDepartureConversation(s),indices=[];
  for(const [turn,t]of c.turns.entries()){
   const original=[...t.choices],shown=modelledReplyChoices(t.choices,c.id,{...s,turn});
   expect([...shown].sort()).toEqual([...original].sort());expect(t.choices).toEqual(original);indices.push(shown.indexOf(t.answer));
   expect(modelledReplyChoices(t.choices,c.id,JSON.parse(JSON.stringify({...s,turn,heard:true,models:t.choices})))).toEqual(shown);
  }
  expect(new Set(indices).size).toBe(2);expect(indices.every(i=>i===0)).toBe(false);expect(indices.every(i=>i===1)).toBe(false);
 });
 it('uses no answer key, preserves all options and safely renders a single option',()=>{expect(modelledReplyChoices(['a','b','c'],'request',{turn:1})).toHaveLength(3);expect(modelledReplyChoices(['a'],'request')).toEqual(['a']);});
});
