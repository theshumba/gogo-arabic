import {focusJourneysAvailable} from './focusJourneysPreflight.js';import {PALACE_ENDING_PAGES} from './palaceEnding.js';
import {continuingHomeDisplayRecords} from './continuingHome.js';
import {validateProfessionDepth} from './professionDepthState.js';
import {validateFocusJourneys} from './focusJourneysState.js';
import {FOCUS_JOURNEYS_PATHS} from './focusJourneysContent.js';
import {COMPANIONS} from '../companions.js';import {FACTION_IDS} from '../factions.js';
export const CONTINUING_LIFE_HUMAN_FACTIONS=Object.values(FACTION_IDS);
export const CONTINUING_LIFE_LEGACY_INTERPRETATION={garden_of_spirits:'A nature garden and remembered human stories, no spirit/deity character',guardians:'Human volunteers caring for routes',Barakah:'Retained legacy utility field; no religious outcome or blessing score is asserted'};
export function continuingLifeRecords(root,mode='normal'){
 const records=[];const pages=mode==='normal'&&!['sourceOnly','sourceFixture','sourceFixtureOnly','sourceFixturesOnly','fixture'].some(k=>root[k]===true)&&focusJourneysAvailable(root,{demo:false})?PALACE_ENDING_PAGES:[];for(const page of pages)records.push({id:'page:'+page,kind:'manuscript',sourceId:'campaign:'+page});
 try{const state=validateFocusJourneys(mode==='demo'?root.demo?.focusJourneys:root.focusJourneys,{mode});for(const[id,p]of Object.entries(state.paths))if(p.phase==='complete'&&p.installed){const c=FOCUS_JOURNEYS_PATHS[id];for(const [kind,line]of [['original',c.originalId],['revised',c.revisedId]])records.push({id:'focus:'+id+':'+kind,kind:'account',sourceId:line});}}catch{/* Missing unregistered Focus provides no exhibit. */}
 try{const s=validateProfessionDepth(mode==='demo'?root.demo?.professionDepth:root.professionDepth,{mode});for(const[path,p]of Object.entries(s.paths))for(const r of p.receipts)records.push({id:'profession:'+path+':'+r.sequence,kind:'crafted-object',sourceId:path+':'+r.job,quantity:r.quantity,sequence:r.sequence,path});}catch{/* Missing/unvalidated work never supplies an installation. */}
 const own=mode==='demo'?root.demo?.continuingLife:root.continuingLife;for(const[path,p]of Object.entries(own?.paths||{}))if(p.phase==='complete'){records.push({id:'life:'+path+':original',kind:'account',sourceId:'continuingLife:'+path+':original'});records.push({id:'life:'+path+':revised',kind:'account',sourceId:'continuingLife:'+path+':revised'});records.push({id:'life:'+path+':discovery',kind:'discovery',sourceId:'continuingLife:'+path+':acknowledged'});}
 return records;
}
export function continuingLifeDisplays(records,root,mode){return continuingHomeDisplayRecords(records,{availableRecords:continuingLifeRecords(root,mode)});}
export function continuingLifeHumanCompanions(root){return Object.keys(COMPANIONS).filter(id=>root.companions?.companions?.[id]?.recruited===true);}
export function continuingLifeProfessionReceipt(root,id,mode){return continuingLifeRecords(root,mode).find(r=>r.id===id&&r.kind==='crafted-object')||null;}

export function continuingLifeEligibleInstallations(root,mode='normal'){const parent=mode==='demo'?root.demo?.professionDepth:root.professionDepth;return continuingLifeRecords(root,mode).filter(r=>r.kind==='crafted-object'&&parent?.paths[r.path]?.phase==='complete'&&parent.paths[r.path].index===r.sequence&&parent.paths[r.path].installed===r.quantity);}
