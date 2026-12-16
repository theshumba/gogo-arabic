import additionalManifest from '../data/opening/additionalAudioModels.json' with { type: 'json' };
import {generatedReplacement} from './elevenV4Audio.js';
import postStoryAudio from '../data/opening/postStoryCompletePreviewAudio.json' with {type:'json'};
import coastalPlayerIntegrationManifest from '../data/opening/coastalPlayerIntegrationAudioModels.json' with {type:'json'};
import coastalBoatyardManifest from '../data/opening/coastalBoatyardAudioModels.json' with { type: 'json' };
import {COASTAL_BOATYARD_AUDIO_REUSES} from '../data/oasis/coastalBoatyardAudio.js';
import coastalArrivalManifest from '../data/opening/coastalArrivalAudioModels.json' with { type: 'json' };
import passManifest from '../data/opening/mountainPassAudioModels.json' with { type: 'json' };
import earlierManifest from '../data/opening/audioModels.json' with { type: 'json' };
import healerManifest from '../data/opening/mountainHealerAudioModels.json' with { type: 'json' };
import hearthManifest from '../data/opening/mountainHearthAudioModels.json' with { type: 'json' };
import weatherManifest from '../data/opening/mountainWeatherAudioModels.json' with { type: 'json' };
import shelterManifest from '../data/opening/mountainShelterAudioModels.json' with { type: 'json' };
const manifest={...additionalManifest,...earlierManifest,...healerManifest,...hearthManifest,...weatherManifest,...shelterManifest,...passManifest,...coastalArrivalManifest,...coastalBoatyardManifest,...coastalPlayerIntegrationManifest};
// Resolve district-prefixed files without matching different Arabic by filename alone.
export function openingClip(id, ar) {
  const row = Object.hasOwn(manifest, id) && manifest[id];
  return row && (!ar || row.ar === ar) && /^[a-z0-9_-]+\.(m4a|wav)$/i.test(row.file) ? row.file : null;
}
// Canonical source clips are retained; completed v4 recordings override playback. Native pronunciation review remains pending.
export function createOpeningAudio() {
  let destination=null;
  let current = null, cancel = null;
  const stop = () => { current?.pause(); cancel?.(); current = null; cancel = null; };
  return {
    stop,
    setDestination(key){destination=key;},
    registeredModels(){return {...manifest,...Object.fromEntries(Object.entries(postStoryAudio.bindings[destination]||{}).map(([id,b])=>[id,b.existing?manifest[b.existing]:postStoryAudio.rows[b.row]]))};},
    play(id) {
      // The exact familiar model retains its earlier audio ID and clip bytes.
      if(id==='caUnderstood')id='mhUnderstood';
      if(COASTAL_BOATYARD_AUDIO_REUSES[id])id=COASTAL_BOATYARD_AUDIO_REUSES[id];
      stop();
      const binding=postStoryAudio.bindings[destination]?.[id];const row=binding?(binding.existing?manifest[binding.existing]:postStoryAudio.rows[binding.row]):manifest[id];
      if (!row) return Promise.reject(new Error('This model voice is not available.'));
      return new Promise((resolve, reject) => {
        const generated=generatedReplacement(row.destination?'public/'+row.destination:'public/assets/opening/audio/'+row.file);
        const audio = new Audio(generated ? `${import.meta.env.BASE_URL}${generated.file}` : `${import.meta.env.BASE_URL}assets/opening/${row.destination?row.file:'audio/'+row.file}`);
        current = audio;
        const finish = (error) => {
          audio.onended = null; audio.onerror = null;
          if (current === audio) { current = null; cancel = null; }
          if (error) reject(error); else resolve();
        };
        cancel = () => finish(new Error('Playback stopped.'));
        audio.onended = () => finish(); audio.onerror = () => finish(new Error('The model voice could not play.'));
        audio.play().catch(() => finish(new Error('The model voice could not play. Try Hear again.')));
      });
    },
  };
}
