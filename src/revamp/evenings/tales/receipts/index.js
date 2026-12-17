import { mix } from '../../../study/text.js';
import { RECEIPTS, receiptLimit } from '../../serialLog.js';
import { orderedRows, tellNights } from '../shortSerial.js';
import { balance } from './balance.js';
import { oven } from './oven.js';
import { figs } from './figs.js';
import { rugs } from './rugs.js';
import { ink } from './ink.js';
import { courtyard } from './courtyard.js';
import { summaries } from './summaries.js';
import { slips } from './slips.js';

const rows = orderedRows(slips);
export const payWords = [
  'لَا أَدْفَعُ شَيْئًا.',
  'أَدْفَعُ دِرْهَمًا.',
  'أَدْفَعُ دِرْهَمَيْنِ.',
  ...[
    'ثَلَاثَةَ',
    'أَرْبَعَةَ',
    'خَمْسَةَ',
    'سِتَّةَ',
    'سَبْعَةَ',
    'ثَمَانِيَةَ',
    'تِسْعَةَ',
    'عَشَرَةَ',
  ].map((n) => 'أَدْفَعُ ' + n + ' دَرَاهِمَ.'),
].map((ar, i) => ({
  ar,
  en: i === 0 ? 'I pay nothing.' : 'I pay ' + i + (i === 1 ? ' dirham.' : ' dirhams.'),
}));
export const filings = [
  { ar: 'دُفِعَتِ الْأُجْرَةُ كُلُّهَا.', en: 'The wage is paid in full.' },
  { ar: 'بَقِيَ جُزْءٌ مِنَ الْأُجْرَةِ.', en: 'Part of the wage is still due.' },
];
export const receipts = tellNights({
  id: RECEIPTS,
  teller: 'Sabir',
  world: 'RECEIPTS',
  parts: [balance, oven, figs, rugs, ink, courtyard],
  summaries,
  prepare({ i, number, night, reply }) {
    const [job, label, name, worker, from, payer, ar, en, due, prior, offered, ...last] = rows[i];
    const total = +due,
      already = +prior,
      purse = +offered;
    const left = total - already,
      pay = Math.min(left, purse),
      remainder = left - pay,
      returned = purse - pay;
    const slip = { ar, en },
      source = { line: slip, night: number };
    const assignment = { ar: job, en: label },
      recipient = { ar: name, en: worker };
    const who = {
      ...reply(
        [
          'لِمَنْ هَذِهِ الْأُجْرَةُ؟',
          'Whose wage is it?',
          name,
          worker,
          from,
          payer,
          'Look for the name after the prefix meaning “for”.',
        ],
        2,
        'Read the pay slip'
      ),
      source,
      page: 1,
    };
    const other = [total, already, purse, remainder, returned, pay + 1, 0].filter(
      (n) => n !== pay && n <= 10
    );
    const options = Array.from(new Set(other)).slice(0, 2);
    const value = {
      ar: 'كَمْ تَدْفَعُ الْآنَ مِنْ هَذَا الْكِيسِ؟',
      en: 'How much will you pay now from this purse?',
      task: 'Settle today’s share',
      source,
      page: 1,
      choices: mix([pay, ...options], night + ':sum').map((n) => payWords[n]),
      answer: payWords[pay].ar,
      hint: 'Subtract what was paid earlier. Give up to that much from the purse.',
    };
    const answer = reply(last, 8, 'Explain your decision');
    if ([2, 4, 7, 12, 16, 23, 24].includes(number)) answer.page = 2;
    else {
      answer.source = source;
      answer.page = 1;
    }
    return {
      slip,
      assignment,
      recipient,
      total,
      already,
      purse,
      pay,
      remainder,
      returned,
      tasks: [who, value, answer],
    };
  },
});
// No time limits. The optional account review only draws on the last four
// permissions, and never reveals the next night's worker or signed amount.
export function nextReceipt(file) {
  const cursor = file.settled ?? 0,
    index = Math.floor(cursor / 2);
  if (index >= receiptLimit(file)) return null;
  const start = index - (index % 4);
  const bundle = receipts.slice(start, start + 4);
  const item = mix(bundle, 'check' + start)[index % 4],
    who = cursor % 2 === 0;
  const answer = who ? item.recipient : filings[Number(item.remainder > 0)];
  const options = mix(who ? bundle.map((r) => r.recipient) : filings, 'paper' + cursor);
  return { item, who, cursor, answer, options };
}
export function settle(log, cursor, answer) {
  const file = log.series?.[RECEIPTS],
    job = file && nextReceipt(file);
  if (!job || cursor !== job.cursor || answer !== job.answer.ar) return log;
  return {
    ...log,
    rev: log.rev + 1,
    series: { ...log.series, [RECEIPTS]: { ...file, settled: cursor + 1 } },
  };
}
