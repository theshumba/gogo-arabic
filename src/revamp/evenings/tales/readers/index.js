import { mix } from '../../../study/text.js';
import { READERS, readerLimit } from '../../serialLog.js';
import { orderedRows, tellNights } from '../shortSerial.js';
import { shop } from './shop.js';
import { carpenter } from './carpenter.js';
import { quay } from './quay.js';
import { ropewalk } from './ropewalk.js';
import { courtyard } from './courtyard.js';
import { binding } from './binding.js';
import { summaries } from './summaries.js';
import { clips } from './clips.js';

export const ratings = {
  known: { ar: 'يُؤَيِّدُهُ النَّصُّ.', en: 'The text supports it.' },
  false: { ar: 'يُخَالِفُهُ النَّصُّ.', en: 'The text contradicts it.' },
  open: { ar: 'لَا نَعْرِفُ مِنَ النَّصِّ.', en: 'The text leaves it open.' },
};
const notes = orderedRows(clips);
const defaults = ['known', 'false', 'open'];
export const readers = tellNights({
  id: READERS,
  teller: 'Basim',
  world: 'READERS',
  parts: [shop, carpenter, quay, ropewalk, courtyard, binding],
  summaries,
  prepare({ i, pages, night, reply }) {
    const [
      p,
      kind,
      ar,
      en,
      key,
      gloss,
      other,
      no,
      reason,
      item,
      label,
      right,
      answer,
      wrong,
      alternative,
      hint,
    ] = notes[i];
    const leaf = +p - 1,
      quote = { ar: key, en: gloss },
      topic = { ar: item, en: label },
      claim = { ar, en },
      rating = ratings[kind];
    const source = { line: pages[leaf], night: i + 1 };
    const compare = {
      ...claim,
      page: leaf,
      task: 'Test the claim against the page',
      choices: mix(defaults, night + ':rating').map((k) => ratings[k]),
      answer: rating.ar,
      hint: reason,
    };
    const find = {
      ...reply(
        [item, label, key, gloss, other, no, 'Check the exact wording on page ' + p + '.'],
        2,
        'Which words are in the book?'
      ),
      page: leaf,
      source,
    };
    const action = reply(
      [item, label, right, answer, wrong, alternative, hint],
      8,
      'Choose a careful response'
    );
    return { claim, topic, quote, rating, source, leaf, reason, tasks: [find, compare, action] };
  },
});

// A six-volume finder’s index. Link each item to a leaf among the four
// most recently earned ones. The last choice still has three distractors.
export function nextLeaf(file) {
  const cursor = file.located ?? 0;
  if (cursor >= readerLimit(file)) return null;
  const start = cursor - (cursor % 4);
  const volume = readers.slice(start, start + 4);
  const next = mix(volume, 'volume' + start)[cursor % 4];
  return { cursor, next, volume };
}
export function locate(log, cursor, n) {
  const file = log.series?.[READERS],
    work = file && nextLeaf(file);
  if (!work || work.cursor !== cursor || work.next.number !== n) return log;
  return {
    ...log,
    rev: log.rev + 1,
    series: { ...log.series, [READERS]: { ...file, located: cursor + 1 } },
  };
}
