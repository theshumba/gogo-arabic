import {freshBedouinWelcome,applyBedouinWelcomeEvent} from './bedouinWelcome.js';
export const BEDOUIN_WELCOME_DEMO_MOMENTS={
 arrival:{title:'Arriving from Farmland',map:'welcomecircle',position:{x:7,y:31,dir:'right'}},
 host:{title:'Sahm’s description',map:'hosttent',position:{x:15,y:7,dir:'up'}},
 guest:{title:'Inviting the described reader',skip:'host',person:true,map:'guesttent',position:{x:13,y:14,dir:'up'}},
 custodian:{title:'Asking who can help',skip:'guest',person:'nahlacustodian',map:'supplytent',position:{x:13,y:9,dir:'up'}},
 maker:{title:'Agreeing with the maker',skip:'custodian',person:'qudamamaker',map:'tentlane',position:{x:36,y:27,dir:'up'}},
 work:{title:'Following the maker to the shade',skip:'maker',map:'meetingshelter',position:{x:26,y:20,dir:'up'}},
 seated:{title:'Reporting the invited reader’s arrival',skip:'work',map:'meetingshelter',position:{x:37,y:25,dir:'up'}},
 reported:{title:'The four familiar comparisons',skip:'report',map:'tentlane',position:{x:20,y:17,dir:'up'}},
};
// Reviewed for bounded story state and safe arrivals; composition/language review stays pending.
export function bedouinWelcomeDemoMoment(id,variant,minute){
 const p=BEDOUIN_WELCOME_DEMO_MOMENTS[id];
 if(!p||!['rania','munira'].includes(variant)||!Number.isSafeInteger(minute)||minute<0)return null;
 const s=freshBedouinWelcome();
 if(id==='host')applyBedouinWelcomeEvent(s,{type:'start',map:'hosttent',person:'sahmhost',variant},true);
 if(p.skip)applyBedouinWelcomeEvent(s,{type:'skip',id:p.skip,variant,minute},true);
 if(p.person)applyBedouinWelcomeEvent(s,{type:'meet',map:p.map,person:p.person===true?variant+'guest':p.person},true);
 return s;
}
