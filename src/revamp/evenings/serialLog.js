// Only compact public choices and position counters are portable. No prose,
// translated hand, typed passages or imported React modules on archive startup.
export const RESERVED = 'SER-PAL-6';
export const MANUSCRIPT_CUP = 'EVE-PAL-20';
export const reservedLimit = (file) => 4 * Math.floor(file.marks.length / 4);
export function canAskRashida(_opening, log) {
  return Boolean(log.series?.[RESERVED] || log.files?.[MANUSCRIPT_CUP]);
}
export const TONGUES = 'SER-PAL-5';
export const PEN_BOOK = 'EVE-PAL-11';
export const tonguesLimit = (file) => 4 * Math.floor(file.marks.length / 4);
export function canAskJumana(opening, log) {
  const f = opening?.facts;
  return Boolean(
    log.series?.[TONGUES] ||
    log.files?.[PEN_BOOK] ||
    f?.palaceCouncilPassed ||
    f?.royalMasterPassed ||
    f?.boundManuscript
  );
}
export const COURTESY = 'SER-PAL-4';
export const SEAT_BOOK = 'EVE-PAL-14';
export const courtesyLimit = (file) => 4 * Math.floor(file.marks.length / 4);
export function canAskHilal(opening, log) {
  const f = opening?.facts;
  return Boolean(
    log.series?.[COURTESY] ||
    log.files?.[SEAT_BOOK] ||
    f?.palaceAudiencePassed ||
    f?.royalMasterPassed ||
    f?.boundManuscript
  );
}
export const ARBOUR = 'SER-PAL-3';
export const LEMON_BOOK = 'EVE-PAL-07';
export const arbourLimit = (file) => 4 * Math.floor(file.marks.length / 4);
export function canAskNaima(opening, log) {
  const f = opening?.facts;
  return Boolean(
    log.series?.[ARBOUR] ||
    log.files?.[LEMON_BOOK] ||
    f?.palaceGardensPassed ||
    f?.royalMasterPassed ||
    f?.boundManuscript
  );
}
export const DEPUTY = 'SER-PAL-2';
export const LETTERHEAD_BOOK = 'EVE-PAL-08';
export const deputyLimit = (file) => 4 * Math.floor(file.marks.length / 4);
export function canAskWafiq(opening, log) {
  const f = opening?.facts;
  return Boolean(
    log.series?.[DEPUTY] ||
    log.files?.[LETTERHEAD_BOOK] ||
    f?.palaceChanceryPassed ||
    f?.royalMasterPassed ||
    f?.boundManuscript
  );
}
export const MURAL = 'SER-PAL-1';
export const STAIR_BOOK = 'EVE-PAL-15';
export const muralLimit = (file) => 4 * Math.floor(file.marks.length / 4);
export function canAskBadia(opening, log) {
  const f = opening?.facts;
  return Boolean(
    log.series?.[MURAL] ||
    log.files?.[STAIR_BOOK] ||
    f?.palaceGalleryPassed ||
    f?.royalMasterPassed ||
    f?.boundManuscript
  );
}
export const ISLAND = 'SER-CST-6';
export const TIDE_BOOK = 'EVE-CST-24';
export const islandLimit = (file) => 4 * Math.floor(file.marks.length / 4);
export function canAskMays(_opening, log) {
  return Boolean(log.series?.[ISLAND] || log.files?.[TIDE_BOOK]);
}
export const WITNESS = 'SER-CST-5';
export const AMBER_BOOK = 'EVE-CST-16';
export const witnessLimit = (file) => 4 * Math.floor(file.marks.length / 4);
export function canAskLuay(opening, log) {
  const f = opening?.facts;
  return Boolean(
    log.series?.[WITNESS] ||
    log.files?.[AMBER_BOOK] ||
    f?.coastalDeliveriesPassed ||
    f?.coastalMasterPassed ||
    f?.boundManuscript
  );
}
export const VOYAGES = 'SER-CST-4';
export const STORM_BOOK = 'EVE-CST-02';
export const voyagesLimit = (file) => 4 * Math.floor(file.marks.length / 4);
export function canAskZaki(opening, log) {
  const f = opening?.facts;
  return Boolean(
    log.series?.[VOYAGES] ||
    log.files?.[STORM_BOOK] ||
    f?.coastalVoyagePassed ||
    f?.coastalMasterPassed ||
    f?.boundManuscript
  );
}
export const DIVER = 'SER-CST-3';
export const PEARL_BOOK = 'EVE-CST-09';
export const diverLimit = (file) => 4 * Math.floor(file.marks.length / 4);
export function canAskSalwa(opening, log) {
  const f = opening?.facts;
  return Boolean(
    log.series?.[DIVER] ||
    log.files?.[PEARL_BOOK] ||
    f?.coastalArrivalPassed ||
    f?.coastalMasterPassed ||
    f?.boundManuscript
  );
}
export const SHORE = 'SER-CST-2';
export const BOTTLE_BOOK = 'EVE-CST-12';
export const shoreLimit = (file) => 4 * Math.floor(file.marks.length / 4);
export function canAskNisrin(opening, log) {
  const f = opening?.facts;
  return Boolean(
    log.series?.[SHORE] ||
    log.files?.[BOTTLE_BOOK] ||
    f?.coastalDeliveriesPassed ||
    f?.coastalMasterPassed ||
    f?.boundManuscript
  );
}
export const HELM = 'SER-CST-1';
export const ONION_BOOK = 'EVE-CST-05';
export const helmLimit = (file) => 4 * Math.floor(file.marks.length / 4);
export function canAskCaptainSafiya(opening, log) {
  const f = opening?.facts;
  return Boolean(
    log.series?.[HELM] ||
    log.files?.[ONION_BOOK] ||
    f?.coastalVoyagePassed ||
    f?.coastalMasterPassed ||
    f?.boundManuscript
  );
}
export const SOUP = 'SER-MTN-6';
export const CLOUD_BOOK = 'EVE-MTN-18';
export const soupLimit = (file) => 4 * Math.floor(file.marks.length / 4);
export function canAskHarun(_opening, log) {
  return Boolean(log.series?.[SOUP] || log.files?.[CLOUD_BOOK]);
}
export const PROMISE = 'SER-MTN-5';
export const GOAT_BOOK = 'EVE-MTN-15';
export const promiseLimit = (file) => 4 * Math.floor(file.marks.length / 4);
export function canAskImad(opening, log) {
  const f = opening?.facts;
  return Boolean(
    log.series?.[PROMISE] ||
    log.files?.[GOAT_BOOK] ||
    f?.mountainPassPassed ||
    f?.mountainMasterPassed ||
    f?.boundManuscript
  );
}
export const APPRENTICE = 'SER-MTN-4';
export const ROPE_BOOK = 'EVE-MTN-07';
export const apprenticeLimit = (file) => 4 * Math.floor(file.marks.length / 4);
export function canAskAnwar(opening, log) {
  const f = opening?.facts;
  return Boolean(
    log.series?.[APPRENTICE] ||
    log.files?.[ROPE_BOOK] ||
    f?.mountainHearthPassed ||
    f?.mountainMasterPassed ||
    f?.boundManuscript
  );
}
export const GUIDE = 'SER-MTN-3';
export const PATH_BOOK = 'EVE-MTN-16';
export const guideLimit = (file) => 4 * Math.floor(file.marks.length / 4);
export function canAskMariam(opening, log) {
  const f = opening?.facts;
  return Boolean(
    log.series?.[GUIDE] ||
    log.files?.[PATH_BOOK] ||
    f?.mountainPassPassed ||
    f?.mountainMasterPassed ||
    f?.boundManuscript
  );
}
export const WINTERS = 'SER-MTN-2';
export const LAMP_BOOK = 'EVE-MTN-08';
export const wintersLimit = (file) => 4 * Math.floor(file.marks.length / 4);
export function canAskHana(opening, log) {
  const f = opening?.facts;
  return Boolean(
    log.series?.[WINTERS] ||
    log.files?.[LAMP_BOOK] ||
    f?.mountainHearthPassed ||
    f?.mountainMasterPassed ||
    f?.boundManuscript
  );
}
export const MIST = 'SER-MTN-1';
export const BOOTS_BOOK = 'EVE-MTN-03';
export const mistLimit = (file) => 4 * Math.floor(file.marks.length / 4);
export function canAskAdila(opening, log) {
  const f = opening?.facts;
  return Boolean(
    log.series?.[MIST] ||
    log.files?.[BOOTS_BOOK] ||
    f?.mountainArrivalPassed ||
    f?.mountainMasterPassed ||
    f?.boundManuscript
  );
}
export const EMBERS = 'SER-CMP-6';
export const ASH_BOOK = 'EVE-CMP-24';
export const embersLimit = (file) => 4 * Math.floor(file.marks.length / 4);
export function canAskKhalida(_opening, log) {
  return Boolean(log.series?.[EMBERS] || log.files?.[ASH_BOOK]);
}
export const DRIFTS = 'SER-CMP-5';
export const SAND_BOOK = 'EVE-CMP-16';
export const driftsLimit = (file) => 4 * Math.floor(file.marks.length / 4);
export function canAskMahdi(opening, log) {
  const f = opening?.facts;
  return Boolean(
    log.series?.[DRIFTS] ||
    log.files?.[SAND_BOOK] ||
    f?.campStarsPassed ||
    f?.campMasterPassed ||
    f?.boundManuscript
  );
}
export const COUSIN = 'SER-CMP-4';
export const ARWA_BOOK = 'EVE-CMP-13';
export const cousinLimit = (file) => 4 * Math.floor(file.marks.length / 4);
export function canAskYusra(opening, log) {
  const f = opening?.facts;
  return Boolean(
    log.series?.[COUSIN] ||
    log.files?.[ARWA_BOOK] ||
    f?.campStoriesPassed ||
    f?.campMasterPassed ||
    f?.boundManuscript
  );
}
export const SADDLE = 'SER-CMP-3';
export const HERDER_BOOK = 'EVE-CMP-02';
export const saddleLimit = (file) => 4 * Math.floor(file.marks.length / 4);
export function canAskRafi(opening, log) {
  const f = opening?.facts;
  return Boolean(
    log.series?.[SADDLE] ||
    log.files?.[HERDER_BOOK] ||
    f?.campHerdsPassed ||
    f?.campMasterPassed ||
    f?.boundManuscript
  );
}
export const NAMES = 'SER-CMP-2';
export const SPOON_BOOK = 'EVE-CMP-04';
export const namesLimit = (file) => 4 * Math.floor(file.marks.length / 4);
export function canAskNahla(opening, log) {
  const f = opening?.facts;
  return Boolean(
    log.series?.[NAMES] ||
    log.files?.[SPOON_BOOK] ||
    f?.campWelcomePassed ||
    f?.campMasterPassed ||
    f?.boundManuscript
  );
}
export const CROSSING = 'SER-CMP-1';
export const SHORTCUT_BOOK = 'EVE-CMP-08';
export const crossingLimit = (file) => 4 * Math.floor(file.marks.length / 4);
export function canAskMurad(opening, log) {
  const f = opening?.facts;
  return Boolean(
    log.series?.[CROSSING] ||
    log.files?.[SHORTCUT_BOOK] ||
    f?.campDeparturePassed ||
    f?.campMasterPassed ||
    f?.boundManuscript
  );
}
export const FENCE = 'SER-FRM-6';
export const FIELDS_BOOK = 'EVE-FRM-17';
export const fenceLimit = (file) => 3 * Math.floor(file.marks.length / 4);
export function canAskSalih(opening, log) {
  return Boolean(log.series?.[FENCE] || log.files?.[FIELDS_BOOK]);
}
export const FLOWERS = 'SER-FRM-5';
export const ANT_BOOK = 'EVE-FRM-01';
export const flowersLimit = (file) => 4 * Math.floor(file.marks.length / 4);
export function canAskRafa(opening, log) {
  const f = opening?.facts;
  return Boolean(
    log.series?.[FLOWERS] ||
    log.files?.[ANT_BOOK] ||
    f?.harvestPassed ||
    f?.farmlandMasterPassed ||
    f?.boundManuscript
  );
}
export const MILL = 'SER-FRM-4';
export const SACK_BOOK = 'EVE-FRM-19';
export const millLimit = (file) =>
  [4, 5, 7, 12, 13, 23, 24, 24, 24, 24, 24, 24].filter((n) => n <= file.marks.length).length;
