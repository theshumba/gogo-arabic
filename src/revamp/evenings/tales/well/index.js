import { cup } from './cup.js';
import { ribbon } from './ribbon.js';
import { channel } from './channel.js';
import { settlement } from './settlement.js';
import { recaps } from './recaps.js';
import { first } from './first.js';
import { taleOf, longReading } from '../../serial.js';
export const well = taleOf([cup, ribbon, channel, settlement].join('\n\n'));
export const pilot = longReading(first);
for (const section of recaps.split('\n\n')) {
  const [ending, ...lines] = section.split('\n');
  well[Number(ending) - 1].recap = lines.map((line) => {
    const [ar, en] = line.split('|');
    return { ar, en };
  });
}

// The nine questions are shared. Pull out their evidence without moving
// the reader's bookmark or requiring them to finish the longer edition.
const extracts = [
  [7, 8],
  [4, 15],
  [14, 15],
  [10, 42],
  [22, 24],
  [29, 30],
  [34, 35],
  [39, 40],
  [43],
];
well[0].questions.forEach((q, i) => {
  q.evidence = extracts[i].map((p) => ({
    citation: 'Passage ' + (p + 1),
    line: pilot.paragraphs[p],
  }));
});

// One earlier piece of evidence for each line of the late listener's
// summary. These are references to the actual short readings.
const scenes = {
  6: [
    [1, 1],
    [1, 2],
    [1, 3],
    [4, 3],
    [6, 3],
  ],
  12: [
    [7, 1],
    [9, 3],
    [11, 1],
    [11, 3],
    [12, 2],
  ],
  18: [
    [13, 2],
    [15, 2],
    [16, 2],
    [18, 1],
    [18, 3],
  ],
  24: [
    [19, 2],
    [20, 3],
    [21, 2],
    [23, 2],
    [24, 2],
  ],
};
for (const [night, origins] of Object.entries(scenes)) {
  origins.forEach(([n, p], i) => {
    well[night - 1].recap[i].evidence = [
      {
        citation: 'Night ' + n + ' · ' + well[n - 1].title + ' · Page ' + p,
        line: well[n - 1].pages[p - 1],
      },
    ];
  });
}
