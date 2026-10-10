import fs from 'node:fs/promises';

// Preserve the runtime override order and generate a source-tree JSON import for Vite.
export const openingModelSources = [
  "public/assets/opening/audio/mountain-arrival-manifest.json",
  "public/assets/opening/audio/bedouin-departure-manifest.json",
  "public/assets/opening/audio/bedouin-stars-manifest.json",
  "public/assets/opening/audio/bedouin-stories-manifest.json",
  "public/assets/opening/audio/bedouin-weavers-manifest.json",
  "public/assets/opening/audio/bedouin-herds-manifest.json",
  "public/assets/opening/audio/bedouin-welcome-manifest.json",
  "public/assets/opening/audio/harvest-manifest.json",
  "public/assets/opening/audio/farm-workshops-manifest.json",
  "public/assets/opening/audio/animal-care-manifest.json",
  "public/assets/opening/audio/orchard-manifest.json",
  "public/assets/opening/audio/canal-manifest.json",
  "public/assets/opening/audio/farm-village-manifest.json",
  "public/assets/opening/audio/council-manifest.json",
  "public/assets/opening/audio/evening-manifest.json",
  "public/assets/opening/audio/exchange-manifest.json",
  "public/assets/opening/audio/makers-manifest.json",
  "public/assets/opening/audio/provisions-manifest.json",
  "public/assets/opening/audio/market-arrival-manifest.json",
  "public/assets/opening/audio/archives-manifest.json",
  "public/assets/opening/audio/observatory-manifest.json",
  "public/assets/opening/audio/script-manifest.json",
  "public/assets/opening/audio/catalogue-manifest.json",
  "public/assets/opening/audio/binders-manifest.json",
  "public/assets/opening/audio/library-manifest.json",
  "experiments/five/shared/audio/manifest.json",
  "public/assets/opening/audio/road-manifest.json",
  "public/assets/opening/audio/grove-manifest.json",
  "public/assets/opening/audio/grove-reading-manifest.json",
  "public/assets/opening/audio/spring-manifest.json",
  "public/assets/opening/audio/spring-route-manifest.json",
  "public/assets/opening/audio/souk-manifest.json",
  "public/assets/opening/audio/souk-market-manifest.json",
  "public/assets/opening/audio/scholars-manifest.json",
  "public/assets/opening/audio/caravan-manifest.json"
];
export async function writeOpeningAudioManifest() {
  const manifest = {};
  for (const path of openingModelSources) Object.assign(manifest, JSON.parse(await fs.readFile(new URL('../' + path, import.meta.url), 'utf8')));
  await fs.writeFile(new URL('../src/data/opening/audioModels.json', import.meta.url), JSON.stringify(manifest, null, 2) + '\n');
  return manifest;
}
