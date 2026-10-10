import {mountainOfWordsPreflight} from './mountainOfWords-browser-evidence.mjs';
// No browser/network/imports of Playwright before genuine same-profile ending evidence.
const profile=process.env.GOGO_MOUNTAIN_OF_WORDS_PROFILE||'beginner';
const proof=await mountainOfWordsPreflight(profile,process.env.GOGO_MOUNTAIN_OF_WORDS_PREDECESSOR);
console.log(JSON.stringify({predecessorAccepted:true,profile,stateSHA256:proof.stateSHA256,browserLaunched:false,networkRequests:0,voicePlayed:false,next:'Shared integration, production materialisation and a root-owned disposable silent Firefox driver are still required.'}));