export function canAskMarwan(opening, log) {
  const f = opening?.facts;
  return Boolean(
    log.series?.[MILL] ||
    log.files?.[SACK_BOOK] ||
    f?.farmWorkshopsPassed ||
    f?.farmlandMasterPassed ||
    f?.boundManuscript
  );
}
export const HARVEST = 'SER-FRM-3';
export const HEN_BOOK = 'EVE-FRM-07';
export const harvestCount = (file) => Math.max(0, Math.floor((file.marks.length - 1) / 3));
export const harvestLimit = (file) => harvestCount(file) * 2 + (file.marks.length >= 23 ? 7 : 0);
export function canAskSamah(opening, log) {
  const f = opening?.facts;
  return Boolean(
    log.series?.[HARVEST] ||
    log.files?.[HEN_BOOK] ||
    f?.farmVillagePassed ||
    f?.farmlandMasterPassed ||
    f?.boundManuscript
  );
}
export const STABLE = 'SER-FRM-2';
export const MEADOW_BOOK = 'EVE-FRM-09';
export const stableLimit = (file) => Math.floor(file.marks.length / 4) * 8;
export function canAskDawud(opening, log) {
  const f = opening?.facts;
  return Boolean(
    log.series?.[STABLE] ||
    log.files?.[MEADOW_BOOK] ||
    f?.animalCarePassed ||
    f?.farmlandMasterPassed ||
    f?.boundManuscript
  );
}
export const RIVER = 'SER-FRM-1';
export const SLUICE_BOOK = 'EVE-FRM-06';
export const riverLimit = (file) => Math.floor(file.marks.length / 4) * 12;
export function canAskShafi(opening, log) {
  const f = opening?.facts;
  return Boolean(
    log.series?.[RIVER] ||
    log.files?.[SLUICE_BOOK] ||
    f?.canalPassed ||
    f?.farmlandMasterPassed ||
    f?.boundManuscript
  );
}
export const BARTER = 'SER-MKT-6';
export const CUSHION_BOOK = 'EVE-MKT-17';
export const barterLimit = (file) => Math.floor(file.marks.length / 4) * 4;
export function canAskRazan(opening, log) {
  return Boolean(log.series?.[BARTER] || log.files?.[CUSHION_BOOK]);
}
export const INN = 'SER-MKT-5';
export const YARD_BOOK = 'EVE-MKT-08';
export const innLimit = (file) => Math.floor(file.marks.length / 4) * 4;
export function canAskUsama(opening, log) {
  const f = opening?.facts;
  return Boolean(
    log.series?.[INN] ||
    log.files?.[YARD_BOOK] ||
    f?.marketArrivalPassed ||
    f?.marketMasterPassed ||
    f?.boundManuscript
  );
}
export const KILN = 'SER-MKT-4';
export const CUP_BOOK = 'EVE-MKT-18';
export const kilnLimit = (file) => Math.floor(file.marks.length / 4) * 4;
export function canAskSalma(opening, log) {
  const f = opening?.facts;
  return Boolean(
    log.series?.[KILN] ||
    log.files?.[CUP_BOOK] ||
    f?.makersPassed ||
    f?.marketMasterPassed ||
    f?.boundManuscript
  );
}
export const PLEDGE = 'SER-MKT-3';
export const PLANK_BOOK = 'EVE-MKT-03';
export const pledgeLimit = (file) => Math.floor(file.marks.length / 4) * 4;
export function canAskTahir(opening, log) {
  const f = opening?.facts;
  return Boolean(
    log.series?.[PLEDGE] ||
    log.files?.[PLANK_BOOK] ||
    f?.councilPassed ||
    f?.marketMasterPassed ||
    f?.boundManuscript
  );
}
export const COUNTER = 'SER-MKT-2';
export const HALA_BOOK = 'EVE-MKT-06';
export const counterLimit = (file) => Math.floor(file.marks.length / 4) * 4;
export function canAskBashir(opening, log) {
  const f = opening?.facts;
  return Boolean(
    log.series?.[COUNTER] ||
    log.files?.[HALA_BOOK] ||
    f?.provisionsPassed ||
    f?.marketMasterPassed ||
    f?.boundManuscript
  );
}
// The four choices on each hook are indexed as presented. A partial row
// may need an undo. No item can be used twice within the same round.
export const spareChoices = [
  ['03', '02', '1', '3'],
  ['12', '1', '02', '03'],
  ['01', '0', '13', '23'],
  ['23', '01', '2', '1'],
  ['02', '23', '0', '13'],
  ['03', '02', '1', '2'],
];
function validOrders(file) {
  if (
    Object.hasOwn(file, 'basket') &&
    (file.step !== 1 ||
      typeof file.basket !== 'string' ||
      !/^[0-3]{1,2}$/.test(file.basket) ||
      file.basket[0] === file.basket[1])
  )
    return false;
  if (!Object.hasOwn(file, 'orders')) return true;
  const { orders } = file;
  return (
    typeof orders === 'string' &&
    orders.length <= counterLimit(file) &&
    /^[0-3]*$/.test(orders) &&
    [...orders].every(
      (g, i) =>
        spareChoices[Math.floor(i / 4)][i % 4].includes(g) &&
        !orders.slice(i - (i % 4), i).includes(g)
    )
  );
}
export const RECEIPTS = 'SER-MKT-1';
export const FIG_BOOK = 'EVE-MKT-09';
export const receiptLimit = (file) => Math.floor(file.marks.length / 4) * 4;
export function canAskSabir(opening, log) {
  const f = opening?.facts;
  return Boolean(
    log.series?.[RECEIPTS] ||
    log.files?.[FIG_BOOK] ||
    f?.councilReady ||
    f?.councilPassed ||
    f?.marketMasterPassed ||
    f?.boundManuscript
  );
}
// The amount in each purse is the only per-night constraint needed
// for transferring a partly counted slip without loading the manuscripts.
export const purses = [3, 3, 1, 2, 3, 4, 5, 5, 6, 2, 1, 6, 8, 4, 3, 7, 6, 8, 1, 1, 5, 2, 6, 10];
export const GATE = 'SER-LIB-6';
export const SALT_BOOK = 'EVE-LIB-18';
export const gateLimit = (file) => Math.floor(file.marks.length / 4) * 4;
export function canAskLatif(opening, log) {
  return Boolean(
    log.series?.[GATE] ||
    log.files?.[SALT_BOOK] ||
    (log.files?.['EVE-LIB-15'] && log.files?.['EVE-LIB-16'])
  );
}
export const READERS = 'SER-LIB-5';
export const BASIM_BOOK = 'EVE-LIB-21';
export const readerLimit = (file) => Math.floor(file.marks.length / 4) * 4;
export function canAskBasim(opening, log) {
  const f = opening?.facts;
  return Boolean(
    log.series?.[READERS] ||
    log.files?.[BASIM_BOOK] ||
    f?.cataloguePassed ||
    f?.libraryMasterPassed ||
    f?.boundManuscript
  );
}
export const LETTERS = 'SER-LIB-4';
export const HANI_BOOK = 'EVE-LIB-06';
export const letterLimit = (file) => Math.floor(file.marks.length / 4) * 4;
export function canAskHani(opening, log) {
  const f = opening?.facts;
  return Boolean(
    log.series?.[LETTERS] ||
    log.files?.[HANI_BOOK] ||
    f?.metHani ||
    f?.observatoryPassed ||
    f?.libraryMasterPassed ||
    f?.boundManuscript
  );
}
export const VILLAGE = 'SER-LIB-3';
export const TASNIM_BOOK = 'EVE-LIB-22';
export const villageLimit = (file) => Math.floor(file.marks.length / 4) * 4;
export function canAskTasnim(opening, log) {
  const f = opening?.facts;
  return Boolean(
    log.series?.[VILLAGE] ||
    log.files?.[TASNIM_BOOK] ||
    f?.metTasnim ||
    f?.scriptPassed ||
    f?.archivesPassed ||
    f?.libraryMasterPassed ||
    f?.boundManuscript
  );
}
export const DAY = 'SER-LIB-2';
export const FARAH_BOOK = 'EVE-LIB-11';
export const dayLimit = (file) => Math.floor(file.marks.length / 4) * 4;
export function canAskFarah(opening, log) {
  const f = opening?.facts;
  return Boolean(
    log.series?.[DAY] ||
    log.files?.[FARAH_BOOK] ||
    f?.dateRestored ||
    f?.archivesPassed ||
    f?.libraryMasterPassed ||
    f?.boundManuscript
  );
}
export const CARTS = 'SER-LIB-1';
export const DIMA_BOOK = 'EVE-LIB-09';
export const cartLimit = (file) =>
  file.marks.length === 24 ? 48 : Math.floor(file.marks.length / 4) * 4;
