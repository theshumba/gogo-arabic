import {describe,it,expect} from 'vitest';
import {COASTAL_ARRIVAL_WORDS} from '../oasis/coastalArrivalWords.js';
import {COASTAL_ARRIVAL_TEACHING as teaching,COASTAL_ARRIVAL_WORD_ART as assets,validateCoastalArrivalTeaching,coastalArrivalTeachingDefinition} from '../oasis/coastalArrivalTeaching.js';
import {coastalArrivalAudioSources,coastalArrivalAudioBinding,coastalArrivalAudioOverlay} from '../oasis/coastalArrivalAudio.js';
describe('Arrival private contextual teaching',()=>{
 it('binds every exact dictionary field without mutating source',()=>{
  const before=structuredClone(COASTAL_ARRIVAL_WORDS);expect(validateCoastalArrivalTeaching()).toBe(true);
  expect(Object.keys(teaching)).toHaveLength(24);expect(new Set(Object.values(teaching).map(r=>r.icon)).size).toBe(24);
  for(const[id,word]of Object.entries(COASTAL_ARRIVAL_WORDS)){
   const bound=coastalArrivalTeachingDefinition(id,word);for(const[key,value]of Object.entries(word))expect(bound[key]).toBe(value);
   expect(bound.icon).toBe(teaching[id].icon);expect(bound.teachingContext).toBe(teaching[id].context);
   expect(bound).not.toBe(word);expect(teaching[id].contextSupportOnly).toBe(true);
  }
  expect(COASTAL_ARRIVAL_WORDS).toEqual(before);
 });
 it('rejects altered forms, glosses, provenance and review flags',()=>{
  for(const key of ['ar','en','tr','source','review','teachingFormAdaptation'])expect(coastalArrivalTeachingDefinition('mina',{...COASTAL_ARRIVAL_WORDS.mina,[key]:'altered'})).toBeNull();
  expect(coastalArrivalTeachingDefinition('absent',{})).toBeNull();
 });
 it('rejects missing, extra and malformed teaching/asset metadata',()=>{
  for(const change of [v=>delete v.mina,v=>v.extra=v.mina,v=>v.mina.context='unverified',v=>v.mina.contextSupportOnly=false,v=>v.mina.map='receiptroom',v=>v.mina.unknown=true]){
   const copy=structuredClone(teaching);change(copy);expect(validateCoastalArrivalTeaching(copy,assets)).toBe(false);
  }
  for(const change of [v=>delete v['coastalArrival-word-mina'],v=>v['coastalArrival-word-mina'].w=64,v=>v['coastalArrival-word-mina'].original='other',v=>v.extra={}]){
   const copy=structuredClone(assets);change(copy);expect(validateCoastalArrivalTeaching(teaching,copy)).toBe(false);
  }
 });
});
describe('Arrival private voice overlay',()=>{
 const sources=coastalArrivalAudioSources(),sha='a'.repeat(64);
 const manifest=()=>({clips:Object.fromEntries(Object.entries(sources).map(([id,line])=>[id,{...line,file:id+'.wav',sha256:sha,seconds:1,review:'pending-native-review',nativeHumanRecording:false,generatedForArrival:true}]))});
 it('covers 24 words and 53 models without changing the authored model IDs',()=>{
  expect(Object.keys(sources)).toHaveLength(77);const media=manifest(),earlier={prior:{ar:'old',sha256:sha}};
  const result=coastalArrivalAudioOverlay(earlier,media);expect(result.overlay.prior).toBe(earlier.prior);expect(result.bindings.caUnderstood.audioId).toBe('caUnderstood');expect(Object.keys(earlier)).toEqual(['prior']);
 });
 it('reuses the identical canonical audio ID without adding an alias clip',()=>{
  const media=manifest(),source=sources.caUnderstood,prior={...source,source:'earlier exact provenance',sha256:sha,file:'prior.wav'};
  media.clips.caUnderstood={...media.clips.caUnderstood,canonicalAudioId:'mhUnderstood',reusedFrom:'public/assets/opening/audio/prior.wav',reusedSource:prior.source,generatedForArrival:false};
  const earlier={mhUnderstood:prior},result=coastalArrivalAudioOverlay(earlier,media);
  expect(result.bindings.caUnderstood.audioId).toBe('mhUnderstood');expect(result.overlay.caUnderstood).toBeUndefined();expect(result.overlay.mhUnderstood).toBe(prior);
  expect(()=>coastalArrivalAudioOverlay({mhUnderstood:{...prior,source:'changed'}},media)).toThrow('Earlier clip guard');
 });
 it('rejects incomplete overlays, collisions and invalid voice metadata',()=>{
  const media=manifest();delete media.clips.mina;expect(()=>coastalArrivalAudioOverlay({},media)).toThrow('Incomplete');
  expect(()=>coastalArrivalAudioOverlay({mina:{}},manifest())).toThrow('collision');
  for(const change of [v=>v.ar='changed',v=>v.en='changed',v=>v.source='changed',v=>v.sha256='bad',v=>v.seconds=0,v=>v.review='approved',v=>v.nativeHumanRecording=true]){
   const media=manifest();change(media.clips.mina);expect(coastalArrivalAudioBinding('mina',media)).toBeNull();
  }
 });
});
