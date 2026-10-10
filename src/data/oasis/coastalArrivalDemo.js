import {freshCoastalArrival,applyCoastalArrivalEvent,validateCoastalArrival,coastalArrivalRecipient} from './coastalArrival.js';
import {COASTAL_ARRIVAL_VARIANTS,coastalArrivalInitial,coastalArrivalRevised} from './coastalArrivalWork.js';
const personPoses={coordinator:{map:'harbourarrival',position:{x:28,y:26,dir:'right'}},sailor:{map:'arrivalquay',position:{x:28,y:28,dir:'right'}},keeper:{map:'quaywarehouse',position:{x:12,y:11,dir:'right'}},clerk:{map:'receiptroom',position:{x:13,y:11,dir:'right'}},traveller:{map:'sailorrest',position:{x:28,y:26,dir:'right'}},mentor:{map:'harbourlookout',position:{x:31,y:29,dir:'left'}}};
const cargo={map:'arrivalquay',position:{x:26,y:26,dir:'up'}},warehouse={map:'quaywarehouse',position:{x:8,y:13,dir:'up'}},court={map:'sailorrest',position:{x:35,y:24,dir:'up'}};
export const COASTAL_ARRIVAL_DEMO_MOMENTS={
 welcome:{title:'Huda’s arrival request',pose:'coordinator'},sailor:{title:'Finding the actual arrival',pose:'sailor'},arrival:{title:'Yesterday’s ship and two crates',pose:'sailor'},keeper:{title:'Finding the manifest keeper',pose:'keeper'},manifest:{title:'The original two-crate manifest',pose:'keeper'},clarification:{title:'Repeating the original destination',pose:'keeper'},'manifest-check':{title:'Checking the supported original manifest',map:'arrivalquay',position:{x:33,y:33,dir:'up'}},
 'first-pickup':{title:'Collecting the first actual crate',...cargo},'first-carry':{title:'Carrying the first crate',...cargo},'first-delivery':{title:'Delivering to the original place',destination:'initial'},clerk:{title:'Returning with the first receipt',pose:'clerk'},change:{title:'The second crate’s changed destination',pose:'clerk'},correction:{title:'Clarifying and retaining the correction',pose:'clerk'},
 'second-pickup':{title:'Collecting the second actual crate',...cargo},'second-carry':{title:'Carrying the second crate',...cargo},'second-delivery':{title:'Delivering to the revised place',destination:'revised'},recipient:{title:'Finding the actual second recipient',recipient:true},receipt:{title:'Recounting the actual deliveries',recipient:true},mentor:{title:'Finding Amin at the lookout',pose:'mentor'},account:{title:'Past events and the next checking plan',pose:'mentor'},coordinator:{title:'Returning to Huda',pose:'coordinator'},report:{title:'Reporting the complete actual account',pose:'coordinator'},
 'arrival-reading':{title:'The retained arrival time',map:'harbourarrival',position:{x:33,y:24,dir:'up'}},'first-reading':{title:'The first completed delivery',reading:'first'},'correction-reading':{title:'Old record beside the correction',map:'receiptroom',position:{x:19,y:10,dir:'up'}},'second-reading':{title:'The second completed delivery',reading:'second'},remembered:{title:'Four supported readings remembered',pose:'mentor'},personal:{title:'Listening or recounting the next journey',pose:'mentor'},
};
export function coastalArrivalDemoPose(id,variant){
 const p=COASTAL_ARRIVAL_DEMO_MOMENTS[id];if(!p||!COASTAL_ARRIVAL_VARIANTS.includes(variant))return null;
 let a=personPoses[p.pose]||p;
 if(p.destination)a=(p.destination==='initial'?coastalArrivalInitial(variant):coastalArrivalRevised(variant))==='warehouse'?warehouse:court;
 if(p.recipient)a=coastalArrivalRevised(variant)==='warehouse'?personPoses.keeper:personPoses.traveller;
 if(p.reading){const destination=p.reading==='first'?coastalArrivalInitial(variant):coastalArrivalRevised(variant);a=destination==='warehouse'?{map:'quaywarehouse',position:{x:18,y:10,dir:'up'}}:{map:'sailorrest',position:{x:35,y:31,dir:'up'}};}
 return {map:a.map,position:{...a.position}};
}
export function coastalArrivalDemoMoment(id,variant){
 if(!Object.hasOwn(COASTAL_ARRIVAL_DEMO_MOMENTS,id)||!COASTAL_ARRIVAL_VARIANTS.includes(variant))return null;
 const s=freshCoastalArrival(),run=e=>{if(!applyCoastalArrivalEvent(s,e,{demo:true}))throw new Error('Invalid authored Coastal chapter event.');},skip=id=>run({type:'skip',id,variant}),meet=person=>run({type:'meet',person});
 if(id==='welcome')run({type:'start',variant});
 else if(['sailor','arrival'].includes(id)){skip('welcome');if(id==='arrival')meet('quayadilsailor');}
 else if(['keeper','manifest'].includes(id)){skip('arrival');if(id==='manifest')meet('quaybasmakeeper');}
 else if(id==='clarification')skip('manifest');
 else if(id==='manifest-check')skip('clarification');
 else if(['first-pickup','first-carry','first-delivery'].includes(id)){skip('manifest-check');if(id!=='first-pickup')run({type:'take-crate',id:'one'});}
 else if(['clerk','change'].includes(id)){skip('first-delivery');if(id==='change')meet('quayfadilclerk');}
 else if(id==='correction')skip('change');
 else if(['second-pickup','second-carry','second-delivery'].includes(id)){skip('correction');if(id!=='second-pickup')run({type:'take-crate',id:'two'});}
 else if(['recipient','receipt'].includes(id)){skip('second-delivery');if(id==='receipt')meet(coastalArrivalRecipient(s).person);}
 else if(['mentor','account'].includes(id)){skip('receipt');if(id==='account')meet('quayaminmentor');}
 else if(['coordinator','report'].includes(id)){skip('account');if(id==='report')meet('quayhudacoordinator');}
 else if(id.endsWith('-reading'))skip('report');
 else if(['remembered','personal'].includes(id))skip('reading');
 return validateCoastalArrival(s,{demo:true});
}
