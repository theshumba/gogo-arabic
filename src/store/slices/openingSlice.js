import { createSlice } from '@reduxjs/toolkit';
import { freshOpeningLearning, WORDS, LETTERS, openingProgress, applyOpeningAnswer, nextOpeningLetter, reuseOpeningToolWord } from '../../data/opening/learning.js';
import { importOpeningExperiment } from '../../data/opening/import.js';
import { NATIVE_TRIALS } from '../../data/oasis/districtTrials.js';
import { OPENING_PLACE_IDS } from '../../data/opening/placements.js';
import { retainOpeningTrialHistory } from '../../data/opening/trialHistory.js';

const slice = createSlice({ name: 'opening', initialState: freshOpeningLearning(), reducers: {
  startOpening(state) { state.started = true; },
  // New game in the rebuilt game (/play): back to a fresh opening, nothing kept.
  // The shelf verifies structure, trial contents and checksum before dispatch.
  restoreJourney(state,{payload}) {
    if(payload?.version === 1 && payload.facts && payload.words && Array.isArray(payload.attempts)) return payload;
  },
  resetOpening() { return freshOpeningLearning(); },
  importOriginalOpening(state, { payload }) {
    const next = importOpeningExperiment(payload.text, payload.variant, payload.at);
    const { importBackup, ...previous } = JSON.parse(JSON.stringify(state));
    return { ...next, importBackup: previous };
  },
  restoreBeforeOpeningImport(state) { if (state.importBackup) return state.importBackup; },
  setOpeningPosition(state, { payload }) {
    const { map, position } = payload || {};
    if (!OPENING_PLACE_IDS.includes(map) || !Number.isInteger(position?.x) || !Number.isInteger(position?.y) || !['up', 'down', 'left', 'right'].includes(position.dir)) return;
    state.map = map; state.position = position;
  },
  setOpeningProfile(state, { payload }) { if (['beginner', 'letters', 'reader'].includes(payload)) { state.profile = payload; state.showSupport = payload !== 'reader'; } },
  setOpeningSupport(state, { payload }) { state.showSupport = Boolean(payload); },
  rememberBedouinDeparture(state) {if(state.facts.campStarsPassed)state.facts.campDepartureReady=true;},
  rememberMountainArrival(state) {if(state.facts.campMasterPassed)state.facts.mountainArrivalReady=true;},
  rememberCoastalPlayerIntegration(state,{payload}){const before={coastalTravel:'coastalBoatyard',coastalIslets:'coastalTravel',coastalDeliveries:'coastalIslets',coastalVoyage:'coastalDeliveries',palaceArrival:'coastalMaster',palaceChancery:'palaceArrival',palaceGallery:'palaceChancery',palaceGardens:'palaceGallery',palaceCouncil:'palaceGardens',palaceAudience:'palaceCouncil'}[payload];if(before&&state.facts[before+'Passed'])state.facts[payload+'Ready']=true;},
  rememberCoastalBoatyard(state) {if(state.facts.coastalArrivalPassed)state.facts.coastalBoatyardReady=true;},
  rememberCoastalArrival(state) {if(state.facts.mountainMasterPassed)state.facts.coastalArrivalReady=true;},
  rememberMountainPass(state) {if(state.facts.mountainShelterPassed)state.facts.mountainPassReady=true;},
  rememberMountainShelter(state) {if(state.facts.mountainWeatherPassed)state.facts.mountainShelterReady=true;},
  rememberMountainWeather(state) {if(state.facts.mountainHearthPassed)state.facts.mountainWeatherReady=true;},
  rememberMountainHearth(state) {if(state.facts.mountainHealerPassed)state.facts.mountainHearthReady=true;},
  rememberMountainHealer(state) {if(state.facts.mountainArrivalPassed)state.facts.mountainHealerReady=true;},
  rememberBedouinStars(state) {if(state.facts.campStoriesPassed)state.facts.campStarsReady=true;},
  rememberBedouinStories(state) {if(state.facts.campWeaversPassed)state.facts.campStoriesReady=true;},
  rememberBedouinWeavers(state) {if(state.facts.campHerdsPassed)state.facts.campWeaversReady=true;},
  rememberBedouinHerds(state) {if(state.facts.campWelcomePassed)state.facts.campHerdsReady=true;},
  rememberBedouinWelcome(state) {if(state.facts.farmlandMasterPassed)state.facts.campWelcomeReady=true;},
  rememberHarvest(state) {if(state.facts.farmWorkshopsPassed)state.facts.harvestReady=true;},
  rememberFarmWorkshops(state) {if(state.facts.animalCarePassed)state.facts.farmWorkshopsReady=true;},
  rememberAnimalCare(state) {if(state.facts.orchardPassed)state.facts.animalCareReady=true;},
  rememberOrchard(state) {if(state.facts.canalPassed)state.facts.orchardReady=true;},
  rememberCanal(state) {if(state.facts.farmVillagePassed)state.facts.canalReady=true;},
  rememberFarmVillage(state) {if(state.facts.marketMasterPassed)state.facts.farmVillageReady=true;},
  rememberCouncil(state) {if(state.facts.eveningPassed)state.facts.councilReady=true;},
  rememberEvening(state) {if(state.facts.exchangePassed)state.facts.eveningReady=true;},
  rememberExchange(state) {if(state.facts.makersPassed)state.facts.exchangeReady=true;},
  rememberMakers(state) {if(state.facts.provisionsPassed)state.facts.makersReady=true;},
  rememberProvisions(state) {if(state.facts.marketArrivalPassed)state.facts.provisionsReady=true;},
  rememberMarketArrival(state) {if(state.facts.libraryMasterPassed)state.facts.marketArrivalReady=true;},
  rememberArchives(state) {if(state.facts.observatoryPassed)state.facts.archivesReady=true;},
  rememberObservatory(state) {if(state.facts.scriptPassed)state.facts.observatoryReady=true;},
  rememberScriptSchool(state) {if(state.facts.cataloguePassed)state.facts.scriptReady=true;},
  rememberCatalogue(state) {if(state.facts.bindersPassed)state.facts.catalogueReady=true;},
  rememberBinders(state) {if(state.facts.libraryEntrancePassed)state.facts.bindersReady=true;},
  rememberLibraryEntrance(state) {if(state.facts.oasisMasterPassed)state.facts.libraryEntranceReady=true;},
  rememberCaravanSurvey(state) {if(state.facts.scholarsPassed)state.facts.caravanSurveyed=true;},
  completeWorkTurn(state, { payload }) {
    const {trade,turn} = payload || {};
    if (!state.facts.boundManuscript || !['cook','calligrapher','blacksmith','herbalist','weaver','builder'].includes(trade)) return;
    if (!Number.isInteger(turn) || turn < 0 || turn >= 9 || turn !== (state.work?.[trade] || 0)) return;
    state.work ||= {};
    state.work[trade] = turn + 1;
  },
  setOpeningFact(state, { payload }) {
    if (payload === 'boundManuscript' && state.facts.royalMasterPassed) state.facts.boundManuscript = true;
    if (['errand', 'metMum', 'greetedFatima', 'readSign'].includes(payload)) state.facts[payload] = true;
    if (typeof payload === 'string' && /^supper[0-6]$/.test(payload) && state.facts.delivered) {
      state.facts[payload]=true;
      if (Array.from({length:7},(_,i)=>state.facts['supper'+i]).every(Boolean))state.facts.supperBook=true;
    }
    const routes = ['loafHome','loafShared','loafLayla'];
    if (routes.includes(payload) && state.facts.bread && !state.facts.delivered && !routes.some(k=>state.facts[k])) state.facts[payload] = true;
    const morning = {
      basketKnot:'errand', sawLoaf:'errand', openedKnot:'basketKnot', toldFaris:'royalMasterPassed', heardMumRoad:'boundManuscript',
      promisedLoaf: 'errand', cup: 'errand', reservedLoaf: 'promisedLoaf', toldKhadija: 'reservedLoaf',
      springVisit: 'delivered', checkedBank: 'metKhadija', askedAgain: 'delivered',
      gaveWater: 'springFlowing', guideRetry: 'springFlowing', guideHelp: 'springFlowing', guidedSami: 'springFlowing',
    };
    // Earlier homecomings already gave Mum’s answer at the door. Keep
    // their Coast promises open, even if this fact is dispatched again.
    if (payload === 'heardMumRoad' && state.facts.boundManuscript && !state.facts.heardMumRoad)
      state.facts.seaLetterNeeded = true;
    if (Object.hasOwn(morning, payload) && state.facts[morning[payload]]) state.facts[payload] = true;
    if (payload === 'bread' && state.facts.errand) state.facts.bread = true;
    if (payload === 'delivered' && state.facts.bread) state.facts.delivered = true;
    if (payload === 'metOmarOnRoad' && state.facts.roadOpen) state.facts.metOmarOnRoad = true;
    if (payload === 'foundBag' && state.facts.roadOpen) state.facts.foundBag = true;
    if (payload === 'returnedBag' && state.facts.foundBag) state.facts.returnedBag = true;
    // The Palm Groves (src/revamp/story/groves.js)
    if (['metOmarGroves', 'foundRing', 'askedGate'].includes(payload) && state.facts.roadOpen) state.facts[payload] = true;
    if (payload === 'returnedRing' && state.facts.foundRing) state.facts.returnedRing = true;
    if (payload === 'channelOpen' && state.facts.askedGate) state.facts.channelOpen = true;
    // The Spring (src/revamp/story/spring.js)
    if (payload === 'metKhadija' && (state.facts.grovesPassed || state.facts.springVisit)) state.facts.metKhadija = true;
    if (payload === 'springFlowing' && state.facts.metKhadija) state.facts.springFlowing = true;
    // The Souk (src/revamp/story/souk.js)
    if (payload === 'metHassanSouk' && state.facts.springPassed) state.facts.metHassanSouk = true;
    if (['price_asal', 'price_qumash', 'price_sabun'].includes(payload) && state.facts.metHassanSouk) state.facts[payload] = true;
    if (payload === 'priceCard' && ['price_asal', 'price_qumash', 'price_sabun'].every((f) => state.facts[f])) state.facts.priceCard = true;
    // The Scholars' Quarter (src/revamp/story/scholars.js)
    if (payload === 'metIbrahim' && state.facts.soukPassed) state.facts.metIbrahim = true;
    if (['label_kitab', 'label_qalam', 'label_dhahab'].includes(payload) && state.facts.metIbrahim) state.facts[payload] = true;
    if (payload === 'catalogueDone' && ['label_kitab', 'label_qalam', 'label_dhahab'].every((f) => state.facts[f])) state.facts.catalogueDone = true;
    // The Caravan Road (src/revamp/story/caravan.js)
    if (payload === 'metRashid' && state.facts.scholarsPassed) state.facts.metRashid = true;
    const stops = { stop_north: 'metRashid', stop_east: 'stop_north', stop_west: 'stop_east', caravanSurveyed: 'stop_west' };
    if (stops[payload] && state.facts[stops[payload]]) state.facts[payload] = true;
    // The Ancient Library entrance (src/revamp/story/library.js)
    if (payload === 'camelShelf') state.facts.camelShelf = true;
    const f = state.facts;
    if (payload === 'camelSlip' && (f.given_a || f.cataloguePassed)) f.camelSlip = true;
    if (['camelRead','camelBasil','camelAmended'].includes(payload) && f.camelSlip) f[payload] = true;
    if (payload === 'camelByPaper' && f.camelRead) f.camelByPaper = true;
    if (payload === 'camelByVoice' && f.camelBasil) f.camelByVoice = true;
    if (payload === 'camelProved' && (f.camelByPaper || f.camelByVoice)) f.camelProved = true;
    if (payload === 'camelPartners' && f.camelProved) f.camelPartners = true;
    if (payload === 'camelListened' && f.camelPartners) f.camelListened = true;
    if (payload === 'camelWaiting' && f.camelProved) f.camelWaiting = true;
    if (payload === 'camelFiled' && f.camelShelf && f.camelProved) f.camelFiled = true;
    // The guard cannot retell things the player only did after he wrote his account.
    if (payload === 'toldFaris' && f.toldFaris && !f.farisDated) {
      f.farisDated = true;
      for (const event of ['sawLoaf','openedKnot','reservedLoaf','guidedSami','camelFiled','jarStory'])
        if (f[event]) f['then_'+event] = true;
    }
    if (payload === 'farisCorrection' && f.royalMasterPassed) f.farisCorrection = true;
    if (payload === 'farisRecited' && f.toldFaris) f.farisRecited = true;
    if (payload === 'farisHelp' && f.toldFaris) f.farisHelp = true;
    const titles = ['farisBasket','farisDoor','farisRoad'];
    if (titles.includes(payload) && f.farisRecited && !titles.some(k=>f[k])) f[payload] = true;
    const carriers = ['jarViaMazhar','jarViaRida','jarViaMunawar','jarViaSanaa'];
    if (f.mountainMasterPassed && !carriers.some(k=>f[k]) && carriers.includes(payload)) f[payload] = true;
    if (payload === 'jarRepaired' && f.mountainMasterPassed) f.jarRepaired = true;
    if (payload === 'jarUnwrapped' && carriers.some(k=>f[k])) f.jarUnwrapped = true;
    if (payload === 'jarStory' && f.jarUnwrapped) f.jarStory = true;
    if (payload === 'jarMother' && f.jarStory) f.jarMother = true;
    if (payload === 'jarHome' && f.jarUnwrapped) f.jarHome = true;
    if (payload === 'jarAnswered' && f.jarStory && f.heardMumRoad) f.jarAnswered = true;
    if (payload === 'metHuda' && state.facts.oasisMasterPassed) state.facts.metHuda = true;
    for (const v of ['leen', 'ruba', 'mazin']) {
      if (payload === `sent_${v}` && state.facts.metHuda) state.facts[payload] = true;
      if (payload === `met_${v}` && state.facts[`sent_${v}`]) state.facts[payload] = true;
    }
    // The rest of the Ancient Library (src/revamp/story/binders, catalogue, script, observatory, archives)
    const chain = {
      metRafiq: 'libraryEntrancePassed', gotPages: 'metRafiq', driedPages: 'gotPages', boundBook: 'driedPages',
      metDima: 'bindersPassed', copy_a: 'metDima', copy_b: 'metDima', copy_c: 'metDima', given_a: 'copy_a', given_b: 'copy_b', given_c: 'copy_c',
      metTasnim: 'cataloguePassed', notesWritten: 'metTasnim', note_salim: 'notesWritten', note_wafa: 'notesWritten', note_hamid: 'notesWritten', studiedAgreement: 'metTasnim',
      metHani: 'scriptPassed', publishedViews: 'metHani',
      metLatif: 'observatoryPassed', dateRestored: 'metLatif', accountsFiled: 'metLatif', sealsMatched: 'metLatif', recordsStudied: 'metLatif',
    };
    if (chain[payload] && state.facts[chain[payload]]) state.facts[payload] = true;
    // District errands built with src/revamp/story/district.js: step n needs step n-1; step 0 needs the trial's gate.
    const step = /^step:([A-Za-z_]+):(\d+)$/.exec(payload);
    if (step) {
      const n = Number(step[2]), prev = n === 0 ? NATIVE_TRIALS[step[1]]?.gate : `step:${step[1]}:${n - 1}`;
      if (prev && state.facts[prev]) state.facts[payload] = true;
    }
  },
  hearOpeningWord(state, { payload }) {
    const { id, at } = payload || {};
    if (!WORDS[id] || !Number.isFinite(at)) return;
    state.words[id] ??= { modalities: {} };
    state.words[id].heardAt ??= at;
  },
  teachOpeningWord(state, { payload }) {
    const { id, modality, at, context } = payload || {};
    if (!WORDS[id] || !['listen', 'read'].includes(modality) || !Number.isFinite(at) || !state.words[id]?.heardAt) return;
    const word = state.words[id];
    word.taughtAt ??= at; word.primary ??= modality; word.context ??= context;
    word.modalities[modality] ??= { taughtAt: at, assisted: 0, independent: 0 };
  },
  // A silent review uses a written prompt with English choices. Preserve the listening card.
  useWrittenPrompt(state, {payload}) {
    const word = state.words[payload];
    if (!word?.taughtAt || word.primary !== 'listen') return;
    word.modalities.read ??= { taughtAt: word.taughtAt, assisted: 0, independent: 0 };
    word.primary = 'read';
  },
  answerOpeningWord(state, { payload }) { applyOpeningAnswer(state, payload || {}); },
  recognizeOpeningLetter(state, { payload }) {
    const { letter, correct } = payload || {};
    const step = LETTERS.find((item) => item.letter === letter);
    if (LETTERS.indexOf(step) >= 6 && (!state.words[step.word]?.taughtAt || nextOpeningLetter(state, step.word)?.letter !== letter)) return;
    if (correct && LETTERS.some((step) => step.letter === letter)) state.letters[letter] = { recognized: true };
  },
  recordOpeningExchange(state, { payload }) {
    const { id, modality, at } = payload || {};
    if (!['sabahReply', 'salamReply', 'wantBread', 'shukranJazilan'].includes(id) || !['selected', 'recorded'].includes(modality) || !Number.isFinite(at)) return;
    state.exchanges[id] ??= {}; state.exchanges[id][modality] = at;
    // A selected reply or recording is never a pronunciation score or an independent spoken assessment.
  },
  recordOpeningVoice(state, { payload }) {
    if (WORDS[payload.id] && state.words[payload.id]?.taughtAt && Number.isFinite(payload.at)) state.words[payload.id].recordedAt = payload.at;
  },
  recordOpeningRequest(state, { payload }) {
    const target = payload.phrase === 'wantWater' ? 'maa' : payload.phrase === 'wantBread' ? 'khubz' : null;
    if (!target || !state.words[target]?.taughtAt || !payload.played || !['maa', 'khubz'].includes(payload.selectedWord) || !Number.isFinite(payload.at) || typeof payload.token !== 'string' || !['backlanes', 'grovechannel'].includes(payload.map)) return;
    state.requests ??= [];
    if (state.requests.some((attempt) => attempt.token === payload.token)) return;
    state.requests = [...state.requests, { token: payload.token, word: target, phrase: payload.phrase, selectedWord: payload.selectedWord, correct: payload.selectedWord === target, assisted: Boolean(payload.assisted), at: payload.at, context: payload.map, task: 'heard-request-with-world-cues' }].slice(-24);
    // A complete request with visible world cues is separate evidence. It never strengthens an isolated word or scores speech.
  },
  startOpeningTrial(state, { payload }) {
    if (!Number.isFinite(payload?.at) || typeof payload.token !== 'string' || typeof payload.calm !== 'boolean' || !payload.token || ![undefined, ...Object.keys(NATIVE_TRIALS)].includes(payload.district)) return;
    const districtId = payload.district || 'village', district = NATIVE_TRIALS[districtId];
    if (state.trial?.status === 'active' || !state.facts.delivered || !state.facts[district.gate] || district.requires?.some((fact) => !state.facts[fact]) || !openingProgress(state, payload.at, district).ready) return;
    const ids = payload.words;
    if (!Array.isArray(ids) || ids.length !== district.words.length || new Set(ids).size !== ids.length || ids.some((id) => !district.words.includes(id))) return;
    state.trial = { district: districtId, id: payload.token, status: 'active', words: ids, index: 0, missed: [], startedAt: payload.at, deadline: payload.calm ? null : payload.at + ids.length * 20000 };
  },
  answerOpeningTrial(state, { payload }) {
    const trial = state.trial;
    if (trial?.status !== 'active' || trial.words[trial.index] !== payload.id) return;
    if (trial.deadline && payload.at > trial.deadline) {
      for (const id of trial.words.slice(trial.index)) {
        const record = state.words[id].modalities[state.words[id].primary];
        record.lastCorrect = false; delete record.delayedRecallAt; record.dueAt = payload.at + 30000;
      }
      trial.missed.push(...trial.words.slice(trial.index)); trial.index = trial.words.length;
    }
    else {
      const modality = state.words[payload.id]?.primary;
      if (!applyOpeningAnswer(state, { ...payload, modality, kind: 'trial' })) return;
      if (!payload.correct || payload.assisted) trial.missed.push(payload.id);
      trial.index++;
    }
    if (trial.index === trial.words.length) {
      trial.status = trial.missed.length ? 'not-yet' : 'passed';
      if (trial.status === 'passed') state.facts[NATIVE_TRIALS[trial.district || 'village'].fact] = true;
      state.trialHistory = retainOpeningTrialHistory(state.trialHistory, { id: trial.id, district: trial.district || 'village', status: trial.status, missed: trial.missed, completedAt: payload.at });
    }
  },
  shelveOpeningTrial(state, {payload}) {
    if(state.trial?.status === 'active' && state.trial.id === payload) state.trial = null;
  },
  leaveOpeningTrial(state) { if (state.trial?.status !== 'active') state.trial = null; },
} });
export const { shelveOpeningTrial, useWrittenPrompt, completeWorkTurn, startOpening, setOpeningPosition, setOpeningProfile, setOpeningSupport, setOpeningFact, hearOpeningWord, teachOpeningWord, answerOpeningWord,
  recognizeOpeningLetter, recordOpeningExchange, startOpeningTrial, answerOpeningTrial, leaveOpeningTrial } = slice.actions;
