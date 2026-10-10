// Optional post-story definitions only. No campaign word allocation or page requirement is added.
const word = (ar, tr, en, lemma, n, sense) => ({
  ar,
  tr,
  en,
  lemma,
  pos: 'noun',
  sense,
  source: 'asset-library/data/arabic/kaikki-wiktionary/kaikki.org-dictionary-Arabic.jsonl:' + n,
  attribution:
    'Wiktionary contributors via Kaikki, CC BY-SA 4.0 and GFDL; original English teaching gloss',
  review: 'pending-qualified-native-review',
});
export const SEA_OF_INK_WORDS = {
  tibaa: word('طِبَاعَةٌ', 'ṭibāʿa', 'printing', 'طباعة', 72441, 'printing'),
  tabaa: word('طَبْعَةٌ', 'ṭabʿa', 'edition', 'طبعة', 67035, 'edition'),
  matbaa: word(
    'مَطْبَعَةٌ',
    'maṭbaʿa',
    'print shop',
    'مطبعة',
    65811,
    'printery, printing press, print shop, any place that prints'
  ),
};
export const SEA_OF_INK_FAMILIAR = [
  'hibr',
  'nuskha',
  'waraqa',
  'tasheeh',
  'palaceAudienceBooklet',
  'palaceChanceryDraft',
  'palaceChanceryScrutiny',
];
export const SEA_OF_INK_TASK_WORDS = [...SEA_OF_INK_FAMILIAR, 'tibaa', 'tabaa', 'matbaa'];
export const SEA_OF_INK_CONTEXTS = {
  tibaa:
    'A copied proof produces a finite three-booklet edition in the supported printing workshop.',
  tabaa:
    'Three finished booklets share one acknowledged proof, while the original draft stays distinct.',
  matbaa:
    'The workshop contains the supported copying bench, fixed paper stock and actual copying work.',
};
export const SEA_OF_INK_WORD_ART = Object.fromEntries(
  Object.keys(SEA_OF_INK_WORDS).map((id) => [
    'seaOfInk-word-' + id,
    {
      w: 32,
      h: 24,
      original: 'scripts/seaOfInkStudy.py',
      review: 'private-original-pending-owner-review',
    },
  ])
);
export const seaOfInkTeachingDefinition = (id) =>
  SEA_OF_INK_WORDS[id]
    ? {
        ...SEA_OF_INK_WORDS[id],
        icon: 'seaOfInk-word-' + id,
        teachingContext: SEA_OF_INK_CONTEXTS[id],
      }
    : null;
export const seaOfInkDefinitions = () =>
  Object.fromEntries(
    Object.keys(SEA_OF_INK_WORDS).map((id) => [id, seaOfInkTeachingDefinition(id)])
  );
