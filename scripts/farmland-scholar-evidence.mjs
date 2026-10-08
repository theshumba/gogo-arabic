import fs from 'node:fs/promises';
import {createHash} from 'node:crypto';
export const FARMLAND_SCHOLAR_SOURCES=[
 'src/components/Opening/FarmlandScholarMoment.jsx','src/components/Opening/CampaignMoment.jsx','src/components/Opening/DistrictTrial.jsx','src/components/Opening/OpeningWorld.jsx',
 'src/data/oasis/farmlandWorldCurriculum.js','src/data/oasis/farmlandScholar.js','src/data/oasis/campaignJourney.js','src/data/oasis/districtTrials.js','src/data/oasis/harvestPlaces.js','src/data/opening/placements.js',
 'src/store/slices/openingSlice.js','src/store/slices/oasisJourneySlice.js','src/store/slices/demoSlice.js','src/services/saveManager.js',
 'scripts/verify-farmland-scholar-build.mjs','scripts/verify-farmland-scholar.mjs','scripts/farmland-scholar-evidence.mjs','scripts/opening-production-helpers.mjs','scripts/opening-browser-helpers.mjs',
];
export const farmlandScholarSourceHashes=async()=>Object.fromEntries(await Promise.all(FARMLAND_SCHOLAR_SOURCES.map(async path=>[path,createHash('sha256').update(await fs.readFile(path)).digest('hex')])));
