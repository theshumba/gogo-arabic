import exchangeManifest from '../../public/assets/opening/audio/exchange-manifest.json' with {type:'json'};
import makersManifest from '../../public/assets/opening/audio/makers-manifest.json' with {type:'json'};
import provisionsManifest from '../../public/assets/opening/audio/provisions-manifest.json' with {type:'json'};
import marketArrivalManifest from '../../public/assets/opening/audio/market-arrival-manifest.json' with {type:'json'};
import archivesManifest from '../../public/assets/opening/audio/archives-manifest.json' with {type:'json'};
import observatoryManifest from '../../public/assets/opening/audio/observatory-manifest.json' with {type:'json'};
import scriptManifest from '../../public/assets/opening/audio/script-manifest.json' with {type:'json'};
import catalogueManifest from '../../public/assets/opening/audio/catalogue-manifest.json' with {type:'json'};
import bindersManifest from '../../public/assets/opening/audio/binders-manifest.json' with {type:'json'};
import libraryManifest from '../../public/assets/opening/audio/library-manifest.json' with {type:'json'};
import caravanManifest from '../../public/assets/opening/audio/caravan-manifest.json' with {type:'json'};
import scholarsManifest from '../../public/assets/opening/audio/scholars-manifest.json' with {type:'json'};
import soukManifest from '../../public/assets/opening/audio/souk-manifest.json' with { type:'json' };
import soukMarketManifest from '../../public/assets/opening/audio/souk-market-manifest.json' with {type:'json'};
import openingManifest from '../../experiments/five/shared/audio/manifest.json' with { type: 'json' };
import roadManifest from '../../public/assets/opening/audio/road-manifest.json' with { type: 'json' };
import groveManifest from '../../public/assets/opening/audio/grove-manifest.json' with { type: 'json' };
import groveReadingManifest from '../../public/assets/opening/audio/grove-reading-manifest.json' with { type: 'json' };
import springManifest from '../../public/assets/opening/audio/spring-manifest.json' with { type: 'json' };
import springRouteManifest from '../../public/assets/opening/audio/spring-route-manifest.json' with { type: 'json' };
const manifest = { ...exchangeManifest, ...makersManifest, ...provisionsManifest, ...marketArrivalManifest, ...archivesManifest, ...observatoryManifest, ...scriptManifest, ...catalogueManifest, ...bindersManifest, ...libraryManifest, ...openingManifest, ...roadManifest, ...groveManifest, ...groveReadingManifest, ...springManifest, ...springRouteManifest, ...soukManifest, ...soukMarketManifest, ...scholarsManifest, ...caravanManifest };

// Existing generated Majed clips. Native recordings and review remain required before release.
export function createOpeningAudio() {
  let current = null, cancel = null;
  const stop = () => { current?.pause(); cancel?.(); current = null; cancel = null; };
  return {
    stop,
    play(id) {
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
