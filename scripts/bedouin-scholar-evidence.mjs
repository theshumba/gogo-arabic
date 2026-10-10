import fs from 'node:fs/promises';
import {createHash} from 'node:crypto';
export const BEDOUIN_SCHOLAR_SOURCES=[
 'src/components/Opening/BedouinScholarMoment.jsx','src/components/Opening/CampaignMoment.jsx','src/components/Opening/DistrictTrial.jsx','src/components/Opening/OpeningWorld.jsx',
 'src/data/oasis/bedouinWorldCurriculum.js','src/data/oasis/bedouinScholar.js','src/data/oasis/campaignJourney.js','src/data/oasis/districtTrials.js','src/data/oasis/bedouinDeparturePlaces.js','src/components/Opening/BedouinDepartureMoment.jsx','scripts/record-bedouin-scholar-normal.mjs','scripts/bedouin-scholar-art-fault-server.mjs','src/data/opening/placements.js',
 'src/store/slices/openingSlice.js','src/store/slices/oasisJourneySlice.js','src/store/slices/demoSlice.js','src/services/saveManager.js',
 'scripts/verify-bedouin-scholar-build.mjs','scripts/verify-bedouin-scholar.mjs','scripts/bedouin-scholar-evidence.mjs','scripts/bedouin-stories-public-helpers.mjs','src/data/opening/camera.js','scripts/opening-browser-helpers.mjs',
];
export const bedouinScholarSourceHashes=async()=>Object.fromEntries(await Promise.all(BEDOUIN_SCHOLAR_SOURCES.map(async path=>[path,createHash('sha256').update(await fs.readFile(path)).digest('hex')])));
