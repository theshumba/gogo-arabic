// One direct quotation per evening, from the shared telling even if a reader
// chose to listen only. Each number points back to Mum's own paragraph.
import { stories } from './stories.js';
import { destinations } from './road.js';
import { validLeaves } from './archive.js';
const lines = [
  ['MUM-OAS-1', 1, 4, 'Don’t eat Khadija’s house. I’ve a long talk waiting for me there!'],
  ['MUM-OAS-2', 4, 2, 'One summer day I came to the well and couldn’t find her.'],
  ['MUM-OAS-3', 1, 1, 'I went out with my little bag in my hand and a little flour in it.'],
  ['MUM-OAS-4', 2, 0, 'I think she told me that day to keep the sand off my bread.'],
  ['MUM-OAS-5', 1, 5, 'We were still at the gate. We hadn’t taken a single step on the road.'],
  ['MUM-OAS-6', 2, 2, 'From my bed I could hear the pebble drop into the empty cup.'],
  [
    'MUM-LIB-1',
    9,
    1,
    'Sakina laid the slip between us, divided the loaf and gave me the larger half.',
  ],
  ['MUM-LIB-2', 1, 2, 'My voice carries as far as my eyes can see.'],
  ['MUM-LIB-3', 7, 4, 'She drew a little seat beside hers and invited me to sit down.'],
  [
    'MUM-LIB-4',
    2,
    3,
    'He fixed the end of the page with a red ribbon so I wouldn’t lose my place.',
  ],
  ['MUM-LIB-5', 5, 1, 'I told myself I’d say it when we left the tea room.'],
  ['MUM-LIB-6', 6, 0, 'I chose a point of light at the far end of the wall.'],
  ['MUM-MKT-1', 2, 0, 'My friend sat on a box. I sat on the sack of flour.'],
  ['MUM-MKT-2', 5, 2, 'Sakina asked what we were going to write in that space.'],
  ['MUM-MKT-3', 2, 2, 'The pieces were laid in the pans. We waited for the scales to stop moving.'],
  ['MUM-MKT-4', 8, 4, 'He didn’t look up till I’d eaten half of what was on the plate.'],
  ['MUM-MKT-5', 7, 2, 'I said, That’s the question I’ve been asking you since noon.'],
  ['MUM-MKT-6', 6, 2, 'Sakina said, This is my window and that thread’s the washing line outside.'],
  ['MUM-FRM-1', 9, 1, 'His boy Imran said that beam wouldn’t last a winter.'],
  ['MUM-FRM-2', 2, 0, 'You raise your eyebrows like your grandmother when I change the subject.'],
  ['MUM-FRM-3', 2, 1, 'We brought her the green spoon, the green dish and a sprig of mint.'],
  ['MUM-FRM-4', 1, 3, 'He shook his head and pointed at his mouth and at mine.'],
  ['MUM-FRM-5', 3, 1, 'Water running on the right. Reeds higher than my head on the left.'],
  ['MUM-FRM-6', 7, 4, 'None of us invited her and she took the best seat at the wedding.'],
  ['MUM-CMP-1', 5, 1, 'Sakina, that’s your right, I said. Left is where the sun is.'],
  ['MUM-CMP-2', 11, 4, 'When did your hand grow till your fingers were longer than mine?'],
  ['MUM-CMP-3', 3, 2, 'I told them we made rice another way back home. Then I kept quiet.'],
  ['MUM-CMP-4', 8, 0, 'There was a ring close to the ground for the rope to pass through.'],
  ['MUM-CMP-5', 3, 2, 'I kept turning a thread in my hand. I’d nothing to say.'],
  ['MUM-CMP-6', 9, 1, 'She heard Sakina’s name and said, This time I was wrong.'],
  ['MUM-MTN-1', 5, 0, 'I said good morning. How do you know it’s morning, she asked.'],
  ['MUM-MTN-2', 1, 1, 'I said, I’d like to read to you this time.'],
  ['MUM-MTN-3', 1, 3, 'I laughed too. She turned to me. Wait, I haven’t started!'],
  ['MUM-MTN-4', 2, 3, 'She stood by the pot waiting. I asked, What are we waiting for now?'],
  ['MUM-MTN-5', 2, 1, 'She was listening for the direction of the footsteps.'],
  ['MUM-MTN-6', 4, 2, 'I wanted you to know, I said, that this board says The Shelter.'],
  ['MUM-CST-1', 9, 3, 'Bring the saucer of salt closer. Listen as I move the spoon round it.'],
  ['MUM-CST-2', 5, 5, 'Lubaba put her hand to her forehead and turned to me. And you?'],
  ['MUM-CST-3', 6, 2, 'I said, Close your eyes and put your finger on Lubaba’s door.'],
  ['MUM-CST-4', 3, 3, 'My first thought was that I knew that hand.'],
  ['MUM-CST-5', 2, 0, 'I said goodbye to Lubaba at the window and promised to write.'],
  ['MUM-CST-6', 11, 0, 'Here by the plate of dates you see the other end of the thread.'],
  ['MUM-PAL-1', 6, 0, 'We need stairs up to her room. Where shall we build them?'],
  ['MUM-PAL-2', 3, 1, 'I stood in the doorway and began undoing the folds Sakina had made.'],
  ['MUM-PAL-3', 8, 2, 'I’d read the last line of her letters before all the others.'],
  ['MUM-PAL-4', 7, 1, 'I thought she was just being polite, as I was.'],
  ['MUM-PAL-5', 7, 0, 'What does my letter say, I asked. You said it was hungry.'],
  ['MUM-PAL-6', 6, 0, 'When I finished the seventh I put it face down like the others and waited.'],
];
export const picks = lines.map(([id, j, k, en], i) => {
  const story = stories[i];
  if (story?.id !== id) throw Error('Unmatched page: ' + id);
  const text = story.body[j][1].match(/[^.؟!]+[.؟!]/gu)[k].trim();
  return { id, title: story.title, at: j, pair: [text, en] };
});
export const chosenLines = (s) =>
  validLeaves(s.leaves) ? s.leaves.slice() : [1, 0, 5, 0, 4, 1, 4, 5];
export const quoted = (chapter, pick) => picks[6 * chapter + pick];
export const cover = {
  title: ['صَفْحَةُ أُمِّي الثَّامِنَةُ', 'Mum’s eighth page'],
  captions: [
    ['هَذَا كَلَامُ أُمِّي بِخَطِّي.', 'I wrote down Mum’s words.'],
    ['هَذَا كَلَامِي بِخَطِّي.', 'My words in my own hand.'],
  ],
  mark: ['هَذِهِ سُنْبُلَتِي يَا سَكِينَةُ.', 'Here’s my ear of wheat, Sakina.'],
  opening: [
    'أَيَّ شَيْءٍ مِنْ كَلَامِي تَأْخُذِينَ مَعَكِ يَا أَمَلُ؟',
    'Which of my words will you take with you, Amal?',
  ],
  finish: [
    'جَعَلْتِ لِي فِي الْقَصْرِ نَافِذَةً أَرَى مِنْهَا هَذَا الْبَيْتَ.',
    'You’ve given me a window at the Palace through which I can see this house.',
  ],
};
export function leafText(s) {
  const lines = chosenLines(s).flatMap((n, i) => {
    const q = quoted(i, n);
    return ['', destinations[i] + ' · ' + q.title + ' · ' + (q.at + 1), ...q.pair];
  });
  return [...cover.title, ...cover.captions[s.hand], ...lines, '', ...cover.mark].join('\n');
}
