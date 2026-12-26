// Take a marker, never a reader’s unpublished notes, back into the world.
import { widadId } from './campCard.js';
import { readBookshelf } from './progress.js';
import { readThread } from './blueThread.js';
export const sakinaId = 'SHE-7-16';
export function packetAt(place, object, opening, storage) {
  const home = place === 'bedroom' && object === 'bookshelf';
  const hall = place === 'manuscript-hall' && object === 'the manuscript';
  const f = opening?.facts;
  if (place === 'record-tent' && object === 'writing table' && f?.errand) {
    const m = readBookshelf(storage).marks[widadId];
    return {
      id: 'bookshelf',
      entry: widadId,
      label: m?.[1] ? 'Widad’s last word' : m ? 'Back to Widad’s table' : 'Widad’s hidden book',
    };
  }
  if ((!home && !hall) || !f?.boundManuscript || !f.heardMumRoad || !f.errand) return;
  const mark = readBookshelf(storage).marks[sakinaId];
  const label = mark?.[1]
    ? 'Sakina’s last letter'
    : mark
      ? 'Back to Sakina’s book'
      : 'Read Sakina’s draft';
  return { id: 'bookshelf', entry: sakinaId, label };
}
export function authorNote(storage) {
  const m = readBookshelf(storage).marks[sakinaId];
  if (m?.[1] === 1)
    return {
      ar: 'أَخَذَتْ أَسْمَاءُ الْكِتَابَ إِلَى دَرْسِ الْخَطِّ وَتَرَكَتْ لَكِ الْخَيْطَ الْأَزْرَقَ هُنَا.',
      en: 'Asma took the book to her writing class. She’s left the blue thread here for you.',
    };
  if (m?.[1] === 2)
    return {
      ar: 'جَاءَتْ سَلِيمَةُ وَمَعَهَا الْجَرَّةُ. تَرَكْتُ الصَّفْحَةَ مَفْتُوحَةً لِنُصَحِّحَهَا مَعًا.',
      en: 'Salima has brought her jar. I’ve left the page open so we can put it right together.',
    };
  if (m) {
    const marks = readThread(storage);
    const cut = marks.some((n) => n < 0),
      keep = marks.some((n) => n > 0);
    if (cut && keep)
      return {
        ar: 'أُغَيِّرُ صَفْحَةً وَأُبْقِي أُخْرَى. أَنْقَذَتْنِي الْخُيُوطُ مِنْ حَذْفِ الْكِتَابِ كُلِّهِ.',
        en: 'I’ll change one page and keep another. The threads save me from crossing out the whole book.',
      };
    if (cut)
      return {
        ar: 'هُنَا مَلِلْتِ مِنَ الْقِرَاءَةِ. سَأَقْرَأُ هَذَا الْجُزْءَ لِنَفْسِي مَرَّةً أُخْرَى.',
        en: 'So this is where you lost interest. I’ll read that part to myself once more.',
      };
    if (keep)
      return {
        ar: 'لَنْ أَحْذِفَ هَذَا السَّطْرَ. أَوْقَفَنِي خَيْطُكِ فِي الْوَقْتِ الْمُنَاسِبِ.',
        en: 'I’ll keep that line. Your thread stopped me just in time.',
      };
    return {
      ar: 'أَيْنَ تَوَقَّفْتِ؟ حَفِظْتُ لَكِ مَوْضِعَكِ فِي مُسَوَّدَتِي بِجَانِبِ الْمَخْطُوطَةِ.',
      en: 'Where did you stop? I’ve kept your place in my draft beside the manuscript.',
    };
  }
  return {
    ar: 'لِي نُسْخَةٌ مِنْ كِتَابِي وَلَكِ نُسْخَةٌ. هُنَا بِجَانِبِ الْمَخْطُوطَةِ وَهُنَاكَ عَلَى رَفِّكِ فِي الْبَيْتِ.',
    en: 'You have a copy of my book and so do I. It’s beside the manuscript here and on your shelf at home.',
  };
}
