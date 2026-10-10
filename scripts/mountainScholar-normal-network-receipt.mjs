// Observe the unchanged normal journey, retaining actual HTTP data on either outcome.
import fs from 'node:fs/promises';
import {createHash} from 'node:crypto';
import {firefox} from 'playwright';
import {runMountainScholarNormal} from './mountainScholar-normal-firefox.mjs';
import {normalEvidenceDir} from './normal-evidence-paths.mjs';
import {registeredScholarPartialMedia,allowedScholarHTTPResponse} from './mountainScholar-http-responses.mjs';

const profile=process.env.GOGO_PROFILE||'beginner';
const out=normalEvidenceDir('mountain-scholar',profile);
const sha=bytes=>createHash('sha256').update(bytes).digest('hex');
const launch=firefox.launch.bind(firefox),responses=[],failed=[],preferences=[];
firefox.launch=async options=>{
 preferences.push(options?.firefoxUserPrefs);
 const browser=await launch(options);
 const observe=page=>{
  page.on('response',response=>{if(response.url().includes('/assets/opening/'))responses.push({url:response.url(),status:response.status()});});
  page.on('requestfailed',request=>{if(request.url().includes('/assets/opening/'))failed.push({url:request.url(),error:request.failure()?.errorText});});
 };
 const newPage=browser.newPage.bind(browser);
 browser.newPage=async(...args)=>{const page=await newPage(...args);observe(page);return page;};
 return browser;
};
let completed=false,failure=null;
try{await runMountainScholarNormal({profile});completed=true;}
catch(error){failure=error.stack;throw error;}
finally{
 firefox.launch=launch;
 await fs.mkdir(out,{recursive:true});
 const registered=await registeredScholarPartialMedia();
 const receipt={profile,observabilityOnly:true,normalJourneyUnmodified:true,completed,failure,responses,failed,unexpectedHTTPResponses:responses.filter(row=>!allowedScholarHTTPResponse(row,registered.files)),preferences,registeredPartialAudioBanks:registered.hashes,httpGuardSourceSHA256:sha(await fs.readFile('scripts/mountainScholar-http-responses.mjs')),journeyScriptSHA256:sha(await fs.readFile('scripts/mountainScholar-normal-firefox.mjs')),observerScriptSHA256:sha(await fs.readFile('scripts/mountainScholar-normal-network-receipt.mjs')),actualNativeVoiceProof:false,humanAcceptance:'pending',releaseReady:false};
 await fs.writeFile(out+'/network-observations.json',JSON.stringify(receipt,null,2)+'\n');
}
