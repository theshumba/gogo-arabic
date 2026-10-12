// Exact file-only PCM and installed React DOM checks. No browser, audio playback or real parent.
import fs from 'node:fs/promises';
import path from 'node:path';
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {pathToFileURL} from 'node:url';
import React from 'react';
import {renderToStaticMarkup} from 'react-dom/server';
import {PALACE_ENDING_REGISTRATION_ROOT as ROOT,PALACE_ENDING_REGISTRATION_NORMAL_DATA as DATA,palaceEndingRegistrationJSON as json,palaceEndingRegistrationBytes as bytes,palaceEndingRegistrationSHA as sha} from './palaceEndingRegistration-io.mjs';

const descriptor=await json(DATA);assert.equal(sha(await bytes(descriptor.file)),descriptor.sha256);const k=await import(pathToFileURL(path.join(ROOT,descriptor.file)).href),manifest=k.manifests.palaceEnding,rows={};
for(const[id,source]of Object.entries(k.palaceEndingAudioSources())){
 const clip=manifest.clips[id],binding=k.palaceEndingRegistrationAudioBinding(id,manifest);assert(binding,id);assert.equal(clip.ar,source.ar);assert.equal(clip.en,source.en);assert.equal(clip.source,source.source);assert.equal(sha(await bytes(clip.file)),clip.sha256);
 const model=k.audioModels[binding.audioId];assert(model);assert.equal(model.sha256,clip.sha256);assert.equal(model.ar,clip.ar);assert.equal(model.en,clip.en);
 rows[id]={...clip,audioId:binding.audioId,sourceReusedExactly:true};
}
assert.equal(Object.keys(rows).length,20);assert.equal(Object.keys(manifest.canonicalReuses).length,9);
const pcm=JSON.parse(execFileSync('python3',['-c',"import json,sys,wave,hashlib\nr={}\nfor key,row in json.load(sys.stdin).items():\n with wave.open(row['file'],'rb')as w:\n  data=w.readframes(w.getnframes());assert data and any(data)and w.getsampwidth()==2;r[key]={'frames':w.getnframes(),'rate':w.getframerate(),'channels':w.getnchannels(),'pcmSHA256':hashlib.sha256(data).hexdigest()}\nprint(json.dumps(r))"],{input:JSON.stringify(rows),encoding:'utf8'}));
let views=0,proxies=0,rejections=0;
const render=(root,moment,demo=true)=>renderToStaticMarkup(React.createElement(k.PalaceEndingConnectedMoment,{snapshot:root,moment,demo,audio:{play(){throw Error('No playback in SSR')},stop(){}},manifest,physical(){throw Error('No source pose dispatch in SSR')},command(){throw Error('No dispatch in SSR')},onContinue(){throw Error('No native walk in SSR')},onClose(){}}));
for(const profile of ['reader','letters','beginner'])for(const phase of Object.keys(k.PALACE_ENDING_DEMO_MOMENTS)){
 const leaf=k.palaceEndingDemoMoment(phase),root={opening:{profile,words:{}},demo:{profile,opening:{profile,map:'palaceEndingRoom',position:{x:12,y:18,dir:'up'},facts:{}}},oasisJourney:{...k.freshOasisJourney(),palaceEnding:leaf},time:{isPaused:false}},html=render(root,{id:'palaceEndingSakina',map:'palaceEndingRoom'});
 assert(html.includes('The assembled manuscript'));if(phase==='complete')assert(html.includes('Return to the people and their work'));views++;
 if(['assemble','take','place'].includes(phase)){
  const id={assemble:'palaceEnding-assembly-table',take:'palaceEnding-rack',place:'palaceEnding-presentation-table'}[phase],target=k.palaceEndingRegistrationMomentTarget(root,{id,map:'palaceEndingRoom'},{demo:true});assert(target);
  const proxy=render(root,{id,map:'palaceEndingRoom'});assert(proxy.includes({assemble:'Hear assembly model 1',take:'Take the prepared manuscript',place:'Place the manuscript on this desk'}[phase]));proxies++;
 }
}
for(const profile of ['reader','letters','beginner'])for(const pages of [[],[...k.PALACE_ENDING_PAGES]]){
 const root={opening:{profile,map:'palaceEndingRoom',facts:{royalMasterPassed:true}},oasisJourney:{...k.freshOasisJourney(),campaign:{met:pages,pages,arrivals:[]}}};
 const html=render(root,{id:'palaceEndingSakina',map:'palaceEndingRoom'},false);assert(html.includes('all eight earned pages are required'));assert(!html.includes('Begin the final recounting'));rejections++;
}
const r={sourceOnly:true,scholarGraphPinned:true,compositionReady:true,bindings:20,canonicalVoiceReuses:9,originalEndingVoiceReferences:11,independentlyDecodedBindings:pcm,installedSSRViews:views,actualSupportedProxyViews:proxies,missingNormalParentViews:rejections,actualBrowser:0,actualPlayback:0,actualNativeAudioEnds:0,actualGenuineParents:0,actualPlayerAcceptance:false,qualifiedNativeHumanOwnerAcceptance:'pending',sharedWrites:0,published:false};
await fs.writeFile('.local/palaceEndingRegistration/audio-dom-proof.json',JSON.stringify(r,null,2)+'\n',{flag:'wx'});console.log(JSON.stringify({...r,independentlyDecodedBindings:Object.keys(pcm).length}));
