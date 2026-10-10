import fs from 'node:fs/promises';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';

const sha=b=>createHash('sha256').update(b).digest('hex');
export async function registeredScholarPartialMedia(){
 const banks=(await fs.readdir('src/data/opening')).filter(name=>name==='audioModels.json'||name.endsWith('AudioModels.json')),files=new Set(),hashes={};
 for(const name of banks){const file='src/data/opening/'+name,bytes=await fs.readFile(file);hashes[file]=sha(bytes);for(const row of Object.values(JSON.parse(bytes))){assert(/^[A-Za-z0-9_-]+\.(wav|m4a)$/.test(row.file),'Registered local model file only');files.add(row.file);}}
 return {files,hashes};
}
export function allowedScholarHTTPResponse(row,files){
 if([200,304].includes(row.status))return true;
 if(row.status===404&&new URL(row.url).pathname.endsWith('/mountain-scholar-folio-open.png'))return true;
 const path=new URL(row.url).pathname;return row.status===206&&path.includes('/assets/opening/audio/')&&files.has(path.split('/').at(-1));
}
export async function assertScholarHTTPResponses(page,responses){
 const registered=await registeredScholarPartialMedia();assert.deepEqual(responses.filter(row=>!allowedScholarHTTPResponse(row,registered.files)),[],'Unexpected opening HTTP responses remain failures');
 const partial=[];
 for(const[url,row]of new Map(responses.filter(row=>row.status===206).map(row=>[row.url,row]))){
  const file=new URL(url).pathname.split('/').at(-1),bytes=await fs.readFile('public/assets/opening/audio/'+file),response=await page.request.get(url);assert.equal(response.status(),200,'Each partial registered recording also serves its complete file');const actual=await response.body();assert.equal(sha(actual),sha(bytes),'The actual complete recording matches the preserved local model bytes');
  partial.push({...row,file,registeredLocalMedia:true,actualCompleteHTTPStatus:response.status(),actualCompleteSHA256:sha(actual),bytes:actual.length});
 }
 assert.deepEqual((await registeredScholarPartialMedia()).hashes,registered.hashes,'Registered model banks remain exact');return {registeredBanks:registered.hashes,actualPartialMedia:partial,unexpectedHTTPResponses:[],nativeVoiceOrListeningAcceptance:false};
}