export function canAskDima(opening, log) {
  const f = opening?.facts;
  return Boolean(
    log.series?.[CARTS] ||
    log.files?.[DIMA_BOOK] ||
    f?.metDima ||
    f?.cataloguePassed ||
    f?.libraryMasterPassed ||
    f?.boundManuscript
  );
}
export const DOORSTEP = 'SER-OAS-6';
export const SAFIYA_TENT = 'EVE-OAS-24';
export const guessNights = Object.freeze([4, 8, 12, 16, 20, 23]);
export const sortingLimit = (file) => Math.floor(file.marks.length / 4) * 4;
export function canAskSafiya(opening, log) {
  return Boolean(log.series?.[DOORSTEP] || log.files?.[SAFIYA_TENT]);
}
export const HOURS = 'SER-OAS-5';
export const jobLimit = (file) => Math.floor(file.marks.length / 4) * 4;
export const DOORS = 'SER-OAS-4';
export const roomLimit = (file) =>
  file.marks.length === 24 ? 28 : Math.floor(file.marks.length / 3) * 3;
export const SLATE = 'SER-OAS-3';
export const CARAVAN = 'SER-OAS-2';
export const WELL = 'SER-OAS-1';
export const longPages = 50;
export const firstEpisode = () => ({ marks: '', step: 0, summary: 0, long: 0, corrections: 0 });
const indexed = (n, max) => Number.isSafeInteger(n) && n >= 0 && n <= max;
function validEpisodeState(file, id) {
  if (!file || typeof file !== 'object' || Array.isArray(file)) return false;
  const { marks, step, summary, long, corrections } = file;
  if (
    Object.keys(file).some(
      (k) =>
        !Object.hasOwn(firstEpisode(), k) &&
        !(id === RESERVED && k === 'findings') &&
        !(id === TONGUES && k === 'versions') &&
        !(id === COURTESY && k === 'honours') &&
        !(id === ARBOUR && k === 'plots') &&
        !(id === DEPUTY && k === 'rulings') &&
        !(id === MURAL && k === 'requests') &&
        !(id === ISLAND && k === 'claims') &&
        !(id === WITNESS && k === 'statements') &&
        !(id === VOYAGES && k === 'crossings') &&
        !(id === DIVER && k === 'soundings') &&
        !(id === SHORE && k === 'postmarks') &&
        !(id === HELM && k === 'motions') &&
        !(id === SOUP && k === 'bowls') &&
        !(id === PROMISE && k === 'bridges') &&
        !(id === APPRENTICE && k === 'gestures') &&
        !(id === GUIDE && k === 'guidance') &&
        !(id === WINTERS && k === 'seasons') &&
        !(id === MIST && k === 'mail') &&
        !(id === EMBERS && k === 'handoffs') &&
        !(id === DRIFTS && k === 'routes') &&
        !(id === COUSIN && k === 'versions') &&
        !(id === SADDLE && k === 'testimony') &&
        !(id === NAMES && k === 'initials') &&
        !(id === CROSSING && k === 'guests') &&
        !(id === FENCE && k === 'bench') &&
        !(id === FLOWERS && k === 'labelled') &&
        !(id === MILL && k === 'heard') &&
        !(id === HARVEST && k === 'hung') &&
        !(id === STABLE && ['asked', 'assigned'].includes(k)) &&
        !(id === RIVER && ['pivot', 'traced'].includes(k)) &&
        !(id === BARTER && ['flipped', 'linked'].includes(k)) &&
        !(id === INN && ['plate', 'served'].includes(k)) &&
        !(id === KILN && ['turned', 'called'].includes(k)) &&
        !(id === PLEDGE && ['stamp', 'checked'].includes(k)) &&
        !(id === COUNTER && ['basket', 'orders'].includes(k)) &&
        !(id === RECEIPTS && ['settled', 'share'].includes(k)) &&
        !(id === GATE && ['tray', 'restored'].includes(k)) &&
        !(id === READERS && ['dots', 'located'].includes(k)) &&
        !(id === LETTERS && ['scheduled', 'joined'].includes(k)) &&
        !(id === VILLAGE && ['senses', 'filed'].includes(k)) &&
        !(id === DAY && k === 'lined') &&
        !(id === CARTS && ['cart', 'sent'].includes(k)) &&
        !(id === DOORSTEP && ['guesses', 'sorted'].includes(k)) &&
        !(id === HOURS && ['hand', 'jobs'].includes(k)) &&
        !(id === DOORS && ['traces', 'mapped'].includes(k)) &&
        !(id === SLATE && ['quotes', 'written'].includes(k)) &&
        !(id === CARAVAN && k === 'packed')
    ) ||
    !Object.keys(firstEpisode()).every((k) => Object.hasOwn(file, k)) ||
    typeof marks !== 'string' ||
    !/^[01]{0,24}$/.test(marks) ||
    !indexed(step, 12) ||
    !indexed(summary, 5) ||
    !indexed(long, id === WELL ? longPages : 0) ||
    !indexed(corrections, 65535)
  )
    return false;
  if (
    Object.hasOwn(file, 'packed') &&
    (id !== CARAVAN || !indexed(file.packed, Math.floor(marks.length / 6) * 12))
  )
    return false;
  if (id === RESERVED) {
    if (Object.hasOwn(file, 'findings') && !indexed(file.findings, reservedLimit(file)))
      return false;
  }
  if (id === TONGUES) {
    if (Object.hasOwn(file, 'versions') && !indexed(file.versions, tonguesLimit(file)))
      return false;
  }
  if (id === COURTESY) {
    if (Object.hasOwn(file, 'honours') && !indexed(file.honours, courtesyLimit(file))) return false;
  }
  if (id === ARBOUR) {
    if (Object.hasOwn(file, 'plots') && !indexed(file.plots, arbourLimit(file))) return false;
  }
  if (id === DEPUTY) {
    if (Object.hasOwn(file, 'rulings') && !indexed(file.rulings, deputyLimit(file))) return false;
  }
  if (id === MURAL) {
    if (Object.hasOwn(file, 'requests') && !indexed(file.requests, muralLimit(file))) return false;
  }
  if (id === ISLAND) {
    if (Object.hasOwn(file, 'claims') && !indexed(file.claims, islandLimit(file))) return false;
  }
  if (id === WITNESS) {
    if (Object.hasOwn(file, 'statements') && !indexed(file.statements, witnessLimit(file)))
      return false;
  }
  if (id === VOYAGES) {
    if (Object.hasOwn(file, 'crossings') && !indexed(file.crossings, voyagesLimit(file)))
      return false;
  }
  if (id === DIVER) {
    if (Object.hasOwn(file, 'soundings') && !indexed(file.soundings, diverLimit(file)))
      return false;
  }
  if (id === SHORE) {
    if (Object.hasOwn(file, 'postmarks') && !indexed(file.postmarks, shoreLimit(file)))
      return false;
  }
  if (id === HELM) {
    if (Object.hasOwn(file, 'motions') && !indexed(file.motions, helmLimit(file))) return false;
  }
  if (id === SOUP) {
    if (Object.hasOwn(file, 'bowls') && !indexed(file.bowls, soupLimit(file))) return false;
  }
  if (id === PROMISE) {
    if (Object.hasOwn(file, 'bridges') && !indexed(file.bridges, promiseLimit(file))) return false;
  }
  if (id === APPRENTICE) {
    if (Object.hasOwn(file, 'gestures') && !indexed(file.gestures, apprenticeLimit(file)))
      return false;
  }
  if (id === GUIDE) {
    if (Object.hasOwn(file, 'guidance') && !indexed(file.guidance, guideLimit(file))) return false;
  }
  if (id === WINTERS) {
    if (Object.hasOwn(file, 'seasons') && !indexed(file.seasons, wintersLimit(file))) return false;
  }
  if (id === MIST) {
    if (Object.hasOwn(file, 'mail') && !indexed(file.mail, mistLimit(file))) return false;
  }
  if (id === EMBERS) {
    if (Object.hasOwn(file, 'handoffs') && !indexed(file.handoffs, embersLimit(file))) return false;
  }
  if (id === DRIFTS) {
    if (Object.hasOwn(file, 'routes') && !indexed(file.routes, driftsLimit(file))) return false;
  }
  if (id === COUSIN) {
    if (Object.hasOwn(file, 'versions') && !indexed(file.versions, cousinLimit(file))) return false;
  }
  if (id === SADDLE) {
    if (Object.hasOwn(file, 'testimony') && !indexed(file.testimony, saddleLimit(file)))
      return false;
  }
  if (id === NAMES) {
    if (Object.hasOwn(file, 'initials') && !indexed(file.initials, namesLimit(file))) return false;
  }
  if (id === CROSSING) {
    if (Object.hasOwn(file, 'guests') && !indexed(file.guests, crossingLimit(file))) return false;
  }
  if (id === FENCE) {
    if (Object.hasOwn(file, 'bench') && !indexed(file.bench, fenceLimit(file))) return false;
  }
  if (id === FLOWERS) {
    if (Object.hasOwn(file, 'labelled') && !indexed(file.labelled, flowersLimit(file)))
      return false;
  }
  if (id === MILL) {
    if (Object.hasOwn(file, 'heard') && !indexed(file.heard, millLimit(file))) return false;
  }
  if (id === HARVEST) {
    if (Object.hasOwn(file, 'hung') && !indexed(file.hung, harvestLimit(file))) return false;
  }
  if (id === STABLE) {
    if (Object.hasOwn(file, 'asked') && (step !== 1 || file.asked !== true)) return false;
    if (Object.hasOwn(file, 'assigned') && !indexed(file.assigned, stableLimit(file))) return false;
  }
  if (id === RIVER) {
    if (Object.hasOwn(file, 'pivot') && (step !== 1 || file.pivot !== true)) return false;
    if (Object.hasOwn(file, 'traced') && !indexed(file.traced, riverLimit(file))) return false;
  }
  if (id === BARTER) {
    if (Object.hasOwn(file, 'flipped') && (step !== 1 || file.flipped !== true)) return false;
    if (Object.hasOwn(file, 'linked') && !indexed(file.linked, barterLimit(file))) return false;
  }
  if (id === INN) {
    if (Object.hasOwn(file, 'plate') && (step !== 1 || ![1, 2, 4, 5].includes(file.plate)))
      return false;
    if (Object.hasOwn(file, 'served') && !indexed(file.served, innLimit(file) * 2)) return false;
  }
  if (id === KILN) {
    if (Object.hasOwn(file, 'turned') && (step !== 1 || file.turned !== true)) return false;
    if (Object.hasOwn(file, 'called') && !indexed(file.called, kilnLimit(file) * 2)) return false;
  }
  if (id === PLEDGE) {
    if (Object.hasOwn(file, 'stamp') && (step !== 1 || !indexed(file.stamp, 2))) return false;
    if (Object.hasOwn(file, 'checked') && !indexed(file.checked, pledgeLimit(file) * 2))
      return false;
  }
  if (id === COUNTER && !validOrders(file)) return false;
  if (id === RECEIPTS) {
    if (Object.hasOwn(file, 'settled') && !indexed(file.settled, receiptLimit(file) * 2))
      return false;
    if (Object.hasOwn(file, 'share') && (step !== 1 || !indexed(file.share, purses[marks.length])))
      return false;
  }
  if (id === GATE) {
    if (Object.hasOwn(file, 'restored') && !indexed(file.restored, gateLimit(file))) return false;
    if (Object.hasOwn(file, 'tray') && (step !== 1 || !indexed(file.tray, 30))) return false;
  }
  if (id === READERS) {
    if (Object.hasOwn(file, 'located') && !indexed(file.located, readerLimit(file))) return false;
    const expected = marks.length + Number(step >= 2);
    if (
      Object.hasOwn(file, 'dots')
        ? typeof file.dots !== 'string' ||
          file.dots.length !== expected ||
          !/^[01]{0,24}$/.test(file.dots)
        : expected !== 0
    )
      return false;
  }
  if (id === LETTERS) {
    if (Object.hasOwn(file, 'scheduled') && !indexed(file.scheduled, letterLimit(file)))
      return false;
    if (Object.hasOwn(file, 'joined') && (file.step !== 1 || file.joined !== true)) return false;
  }
  if (id === VILLAGE) {
    const expected = marks.length + Number(step >= 2);
    if (
      Object.hasOwn(file, 'senses')
        ? typeof file.senses !== 'string' ||
          file.senses.length !== expected ||
          !/^[01]{0,24}$/.test(file.senses)
        : expected !== 0
    )
      return false;
    if (Object.hasOwn(file, 'filed') && !indexed(file.filed, villageLimit(file))) return false;
  }
  if (id === DAY && Object.hasOwn(file, 'lined') && !indexed(file.lined, dayLimit(file)))
    return false;
  if (id === CARTS) {
    if (Object.hasOwn(file, 'cart') && (step !== 1 || !indexed(file.cart, 40) || file.cart === 0))
      return false;
    if (Object.hasOwn(file, 'sent') && !indexed(file.sent, cartLimit(file))) return false;
  }
  if (id === DOORSTEP) {
    const through = marks.length + Number(step >= 2);
    const expected = guessNights.filter((n) => n <= through).length;
    if (
      Object.hasOwn(file, 'guesses')
        ? typeof file.guesses !== 'string' ||
          file.guesses.length !== expected ||
          !/^[0-4]{0,6}$/.test(file.guesses)
        : expected !== 0
    )
      return false;
    if (Object.hasOwn(file, 'sorted') && !indexed(file.sorted, sortingLimit(file))) return false;
  }
  if (id === HOURS) {
    if (Object.hasOwn(file, 'hand') && (step !== 1 || !indexed(file.hand, 24))) return false;
    if (Object.hasOwn(file, 'jobs') && !indexed(file.jobs, jobLimit(file))) return false;
  }
  if (id === DOORS) {
    const expected = marks.length + Number(step >= 2);
    if (
      Object.hasOwn(file, 'traces')
        ? typeof file.traces !== 'string' ||
          file.traces.length !== expected ||
          !/^[01]{0,24}$/.test(file.traces)
        : expected !== 0
    )
      return false;
    if (Object.hasOwn(file, 'mapped') && !indexed(file.mapped, roomLimit(file))) return false;
  }
  if (id === SLATE) {
    const expected = marks.length + Number(step >= 2);
    if (
      Object.hasOwn(file, 'quotes')
        ? typeof file.quotes !== 'string' ||
          file.quotes.length !== expected ||
          !/^[0-3]{0,24}$/.test(file.quotes)
        : expected !== 0
    )
      return false;
    if (Object.hasOwn(file, 'written') && !indexed(file.written, Math.floor(marks.length / 6) * 18))
      return false;
  }
  // At every sixth ending a five-part recap comes before the keepsake.
  if (summary && (step !== 12 || marks.length % 6 !== 5)) return false;
  return marks.length < 24 || step === 0;
}
export function validSeries(series) {
  if (!series || typeof series !== 'object' || Array.isArray(series)) return false;
  return Object.entries(series).every(
    ([id, file]) =>
      [
        WELL,
        CARAVAN,
        SLATE,
        DOORS,
        HOURS,
        DOORSTEP,
        CARTS,
        DAY,
        VILLAGE,
        LETTERS,
        READERS,
        GATE,
        RECEIPTS,
        COUNTER,
        PLEDGE,
        KILN,
        INN,
        BARTER,
        RIVER,
        STABLE,
        HARVEST,
        MILL,
        FLOWERS,
        FENCE,
        CROSSING,
        NAMES,
        SADDLE,
        COUSIN,
        DRIFTS,
        EMBERS,
        MIST,
        WINTERS,
        GUIDE,
        APPRENTICE,
        PROMISE,
        SOUP,
        HELM,
        SHORE,
        DIVER,
        VOYAGES,
        WITNESS,
        ISLAND,
        MURAL,
        DEPUTY,
        ARBOUR,
        COURTESY,
        TONGUES,
        RESERVED,
      ].includes(id) && validEpisodeState(file, id)
  );
}
export function canAskJaddah(opening, log) {
  const f = opening?.facts;
  return Boolean(
    log.series?.[WELL] ||
    f?.returnedRing ||
    f?.grovesPassed ||
    f?.boundManuscript ||
    [1, 3, 6, 17, 22].some((n) => log.files?.['EVE-OAS-' + String(n).padStart(2, '0')])
  );
}
export function canAskRashid(opening, log) {
  const f = opening?.facts;
  return Boolean(
    log.series?.[CARAVAN] ||
    f?.metRashid ||
    f?.caravanPassed ||
    f?.boundManuscript ||
    log.files?.['EVE-OAS-07'] ||
    log.files?.['EVE-OAS-16']
  );
}
export const recapDue = (file) =>
  file.step === 12 && file.marks.length % 6 === 5 && file.summary < 5;

export function canAskTariq(opening, log) {
  const f = opening?.facts;
  return Boolean(
    log.series?.[SLATE] ||
    log.files?.['EVE-OAS-09'] ||
    f?.roadOpen ||
    f?.caravanPassed ||
    f?.boundManuscript
  );
}

export function canAskHusna(opening, log) {
  const f = opening?.facts;
  return Boolean(
    log.series?.[DOORS] ||
    f?.grovesPassed ||
    f?.boundManuscript ||
    [17, 22, 23].some((n) => log.files?.['EVE-OAS-' + n])
  );
}

export function canAskKhadija(opening, log) {
  const f = opening?.facts;
  return Boolean(
    log.series?.[HOURS] ||
    f?.gaveWater ||
    f?.springPassed ||
    f?.boundManuscript ||
    log.files?.['EVE-OAS-03'] ||
    log.files?.['EVE-OAS-13']
  );
}
