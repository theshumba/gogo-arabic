import weaversManifest from '../public/assets/opening/audio/bedouin-weavers-manifest.json' with {type:'json'};
import councilManifest from '../public/assets/opening/audio/council-manifest.json' with {type:'json'};
import eveningManifest from '../public/assets/opening/audio/evening-manifest.json' with {type:'json'};
import exchangeManifest from '../public/assets/opening/audio/exchange-manifest.json' with {type:'json'};
import makersManifest from '../public/assets/opening/audio/makers-manifest.json' with {type:'json'};
import provisionsManifest from '../public/assets/opening/audio/provisions-manifest.json' with {type:'json'};
import marketArrivalManifest from '../public/assets/opening/audio/market-arrival-manifest.json' with {type:'json'};
import archivesManifest from '../public/assets/opening/audio/archives-manifest.json' with {type:'json'};
import observatoryManifest from '../public/assets/opening/audio/observatory-manifest.json' with {type:'json'};
import scriptManifest from '../public/assets/opening/audio/script-manifest.json' with {type:'json'};
import catalogueManifest from '../public/assets/opening/audio/catalogue-manifest.json' with {type:'json'};
import bindersManifest from '../public/assets/opening/audio/binders-manifest.json' with {type:'json'};
import libraryManifest from '../public/assets/opening/audio/library-manifest.json' with {type:'json'};
import caravanManifest from '../public/assets/opening/audio/caravan-manifest.json' with {type:'json'};
import scholarsManifest from '../public/assets/opening/audio/scholars-manifest.json' with {type:'json'};
import soukManifest from '../public/assets/opening/audio/souk-manifest.json' with {type:'json'};
import soukMarketManifest from '../public/assets/opening/audio/souk-market-manifest.json' with {type:'json'};
import { firefox } from 'playwright';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import originalManifest from '../experiments/five/shared/audio/manifest.json' with { type: 'json' };
import roadManifest from '../public/assets/opening/audio/road-manifest.json' with { type: 'json' };
import groveManifest from '../public/assets/opening/audio/grove-manifest.json' with { type: 'json' };
import groveReadingManifest from '../public/assets/opening/audio/grove-reading-manifest.json' with { type: 'json' };
import springManifest from '../public/assets/opening/audio/spring-manifest.json' with { type: 'json' };
import springRouteManifest from '../public/assets/opening/audio/spring-route-manifest.json' with { type: 'json' };
const manifest = { ...weaversManifest, ...councilManifest, ...eveningManifest, ...exchangeManifest,...makersManifest, ...provisionsManifest, ...marketArrivalManifest, ...archivesManifest, ...observatoryManifest, ...scriptManifest, ...catalogueManifest, ...bindersManifest, ...originalManifest, ...roadManifest, ...groveManifest, ...groveReadingManifest, ...springManifest, ...springRouteManifest, ...soukManifest, ...soukMarketManifest, ...scholarsManifest, ...caravanManifest, ...libraryManifest };
const requested = process.env.GOGO_AUDIO_IDS?.split(',');
if(requested)assert(requested.every(id=>manifest[id]),'Every requested clip must be registered');

const base = (process.env.GOGO_BASE_URL || 'http://127.0.0.1:3131').replace(/\/$/, '');
const browser = await firefox.launch({ headless: true });
try {
  const page = await browser.newPage();
  await page.goto(`${base}/?mode=normal`);
  const clips = [];
  for (const [id, clip] of Object.entries(manifest).filter(([id]) => !requested || requested.includes(id))) {
    const result = await page.evaluate(async (url) => {
      const audio = new Audio(url); audio.muted = true; audio.playbackRate = 4;
      return new Promise((resolve, reject) => {
        const timer = setTimeout(() => { audio.pause(); reject(new Error(`Audio timeout: ${url}`)); }, 10000);
        audio.onerror = () => { clearTimeout(timer); reject(new Error(`Audio decode failed: ${url}, code ${audio.error?.code}`)); };
        audio.onended = () => { clearTimeout(timer); resolve({ duration: audio.duration, ended: audio.ended, source: audio.currentSrc }); };
        audio.play().catch((error) => { clearTimeout(timer); reject(error); });
      });
    }, `${base}/assets/opening/audio/${clip.file}`);
    assert.ok(result.ended && Number.isFinite(result.duration) && result.duration > 0); clips.push({ id, ...result });
  }
  const result = { browser: 'Firefox', actualMediaPlayback: true, muted: true, playbackRate: 4, clipsDecodedAndEnded: clips.length, source: 'Generated macOS Majed development voice; per-clip provenance in source manifests', nativeHumanReview: 'pending', base, clips };
  await fs.writeFile('/tmp/gogo-opening-audio-evidence.json', JSON.stringify(result, null, 2) + '\n');
  console.log(JSON.stringify({ ...result, clips: undefined }));
} finally { await browser.close(); }
