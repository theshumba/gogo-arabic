// Constructor double only. No AudioContext, browser or playback.
import{it,expect,vi}from'vitest';
const made=vi.hoisted(()=>[]);vi.mock('howler',()=>({Howl:class{constructor(options){made.push(options);this.options=options;}}}));
import{worldSoundscapesHowlerFactory}from'../src/services/worldSoundscapesHowler.js';
it('uses installed Howler file API with zero initial gain and isolated errors',()=>{
 const onload=vi.fn(),onerror=vi.fn(),onend=vi.fn(),sound=worldSoundscapesHowlerFactory({url:'/private/wind.wav',loop:true,onload,onerror,onend}),o=sound.options;
 expect(o).toMatchObject({src:['/private/wind.wav'],format:['wav'],loop:true,autoplay:false,preload:true,volume:0,pool:2});expect(o.onload).toBe(onload);o.onloaderror(4,'missing');o.onplayerror(4,'blocked');o.onend(4);expect(onerror.mock.calls).toEqual([['missing'],['blocked']]);expect(onend).toHaveBeenCalledWith(4);expect(made).toHaveLength(1);expect(o).not.toHaveProperty('onfade');
});
