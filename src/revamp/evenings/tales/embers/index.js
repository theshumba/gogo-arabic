import { EMBERS, embersLimit } from '../../serialLog.js';
import { mix } from '../../../study/text.js';
import { line, orderedRows, tellNights } from '../shortSerial.js';
import { ring } from './ring.js';
import { ovens } from './ovens.js';
import { wall } from './wall.js';
import { rain } from './rain.js';
import { relief } from './relief.js';
import { empty } from './empty.js';
import { summaries } from './summaries.js';
import { answers } from './answers.js';
import { table } from './table.js';
const inferences = orderedRows(answers),
  entries = orderedRows(table);
// Third person at the door. Turn to the same guests and address them directly.
// Arabic has one dual form here for either pair, unlike the singular and plural.
export const forms = [
  ['لَهُ', 'For him', 'لَكَ', 'For you · one man'],
  ['لَهَا', 'For her', 'لَكِ', 'For you · one woman'],
  ['لَهُمَا', 'For both of them', 'لَكُمَا', 'For both of you'],
  ['لَهُمْ', 'For them · men', 'لَكُمْ', 'For you · men'],
  ['لَهُنَّ', 'For them · women', 'لَكُنَّ', 'For you · women'],
].map((r) => [line(r), line(r.slice(2))]);
const meal = (word) => ({
  ar: 'الْعَشَاءُ ' + word.ar + '.',
  en: 'Supper is ' + word.en.toLowerCase() + '.',
});
const invites = ['تَفَضَّلْ', 'تَفَضَّلِي', 'تَفَضَّلَا', 'تَفَضَّلُوا', 'تَفَضَّلْنَ'];
export const offers = forms.map(([, direct], i) => ({
  ar: invites[i] + '، ' + meal(direct).ar,
  en: 'Please join us. ' + meal(direct).en,
}));
const guests = entries.map((row) => line(row.slice(4)));
export const embers = tellNights({
  id: EMBERS,
  teller: 'Khalida',
  world: 'EMBERS',
  parts: [ring, ovens, wall, rain, relief, empty],
  summaries,
  prepare({ i, night, pages, reply }) {
    const row = entries[i],
      guest = guests[i],
      kind = +row[6],
      host = { ar: row[1], en: row[0] },
      gift = line(row.slice(2)),
      prompt = line(row.slice(7));
    const [about, to] = forms[kind],
      report = meal(about),
      offer = offers[kind];
    const connect = {
      answer: about,
      choices: mix(
        forms.map((pair) => pair[0]),
        night + ':about'
      ),
      hint: guest.en + '. ' + about.en + '.',
    };
    const reference = pages.map((line, j) => ({ citation: 'Page ' + (j + 1), line }));
    const alternatives = guests.filter((g, j) => kind !== +entries[j][6]);
    const alternative = mix(alternatives, night + ':other')[0];
    const first = {
      page: 1,
      task: 'At the serving table',
      ar: 'عَمَّنْ نَقُولُ: «' + report.ar + '»؟',
      en: 'Which guest or guests do we mean by “' + report.en + '”?',
      choices: mix([guest, alternative], night + ':who'),
      answer: guest.ar,
      hint: 'Find the visitors in tonight’s story. ' + about.en + '.',
      evidence: [reference[1]],
    };
    const second = {
      page: 1,
      task: 'Speak directly to the guests',
      ar: 'مَاذَا نَقُولُ إِذَا خَاطَبْنَا مَنْ جَاءَ لِلْعَشَاءِ؟',
      en: 'What would we say directly to the same guest or guests?',
      choices: mix(offers, night + ':offer'),
      answer: offer.ar,
      hint: guest.en + '. ' + to.en + '.',
      evidence: [
        { citation: 'At the door', line: guest },
        { citation: 'Talking about them', line: report },
      ],
    };
    const conclusion = {
      ...reply(inferences[i], 8, 'Read the clues'),
      traceLabel: 'Read the account again',
      evidence: reference,
    };
    return {
      host,
      gift,
      guest,
      prompt,
      kind,
      report,
      offer,
      connect,
      tasks: [first, second, conclusion],
    };
  },
});
export function nextTray(file) {
  const cursor = file.handoffs ?? 0;
  if (cursor >= embersLimit(file)) return null;
  const start = cursor - (cursor % 4),
    group = embers.slice(start, start + 4);
  const book = mix(group, EMBERS + ':batch:' + start)[cursor % 4];
  const before = book.number > 1 ? embers[book.number - 2] : null;
  return {
    cursor,
    book,
    before,
    answer: book.gift,
    choices: mix(
      group.map((b) => b.gift),
      EMBERS + ':gift:' + cursor
    ),
    hint: before
      ? 'Start with the gift at the end of night ' + before.number + '.'
      : 'Khalida borrowed it from Nawfal.',
  };
}
export function passTray(log, cursor, value) {
  const file = log.series?.[EMBERS],
    job = file && nextTray(file);
  if (!job || job.cursor !== cursor || job.answer.ar !== value) return log;
  return {
    ...log,
    rev: log.rev + 1,
    series: { ...log.series, [EMBERS]: { ...file, handoffs: cursor + 1 } },
  };
}
