// Draft classroom exercises. A pair of receipts for the same delivery
// can be recorded from either copy. The exercise never changes a trade.
import { mix } from '../../study/text.js';
const line = (ar, en) => ({ ar, en });
const slip = (proof, ar, en, reason) => ({ proof, ar, en, reason });
export const thursdays = [
  {
    title: 'A promise in salt',
    question: line(
      'كَمْ كِيسًا مِنَ الْمِلْحِ نَعْلَمُ أَنَّ نَعِيمًا تَسَلَّمَهُ الْيَوْمَ؟',
      'How many sacks of salt do we know Naim received today?'
    ),
    slips: [
      slip(
        null,
        'خَرَجَ سُهَيْلٌ مِنَ الْمَخْزَنِ وَمَعَهُ أَرْبَعَةُ أَكْيَاسٍ.',
        'Suhayl left the storehouse with four sacks.',
        'We have news of his departure here. Which paper says he reached Naim?'
      ),
      slip(
        'quay',
        'تَسَلَّمْتُ مِنْ سُهَيْلٍ الْأَكْيَاسَ الْأَرْبَعَةَ عِنْدَ الظُّهْرِ. نَعِيمٌ.',
        'I received the four sacks from Suhayl at noon. Naim.',
        'This one is in the recipient’s own hand.'
      ),
      slip(
        null,
        'سَنُرْسِلُ غَدًا حُمُولَةً ثَانِيَةً فِيهَا أَرْبَعَةُ أَكْيَاسٍ.',
        'Tomorrow we’ll send a second load of four sacks.',
        'Tomorrow’s load is still a promise.'
      ),
      slip(
        null,
        'أَخَذَتْ سَنَاءُ كِيسًا لِمَطْبَخِهَا مِنْ عِنْدِ الْبَابِ.',
        'Sanaa picked up one sack for her kitchen at the door.',
        'Sanaa and Naim keep separate accounts.'
      ),
    ],
    findings: [
      line('وَصَلَتْ إِلَى نَعِيمٍ أَرْبَعَةُ أَكْيَاسٍ.', 'Four sacks reached Naim.'),
      line('وَصَلَتْ إِلَيْهِ ثَمَانِيَةُ أَكْيَاسٍ.', 'Eight sacks reached him.'),
      line('تَسَلَّمَ نَعِيمٌ خَمْسَةَ أَكْيَاسٍ.', 'Naim took five sacks.'),
    ],
    hint: 'Count only the sacks on the slip you sealed.',
    after: 'The driver sits down for lunch. Half his loaf is still warm.',
  },
  {
    title: 'Two copies of a loaf',
    question: line(
      'كَمْ رَغِيفًا وَصَلَ إِلَى بَيْتِ سَلْمَى مِنَ الْفُرْنِ؟',
      'How many loaves reached Salma’s house from the oven?'
    ),
    slips: [
      slip(
        'dawn',
        'قَبَضَتْ سَلْمَى رَغِيفَيْنِ عِنْدَ الْفَجْرِ. وَرَقَةُ الْفَرَّانِ.',
        'Salma took two loaves at dawn. The baker’s copy.',
        'The dawn visit needs one of its two slips.'
      ),
      slip(
        'dawn',
        'نُسْخَةُ سَلْمَى مِنْ وَرَقَةِ الْفَجْرِ ذَاتِهَا. رَغِيفَانِ.',
        'Salma’s copy of the very same dawn slip. Two loaves.',
        'Either copy will do for the visit at dawn.'
      ),
      slip(
        null,
        'أَعَادَ الصَّبِيُّ إِلَى الْفُرْنِ رَغِيفًا لَمْ يَطْلُبْهُ أَحَدٌ.',
        'The boy took an unclaimed loaf back to the oven.',
        'No one accepted this extra loaf.'
      ),
      slip(
        'evening',
        'سَلَّمْتُ سَلْمَى عِنْدَ الْمَسَاءِ رَغِيفًا آخَرَ لِضَيْفِهَا.',
        'In the evening I handed Salma another loaf for her guest.',
        'Her guest’s loaf came later on a different trip.'
      ),
    ],
    findings: [
      line('وَصَلَتْ ثَلَاثَةُ أَرْغِفَةٍ فِي رِحْلَتَيْنِ.', 'Three loaves came on two trips.'),
      line(
        'وَصَلَتْ خَمْسَةُ أَرْغِفَةٍ فِي ثَلَاثِ رِحْلَاتٍ.',
        'Five loaves came on three trips.'
      ),
      line('لَمْ يَصِلْ إِلَيْهَا إِلَّا رَغِيفَانِ.', 'Only two loaves reached her.'),
    ],
    hint: 'There was one delivery at dawn and another in the evening.',
    after: 'Salma puts a little crescent of clay under each plate so the bread can cool.',
  },
  {
    title: 'A different well',
    question: line(
      'كَمْ جَرَّةً مِنَ الْمَاءِ وَصَلَتْ إِلَى عُمَّالِ الْبِئْرِ الْعُلْيَا؟',
      'How many jars of water reached the workers at the upper well?'
    ),
    slips: [
      slip(
        null,
        'عِنْدَ الْبِئْرِ السُّفْلَى تَسَلَّمَ الْعُمَّالُ خَمْسَ جِرَارٍ.',
        'At the lower well the workers received five jars.',
        'The delivery is genuine. The well is the other one.'
      ),
      slip(
        'shade',
        'وَضَعَتْ خَدِيجَةُ ثَلَاثَ جِرَارٍ فِي أَيْدِي الْعُمَّالِ عِنْدَ الْبِئْرِ الْعُلْيَا.',
        'Khadija handed three jars to the workers at the upper well.',
        'These three reached the people we want.'
      ),
      slip(
        'last',
        'ثُمَّ وَصَلَتْ إِلَى أُولٰئِكَ الْعُمَّالِ جَرَّتَانِ أُخْرَيَانِ مِنْ خَدِيجَةَ عِنْدَ الْبِئْرِ الْعُلْيَا.',
        'Khadija’s next two jars reached those workers at the upper well.',
        'These two are in addition to the earlier delivery.'
      ),
      slip(
        null,
        'بَقِيَتْ أَرْبَعُ جِرَارٍ عِنْدَ النَّبْعِ تَنْتَظِرُ سُهَيْلًا.',
        'Four jars remained at the spring awaiting Suhayl.',
        'The jars are still at the spring.'
      ),
    ],
    findings: [
      line(
        'وَصَلَتْ خَمْسُ جِرَارٍ إِلَى عُمَّالِ الْبِئْرِ الْعُلْيَا.',
        'Five jars reached the workers at the upper well.'
      ),
      line(
        'وَصَلَتْ تِسْعُ جِرَارٍ إِلَى الْبِئْرِ الْعُلْيَا.',
        'Nine jars reached the upper well.'
      ),
      line('بَلَغَ عَدَدُ الْجِرَارِ هُنَاكَ عَشْرًا.', 'Ten jars reached them.'),
    ],
    hint: 'Keep to the upper well. The second load is extra.',
    after:
      'The two wells have the same bucket maker. He cuts a little hill in the handle for the upper one.',
  },
  {
    title: 'Before the gate closed',
    question: line(
      'كَمْ بَسَاطًا تَسَلَّمَتِ الْمَدْرَسَةُ قَبْلَ إِغْلَاقِ الْبَابِ؟',
      'How many rugs did the school receive before the gate closed?'
    ),
    slips: [
      slip(
        'open',
        'وَصَلَ بِسَاطٌ أَحْمَرُ إِلَى الْمَدْرَسَةِ وَالْبَابُ مَفْتُوحٌ.',
        'A red rug reached the school while the gate was open.',
        'The red rug was inside in time.'
      ),
      slip(
        null,
        'تَسَلَّمَ الْحَارِسُ بَسَاطَيْنِ لِلْمَدْرَسَةِ بَعْدَ أَنْ أَغْلَقَ الْبَابَ.',
        'After closing the gate the keeper received two rugs for the school.',
        'The keeper signed for these after closing.'
      ),
      slip(
        null,
        'قَبْلَ الْإِغْلَاقِ بَعَثْنَا بِبِسَاطٍ إِلَى الْمَدْرَسَةِ وَلَمْ يَعُدِ الرَّسُولُ بَعْدُ.',
        'We sent a rug before closing. The messenger isn’t back yet.',
        'Before closing describes the sending. We have no receipt.'
      ),
      slip(
        'blue',
        'أَخَذَتِ الْمُعَلِّمَةُ ثَلَاثَةَ بُسُطٍ زُرْقٍ عِنْدَ الْبَابِ ثُمَّ أَغْلَقَهُ الْحَارِسُ.',
        'The teacher took three blue rugs at the gate. Then the keeper shut it.',
        'The teacher got these just before closing.'
      ),
    ],
    findings: [
      line('دَخَلَتْ أَرْبَعَةُ بُسُطٍ قَبْلَ الْإِغْلَاقِ.', 'Four rugs came in before closing.'),
      line('دَخَلَتْ سِتَّةُ بُسُطٍ قَبْلَ الْإِغْلَاقِ.', 'Six rugs came in before closing.'),
      line('دَخَلَ بِسَاطٌ وَاحِدٌ فَقَطْ.', 'Only one rug came in.'),
    ],
    hint: 'The teacher took three blue rugs. Which colour was the earlier one?',
    after:
      'The children take off their shoes at the edge of the rug and sit down in the doorway to hear a story.',
  },
  {
    title: 'The books that came back',
    question: line(
      'كَمْ كِتَابًا أُعِيدَ إِلَى دِيمَا وَحَفِظَتْهُ فِي الْخِزَانَةِ؟',
      'How many books were returned to Dima and put away in her cabinet?'
    ),
    slips: [
      slip(
        null,
        'أَخَذَ الصَّبِيُّ مِنْ دِيمَا كِتَابًا عَنِ النَّخْلِ.',
        'The boy borrowed a book on palms from Dima.',
        'That book is going out.'
      ),
      slip(
        null,
        'عَادَ الْكِتَابَانِ إِلَى دِيمَا فَبَعَثَتْ بِهِمَا إِلَى الْمُجَلِّدِ.',
        'Two books came back to Dima. She sent them both to the binder.',
        'These came back but went straight to the binder.'
      ),
      slip(
        'window',
        'تَسَلَّمَتْ دِيمَا أَرْبَعَةَ كُتُبٍ مِنَ الْقَارِئَةِ وَوَضَعَتْهَا فِي الْخِزَانَةِ عِنْدَ النَّافِذَةِ.',
        'Dima got four books back from a reader and put them in the cabinet by the window.',
        'This slip tells us exactly where the four books went.'
      ),
      slip(
        'window',
        'صُورَةٌ مِنْ وَرَقَةِ الْقَارِئَةِ نَفْسِهَا. الْكُتُبُ الْأَرْبَعَةُ فِي خِزَانَةِ دِيمَا.',
        'Copy of that same reader’s slip. The four books are in Dima’s cabinet.',
        'One copy of the reader’s slip is enough.'
      ),
    ],
    findings: [
      line('حَفِظَتْ دِيمَا فِي الْخِزَانَةِ أَرْبَعَةَ كُتُبٍ.', 'Dima put away four books.'),
      line('حَفِظَتْ دِيمَا فِيهَا سِتَّةَ كُتُبٍ.', 'Dima put away six books.'),
      line(
        'ضَمَّتِ الْخِزَانَةُ ثَمَانِيَةَ كُتُبٍ أُعِيدَتْ إِلَيْهَا.',
        'Eight returned books went into the cabinet.'
      ),
    ],
    hint: 'Two copies agree on a single return to the cabinet.',
    after:
      'The reader took home a fifth book about growing a palm from a stone. The boy at the window would like to be next.',
  },
  {
    title: 'The smallest basket',
    question: line(
      'كَمْ تَمْرَةً تَسَلَّمَهَا أَحْمَدُ بِنَفْسِهِ مِنْ غَيْرِ أَنْ يَرُدَّهَا؟',
      'How many dates did Ahmad receive himself without handing them back?'
    ),
    slips: [
      slip(
        'aunt',
        'أَعْطَتْ خَالَتُهُ أَحْمَدَ تَمْرَتَيْنِ فَوَضَعَهُمَا فِي سَلَّتِهِ.',
        'His aunt gave Ahmad two dates. He put them in his basket.',
        'Both went into his basket.'
      ),
      slip(
        null,
        'أَخَذَ أَحْمَدُ تَمْرَةً مِنْ أُخْتِهِ ثُمَّ رَدَّهَا إِلَيْهَا.',
        'Ahmad took a date from his sister and then handed it back.',
        'He received this one, but did he keep it?'
      ),
      slip(
        'mother',
        'وَضَعَتْ أُمُّهُ تَمْرَةً فِي يَدِهِ فَأَكَلَهَا وَأَعَادَ إِلَيْهَا النَّوَاةَ.',
        'His mother put a date in his hand. He ate it and gave her the stone.',
        'He ate the date and returned only the stone.'
      ),
      slip(
        'uncle',
        'أَعْطَاهُ خَالُهُ ثَلَاثَ تَمَرَاتٍ أُخْرَى فَأَخَذَهَا مَعَهُ إِلَى الدَّارِ.',
        'His uncle gave him three more dates. He took them home.',
        'His uncle’s dates went home with him.'
      ),
    ],
    findings: [
      line(
        'أَخَذَ أَحْمَدُ سِتَّ تَمَرَاتٍ وَلَمْ يَرُدَّهَا.',
        'Ahmad received six dates he didn’t give back.'
      ),
      line(
        'أَخَذَ سَبْعَ تَمَرَاتٍ وَلَمْ يَرُدَّ مِنْهَا شَيْئًا.',
        'He took seven dates and returned none.'
      ),
      line(
        'أَخَذَ خَمْسَ تَمَرَاتٍ وَلَمْ يَرُدَّهَا.',
        'He received five dates he didn’t give back.'
      ),
    ],
    hint: 'What Ahmad ate still belongs in the count. What did he return to his sister?',
    after:
      'Zaynab reckons they have just enough stones for a whole fleet of tiny carts. She goes looking for the wheelwright.',
  },
];
export function dayAt(n) {
  const k = n % thursdays.length;
  const day = thursdays[k],
    cycle = Math.floor(n / thursdays.length);
  const slips = cycle ? mix(day.slips, 'receipts.' + n) : day.slips;
  const answers = mix(day.findings.slice(1), 'findings.' + n);
  const position = mix([0, 0, 1, 1, 2, 2], 'week.' + cycle)[k];
  answers.splice(position, 0, day.findings[0]);
  return { ...day, k, slips, answers };
}
export function checkDay({ slips }, book) {
  const seen = new Map();
  for (const [i, slip] of slips.entries()) {
    const value = book?.[i];
    if (value !== 0 && value !== 1)
      return { at: i, note: 'Read the slip and decide whether to record it.' };
    if (!value) continue;
    if (!slip.proof) return { at: i, note: slip.reason };
    if (seen.has(slip.proof))
      return {
        at: i,
        note:
          'This describes the same delivery as slip ' +
          (seen.get(slip.proof) + 1) +
          '. Keep either copy, once.',
      };
    seen.set(slip.proof, i);
  }
  const missing = slips.findIndex((s) => s.proof && !seen.has(s.proof));
  return missing < 0 ? null : { at: missing, note: slips[missing].reason };
}
export function fromMarket(state) {
  const visit = state?.records?.['MKT-2'];
  if (!visit?.step)
    return 'Tahir would like to go home for lunch. Rim lends you her book for the next six Thursdays.';
  return visit.pick === 0
    ? 'Rim remembers you asking Naim which measure he meant. She has left a little room on each slip for another question.'
    : 'Rim remembers the cart that set out with four sacks. This time, track every load to its door.';
}
