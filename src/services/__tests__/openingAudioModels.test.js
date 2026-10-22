import {afterEach,describe,it,expect,vi} from 'vitest';
import additionalModels from '../../data/opening/additionalAudioModels.json';
import fs from 'node:fs';
import models from '../../data/opening/audioModels.json';
import healerModels from '../../data/opening/mountainHealerAudioModels.json';
import {createOpeningAudio} from '../openingAudio.js';
import {generatedReplacement} from '../elevenV4Audio.js';

afterEach(()=>vi.unstubAllGlobals());
describe('native source voice models',()=>{
 it('ships the recovered placeholder clips and retains their pending review status',()=>{
  for(const model of Object.values(additionalModels)) {
   expect(model.review).toBe('native-pending');
   expect(model.nativeHumanRecording).toBe(false);
   const bytes=fs.readFileSync('public/assets/opening/audio/'+model.file);
   expect(bytes.subarray(0,4).toString()).toBe('RIFF');
   expect(bytes.subarray(8,12).toString()).toBe('WAVE');
   expect(bytes.length).toBeGreaterThan(44);
  }
 });
 it('restores missing canonical voices without overriding the existing registry',()=>{
  const registered=createOpeningAudio().registeredModels();
  for(const [id,model] of Object.entries({...additionalModels,...models})) {
   expect(registered[id],id).toBeDefined();
   expect(registered[id].ar,id).toBe(model.ar);
   expect(registered[id].file,id).toBe(model.file);
  }
  // The owner's working registry may already list these with its own review label; the voice file must match.
  for (const id of ['suf', 'wvReady']) expect(registered[id].file, id).toBe(additionalModels[id].file);
 });
 it('can select every registered clip and only resolves after its end event',async()=>{
  let current;
  vi.stubGlobal('Audio',class{constructor(src){this.src=src;current=this;}play(){return Promise.resolve();}pause(){}});
  const sound=createOpeningAudio();
  for(const[id,model]of Object.entries({...models,...healerModels})){
   const done=vi.fn(),playing=sound.play(id).then(done);
   const generated=generatedReplacement('public/assets/opening/audio/'+model.file);
   expect(current.src.endsWith(generated?'/'+generated.file:'/assets/opening/audio/'+model.file)).toBe(true);
   await Promise.resolve();expect(done).not.toHaveBeenCalled();
   current.onended();await playing;expect(done).toHaveBeenCalledOnce();
  }
 });
 it('rejects unavailable models and a failed decoder without granting a completed playback',async()=>{
  let current;
  vi.stubGlobal('Audio',class{constructor(){current=this;}play(){return Promise.resolve();}pause(){}});
  const sound=createOpeningAudio();
  await expect(sound.play('not-an-authored-model')).rejects.toThrow('not available');
  const failed=expect(sound.play('mawid')).rejects.toThrow('could not play');
  current.onerror();await failed;
 });
});
