// Syntactic source fixtures. They are never evidence of earned pages or a played game.
import assert from 'node:assert/strict';
import {palaceScholarRegistrationCompleteFixture} from './palaceScholarRegistration-fixtures.mjs';
import {cloudContinuityEncode} from '../src/services/cloudContinuityPolicy.js';
import fixed from '../src/services/cloudContinuitySlices.json' with {type:'json'};

export function rawBackup(data,timestamp=1700000000000){return JSON.stringify({format:'gogo-arabic-save',mode:'normal',version:1,timestamp,data:cloudContinuityEncode(data)});}
export async function completeEndingFixture(k,profile='reader'){
  const source=await palaceScholarRegistrationCompleteFixture(profile);assert.equal(source.sourceFixtureOnly,true);assert.equal(source.actualGenuineParent,false);
  const data=Object.fromEntries(Object.entries(structuredClone(source.root)).filter(([key])=>fixed.allowed.includes(key)));
  data.oasisJourney={...k.freshOasisJourney(),...data.oasisJourney,palaceEnding:k.freshPalaceEnding()};
  // The retained older fixture explicitly lacks the six original master histories.
  // Supply labelled syntactic histories here; this creates no real earned evidence.
  const masters=['oasisMaster','libraryMaster','marketMaster','farmlandMaster','campMaster','mountainMaster','coastalMaster','palaceMaster'];
  for(const id of masters){const spec=k.NATIVE_TRIALS[id];assert(spec);data.opening.facts[spec.fact]=true;for(const fact of spec.requires||[])data.opening.facts[fact]=true;
    const old=data.opening.trialHistory.findLast(t=>t.district===id);
    if(!old)data.opening.trialHistory.push({id:'source-fixture-'+id,district:id,status:'passed',missed:[],completedAt:1600000000000});
    else if(!old.id)old.id='source-fixture-'+id;
  }
  const leaf=data.oasisJourney.palaceEnding;let serial=0;
  const event=value=>{const e={...value,token:'01234567-89ab-4cde-8abc-'+String(++serial).padStart(12,'0'),at:1700000000000+serial};assert.equal(k.applyPalaceEndingEvent(leaf,e,{demo:false}),true,JSON.stringify(value));};
  event({type:'start'});
  while(leaf.phase!=='complete'){
    const conversation=k.palaceEndingConversation(leaf);
    if(conversation){const turn=conversation.turns[leaf.turn],context={map:conversation.map,person:conversation.person,id:conversation.id,turn:leaf.turn,revision:leaf.revision};
      event({type:'hear',...context});for(const line of turn.choices)event({type:'model',line,...context});
      if(turn.repeat)event({type:'replay',line:turn.repeat,...context});event({type:'answer',selected:turn.answer,mode:'selected',...context});
    }else if(leaf.phase==='assemble'){
      event({type:'assembly-model',line:'peAssembly'});event({type:'assembly-model',line:'peErase'});
      event({type:'assemble',selected:'peAssembly',keepOriginal:true,pages:[...k.PALACE_ENDING_PAGES]});
    }else event({type:leaf.phase});
  }
  data.oasisJourney.campaign.ending=k.palaceEndingContract(leaf);k.validateOasisJourney(data.oasisJourney);
  return{data,sourceFixtureOnly:true,actualGenuineParent:false,actualEndingPlayed:false,actualPlayerLearning:false};
}