export const {rememberCoastalPlayerIntegration,rememberCoastalBoatyard}=slice.actions;
export const { recordOpeningVoice } = slice.actions;
export const { resetOpening, restoreJourney } = slice.actions;
export const { recordOpeningRequest } = slice.actions;
export const { importOriginalOpening, restoreBeforeOpeningImport } = slice.actions;
export default (state, action) => slice.reducer(reuseOpeningToolWord(state), action);

export const {rememberCaravanSurvey}=slice.actions;

export const {rememberLibraryEntrance}=slice.actions;

export const {rememberBinders}=slice.actions;

export const {rememberCatalogue}=slice.actions;

export const {rememberScriptSchool}=slice.actions;

export const {rememberObservatory}=slice.actions;

export const {rememberArchives}=slice.actions;

export const {rememberMarketArrival}=slice.actions;

export const {rememberProvisions}=slice.actions;

export const {rememberMakers}=slice.actions;

export const {rememberExchange}=slice.actions;

export const {rememberEvening}=slice.actions;

export const {rememberCouncil}=slice.actions;

export const {rememberFarmVillage}=slice.actions;

export const {rememberCanal}=slice.actions;
export const {rememberOrchard}=slice.actions;

export const {rememberAnimalCare}=slice.actions;

export const {rememberFarmWorkshops}=slice.actions;

export const {rememberHarvest}=slice.actions;

export const {rememberBedouinWelcome}=slice.actions;

export const {rememberBedouinHerds}=slice.actions;

export const {rememberBedouinWeavers}=slice.actions;

export const {rememberBedouinStories,rememberBedouinStars}=slice.actions;

export const {rememberBedouinDeparture}=slice.actions;
export const {rememberCoastalArrival,rememberMountainPass,rememberMountainShelter,rememberMountainWeather,rememberMountainHearth,rememberMountainHealer,rememberMountainArrival}=slice.actions;
