import {courtyardTransferRead,courtyardTransferSHA256} from './campaignCompleteCourtyardTransfer.js';
import {
  courtyardCampaignPreview,
  courtyardCampaignLifeGuard,
  courtyardCampaignCanonical,
  courtyardCampaignSourceKey,
  courtyardCampaignOpening,
} from './courtyardCampaignBoundary.js';
import { freshCourtyardCampaign, validateCourtyardCampaign } from './courtyardCampaignState.js';
import { freshOasisLife } from '../data/oasis/life.js';
import { freshOpeningLearning } from '../data/opening/learning.js';
import { validateOasisLife } from '../data/oasis/save.js';
import { getOpeningMap, openingBlocked, OPENING_PLACEMENTS } from '../data/opening/placements.js';
export const COURTYARD_CAMPAIGN_ACTION = 'courtyardCampaign/command';
export const COURTYARD_CAMPAIGN_RESTORE = 'courtyardCampaign/restore';
const atMinute = (root) => root.time.totalGameMinutes;
const checkPose = (root, mapId, p, mode) => {
  const opening = courtyardCampaignOpening(root, mode);
  const map = getOpeningMap(
    mapId,
    opening.facts,
    root.oasisLife,
    root.villageLife,
    root.oasisJourney
  );
  if (
    !map ||
    !['up', 'down', 'left', 'right'].includes(p?.dir) ||
    openingBlocked(map, p?.x, p?.y, false)
  )
    throw Error('This courtyard route has no safe arrival.');
  return { map: mapId, position: { x: p.x, y: p.y, dir: p.dir } };
};
export function courtyardCampaignAvailable(root, mode) {
  return mode === 'demo' || courtyardCampaignOpening(root, mode)?.facts?.delivered === true;
}
export function courtyardCampaignReduce(root, command, mode) {
  if (!courtyardCampaignAvailable(root, mode))
    throw Error('Finish the opening delivery before visiting the connected workyard.');
  const opening = courtyardCampaignOpening(root, mode);
  const leaf = validateCourtyardCampaign(
    root.courtyardCampaign || freshCourtyardCampaign(mode),
    mode
  );
  if (command.revision !== leaf.revision)
    throw Error('This courtyard record changed. Show it again before continuing.');
  let nextLeaf = { ...leaf, revision: leaf.revision + 1 },
    next = { ...root };
  if (command.type === 'copy') {
    const p = courtyardCampaignPreview(command.sourceText, root, { mode, origin: 'device' });
    if (
      command.guard !== courtyardCampaignLifeGuard(root, mode) ||
      command.sourceKey !== courtyardCampaignSourceKey(mode) ||
      !['device', 'file'].includes(command.origin)
    )
      throw Error('The courtyard preview changed. Show it again before copying.');
    if(leaf.copy||root.oasisLife.importBackup)throw Error('Restore the previous workyard before copying another courtyard record.');
    let transfer;if(command.origin==='file'){const checked=courtyardTransferRead({...command.transfer,sourceText:p.sourceText},mode);const {sourceText,...metadata}=checked;transfer=metadata;}else{transfer={format:'gogo-courtyard-device',version:1,mode,sourceKey:p.sourceKey,sourceOrigin:'same-origin-device',sourceSHA256:courtyardTransferSHA256(p.sourceText)};if(courtyardCampaignCanonical(command.transfer)!==courtyardCampaignCanonical(transfer))throw Error('The local source binding changed.');}
    if (!Number.isSafeInteger(command.at) || command.at <= 0)
      throw Error('This copy time is invalid.');
    const { importBackup, ...previous } = validateOasisLife(root.oasisLife);
    next.oasisLife = validateOasisLife({
      version: 1,
      town: p.town,
      workers: {},
      deliveryMinute: null,
      lastResult: null,
      importBackup: previous,
      importSource: {
        key: 'gogo-living-courtyard-v1',
        sourceMinute: p.sourceMinute,
        importedAt: command.at,
      },
    });
    nextLeaf.copy = {
      origin: command.origin,
      sourceText: p.sourceText,
      sourceKey: p.sourceKey,
      at: command.at,
      legacyLabelExposure: p.legacyLabelExposure,
      transfer,
    };
  } else if (command.type === 'undo-copy') {
    if (!root.oasisLife.importBackup) throw Error('There is no previous workyard to restore.');
    if (command.guard !== courtyardCampaignLifeGuard(root, mode))
      throw Error('The workyard changed. Show it again before restoring.');
    const previous = validateOasisLife(root.oasisLife.importBackup, false);
    // Rebase the earlier state without simulating time away or producing supplies.
    const town = previous.town && {
      ...previous.town,
      minute: atMinute(root),
      lastDeliveryDay: previous.town.lastDeliveryDay,
    };
    next.oasisLife = validateOasisLife({ ...previous, town });
    nextLeaf.copy = null;
  } else if (command.type === 'enter') {
    if (leaf.visit) throw Error('Return from the current workyard visit first.');
    const from = checkPose(root, opening.map, opening.position, mode);
    checkPose(root, 'backlanes', OPENING_PLACEMENTS.maps.backlanes.start, mode);
    nextLeaf.visit = { from, to: 'backlanes', profile: opening.profile, phase: 'entering' };
  } else if (command.type === 'arrived') {
    if (!leaf.visit || leaf.visit.profile !== opening.profile)
      throw Error('This visit belongs to a different learner profile.');
    const target = leaf.visit.phase === 'returning' ? leaf.visit.from.map : 'backlanes';
    if(opening.map!==target||leaf.visit.phase==='returning'&&courtyardCampaignCanonical(opening.position)!==courtyardCampaignCanonical(leaf.visit.from.position))throw Error('The actual scene has not reached this exact courtyard return point.');
    checkPose(root, opening.map, opening.position, mode);
    nextLeaf.visit = leaf.visit.phase === 'returning' ? null : { ...leaf.visit, phase: 'visiting' };
  } else if (command.type === 'return') {
    if (!leaf.visit || leaf.visit.phase !== 'visiting' || leaf.visit.profile !== opening.profile)
      throw Error('There is no matching courtyard visit to return from.');
    checkPose(root, leaf.visit.from.map, leaf.visit.from.position, mode);
    nextLeaf.visit = { ...leaf.visit, phase: 'returning' };
  } else if (command.type === 'cancel-route') {
    if (!leaf.visit || leaf.visit.phase === 'visiting')
      throw Error('There is no pending route to cancel.');
    nextLeaf.visit = leaf.visit.phase === 'entering' ? null : { ...leaf.visit, phase: 'visiting' };
  } else if (command.type === 'reset-demo') {
    if (mode !== 'demo') throw Error('Resetting courtyard preparation is available in demo only.');
    nextLeaf = { ...freshCourtyardCampaign(mode), revision: leaf.revision + 1 };
  } else throw Error('Unknown courtyard campaign command.');
  next.courtyardCampaign = validateCourtyardCampaign(nextLeaf, mode);
  return next;
}
export function courtyardCampaignWrap(baseReducer, mode) {
  return (root, action) => {
    if (action.type === COURTYARD_CAMPAIGN_ACTION)
      return courtyardCampaignReduce(root, action.payload, mode);
    if (
      action.type === 'oasisLife/importCourtyard' ||
      action.type === 'oasisLife/undoCourtyardImport'
    )
      throw Error('Use the previewed courtyard campaign controls for this change.');
    const loaded=action.type==='save/load'?courtyardCampaignApplySave(action.payload,mode):null;
    if(action.type==='save/load/applied')root=courtyardCampaignApplySave(root,mode);
    const { courtyardCampaign, ...baseRoot } = root || {};
    if (loaded) action = { ...action, payload: loaded };
    const next = baseReducer(root ? baseRoot : undefined, action);
    if (action.type === COURTYARD_CAMPAIGN_RESTORE)
      return { ...next, courtyardCampaign: validateCourtyardCampaign(action.payload, mode) };
    if (mode === 'demo' && action.type === 'oasisLife/resetDemoOasisWork')
      return {
        ...next,
        courtyardCampaign: {
          ...freshCourtyardCampaign(mode),
          revision: (root?.courtyardCampaign?.revision || 0) + 1,
        },
      };
    return {
      ...next,
      courtyardCampaign: validateCourtyardCampaign(
        loaded?.courtyardCampaign ||
          next.courtyardCampaign ||
          root?.courtyardCampaign ||
          freshCourtyardCampaign(mode),
        mode
      ),
    };
  };
}
export function courtyardCampaignApplySave(state, mode) {
  state = {
    ...state,
    opening: state.opening || freshOpeningLearning(),
    oasisLife: state.oasisLife || freshOasisLife(),
  };
  const opening = courtyardCampaignOpening(state, mode);
  const oasisLife = validateOasisLife(state.oasisLife);
  const leaf = validateCourtyardCampaign(
    state.courtyardCampaign || freshCourtyardCampaign(mode),
    mode
  );
  if (
    leaf.copy &&
    (oasisLife.importSource?.sourceMinute !== JSON.parse(leaf.copy.sourceText).minute ||
      oasisLife.importSource?.importedAt !== leaf.copy.at)
  )
    throw Error('The copied courtyard conflicts with its workyard provenance.');
  if (leaf.visit) {
    if (!courtyardCampaignAvailable(state, mode) || leaf.visit.profile !== opening.profile)
      throw Error('This courtyard return belongs to another campaign profile.');
    checkPose(state, leaf.visit.from.map, leaf.visit.from.position, mode);
  }
  return { ...state, oasisLife, courtyardCampaign: leaf };
}
export function courtyardCampaignTravel(root, mode, canEnter) {
  const leaf = validateCourtyardCampaign(root.courtyardCampaign, mode),
    visit = leaf.visit;
  if (!visit || visit.phase === 'visiting') return null;
  const target =
    visit.phase === 'returning'
      ? visit.from
      : { map: 'backlanes', position: OPENING_PLACEMENTS.maps.backlanes.start };
  if (!canEnter(target.map, root, mode))
    throw Error('The current game does not allow this return route.');
  return { command: 'travel', ...checkPose(root, target.map, target.position, mode) };
}
export function courtyardCampaignProtected(root) {
  const { courtyardCampaign, oasisLife, ...protectedState } = root;
  return courtyardCampaignCanonical(protectedState);
}
