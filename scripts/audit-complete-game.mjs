import fs from 'node:fs/promises';
import { createServer } from 'vite';

// Records source coverage. Runtime results and human review stay separate.
const server = await createServer({ server: { middlewareMode: true, hmr: false, ws: false } });
try {
  const { ZONES, ZONE_ORDER } = await server.ssrLoadModule('/src/data/zones.js');
  const { INTERIORS } = await server.ssrLoadModule('/src/data/interiors.js');
  const { MAIN_QUESTLINE } = await server.ssrLoadModule('/src/data/mainQuestline.js');
  const { RECIPES } = await server.ssrLoadModule('/src/data/recipes.js');
  const { PROFESSIONS } = await server.ssrLoadModule('/src/data/professions.js');
  const { grammarLessons } = await server.ssrLoadModule('/src/data/grammar.js');
  const { default: alphabet } = await server.ssrLoadModule('/src/data/alphabet.json');
  const { BOSSES } = await server.ssrLoadModule('/src/data/bosses.js');
  const { default: vocabulary } = await server.ssrLoadModule('/src/data/vocabularyAll.js');
  const { READING_PASSAGES } = await server.ssrLoadModule('/src/data/readingPassages.js');
  const { conversationScenarios } = await server.ssrLoadModule('/src/data/conversationScenarios.js');
  const { ARABIC_LETTERS, WRITING_EXERCISES } = await server.ssrLoadModule('/src/data/arabicWritingData.js');
  const { POEMS } = await server.ssrLoadModule('/src/data/poems.js');
  const { POETRY_DEMO_PREVIEWS } = await server.ssrLoadModule('/src/services/poetryPreview.js');
  const { OPENING_PLACEMENTS } = await server.ssrLoadModule('/src/data/opening/placements.js');
  const quests = JSON.parse(await fs.readFile('src/data/quests.json', 'utf8'));
  const campaign = ZONE_ORDER.slice(0, 8);
  const coverage = {
    scope: { campaignWorlds: 8, campaignDistricts: 48, campaignMaps: [240, 360], postStoryDestinations: 16, postStoryMaps: [64, 96], reviewedCampaignWords: [800, 1200] },
    worlds: ZONE_ORDER.map((id) => {
      const zone = ZONES[id];
      const doors = (zone.interactables || []).filter((door) => INTERIORS[door.interiorId]);
      return { id, name: zone.name, kind: campaign.includes(id) ? 'campaign' : 'post-story',
        sourceStatus: campaign.includes(id) ? 'legacy-exterior-and-interiors' : 'placeholder',
        exteriorsPresent: 1, connectedInteriorIds: doors.map((door) => door.interiorId),
        authoredNPCsInExterior: zone.npcs?.length || 0,
        expandedDistrictsComplete: 0, expandedMapsComplete: 0, releaseReady: false,
        humanLanguageReview: 'not recorded', humanSceneReview: 'not inferred from source',
      };
    }),
    story: {
      runtimeQuestSource: 'src/data/quests.json', runtimeQuestCount: quests.length,
      authoredMainQuestSource: 'src/data/mainQuestline.js', authoredMainQuestCount: MAIN_QUESTLINE.length,
      authoredMainQuestWired: false,
      routeDependencies: campaign.map((id) => ({ zoneId: id, unlock: ZONES[id].unlock, exits: ZONES[id].exitTriggers || ZONES[id].exits || [] })),
      runtimeQuestDependencies: quests.map((q) => ({ id: q.id, zone: q.zone, prerequisites: q.prerequisites || [] })),
      authoredMainQuestDependencies: MAIN_QUESTLINE.map((q) => ({ id: q.id, zone: q.zone, prerequisites: q.prerequisites || [] })),
    },
    opening: { routes: ['/opening', '/opening?mode=demo'], sharedPlacements: 'src/data/opening/placements.js',
      runtime: 'Thirty-five native places across Palm Village, Palm Groves, Spring, Souk and Scholars’ Quarter connected in normal/demo. Shared production clock, native work-station walking, full requests, a pond listening walk, neighbour stock and water visits, household delivery and previewed original-save reconciliation. These remain intermediate parts of Palm Village, Palm Groves and the Spring, not complete districts.',
      connectedDemoMaps: Object.values(OPENING_PLACEMENTS.maps).map((map) => ({ id: map.mapId, districtId: map.districtId,
        people: map.people.map((person) => person.id), portals: map.interactions.filter((item) => item.warp).map((item) => ({ id: item.id, to: OPENING_PLACEMENTS.maps[item.warp.to].mapId })),
        supports: map.supports.map((item) => item.id), languageReview: map.review.language, releaseReady: false })),
      browserEvidence: 'docs/complete-game/demo-opening-evidence.json',
      normalBrowserEvidence: 'docs/complete-game/normal-opening-evidence.json',
      trial: 'Normal village: all sixteen taught; Groves, Spring and Souk: twenty taught in each; 97% strong with delayed independent recall in the practised modality, perfect-answer pass and calm mode. Demo skips create story consequences only.',
      learningEvidence: 'Heard, taught, assisted and independent listening/reading records are separate. Recording is optional and unscored; context recall is not established transfer.',
      originalSaves: 'Explicit previewed copy or progress-file import, with one recoverable previous opening; original strong flags create no new FSRS evidence.',
      modelVoice: '42 existing, two road, sixteen Groves and eleven Groves reading/dialogue and nineteen Spring word/letter and twelve Spring route/dialogue and twenty-five Souk word/letter/dialogue plus fifteen changed-price and ten Scholars word/letter Majed placeholder clips; native human recordings/review pending.',
      work: { source: 'src/data/oasis/life.js', simulation: 'src/game/living/simulation.js', save: 'oasisLife leaf in scoped Redux root', clock: 'time.totalGameMinutes; weather/schedule projection shares it', workers: 'NativeGridWalker station paths with reserved standing and destination cells; cross-world commutes pending', language: 'Heard complete requests have separate world-cued attempt records; no word FSRS or speech score', demoBrowserEvidence: 'docs/complete-game/oasis-work-evidence.json', normalBrowserEvidence: 'docs/complete-game/oasis-work-normal-evidence.json', nativeReview: 'pending' },
      northRoad: { source: 'src/data/oasis/roadPlaces.js', curriculum: 'src/data/oasis/roadCurriculum.js', save: 'oasisJourney story/control leaf plus opening word/letter evidence', activities: ['running sign, phone toggle and held Shift', 'directed ledge hop with checked landing and western return', 'supported straw and eligible seventh letter nun'], evidence: 'docs/complete-game/north-road-evidence.json', villageTrial: 'unchanged sixteen words', nativeReview: 'pending' },
      palmGroves: { source: 'src/data/oasis/grovePlaces.js', curriculum: 'src/data/oasis/groveCurriculum.js', reading: 'src/data/oasis/groveReading.js', activities: ['ring request, journal, finding and return', 'seedling watering after real channel repair', 'ten taught counting words and finite heard-quantity job', 'carried order and supported storehouse consequence', 'three contextual bare-word labels', 'three moon-letter definite-article examples', 'four-turn request, follow-up and practised clarification', 'repeat the same current quantity', 'twenty-word perfect trial with delayed independent recall'], additionalWordIds: ['khatam', 'raml', ...Array.from({ length: 10 }, (_, i) => `num_${i + 1}`)], nativeDistinctWords: 35, evidence: 'docs/complete-game/palm-groves-reading-evidence.json', language: 'World-cued counts, reading visits and supported article study do not strengthen FSRS. Selected or recorded replies do not assess speech or establish unscripted interaction. Eight district words are reused; language, audio and scene review remain pending.', releaseReady: false },
      spring: { source: 'src/data/oasis/springPlaces.js', curriculum: 'src/data/oasis/springCurriculum.js', learningEvidence: 'docs/complete-game/spring-learning-evidence.json', nativeDistinctWords: 47, route: 'src/data/oasis/springRoute.js', routeEvidence: 'docs/complete-game/spring-route-evidence.json', save: 'additive validated oasisJourney.spring leaf with bounded route record', activities: ['five connected places and return routes, in either Groves/Spring order', 'heard water request, wrong-choice help, single held and delivered jar', 'remembered ledge and outer-cave discoveries', 'optional unscored local echo recording beside existing model words', 'independent demo travel, reveal/skip and Spring reset', 'animated native waterfall frames with reduced-motion support', 'four contextual study spots with twenty district words, twelve new definitions and seven eligible letter steps', 'supported cloth samples, native position diagrams and moon notes', 'perfect twenty-word Spring trial and independent district completion', 'four-turn modelled conversation, follow-up and actual replay for clarification', 'three painted outlets compared by taught position and colour words', 'finite source opening, watered reed-bank bed and remembered return report'], evidence: 'docs/complete-game/spring-evidence.json', language: 'Existing water/camel/pond words and water request are reused. World-cued supply choices and optional recordings do not grant FSRS strength or speech assessment. Spring words and its seven single-unknown letter steps use the existing teaching/review foundation; delayed independent recall and the practised modality gate its twenty-word trial. The route conversation introduces supported complete reply models; all three landmark/colour comparisons require taught words and completed model playback. Context selections and optional local recording metadata do not change word/letter/trial evidence or assess speech. Twelve original dialogue clips and text remain pending qualified/native review. Less-supported production and unfamiliar transfer remain required.', sceneReview: 'pending-owner-review', nativeReview: 'pending', releaseReady: false },
      souk:{ source:'src/data/oasis/soukPlaces.js',curriculum:'src/data/oasis/soukCurriculum.js',story:'src/data/oasis/souk.js',save:'additive validated oasisJourney.souk leaf',nativeDistinctWords:58,letterSteps:24,activities:['both Groves/Spring trials join from either route','nine connected shared native places','six-turn quote, actual repeat, offer, quantity, payment and thanks','constrained Arabic writing before reply models','single bounded eight-coin purchase and supported stock movement','repaired cupboard key, three heard weave strips and five-game-minute baking','finite three-part meal table and remembered conclusion','independent demo travel/skips/reset and perfect normal twenty-word trial'],evidence:'docs/complete-game/souk-evidence.json',language:'Writing matches a familiar practised phrase without storing free text. Model use and selections are supported. Shopping/craft attempts do not change word strength or assess speech; no unfamiliar transfer is established. Eleven new definitions and twenty-five new generated clips await qualified/native review.',returnPrices:{source:'src/data/oasis/soukMarket.js',save:'additive bounded souk.market leaf; older meal saves default it',evidence:'docs/complete-game/souk-prices-evidence.json',readerEvidence:'docs/complete-game/souk-prices-reader-evidence.json',authoredQuoteSets:3,goodsPriceCombinations:9,voiceClips:15,description:'Hidden quote text, actual requested repeat, taught-word gates, changing prices and choice positions, constrained written price before models, supported native card projection, remembered report and optional return variation. No currency reward, FSRS, letter, trial or spoken evidence. True unfamiliar transfer and qualified review remain pending.'},sceneReview:'pending-owner-review',nativeReview:'pending',releaseReady:false},
      scholars:{source:'src/data/oasis/scholarsPlaces.js',curriculum:'src/data/oasis/scholarsCurriculum.js',story:'src/data/oasis/scholars.js',save:'additive bounded oasisJourney.scholars leaf; older journey imports default it',nativeDistinctWords:63,definedLetterSteps:29,connectedNewLetterSteps:5,activities:['five native places after the actual Souk trial','five last letter steps in approved order','three catalogue labels with supported selection or constrained familiar writing','visible supported labels, partial reload and remembered report','unscored transient name-writing paper','three verbatim locally checked Quran word pages','arbitrary demo travel, skip/reveal/report and scoped reset'],evidence:'docs/complete-game/scholars-evidence.json',readerEvidence:'docs/complete-game/scholars-reader-evidence.json',remaining:['Kenmi gazelle encounter and ghayn step','expanded twenty-word curriculum and completed Quarter story','additional planned writing-room place','district trial with its full final content','Caravan Road connection'],language:'Five additions reuse the approved path and local vocabulary. Book and three reuse earlier definitions/audio. Catalogue choices or written familiar nouns and Quran page visits do not assess speech or unfamiliar transfer or change FSRS strength. Three verses copy the local Quran verbatim with a checked token and source hash; no verse count, translation or generated recitation. Arabic/voices and teaching require qualified/native review.',releaseReady:false},
      villageVisits: { source: 'src/data/oasis/villageLife.js', save: 'villageLife leaf in scoped Redux root', activities: ['three-object heard pond walk', 'two supported stock placements', 'four-turn greeting/request/offering/thanks', 'household delivery return'], evidence: 'docs/complete-game/village-visits-evidence.json', language: 'World-cued attempts only; model offering is assisted, optional recording is unassessed. No FSRS, word strength or demo learning evidence.', people: 'Authored daytime/evening locations; cross-world commutes pending', nativeReview: 'pending' },
    },
    learning: { approvedOpening: 'experiments/five/shared/core.js', campaignIntegration: 'Thirty-five native places connected in normal/demo with additive opening/work/village/journey saves and three remembered village activities; shared wider campaign curriculum integration pending.', qualifiedReview: 'pending', measuredPlaytime: 'pending',
      alphabetLetters: alphabet.meta.totalLetters, alphabetLessons: alphabet.letters.length, grammarLessons: grammarLessons.length,
      existingPracticeBanks: { readingPassages: READING_PASSAGES.length, conversationScenarios: conversationScenarios.length,
        writingLetters: ARABIC_LETTERS.length, writingWords: WRITING_EXERCISES.connected.length, writingPhrases: WRITING_EXERCISES.phrases.length,
        runtimeIntegration: 'Accessible through owner demo; full campaign learning integration pending.', qualifiedReview: 'not recorded', speakingAssessment: 'not established by selected or revealed responses',
      },
      poetryDrafts: POEMS.map((poem) => ({ id: poem.id, demoPreview: POETRY_DEMO_PREVIEWS.has(poem.id), textAndAttributionVerified: false, qualifiedReview: 'pending', releaseReady: false })),
      retentionEstimate: 'New and malformed cards return zero. Opening readiness additionally needs delayed independent recall in its practised listening/reading modality; wider campaign evidence remains pending.',
      legacyDuels: BOSSES.map((boss) => ({ id: boss.id, category: boss.category, availablePracticeWords: vocabulary.filter((word) => word.category === boss.category).length, releaseReady: false })),
    },
    activities: { professionDepth: 'pending', recipes: Object.keys(RECIPES).length,
      professions: Object.values(PROFESSIONS).map((profession) => ({ id: profession.id, recipes: Object.values(RECIPES).filter((recipe) => recipe.professionId === profession.id).length, qualifiedReview: 'pending' })),
      starterRecipes: Object.values(RECIPES).filter((recipe) => recipe.reviewStatus).map((recipe) => ({ id: recipe.id, professionId: recipe.professionId, reviewStatus: recipe.reviewStatus })),
    },
  };
  await fs.mkdir('docs/complete-game', { recursive: true });
  await fs.writeFile('docs/complete-game/coverage.json', JSON.stringify(coverage, null, 2) + '\n');
  console.log(JSON.stringify({ worlds: coverage.worlds.length, runtimeQuests: quests.length, authoredMainQuests: MAIN_QUESTLINE.length, connectedInteriors: coverage.worlds.reduce((n, w) => n + w.connectedInteriorIds.length, 0), generatedRegistryInteriors: Object.keys(INTERIORS).length }));
} finally { await server.close(); }
