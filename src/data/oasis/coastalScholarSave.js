import {validateCoastalScholar} from './coastalScholar.js';
import {canonicalCoastalScholarCommand} from './coastalScholarCommands.js';
import {COASTAL_SCHOLAR_WORLD} from './coastalScholarCurriculum.js';
export const coastalScholarSavedLeaf=(s,options={})=>validateCoastalScholar(s,options);
export function coastalScholarCommandResult(root,event,options={}){
 const e=canonicalCoastalScholarCommand(root,event,options);if(!e)return null;const s=validateCoastalScholar(root.oasisJourney?.coastalScholar,options);
 if(e.type==='meet')s.met=true;
 else if(e.type==='page')s.pageVisited=true;
 else if(e.type==='return')s.returned=true;
 else if(e.type==='recap-model')s.models.push(e.id);
 else if(e.type==='recap')s.readings.push(e.id);
 else if(e.type==='skip')s.demoSkips.push(e.id);
 else return null;s.revision++;return validateCoastalScholar(s,options);
}
// Candidate immutable root replacement. Demos never write campaign pages or normal opening progress.
export function coastalScholarRootResult(root,event,options={}){
 const leaf=coastalScholarCommandResult(root,event,options);if(!leaf)return null;
 const journey={...root.oasisJourney,coastalScholar:leaf};
 if(!options.demo&&['meet','page'].includes(event.type)){
  const campaign=root.oasisJourney?.campaign,pages=campaign?.pages;if(!Array.isArray(pages)||new Set(pages).size!==pages.length)return null;
  journey.campaign={...campaign,met:campaign.met.includes(COASTAL_SCHOLAR_WORLD)?[...campaign.met]:[...campaign.met,COASTAL_SCHOLAR_WORLD],pages:event.type==='page'&&!pages.includes(COASTAL_SCHOLAR_WORLD)?[...pages,COASTAL_SCHOLAR_WORLD]:[...pages]};
 }
 return {...root,oasisJourney:journey};
}
export function withCoastalScholarLeaf(journey,options={}){if(!journey||typeof journey!=='object'||Array.isArray(journey))throw Error('Invalid scholar journey container.');return {...journey,coastalScholar:validateCoastalScholar(journey.coastalScholar,options)};}
