// The names belong to people in this lesson. The two paper lines have
// twenty sheets apiece. Each holder brings an example with a different issue.
const sheets = [
  `The order clerks|Six desks. Read each line with its writer. Give credit to the one who did the asking, thanking or calling.
Nawal|سَأَلَ الْبَائِعَ الْكَاتِبُ عَنِ الثَّمَنِ.|Who asked about the price?|الْكَاتِبُ|Clerk|الْبَائِعُ|Seller
Salma|شَكَرَتِ الْكَاتِبَةُ النَّاسِخَةَ عَلَى الْوَرَقِ.|Who gave thanks for paper?|الْكَاتِبَةُ|Writer|النَّاسِخَةُ|Copyist
Kamal|نَادَى الْحَارِسَ التَّاجِرُ.|Who called out?|التَّاجِرُ|Trader|الْحَارِسُ|Guard
Hala|طَلَبَتِ الْجَارَةَ صَاحِبَةُ الدُّكَّانِ.|Who sent for someone?|صَاحِبَةُ الدُّكَّانِ|Shopkeeper|الْجَارَةُ|Neighbour
Bashir|سَأَلَ الْمُشْتَرِيَ الْحَمَّالُ عَنِ الطَّرِيقِ.|Who asked the way?|الْحَمَّالُ|Porter|الْمُشْتَرِي|Buyer
Rami|دَعَا الرَّسُولُ صَاحِبَ الْمَكْتَبِ إِلَى الشَّايِ.|Who offered tea?|الرَّسُولُ|Messenger|صَاحِبُ الْمَكْتَبِ|Clerk`,
  `The paper sellers|One pupil at a time. Who did the action?
Masud|حَمَلَ الْوَرَقَ التَّاجِرُ.|Who carried something?|التَّاجِرُ|Trader|الْوَرَقُ|Paper
Razan|أَخَذَتِ الرِّيشَةَ الطَّالِبَةُ.|Who took something?|الطَّالِبَةُ|Student|الرِّيشَةُ|Quill
Safwan|رَفَعَ النَّاسِخُ الصَّفْحَةَ.|Who lifted something?|النَّاسِخُ|Copyist|الصَّفْحَةُ|Page
Zainab|قَرَأَتِ الْأُمُّ الْجُمْلَةَ.|Who was reading?|الْأُمُّ|Mother|الْجُمْلَةُ|Sentence
Walid|سَقَطَ الْقَلَمُ مِنْ يَدِ الْكَاتِبِ.|What fell?|الْقَلَمُ|Pen|الْكَاتِبُ|Writer
Fadila|أَخَذَ النَّاسِخَةَ النُّعَاسُ.|What overcame someone?|النُّعَاسُ|Drowsiness|النَّاسِخَةُ|Copyist`,
  `At the cloth stall|When a pronoun follows the verb, look for the person who acted at the far end of the line.
Suha|سَأَلَتْنِي الْخَيَّاطَةُ.|Who asked me?|الْخَيَّاطَةُ|Tailor|أَنَا|I did
Rim|زُرْتُهَا يَوْمَ السَّبْتِ.|Who paid a visit?|أَنَا|I did|هِيَ|She did
Harun|شَكَرَنَا صَاحِبُ الثَّوْبِ.|Who gave thanks?|صَاحِبُ الثَّوْبِ|Garment owner|نَحْنُ|We did
Bashar|أَعَنْتُهُ عَلَى حَمْلِ الْقُمَاشِ.|Who helped?|أَنَا|I did|هُوَ|He did
Khawla|دَعَوْنَاهَا إِلَى الْمَجْلِسِ.|Who issued the invitation?|نَحْنُ|We did|هِيَ|She did
Tahir|أَخْبَرَتْهُ زَوْجَتُهُ بِالثَّمَنِ.|Who gave the price?|زَوْجَتُهُ|His wife|هُوَ|He did
Iman|لَقِيَتْهَا الطَّالِبَةُ فِي الْمَمَرِّ.|Who met someone in the passage?|الطَّالِبَةُ|Student|أَنَا|I did
Firas|أَنْتَظِرُكَ عِنْدَ بَابِ الْمَتْجَرِ.|Who is waiting?|أَنَا|I am|أَنْتَ|You are`,
  `Beside the ovens|Read the recipient of the action first. Now name the one who did it, regardless of position.
Sanaa|أَطْعَمَتِ الْبِنْتَ الْأُمُّ.|Who gave the meal?|الْأُمُّ|Mother|الْبِنْتُ|Daughter
Rida|أَعَانَ الصَّبِيَّ الْخَبَّازُ.|Who helped?|الْخَبَّازُ|Baker|الصَّبِيُّ|Boy
Lutfi|شَكَرَ الْجَارَ الضَّيْفُ.|Who gave thanks?|الضَّيْفُ|Guest|الْجَارُ|Neighbour
Safiya|قَابَلَتِ الضَّيْفَةَ صَاحِبَةُ الْبَيْتِ.|Who welcomed the other?|صَاحِبَةُ الْبَيْتِ|Host|الضَّيْفَةُ|Guest
Maysun|وَدَّعَتِ الْخَالَةَ الْجَارَةُ.|Who bade farewell?|الْجَارَةُ|Neighbour|الْخَالَةُ|Aunt
Hani|سَبَقَ الْعَجُوزَ الطِّفْلُ إِلَى الْفُرْنِ.|Who got there first?|الطِّفْلُ|Child|الْعَجُوزُ|Old man
Amin|أَضَافَ التَّاجِرَ الْمُسَافِرُ.|Who offered hospitality?|الْمُسَافِرُ|Traveller|التَّاجِرُ|Trader
Samra|دَعَتِ الطَّبَّاخَةَ أُخْتُهَا إِلَى الْعَشَاءِ.|Who invited someone to supper?|أُخْتُهَا|Her sister|الطَّبَّاخَةُ|Cook`,
  `Along the cart road|Find the one who acted even with a place or time before the names.
Hassan|زَارَ عِنْدَ الْفَجْرِ الْمُعَلِّمَ الطَّبِيبُ.|Who came visiting?|الطَّبِيبُ|Doctor|الْمُعَلِّمُ|Teacher
Othman|سَأَلَ فِي السَّاحَةِ الْمُسَافِرُ الْحَارِسَ.|Who asked?|الْمُسَافِرُ|Traveller|الْحَارِسُ|Guard
Nabil|لَقِيَ قَبْلَ الظُّهْرِ الْحَمَّالَ الرَّسُولُ.|Who met someone?|الرَّسُولُ|Messenger|الْحَمَّالُ|Porter
Samar|بَعَثَتْ أَمْسِ الْأُمُّ ابْنَتَهَا.|Who sent someone?|الْأُمُّ|Mother|ابْنَتُهَا|Daughter
Dalia|دَعَتْ عِنْدَ الْمَسَاءِ الْجَارَةَ الْمُعَلِّمَةُ.|Who gave an invitation?|الْمُعَلِّمَةُ|Teacher|الْجَارَةُ|Neighbour
Imran|قَابَلَ أَمَامَ الْبَابِ الْبَائِعُ السَّائِقَ.|Who met someone by the door?|الْبَائِعُ|Seller|السَّائِقُ|Driver`,
  `The last six|Read past the extra words. Who did it?
Muna|أَكْرَمَ بِنْتَ الْبَائِعِ أَخُو الْحَدَّادِ.|Who was generous?|أَخُو الْحَدَّادِ|Smith’s brother|بِنْتُ الْبَائِعِ|Seller’s daughter
Harith|شَكَرَ رَسُولُ الْقَرْيَةِ صَاحِبَ الدُّكَّانِ.|Who gave thanks?|رَسُولُ الْقَرْيَةِ|Village courier|صَاحِبُ الدُّكَّانِ|Shopkeeper
Atiya|أَيْقَظَ طِفْلَ الْجَارِ صَوْتُ الْعَرَبَةِ.|What woke someone?|صَوْتُ الْعَرَبَةِ|Sound of the cart|طِفْلُ الْجَارِ|Neighbour’s child
Samir|سَأَلَ أَبِي الرَّجُلَ عَنْ قِيمَةِ الْقُمَاشِ.|Who asked?|أَبِي|My father|الرَّجُلُ|The man
Sahar|أَعَانَتْ أُمَّ الْفَتَاةِ صَاحِبَةُ الْمَخْبَزِ.|Who offered help?|صَاحِبَةُ الْمَخْبَزِ|Bakery owner|أُمُّ الْفَتَاةِ|Girl’s mother
Abeer|عَلَّمَ الْمُعَلِّمَةَ تِلْمِيذُهَا.|Who taught someone?|التِّلْمِيذُ|Pupil|الْمُعَلِّمَةُ|Teacher`,
];
const hints = [
  'Find the small curl on the last letter of the person asking, inviting or giving thanks.',
  'Let the verb tell you what to look for. Even drowsiness can do something in a sentence.',
  'A short u at the end of a verb ending in tāʾ can mean I. Watch the pronouns. A following name can do the work too.',
  'These writers have all placed the person receiving the action first. Look near the end for the doer.',
  'Leave the time or place to one side. Find the noun carrying the ḍamma.',
  'Listen to the two names together when one belongs to the other. The first word in that pair carries the case. The brother here is in the nominative with wāw.',
];
export const corrections = Object.fromEntries(
  sheets.map((group, k) => {
    const [head, ...slips] = group.split('\n');
    const [title, ask] = head.split('|'),
      steps = [],
      owners = [],
      sides = [],
      target = [];
    for (const [i, slip] of slips.entries()) {
      const [who, ar, en, right, tr, other, meaning] = slip.split('|');
      const order = (i * 3 + Math.floor(i / 2) + k) % 2;
      const pair = [
        [right, tr],
        [other, meaning],
      ];
      owners.push(who);
      steps.push([ar, en]);
      sides.push(order ? pair.reverse() : pair);
      target.push(order);
    }
    const previous = [0, 6, 12, 20, 28, 34][k];
    return [
      k,
      {
        kind: 'amend',
        title,
        ask,
        steps,
        owners,
        sides,
        target,
        previous,
        miss: hints[k],
        ok: previous + steps.length + ' of 40 copies carry your correction next to the old line.',
      },
    ];
  })
);
