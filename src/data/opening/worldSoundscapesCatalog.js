// Unregistered local candidates. No speech, music, recitation, reward cue or runtime synthesis.
const fantozzi='asset-library/audio/sfx/oga-fantozzi-footsteps/Fantozzi-footsteps/ogg/';
const kenney='asset-library/audio/sfx/kenney/rpg-audio/Audio/';
const candidate=(id,loop,base,source,licence,extra={})=>({id,loop,base,path:'assets/opening/worldSoundscapes/'+id+'.wav',source,licence,status:'private-file-evidence, auditory/native/owner acceptance pending',...extra});
export const WORLD_SOUNDS=Object.freeze({
 wind:candidate('wind',true,.04,'scripts/worldSoundscapesPCM.py:seeded filtered noise','Original procedural PCM'),
 water:candidate('water',true,.055,'scripts/worldSoundscapesPCM.py:seeded filtered water texture','Original procedural PCM'),
 waves:candidate('waves',true,.055,'scripts/worldSoundscapesPCM.py:seeded broadband swell','Original procedural PCM'),
 fire:candidate('fire',true,.025,'scripts/worldSoundscapesPCM.py:bounded filtered crackle','Original procedural PCM'),
 birds:candidate('birds',true,.025,'asset-library/audio/ambient/oga-bird-chirping/birdchirping071414.wav','CC0',{provenance:'asset-library/audio/ambient/oga-bird-chirping/SOURCE.txt',species:'unknown, no species or historical claim'}),
 sand:candidate('sand',false,.10,fantozzi+'Fantozzi-SandL1.ogg','CC0',{provenance:'asset-library/audio/sfx/oga-fantozzi-footsteps/SOURCE.txt'}),
 stone:candidate('stone',false,.085,fantozzi+'Fantozzi-StoneL1.ogg','CC0',{provenance:'asset-library/audio/sfx/oga-fantozzi-footsteps/SOURCE.txt'}),
 carpet:candidate('carpet',false,.07,'asset-library/audio/sfx/kenney/impact-sounds/Audio/footstep_carpet_000.ogg','CC0',{provenance:'asset-library/audio/sfx/kenney/impact-sounds/License.txt'}),
 book:candidate('book',false,.07,kenney+'bookFlip1.ogg','CC0',{provenance:'asset-library/audio/sfx/kenney/rpg-audio/License.txt'}),
 door:candidate('door',false,.075,kenney+'doorOpen_1.ogg','CC0',{provenance:'asset-library/audio/sfx/kenney/rpg-audio/License.txt'}),
 cloth:candidate('cloth',false,.055,kenney+'cloth1.ogg','CC0',{provenance:'asset-library/audio/sfx/kenney/rpg-audio/License.txt'}),
 wood:candidate('wood',false,.065,'asset-library/audio/sfx/kenney/impact-sounds/Audio/impactWood_light_000.ogg','CC0',{provenance:'asset-library/audio/sfx/kenney/impact-sounds/License.txt'}),
});
export const WORLD_SOUNDS_LIMITS=Object.freeze({loops:3,effects:2,cache:7,voices:8,seen:32,fadeMs:240,retireMs:300,idleMs:30000,sampleMs:100,effectGapMs:110,voiceDuck:.08,totalAmbient:.12,loadMs:10000});
