import { parcelWords } from './parcelWords.js';
import { canonical } from '../text.js';
import { assists } from '../../thread/glossary.js';

// The margin offers possible readings, never a guessed word-for-word
// translation. Retain all vowel marks, including the case ending. One short
// word can change the relationship between the two sides of a sentence.
const small = `فِي|in, inside or during
مِنْ مِنَ|from, of or some of
مَنْ مَنِ|who or whoever
إِلَى|to or towards
عَلَى|on or upon
أَنْ|to or that, before a verb
أَنَّ|that, introducing a statement
مَا|what, that which, or a negative
عِنْدَ|at, by or in the possession of
قَالَ|he said
قَالَتْ|she said
قُلْتُ|I said
قُلْتَ|you said, to a man or boy
قُلْتِ|you said, to a woman or girl
الَّذِي|who or which, masculine
الَّتِي|who or which, feminine
الَّذِينَ|those who
لَا|no, do not or does not
كَانَ|he was or it was
كَانَتْ|she was or it was
كُنْتُ|I was
هَذَا|this, masculine
هَذِهِ|this, feminine or with many non-human plurals
هَذَانِ|these two, masculine
هَاتَانِ|these two, feminine
هَؤُلَاءِ|these people
لِي|for me, mine
قَبْلَ|before
بَعْدَ|after
لَمْ|did not, with a following verb
ثُمَّ|then or next
حَتَّى|until, so that or even
عَنْ عَنِ|about, away from or on behalf of
لَهُ|for him or it, his
لَهَا|for her or it, hers
لَهُمْ|for them
لَنَا|for us, ours
لَكَ|for you, to a man or boy
لَكِ|for you, to a woman or girl
لَكُمْ|for you, to a group
يَا|calling someone by name or title
وَفِي|and in
ذَلِكَ|that, masculine
تِلْكَ|that, feminine
فِيهِ|in it or in him
فِيهَا|in it or in her
فِيهِمْ|among them
إِذَا|when or if
تَحْتَ|under or beneath
فَوْقَ|above or on top of
هَلْ|opens a yes or no question
أَنَا|I
هُوَ|he or it
هِيَ|she or it
نَحْنُ|we
أَنْتَ|you, to a man or boy
أَنْتِ|you, to a woman or girl
أَنْتُمْ|you, to a group
هُمْ|they
كُلُّ كُلَّ كُلِّ|each, every or all
مِنْهُ|from him, from it or some of it
مِنْهَا|from her, from it or some of it
مِنِّي|from me
مِنْكَ|from you, to a man or boy
مِنْكِ|from you, to a woman or girl
بَيْنَ|between or among
قَدْ|with a verb, can mean already or may
وَقَدْ|and already, or while
آخِرُ آخِرَ آخِرِ|last or end
آخَرُ آخَرَ|another or other, masculine
أُخْرَى|another or other, feminine
مَعَ|with
هُنَا|here
هُنَاكَ|there
إِنَّ|introduces an emphatic statement
إِنْ|if, often followed by a condition
وَأَنَا|and I or while I
وَهُوَ|and he or while he
وَهِيَ|and she or while she
شَيْئًا شَيْءٌ شَيْءٍ|a thing or something
أَبِي|my father
أُمِّي|my mother
أَخِي|my brother
أُخْتِي|my sister
يَدِي|my hand
بِهِ|with it, by it or with him
بِهَا|with it, by it or with her
عَلَيْهِ|on him or it
عَلَيْهَا|on her or it
إِلَّا|except or only
حِينَ|when, at the time of
وَمَا|and what, or a negative
إِلَيْهِ|towards him or it
إِلَيْهَا|towards her or it
إِلَيَّ|towards me
وَاحِدٍ وَاحِدًا وَاحِدٌ|one, masculine
وَاحِدَةً وَاحِدَةٌ وَاحِدَةٍ|one, feminine
أَوَّلُ أَوَّلِ أَوَّلَ|first, or the beginning of
الْأُولَى|the first, feminine
أَيْنَ|where
كَيْفَ|how
مَتَى|when, asking about time
مَاذَا|what
لِمَاذَا|why
كَمْ|how much or how many
وَقَالَ|and he said
وَقَالَتْ|and she said
فَقَالَ|so he said
فَقَالَتْ|so she said
وَكَانَ|and he was or it was
الْآنَ|now
وَلَا|and no, or nor
أَعْرِفُ|I know or recognise
عِنْدِي|with me, at my place or I have
بَقِيَ|he or it remained
يَوْمَ يَوْمٍ يَوْمٌ يَوْمًا|day
أُرِيدُ|I want
الْيَوْمَ الْيَوْمِ الْيَوْمُ|today or the day
فَإِذَا|then, when or suddenly
وَلَمْ|and did not
مُنْذُ|since or for a length of time
رَأَيْتُ|I saw
جَاءَ|he or it came
جَاءَتْ|she or it came
كَمَا|as or just as
مَرَّةً|once or one time
لَوْ|if, often imagining what might have been
قَلِيلًا|a little
أَمْ|or, asking which
أَوْ|or
مَعًا|together
أَيْضًا|also
أَنِّي|that I
أَنَّهُ|that he or it
الْبَابُ الْبَابَ الْبَابِ|the door or gate
بَابِ بَابُ بَابَ|door, gate or chapter
السُّوقُ السُّوقَ السُّوقِ|the market
الطَّرِيقُ الطَّرِيقَ الطَّرِيقِ|the road or way
الصَّبَاحُ الصَّبَاحَ الصَّبَاحِ|the morning
الْبَيْتُ الْبَيْتَ الْبَيْتِ|the house or home
الْمَاءُ الْمَاءَ الْمَاءِ|the water
الْوَرَقَةُ الْوَرَقَةَ الْوَرَقَةِ|the leaf or sheet of paper
الْقَرْيَةُ الْقَرْيَةَ الْقَرْيَةِ|the village
الْمَدْرَسَةُ الْمَدْرَسَةَ الْمَدْرَسَةِ|the school
الْبِئْرُ الْبِئْرَ الْبِئْرِ|the well
الْكِتَابُ الْكِتَابَ الْكِتَابِ|the book
الْخُبْزُ الْخُبْزَ الْخُبْزِ|the bread
الْجُمَلُ الْجُمَلَ الْجُمَلِ|the sentences
الْجَمَلُ الْجَمَلَ الْجَمَلِ|the camel
أَخَذَتْ|she took or began
حُسْنَى|Husna, a girl’s name in the ladder story
السُّلَّمُ السُّلَّمَ السُّلَّمِ|the ladder or stairs
بَيْتِي|my house or home
صَبَاحًا|in the morning
فَقَدْ|for already, or so it may be
فَلَمْ|so, followed by something that did not happen
صَاحِبُ صَاحِبَ صَاحِبِ|owner of or companion of
طَرَفُ طَرَفَ طَرَفِ|edge or end of
وَعَلَى|and on or upon
يَحْمِلُ|he or it carries
تَحْمِلُ|she carries, it carries or you carry
وَجَدْتُ|I found
وَجَدَ|he found
لِمَنْ|for whom, or belonging to whom
أَرَى|I see or I think
عَلَيَّ|on me, or my responsibility
أَمَّا|as for
كُلَّمَا|whenever or each time
غَيْرُ غَيْرَ غَيْرِ|other than, or someone else
مَعِي|with me
رَجُلٌ رَجُلًا رَجُلٍ|a man
الرَّجُلُ الرَّجُلَ الرَّجُلِ|the man
كَتَبَ|he wrote
كَتَبْتُ|I wrote
أَهْلُ أَهْلَ أَهْلِ|the people of or the family of
فَقُلْتُ|so I said
أَحَدٌ|someone or anyone
يَقُولُ|he says
تَقُولُ|she says or you say
وَرَقَةٌ وَرَقَةً وَرَقَةٍ|a leaf or a sheet of paper
سَمِعْتُ|I heard
ظَهْرُ ظَهْرَ ظَهْرِ|back of
مَعَهُ|with him or it
مَعَهَا|with her or it
عِنْدَنَا|at our place or we have
صَغِيرَةٌ صَغِيرَةً صَغِيرَةٍ|small or young, feminine
صَغِيرٌ صَغِيرًا صَغِيرٍ|small or young, masculine
إِنَّهُ|indeed he or it
ثَلَاثُ ثَلَاثَ ثَلَاثِ|three
وَإِنْ|and if, even if
فَلَمَّا|then when
الْقُمَاشُ الْقُمَاشَ الْقُمَاشِ|the cloth
الْأَرْضُ الْأَرْضَ الْأَرْضِ|the land or ground
لِكُلِّ|for each
وَإِذَا|and if or when
يُرِيدُ|he wants or intends
الْخَشَبُ الْخَشَبَ الْخَشَبِ|the wood
وَكُنْتُ|and I was
وَضَعْتُ|I put or placed
حَيْثُ|where
يَعْرِفُ|he knows or recognises
مِنْهُمَا|from the two of them
أَخَذَ|he took or began
مِمَّا|from what or among what
إِنِّي|indeed I
الثَّانِي|the second, masculine
الثَّانِيَةُ الثَّانِيَةَ الثَّانِيَةِ|the second, feminine
اسْمُ اسْمَ اسْمِ|name of
مَكَانٌ مَكَانًا مَكَانٍ|a place
خَرَجَ|he went out
الْمَسَاءُ الْمَسَاءَ الْمَسَاءِ|the evening
فَإِنَّ|for or so, introducing an emphatic statement
يَكْفِي|it is enough
يَدُهُ يَدَهُ يَدِهِ|his hand
جَدِّي|my grandfather
وَكَانَتْ|and she was or it was
وَأَمَّا|and as for
وَعِنْدَ|and at or by
فَلَا|so do not, or so there is no
الْعَرَبَةُ الْعَرَبَةَ الْعَرَبَةِ|the cart
مِنَّا|from us or among us
بِمَا|with what or because of what
عَنْهُ|about him or it
عَنْهَا|about her or it
يَكُنْ|he or it be, often after a negative or condition
إِلَيْنَا|towards us
وَضَعَ|he put or placed
الْآخَرُ الْآخَرَ الْآخَرِ|the other, masculine
صَوْتُ صَوْتَ صَوْتِ|voice or sound of
فَهَلْ|so, opening a yes or no question
قَرَأْتُ|I read, in the past
وَقُلْتُ|and I said
أَسْتَطِيعُ|I can
وَصَلَ|he arrived, reached or joined
وَهَذَا|and this
السَّطْرُ السَّطْرَ السَّطْرِ|the line of writing
أَمَامَ|in front of
خَلْفَ|behind
النَّافِذَةُ النَّافِذَةَ النَّافِذَةِ|the window
وَبَيْنَ|and between
وَحِينَ|and when
يَدُ يَدَ يَدِ|hand of
عَادَ|he returned
الْأُخْرَى|the other, feminine
أَنَّهَا|that she or it`;
export const wordSenses = new Map(
  small.split('\n').flatMap((line) => {
    const [forms, sense] = line.split('|');
    return forms.split(' ').map((w) => [canonical(w), sense]);
  })
);
export function gloss(raw) {
  const word = canonical(raw);
  if (!word || word.includes(' ')) return null;
  const parcel = parcelWords.get(word);
  const meaning = wordSenses.get(word) || parcel?.en;
  const registered = assists(word).find((row) => canonical(row.ar) === word);
  if (!meaning && !registered) return null;
  return {
    text: word,
    en: meaning || registered.en,
    id: registered?.id,
    tr: parcel?.tr || registered?.tr,
  };
}
