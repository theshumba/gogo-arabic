// Bounded public offer settlement, separate from game, learning and installation evidence.
import assert from 'node:assert/strict';
import {nativeRestoreIntegrationResolveOffer,nativeRestoreIntegrationWorkerObservation,nativeRestoreIntegrationUpdateDecision} from './nativeRestoreIntegrationUpdateFlow.mjs';
import {nativeUpdateSettlementLifecycle,nativeUpdateSettlementRenderTurn} from './nativeUpdateSettlementObserve.mjs';
const signature=(lifecycle,observed)=>JSON.stringify({timeOrigin:lifecycle.timeOrigin,registrationScope:lifecycle.registrationScope,current:observed.current,waiting:observed.waiting});
export function createNativeUpdateSettlement({page,cohort,baseURL,evidence}){
 assert.equal(typeof page,'function');assert(Array.isArray(evidence));
 const base=new URL(baseURL).href;let documentOrigin=null,dismissedWaiting=null;
 return async function settle(boundary){
  assert.equal(typeof boundary,'string');assert(boundary.length>0&&boundary.length<200);
  for(let attempt=0;attempt<3;attempt++){
   const target=page();assert(target&&!target.isClosed(),'An actual live native document is required');
   const lifecycle=await nativeUpdateSettlementLifecycle(target,base,{wait:true}),render=await nativeUpdateSettlementRenderTurn(target),afterRender=await nativeUpdateSettlementLifecycle(target,base);
   if(!afterRender.complete||lifecycle.timeOrigin!==render.timeOrigin||render.timeOrigin!==afterRender.timeOrigin)continue;
   if(documentOrigin!==lifecycle.timeOrigin){documentOrigin=lifecycle.timeOrigin;dismissedWaiting=null;}
   const observed=await nativeRestoreIntegrationWorkerObservation(target,base),afterStatus=await nativeUpdateSettlementLifecycle(target,base);
   if(!afterStatus.complete||JSON.stringify(afterStatus)!==JSON.stringify(afterRender))continue;
   // Validate current and waiting editions even when the UI has not rendered yet.
   const choice=nativeRestoreIntegrationUpdateDecision(observed,cohort),key=signature(lifecycle,observed),prompt=target.getByRole('dialog',{name:'Keep the updated place',exact:true});
   if(!await prompt.isVisible()){
    if(!observed.waiting){assert.equal(choice,'keep-matching-edition');return;}
    if(dismissedWaiting===key){assert.equal(choice,'keep-matching-edition');return;}
    await prompt.waitFor({state:'visible',timeout:15000});
   }
   const before=evidence.length;
   await nativeRestoreIntegrationResolveOffer(target,{cohort,baseURL:base,evidence});
   assert.equal(evidence.length,before+1,'A real offered prompt requires an observed public choice');
   const row=evidence.at(-1);assert.equal(row.choice,choice);assert.equal(row.actualPublicChoice,true);
   row.settlement={boundary,attempt:attempt+1,timeOrigin:lifecycle.timeOrigin,registration:lifecycle,actualApplicationRegistrationCompleted:true,actualRenderTurn:true,sourceAndShellValidated:true};
   // The only remembered dismissal was an actual validated public button in this document.
   if(choice==='keep-matching-edition')dismissedWaiting=key;
  }
  throw Error('Native update settlement changed repeatedly; retain the real offered prompt and saved game');
 };
}
