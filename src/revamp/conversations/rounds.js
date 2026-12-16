import { canonical, mix } from '../study/text.js';
import { scriptWords } from './table.js';

// The reverse journey asks what belongs together across BOTH meetings.
// Identify the exact source on the page, even when both positions are defensible.
export const reverseTitles = {
  TAL: 'Bind the notes',
  MED: 'Carry the two notes',
  DEB: 'Weigh the evidence',
  TEA: 'Return the slates',
};

export function rounds(topic, index) {
  const { id, kind, sides } = topic;
  const order = mix([0, 1], id + 'cards');
  const choice = (n, field) => ({ n, line: sides[n][field] });
  function row(n, heading, question, prompt, field, help) {
    return {
      n,
      heading,
      question,
      prompt: sides[n][prompt],
      proof: sides[n][help],
      wanted: sides[n][field],
      choices: mix([choice(n, field), choice(1 - n, field)], id + n + field),
    };
  }
  switch (kind) {
    case 'DEB':
      return [
        row(
          1 - index,
          'Your old seat',
          'Find the evidence you had for this position.',
          'meaning',
          'clue',
          'voice'
        ),
        row(
          index,
          'Your new seat',
          'Which position did this evidence accompany?',
          'clue',
          'meaning',
          'voice'
        ),
      ];
    case 'MED':
      return [
        row(
          0,
          'The note that went out',
          'What was the first request about?',
          'voice',
          'meaning',
          'clue'
        ),
        row(
          1,
          'The note that came back',
          'Which extra detail came back with this message?',
          'voice',
          'clue',
          'meaning'
        ),
      ];
    case 'TEA':
      return order.map((n, i) => {
        const title = 'Slate ' + (n + 1) + ' · ' + sides[n].name;
        if (i === 0)
          return row(
            n,
            title,
            'This is the difficulty you noticed. Find the pupil’s own words.',
            'meaning',
            'voice',
            'clue'
          );
        return row(
          n,
          title,
          'The pupil tries another example. Which difficulty belongs here?',
          'clue',
          'meaning',
          'voice'
        );
      });
    case 'TAL':
      return [0, 1].map((n) =>
        row(
          n,
          'Page ' + (n + 1) + ' · ' + sides[n].name,
          'Choose the detail that goes under this heading.',
          'meaning',
          'clue',
          'voice'
        )
      );
    default:
      throw Error('Unknown conversation room');
  }
}

export const challenge = {
  DEB: {
    title: 'The empty cushion',
    prompt:
      'Leave both seats. What can you grant the other side while defending a view of your own?',
    task: 'I conceded one point and offered a reason.',
    second: 'My answer makes my own position clear.',
    ending: 'Ghaydaa puts the cushion away. What would have made you change your mind?',
  },
  MED: {
    title: 'A note for both banks',
    prompt:
      'Write one note both neighbours could take away. Keep the detail that cleared up the confusion.',
    task: 'Both people could act on the note.',
    second: 'I used the detail that settled their misunderstanding.',
    ending: 'The neighbours compare their copies. Which word would you underline?',
  },
  TEA: {
    title: 'One last lesson',
    prompt: 'Give an example or ask a question that would show whether the lesson made sense.',
    task: 'The learner has something concrete to try.',
    second: 'It would tell me what still needs explaining.',
    ending: 'The chalk passes to the pupil. How many different answers would you accept?',
  },
  TAL: {
    title: 'A listener comes late',
    prompt: 'Give the latecomer both accounts in a few words. Show what each speaker added.',
    task: 'I kept both speakers’ contributions distinct.',
    second: 'I included one precise detail from the talks.',
    ending: 'The listener turns to the speakers. Which account would you ask about first?',
  },
};
export function independent(text, topic) {
  const count = new Set(scriptWords(text)).size;
  const input = canonical(text, false);
  const copy = topic.sides.some((s) =>
    [s.voice, s.clue, s.meaning, s.reply, s.test].some((l) => canonical(l.ar, false) === input)
  );
  return { count, copy, ready: count >= 4 && !copy };
}

export const lastQuestion = {
  title: 'One question leaves the Palace',
  prompt:
    'Ask two questions. Let the first name something precise and let the second make room for an answer you didn’t expect.',
  task: 'The listener can tell what I am asking about.',
  second: 'A different answer could change my mind.',
  ending: 'The last questions are yours. Which one would you carry home in the basket?',
};
export const exerciseFor = (topic) =>
  topic.id === 'DEB-100' ? lastQuestion : challenge[topic.kind];
// Punctuation and script only. The learner retains responsibility for meaning.
export function questionForm(text, topic, openFloor) {
  if (topic.id !== 'DEB-100') return true;
  const parts = text.trim().split(/[؟?]/u);
  return (
    parts.pop() === '' &&
    parts.length >= (openFloor ? 2 : 1) &&
    parts.every((p) => scriptWords(p).length >= 2 && !/[.!]/u.test(p))
  );
}
