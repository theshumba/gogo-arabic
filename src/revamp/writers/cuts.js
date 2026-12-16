// Real pieces of copy for the editor, director and printer. Each highlighted
// action leaves a reproducible sequence in the reader's margin.
import { bundles } from './memorySlips.js';
import { line } from './forms.js';
import { bookNotes } from './bookNotes.js';
import { projectNotes } from './projectNotes.js';
import { stageNotes } from './stageNotes.js';
import { guestNotes } from './guestNotes.js';
import { dispatches } from './dispatches.js';
const set = (heading, steps, order, clue, ...rows) => ({ heading, steps, order, clue, rows });
const kitchen = [
  line('أَضَعُ الْغِطَاءَ.', 'Aḍaʿu l-ghiṭāʾ.', 'I put on the lid.'),
  line('آخُذُ وِعَاءً.', 'Ākhudhu wiʿāʾan.', 'I take a bowl.'),
  line('أَسْكُبُ الْحَسَاءَ.', 'Askubu l-ḥasāʾ.', 'I pour the soup.'),
];
export const cuts = {
  ...dispatches,
  ...guestNotes,
  ...stageNotes,
  ...projectNotes,
  ...bundles,
  ...bookNotes,
  'BOK-01/4': set(
    'Help from another room',
    ['Begin with the empty vessel.', 'What happens before the lid goes on?', 'Finish the job.'],
    [1, 2, 0],
    'Take the empty bowl before pouring anything into it.',
    ...kitchen
  ),
  'BOK-01/6': set(
    'A promise in any weather',
    ['Keep the line that allows for a delay.', 'Then keep the firm promise.'],
    [2, 0],
    'The middle sentence promises something the traveller has never told us.',
    line('سَأَنْتَظِرُهُ.', 'Saʾantaẓiruh.', 'I will wait for him.'),
    line('لَنْ يَتَأَخَّرَ.', 'Lan yataʾakhkhar.', 'He will not be late.'),
    line('رُبَّمَا يَتَأَخَّرُ.', 'Rubbamā yataʾakhkhar.', 'He may be late.')
  ),
  'BOK-01/7': set(
    'Separate the accounts',
    ['The person inside has the first column.', 'The traveller has the second.'],
    [0, 2],
    'Only one person can see the latch and only one has wet shoes. Neither was on the roof.',
    line('يَدِي عَلَى الْمِزْلَاجِ.', 'Yadī ʿalā l-mizlāj.', 'My hand is on the latch.'),
    line('أَنَا فَوْقَ السَّطْحِ.', 'Anā fawqa s-saṭḥ.', 'I’m up on the roof.'),
    line('حِذَائِي مُبْتَلٌّ.', 'Ḥidhāʾī mubtall.', 'My shoe is wet.')
  ),
  'NEW-01/1': set(
    'The other witness',
    ['Set Nadir’s exact words beneath the first account.'],
    [1],
    'He can say what he saw. He cannot say whether a lamp was there.',
    line('لَمْ يَكُنْ هُنَاكَ مِصْبَاحٌ.', 'Lam yakun hunāka miṣbāḥ.', 'There was no lamp.'),
    line('لَمْ أَرَ مِصْبَاحًا.', 'Lam ara miṣbāḥan.', 'I saw no lamp.'),
    line('رَأَيْتُ مِصْبَاحًا أَخْضَرَ.', 'Raʾaytu miṣbāḥan akhḍar.', 'I saw a green lamp.')
  ),
  'NEW-01/2': set(
    'The headline',
    ['Which headline still admits uncertainty?'],
    [2],
    'The trader only suggested an explanation. A question leaves room for another answer.',
    line('وَجَدْنَا الْمِصْبَاحَ!', 'Wajadnā l-miṣbāḥ!', 'We found the lamp!'),
    line('عَرَفْنَا السَّبَبَ.', 'ʿArafnā s-sabab.', 'We know the reason.'),
    line('هَلْ كَانَ اِنْعِكَاسًا؟', 'Hal kāna nʿikāsan?', 'Was it a reflection?')
  ),
  'NEW-02/1': set(
    'In the right columns',
    ['Set the register first.', 'Then give the count actually seen by the porter.'],
    [2, 1],
    'Forty on the ship’s list. Fourteen in view on the quay.',
    line('أَرْبَعَةٌ', 'Arbaʿah', 'Four'),
    line('أَرْبَعَةَ عَشَرَ', 'Arbaʿata ʿashar', 'Fourteen'),
    line('أَرْبَعُونَ', 'Arbaʿūn', 'Forty')
  ),
  'PRO-01/4': set(
    'Keep one claim',
    ['Keep the observation Fatima could confirm.'],
    [0],
    'She can describe the doorway. She never promised a loaf at every hour.',
    line('لِلْبَابِ مِظَلَّةٌ.', 'Li-l-bābi miẓallah.', 'The door has an awning.'),
    line('الْخُبْزُ مُتَاحٌ دَائِمًا.', 'Al-khubzu mutāḥun dāʾiman.', 'Bread is always available.')
  ),
  'PRO-01/6': set(
    'The printer’s fold',
    ['Set the direction on the front.', 'Put the order on the inside.'],
    [1, 0],
    'Get the visitor to the shop before asking for a loaf.',
    line('رَغِيفٌ، مِنْ فَضْلِكِ.', 'Raghīfun, min faḍlik.', 'A loaf, please.'),
    line(
      'كَيْفَ أَصِلُ إِلَى الْمَخْبَزِ؟',
      'Kayfa aṣilu ilā l-makhbaz?',
      'How can I get to the bakery?'
    )
  ),
  'PRO-01/11': set(
    'A place to breathe',
    ['Break the long line just after the request.', 'Finish with the polite phrase.'],
    [1, 0],
    'The loaf and its verb stay together.',
    line('لَوْ سَمَحْتِ.', 'Law samaḥt.', 'If you please.'),
    line('أُرِيدُ رَغِيفًا،', 'Urīdu raghīfan,', 'I want a loaf,'),
    line('أُرِيدُ،', 'Urīdu,', 'I want,')
  ),
  'PRO-01/13': set(
    'Three lines into two',
    [
      'Keep the line that names the route once.',
      'Keep the request. The duplicate line will be left out.',
    ],
    [2, 0],
    'Only one line tells someone where the road leads. Keep the request for bread with it.',
    line('أُرِيدُ خُبْزًا.', 'Urīdu khubzan.', 'I want bread.'),
    line('هَذَا طَرِيقُ النَّخِيلِ.', 'Hādhā ṭarīqu n-nakhīl.', 'This is Palm Road.'),
    line(
      'طَرِيقُ النَّخِيلِ يُؤَدِّي إِلَى الْمَخْبَزِ.',
      'Ṭarīqu n-nakhīli yuʾaddī ilā l-makhbaz.',
      'Palm Road leads to the bakery.'
    )
  ),
  'PRO-01/16': set(
    'Mark yesterday’s copy',
    ['Lift the outdated number.', 'Now add a question for the seller.'],
    [0, 2],
    'Remove the old amount, then let the reader ask the price directly.',
    line('ثَمَنُهُ دِرْهَمَانِ.', 'Thamanuhu dirhamān.', 'Its price is two dirhams.'),
    line('خُبْزٌ طَازَجٌ.', 'Khubzun ṭāzaj.', 'Fresh bread.'),
    line('بِكَمْ هَذَا الرَّغِيفُ؟', 'Bi-kam hādhā r-raghīf?', 'How much is this loaf?')
  ),
  'PRO-01/19': set(
    'Test the clean copy',
    ['Keep the line that works without seeing anything on the page.'],
    [1],
    'Imagine handing the line to somebody who can only hear it.',
    line(
      'اِتْبَعِ السَّهْمَ فِي الرَّسْمِ.',
      'Ittabiʿi s-sahma fi r-rasm.',
      'Follow the arrow in the drawing.'
    ),
    line('اِسْأَلْ عَنِ الْخَبَّازَةِ.', 'Isʾal ʿani l-khabbāzah.', 'Ask for the baker.')
  ),
  'PLA-1/3': set(
    'The director’s hands',
    ['The cook holds up a finger.', 'The helper interrupts with the second table.'],
    [1, 2],
    'One finger for the cook, two for the helper.',
    line('ثَلَاثُ مَوَائِدَ', 'Thalāthu mawāʾid', 'Three tables'),
    line('مَائِدَةٌ وَاحِدَةٌ', 'Māʾidatun wāḥidah', 'One table'),
    line('مَائِدَتَانِ', 'Māʾidatān', 'Two tables')
  ),
  'PLA-1/6': set(
    'The missing chair',
    ['Read the seats on stage.', 'Add the carpenter’s seat.', 'Give the cook the new total.'],
    [2, 1, 0],
    'Start with nineteen, then one more makes twenty.',
    line('عِشْرُونَ', 'ʿIshrūn', 'Twenty'),
    line('وَاحِدٌ', 'Wāḥid', 'One'),
    line('تِسْعَةَ عَشَرَ', 'Tisʿata ʿashar', 'Nineteen')
  ),
  'PLA-1/12': set(
    'The turn',
    ['Set out from the door.', 'Pass the crumbs.', 'Finish back where you began.'],
    [1, 0, 2],
    'Begin with leaving, then walking, then coming back.',
    line('نَسِيرُ خَلْفَ الْفُتَاتِ.', 'Nasīru khalfa l-futāt.', 'We follow the crumbs.'),
    line('نَخْرُجُ مِنَ الْبَابِ.', 'Nakhruju mina l-bāb.', 'We go out of the door.'),
    line('نَعُودُ إِلَى الْبَابِ.', 'Naʿūdu ilā l-bāb.', 'We come back to the door.')
  ),
  'PLA-1/14': set(
    'The comic pause',
    ['Let the audience expect people.', 'Now give them the first ingredient.'],
    [2, 0],
    'The interruption must come after the guest announcement.',
    line('مِلْحٌ!', 'Milḥ!', 'Salt!'),
    line('اِنْتَهَى الْعَرْضُ.', 'Intahā l-ʿarḍ.', 'The show is over.'),
    line('أَوَّلُ ضُيُوفِنَا...', 'Awwalu ḍuyūfinā…', 'Our first guest…')
  ),
};
export const proofCount = (p) => p.proof.length + (p.cut?.order.length || 0);
