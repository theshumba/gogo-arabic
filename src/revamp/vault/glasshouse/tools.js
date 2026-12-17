// Competition tools work only on the glasshouse machinery.
// Reach is in floor squares, recovery is in beats of the wheel.
// Each tool owns a distinct stroke rule in flight.js, above the common
// guard, aim and three-part finishing chain.
import { elements, scale } from '../../beacons/match.js';

const rack = [
  [
    'sword',
    'Practice sword',
    'Kinetic',
    2,
    0,
    2,
    'Cut a short arc. A strong stroke also reaches across both shoulders.',
  ],
  [
    'spear',
    'Spear',
    'Metallic',
    4,
    1,
    3,
    'Reach across a channel. A straight thrust can open a second latch in line.',
  ],
  [
    'bow',
    'Short bow',
    'Elastic',
    9,
    1,
    2,
    'Send a marker in a straight line. Draw hard for three strands in a fan.',
  ],
  [
    'crossbow',
    'Crossbow',
    'Pressure',
    11,
    2,
    4,
    'An extra beat to reset the string. A hard shot runs through every catch in line.',
  ],
  [
    'pistol',
    'Signal pistol',
    'Pneumatic',
    7,
    0,
    1,
    'Make quick marks on distant plates. Three flashes at once cost an extra breath.',
  ],
  [
    'shield',
    'Round shield',
    'Insulating',
    2,
    1,
    2,
    'Hold a guard through the stroke. A hard push strikes all four sides.',
  ],
  [
    'hammer',
    'Hammer',
    'Seismic',
    2,
    2,
    4,
    'A shock spreads from the head. Heavy blows crack a patch of ice.',
  ],
  [
    'whip',
    'Rope whip',
    'Sonic',
    5,
    1,
    2,
    'Hook a side catch from an angle. A strong flick takes the nearest two.',
  ],
  [
    'chain',
    'Chain blades',
    'Abrasive',
    3,
    1,
    2,
    'Spin round once. A heavy stroke reaches a second ring of catches.',
  ],
  [
    'gloves',
    'Gauntlets',
    'Kinetic',
    1,
    0,
    2,
    'Box the nearest plate twice. A strong push takes you one square forward.',
  ],
  [
    'drone',
    'Survey drone',
    'Optical',
    8,
    2,
    2,
    'A flying marker clears a low wall. Send it out hard to mark a second point.',
  ],
  [
    'grenade',
    'Chalk grenade',
    'Ceramic',
    7,
    2,
    3,
    'Lob chalk over a fence. A heavy throw marks a wider circle on landing.',
  ],
  [
    'hook',
    'Grappling hook',
    'Magnetic',
    7,
    1,
    2,
    'Catch a fitting and draw yourself in. A strong pull crosses gaps.',
  ],
  [
    'return',
    'Boomerang',
    'Wind',
    6,
    1,
    2,
    'A returning stroke touches catches on the way back. Throw hard for a wider curve.',
  ],
];
export const tools = rack.map(([key, name, source, reach, recovery, power, tip], id) => ({
  id,
  key,
  name,
  element: elements.indexOf(source),
  reach,
  recovery,
  power,
  tip,
}));
export const sleeves = [
  ['Bare', null, 'Use the tool’s own material. Break ice with a heavy blow.'],
  ['Heat', 'Thermal', 'Clear dry grass or melt a patch of ice.'],
  ['Frost', 'Cryo', 'Freeze water into a path. Cool a hot paving stone.'],
  ['Current', 'Electric', 'Send a pulse through connected water to the copper pins.'],
].map(([name, kind, tip], id) => ({
  name,
  id,
  element: kind ? elements.indexOf(kind) : null,
  tip,
}));
export function material(tool, sleeve) {
  return sleeves[sleeve].element ?? tools[tool].element;
}
export function output(tool, sleeve, plate) {
  return scale(material(tool, sleeve), plate);
}
export const metal = (n) => elements[n];
