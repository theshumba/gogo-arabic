import {cloudContinuityNormal} from './cloudContinuityPolicy.js';
// Companion APP continuity uses the same three normal snapshots and account cookie/CSRF contract.
// This is not companionSlice, an NPC relationship update, open chat or a separate native app.
export function cloudContinuityCompanion({mode,controller}){cloudContinuityNormal(mode);return Object.freeze({contract:'gogo-cloud-continuity-v1',compare:()=>controller.inspect(),upload:(slot,confirmed)=>controller.queue(slot,{confirmed}),retry:slot=>controller.retry(slot),keepLocal:(slot,confirmed)=>controller.keepLocal(slot,{confirmed}),keepCloud:(slot,confirmed)=>controller.keepCloud(slot,{confirmed}),disconnect:()=>controller.stop()});}
