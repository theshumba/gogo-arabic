import {continuingLifePreflight} from './continuingLife-browser-evidence.mjs';
// No browser/network/imports of Playwright before genuine same-profile ending evidence.
const profile=process.env.GOGO_CONTINUING_LIFE_PROFILE||'beginner';
const proof=await continuingLifePreflight(profile,process.env.GOGO_CONTINUING_LIFE_PREDECESSOR);
console.log(JSON.stringify({predecessorAccepted:true,profile,stateSHA256:proof.stateSHA256,browserLaunched:false,networkRequests:0,voicePlayed:false,next:'Shared integration, production materialisation and a root-owned disposable silent Firefox driver are still required.'}));
