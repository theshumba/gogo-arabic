import coastalBoatyardManifest from '../data/opening/coastalBoatyardAudioModels.json' with { type: 'json' };
import {COASTAL_BOATYARD_AUDIO_REUSES} from '../data/oasis/coastalBoatyardAudio.js';
import coastalArrivalManifest from '../data/opening/coastalArrivalAudioModels.json' with { type: 'json' };
import passManifest from '../data/opening/mountainPassAudioModels.json' with { type: 'json' };
import earlierManifest from '../data/opening/audioModels.json' with { type: 'json' };
import healerManifest from '../data/opening/mountainHealerAudioModels.json' with { type: 'json' };
import hearthManifest from '../data/opening/mountainHearthAudioModels.json' with { type: 'json' };
import weatherManifest from '../data/opening/mountainWeatherAudioModels.json' with { type: 'json' };
import shelterManifest from '../data/opening/mountainShelterAudioModels.json' with { type: 'json' };
const manifest={...earlierManifest,...healerManifest,...hearthManifest,...weatherManifest,...shelterManifest,...passManifest,...coastalArrivalManifest,...coastalBoatyardManifest};
// Existing generated Majed clips. Native recordings and review remain required before release.
export function createOpeningAudio() {
  let current = null, cancel = null;
  const stop = () => { current?.pause(); cancel?.(); current = null; cancel = null; };
  return {
    stop,
    play(id) {
      // The exact familiar model retains its earlier audio ID and clip bytes.
      if(id==='caUnderstood')id='mhUnderstood';
      if(COASTAL_BOATYARD_AUDIO_REUSES[id])id=COASTAL_BOATYARD_AUDIO_REUSES[id];
      stop();
      if (!manifest[id]) return Promise.reject(new Error('This model voice is not available.'));
      return new Promise((resolve, reject) => {
        const audio = new Audio(`${import.meta.env.BASE_URL}assets/opening/audio/${manifest[id].file}`);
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
