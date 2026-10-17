import {afterEach,describe,it,expect,vi} from 'vitest';
import fs from 'node:fs/promises';
import models from '../../data/opening/audioModels.json';
import healerModels from '../../data/opening/mountainHealerAudioModels.json';
import {openingModelSources} from '../../../scripts/opening-audio-manifest.mjs';
import {createOpeningAudio} from '../openingAudio.js';
import {generatedReplacement} from '../elevenV4Audio.js';

afterEach(()=>vi.unstubAllGlobals());
describe('native source voice models',()=>{
 it('retains every canonical model and the previous override order',async()=>{
  const expected={};
  for(const path of openingModelSources)Object.assign(expected,JSON.parse(await fs.readFile(path,'utf8')));
  expect(models).toEqual(expected);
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
