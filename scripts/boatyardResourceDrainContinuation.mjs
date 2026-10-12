// A fresh read-only request-body barrier. The original failure and PNG guards still decide acceptance.
import assert from 'node:assert/strict';
import {setTimeout as sleep} from 'node:timers/promises';
import {coastalArrivalDrainNavigation,coastalArrivalNavigate,coastalArrivalReload,coastalArrivalRestoreFile} from './coastalArrival-browser-navigation.mjs';
export const BOATYARD_RESOURCE_QUIET_MILLISECONDS=500;
export const BOATYARD_RESOURCE_MAXIMUM_WAIT_MILLISECONDS=60000;
export const boatyardResourceDrainEvidence=[];
export const boatyardResourceRequestEvidence=[];
const states=new WeakMap();
const utc=()=>new Date().toISOString();
export function installBoatyardResourceDrainContinuation(page){
 assert(!states.has(page),'Install before the first normal-only document navigation');
 const state={pending:new Map(),requests:new WeakMap(),lastActivity:performance.now(),errors:[]};
 states.set(page,state);
 function event(request){const row=state.requests.get(request);if(!row){state.errors.push('Unknown resource terminal: '+request.url());return null;}state.lastActivity=performance.now();return row;}
 page.on('request',request=>{
  if(state.requests.has(request)){state.errors.push('Duplicate resource request: '+request.url());return;}
  const row={sequence:boatyardResourceRequestEvidence.length+1,url:request.url(),method:request.method(),resourceType:request.resourceType(),startedAtUTC:utc(),responseStatus:null,responseAtUTC:null,finishedAtUTC:null,outcome:'pending',bodyCompletionObserved:false,failure:null,readOnly:true};
  state.requests.set(request,row);state.pending.set(request,row);state.lastActivity=performance.now();boatyardResourceRequestEvidence.push(row);
 });
 page.on('response',response=>{const row=event(response.request());if(row){if(row.responseAtUTC!==null)state.errors.push('Duplicate resource response: '+row.url);row.responseStatus=response.status();row.responseAtUTC=utc();}});
 function terminal(request,failed){
  const row=event(request);if(!row)return;
  if(!state.pending.has(request)||row.outcome!=='pending'){state.errors.push('Duplicate resource terminal: '+row.url);return;}
  row.finishedAtUTC=utc();row.outcome=failed?'failed':'finished';row.bodyCompletionObserved=!failed;
  row.failure=failed?request.failure()?.errorText||'unknown request failure':null;
  state.pending.delete(request);
 }
 page.on('requestfinished',request=>terminal(request,false));page.on('requestfailed',request=>terminal(request,true));
 return{readOnly:true,normalOnly:true,requests:boatyardResourceRequestEvidence,drains:boatyardResourceDrainEvidence};
}
export async function boatyardResourceDrainNavigation(page,{reason='explicit-public-route-drain',maximumWaitMilliseconds=BOATYARD_RESOURCE_MAXIMUM_WAIT_MILLISECONDS}={}){
 const state=states.get(page);if(!state)return coastalArrivalDrainNavigation(page);
 assert(['explicit-public-route-drain','before-document-navigation','before-document-reload','before-public-file-restore','after-public-file-restore'].includes(reason));
 assert(Number.isInteger(maximumWaitMilliseconds)&&maximumWaitMilliseconds>=500&&maximumWaitMilliseconds<=BOATYARD_RESOURCE_MAXIMUM_WAIT_MILLISECONDS,'Only the existing 60-second cap or a declared shorter fixture bound');
 const started=performance.now(),row={sequence:boatyardResourceDrainEvidence.length+1,reason,startedAtUTC:utc(),finishedAtUTC:null,elapsedMilliseconds:null,documentURLAtStart:page.url(),documentURLAtEnd:null,observedRequestCountAtStart:boatyardResourceRequestEvidence.length,observedRequestCountAtEnd:null,pendingRequestSequencesAtStart:[...state.pending.values()].map(r=>r.sequence),pendingRequestSequencesAtEnd:null,quietMillisecondsRequired:BOATYARD_RESOURCE_QUIET_MILLISECONDS,observedQuietMilliseconds:null,maximumWaitMilliseconds,originalNavigationDrainCompleted:false,freshCurrentRequestTerminalsObserved:false,readOnly:true,learningCredit:false,sceneStoreClockWrites:false,status:'pending',error:null};
 boatyardResourceDrainEvidence.push(row);
 try{
  await coastalArrivalDrainNavigation(page);row.originalNavigationDrainCompleted=true;
  for(;;){
   assert.deepEqual(state.errors,[],'Unknown or duplicate request events remain failures');
   const now=performance.now();
   assert(now-started<maximumWaitMilliseconds,'Current resource bodies did not drain before the declared real timeout: '+JSON.stringify([...state.pending.values()].map(r=>({sequence:r.sequence,url:r.url,outcome:r.outcome}))));
   if(state.pending.size===0&&now-state.lastActivity>=BOATYARD_RESOURCE_QUIET_MILLISECONDS){row.observedQuietMilliseconds=Math.floor(now-state.lastActivity);row.freshCurrentRequestTerminalsObserved=true;row.status='complete';break;}
   await sleep(Math.min(100,maximumWaitMilliseconds-(now-started)));
  }
 }catch(error){row.status='error';row.error={name:error.name,message:error.message,stack:error.stack};throw error;}
 finally{row.finishedAtUTC=utc();row.elapsedMilliseconds=Math.round(performance.now()-started);row.documentURLAtEnd=page.url();row.observedRequestCountAtEnd=boatyardResourceRequestEvidence.length;row.pendingRequestSequencesAtEnd=[...state.pending.values()].map(r=>r.sequence);}
 return row;
}
export async function boatyardResourceDrainNavigate(page,url){if(!states.has(page))return coastalArrivalNavigate(page,url);await boatyardResourceDrainNavigation(page,{reason:'before-document-navigation'});return page.goto(url);}
export async function boatyardResourceDrainReload(page){if(!states.has(page))return coastalArrivalReload(page);await boatyardResourceDrainNavigation(page,{reason:'before-document-reload'});return page.reload();}
export async function boatyardResourceDrainRestoreFile(page,file){
 if(!states.has(page))return coastalArrivalRestoreFile(page,file);
 await boatyardResourceDrainNavigation(page,{reason:'before-public-file-restore'});
 await Promise.all([
  page.waitForEvent('framenavigated',{
   predicate:frame=>frame===page.mainFrame()&&/\/(game|opening)$/.test(new URL(frame.url()).pathname),
   timeout:60000,
  }),
  page.getByLabel('Choose a backup file to restore').setInputFiles(file),
 ]);
 await boatyardResourceDrainNavigation(page,{reason:'after-public-file-restore'});
}
