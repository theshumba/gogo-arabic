// Prepared actual public normal sequence. Every model waits for real media completion.
import fs from 'node:fs/promises';
import assert from 'node:assert/strict';
import {getOpeningMap,openingBlocked} from '../src/data/opening/placements.js';
import {palaceEndingConversation,palaceEndingLine,PALACE_ENDING_PAGES,validatePalaceEnding,palaceEndingContract} from '../src/data/oasis/palaceEnding.js';
import {palaceEndingPlayerCarry} from '../src/data/oasis/palaceEndingProjection.js';

export function assertPalaceEndingRegistrationEarlier(final,prior){
 for(const[key,value]of Object.entries(prior.oasisJourney))if(!['campaign','palaceEnding'].includes(key))assert.deepEqual(final.oasisJourney[key],value,key);
 for(const key of ['met','pages','arrivals'])assert.deepEqual(final.oasisJourney.campaign[key],prior.oasisJourney.campaign[key]);
 for(const key of ['words','letters','facts','trial','trialHistory','requests','exchanges'])assert.deepEqual(final.opening[key],prior.opening[key],key);
}
export async function palaceEndingRegistrationActualCarry(page,h,out){
 const work=structuredClone((await h.leaf()).work);assert.equal(work.held,true);const rows=[];
 for(const[direction,dx,dy]of [['up',0,-1],['left',-1,0],['right',1,0],['down',0,1]]){
  const root=await h.state(),o=await h.opening(),map=getOpeningMap(o.map,o.facts||{},root.oasisLife,root.villageLife,root.oasisJourney),people=new Set(map.people.map(person=>person.x+','+person.y));let pair;
  for(let radius=0;radius<=4&&!pair;radius++)for(let y=o.position.y-radius;y<=o.position.y+radius&&!pair;y++)for(let x=o.position.x-radius;x<=o.position.x+radius;x++){
   const end={x:x+dx,y:y+dy};if(openingBlocked(map,x,y)||openingBlocked(map,end.x,end.y)||people.has(x+','+y)||people.has(end.x+','+end.y)||map.interactions.some(target=>target.warp&&(Math.abs(target.x-x)+Math.abs(target.y-y)<=1||Math.abs(target.x-end.x)+Math.abs(target.y-end.y)<=1)))continue;
   pair={base:{x,y},end};break;
  }
  assert(pair,'A local clear pair for the actual manuscript '+direction+' carry');await h.moveTo(pair.base);await h.moveTo(pair.end);
  const actual=await h.opening();assert.equal(actual.position.dir,direction);assert.deepEqual((await h.leaf()).work,work);
  const expectedNativeCarry=palaceEndingPlayerCarry(work,direction);assert(expectedNativeCarry);const screenshot=out+'/actual-manuscript-carry-'+direction+'.png';await page.screenshot({path:screenshot});
  rows.push({direction,map:actual.map,actualPosition:actual.position,actualPublicPointerSteps:true,actualHeldManuscript:true,conservedManuscript:true,expectedNativeCarry,screenshot,ownerNativeVisualAcceptance:'pending'});
 }return rows;
}
export async function runPalaceEndingRegistrationJourney(page,h,{profile,out,exportRestore,reload}={}){
 const initial=structuredClone(await h.state()),turns=[],work=[],restores=[],wrong=new Set();let carry=[],writes=0;
 const at=async(id,person=false)=>{if(await h.dialog().isVisible())await h.close();await h.at('palaceEndingRoom',id,person);};
 await at('palaceEndingSakina',true);let before=await h.leaf();await h.click('Begin the final recounting');await h.changed(before);
 for(let guard=0;guard<24;guard++){
  const leaf=await h.leaf();if(leaf.phase==='complete')break;const talk=palaceEndingConversation(leaf);
  if(talk){
   await at(talk.person,true);const turn=talk.turns[leaf.turn];before=await h.leaf();await h.click('Hear Sakina');await h.changed(before);
   await h.click('Show the meaning and reply models');for(let n=1;n<=turn.choices.length;n++){before=await h.leaf();await h.click('Hear reply model '+n);await h.changed(before);}
   if(leaf.turn===0&&!wrong.has(talk.id)){before=await h.leaf();await h.dialog().locator('[data-palace-ending-reply="'+turn.choices.find(id=>id!==turn.answer)+'"]').click();await h.changed(before);assert.equal((await h.leaf()).attempts.at(-1).correct,false);wrong.add(talk.id);}
   before=await h.leaf();const written=profile!=='beginner'&&turn.familiarWrite;
   if(written){await h.dialog().getByLabel('Write the reply you have practised.').fill(palaceEndingLine(turn.answer).ar);await h.click('Use my written reply');writes++;}
   else await h.dialog().locator('[data-palace-ending-reply="'+turn.answer+'"]').click();
   await h.changed(before);turns.push({conversation:talk.id,turn:leaf.turn,actualEndedModels:true,actualPublicReply:true,mode:written?'written':'selected',assisted:true,speakingAssessed:false});continue;
  }
  if(leaf.phase==='assemble'){
   await at('palaceEnding-assembly-card');assert.equal(await h.dialog().getByLabel('Keep the original and correction',{exact:true}).count(),0);
   for(const n of [1,2]){before=await h.leaf();await h.click('Hear assembly model '+n);await h.changed(before);}
   const keep=h.dialog().getByLabel('Keep the original and correction',{exact:true});assert.equal(await keep.isChecked(),false);await keep.check();before=await h.leaf();
   await h.dialog().locator('[data-palace-ending-assembly="peAssembly"]').click();await h.changed(before);await h.close();
   const assembled=structuredClone(await h.state());assert.deepEqual(assembled.oasisJourney.palaceEnding.work.pagesObserved,PALACE_ENDING_PAGES);assert.equal(assembled.oasisJourney.palaceEnding.work.originalRetained,true);
   await fs.writeFile(out+'/actual-assembly-state.json',JSON.stringify(assembled,null,2)+'\n');
   await reload(page);await h.ready('palaceEndingRoom');assert.deepEqual((await h.state()).oasisJourney.palaceEnding,assembled.oasisJourney.palaceEnding);
   restores.push(await exportRestore('actual-assembly-public-backup.json'));work.push({id:'assembly',actualEightEarlierReferences:true,actualOriginalRetained:true,earnedPagesAdded:0,learningEvidence:false});continue;
  }
  if(leaf.phase==='take'){
   await at('palaceEnding-manuscript');before=await h.leaf();await h.click('Take the prepared manuscript');await h.changed(before);await h.close();
   assert.equal((await h.leaf()).work.held,true);carry=await palaceEndingRegistrationActualCarry(page,h,out);restores.push(await exportRestore('actual-held-manuscript-public-backup.json'));work.push({id:'take',actualSingleManuscript:true});continue;
  }
  assert.equal(leaf.phase,'place');await at('palaceEnding-presentation-table');before=await h.leaf();await h.click('Place the manuscript on this desk');await h.changed(before);
  assert.equal((await h.leaf()).work.held,false);assert.equal((await h.leaf()).work.placed,true);assert.equal((await h.state()).oasisJourney.campaign.ending,undefined);work.push({id:'place',actualSingleManuscript:true,endingGrantedBeforeAcknowledgement:false});
 }
 const final=await h.state(),leaf=validatePalaceEnding(final.oasisJourney.palaceEnding);assert.equal(leaf.phase,'complete');assert.equal(leaf.receipts.length,6);assert.equal(turns.length,7);assert.equal(wrong.size,3);assert.equal(writes,profile==='beginner'?0:4);
 assert.deepEqual(final.oasisJourney.campaign.ending,palaceEndingContract(leaf));assertPalaceEndingRegistrationEarlier(final,initial);
 if(await h.dialog().isVisible())await h.close();await at('palaceEndingSakina',true);const routeStart=await h.opening();assert.equal(routeStart.map,'palaceEndingRoom');await h.click('Return to the people and their work');await h.ready('palaceAudienceHomeward');
 const returned=await h.state();assertPalaceEndingRegistrationEarlier(returned,initial);assert.deepEqual(returned.oasisJourney.palaceEnding,leaf);
 return{turns,work,restores,carry,wrongRecoveries:3,familiarWrites:writes,orderedReceipts:leaf.receipts,actualEightPageEnding:true,actualNativeReturn:true,returnRoute:{from:routeStart.map,to:returned.opening.map,actualFinalPosition:returned.opening.position,normalTeleportUsed:false},normalLearningEvidenceCreated:false,normalEarnedPagesAdded:0,speakingAssessed:false};
}
