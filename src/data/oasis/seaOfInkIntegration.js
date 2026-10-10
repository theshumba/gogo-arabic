// Unregistered interfaces. The explicit ending-room source fixture is not a played or registered predecessor.
import {
  PALACE_ENDING_SPACES,
  PALACE_ENDING_IDS,
  PALACE_ENDING_CAST,
  PALACE_ENDING_ART,
} from './palaceEndingPlaces.js';
import { PALACE_PLAYER_MODULES } from './palacePlayerIntegrationRegistry.js';
import { validatePalaceEndingCampaign } from './palaceEndingCampaign.js';
import { validateOasisJourney } from './journey.js';
import { SEA_OF_INK_IDS, SEA_OF_INK_CAST, SEA_OF_INK_ART } from './seaOfInkPlaces.js';
import { seaOfInkSpaces } from './seaOfInkProjection.js';
import { freshSeaOfInk, validateSeaOfInk, seaOfInkAvailable } from './seaOfInk.js';
import { validateSeaOfInkRoot } from './seaOfInkSave.js';
export function seaOfInkConnectedSpaces(base, leaf = freshSeaOfInk()) {
  if (!base?.palaceEndingRoom)
    throw Error('Register the real Palace ending room before the Sea of Ink connection');
  const spaces = seaOfInkSpaces(leaf),
    room = base.palaceEndingRoom;
  if (room.objects.some((o) => o.id === 'seaOfInk-ending-passage'))
    throw Error('Sea of Ink passage already registered');
  return {
    ...base,
    ...spaces,
    palaceEndingRoom: {
      ...room,
      objects: [
        ...room.objects,
        {
          id: 'seaOfInk-ending-passage',
          kind: 'exit',
          x: 2,
          y: 21,
          solid: false,
          requiresPlayedEnding: true,
          warp: { to: 'seaOfInkDeparture', x: 18, y: 21, dir: 'up' },
        },
      ],
    },
    seaOfInkDeparture: {
      ...spaces.seaOfInkDeparture,
      objects: [
        ...spaces.seaOfInkDeparture.objects,
        {
          id: 'seaOfInk-ending-return',
          kind: 'exit',
          x: 0,
          y: 23,
          solid: false,
          warp: { to: 'palaceEndingRoom', x: 3, y: 21, dir: 'right' },
        },
      ],
    },
  };
}
export const seaOfInkPlacementInputs = (leaf = freshSeaOfInk()) => ({
  spaces: seaOfInkSpaces(leaf),
  ids: SEA_OF_INK_IDS,
  cast: SEA_OF_INK_CAST,
  assets: SEA_OF_INK_ART,
});
export const seaOfInkSourceCompilerInputs = (leaf = freshSeaOfInk()) => ({
  spaces: seaOfInkConnectedSpaces(PALACE_ENDING_SPACES, leaf),
  ids: { ...PALACE_ENDING_IDS, ...SEA_OF_INK_IDS },
  cast: [...PALACE_ENDING_CAST, ...SEA_OF_INK_CAST],
  assets: { ...PALACE_ENDING_ART, ...SEA_OF_INK_ART },
  explicitEndingRoomSourceFixture: true,
});
export function seaOfInkValidateJourney(value, { demo = false } = {}) {
  // Pure schema composition, matching the guarded Palace candidate without importing its private store.
  if (!value || typeof value !== 'object' || Array.isArray(value)) throw Error('Invalid journey');
  const leaves = Object.fromEntries(
    Object.values(PALACE_PLAYER_MODULES).map((d) => [d.key, d.validate(value[d.key], { demo })])
  );
  const campaign = validatePalaceEndingCampaign(value.campaign, {
    demo,
    scholar: leaves.palaceScholar,
    ending: leaves.palaceEnding,
  });
  const legacy = {
    ...value,
    campaign: {
      met: campaign.met.filter((p) => !['coastal_port', 'royal_palace'].includes(p)),
      pages: campaign.pages.filter((p) => !['coastal_port', 'royal_palace'].includes(p)),
      arrivals: campaign.arrivals,
    },
  };
  const prior = { ...value, ...validateOasisJourney(legacy, { demo }), ...leaves, campaign };
  return { ...prior, seaOfInk: validateSeaOfInk(value.seaOfInk, { demo }) };
}
export const seaOfInkRestoreRoot = (root, options = {}) => {
  const next = { ...root, oasisJourney: seaOfInkValidateJourney(root.oasisJourney, options) };
  validateSeaOfInkRoot(next, options);
  return next;
};
export const seaOfInkDestinationAllowed = (root, map, demo = false) =>
  !Object.hasOwn(SEA_OF_INK_IDS, map) || seaOfInkAvailable(root, demo);
