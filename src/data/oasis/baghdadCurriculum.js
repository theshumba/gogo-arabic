// Optional destination words. Exact vowelled forms from the local extract, not invented citations.
const source = 'asset-library/data/arabic/kaikki-wiktionary/kaikki.org-dictionary-Arabic.jsonl';
const word = (ar, tr, en, lemma, line) => ({ ar, tr, en, icon: 'journal', source: `${source}:${line}`, lemma, review: 'pending-native-review', attribution: 'Wiktionary contributors, via Kaikki, CC BY-SA 4.0 and GFDL; original English teaching gloss' });
export const BAGHDAD_WORDS = {
  tarjama: word('تَرْجَمَةٌ', 'tarjama', 'translation', 'ترجمة', 366),
  matn: word('مَتْنٌ', 'matn', 'main text', 'متن', 2717),
  hashiya: word('حَاشِيَةٌ', 'ḥāshiya', 'marginal note', 'حاشية', 13762),
  nasikh: word('نَاسِخٌ', 'nāsikh', 'copyist', 'ناسخ', 71477),
};
export const BAGHDAD_STUDIES = {
  baghdadarrival: { words: ['nuskha', 'qari', 'mawid'], purpose: 'Receive a reading request and distinguish a loan copy from its source.' },
  baghdadpaperlane: { words: ['safha', 'jaaf', 'mumazzaq', 'tartib'], purpose: 'Select usable paper and arrange numbered teaching slips.' },
  baghdadcopyroom: { words: ['nasikh', 'matn', 'hashiya', 'hibr'], purpose: 'Compare the main text and its note before making a working copy.' },
  baghdadcomparisonroom: { words: ['tarjama', 'tasheeh', 'sijill', 'tawdih'], purpose: 'Keep the source beside a corrected copy and explain a changed detail.' },
  baghdadreadingcourt: { words: ['qiraa', 'miad', 'qarar', 'ruju'], purpose: 'Ask a reader to repeat the request, correct it and arrange a return.' },
};
// Optional words never enter a campaign scholar requirement through this module.
export const BAGHDAD_LEARNING_STATUS = { nativeReview: 'pending', nativeAudio: 'not-recorded', unscriptedSpeaking: 'not-assessed' };
