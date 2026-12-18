import { useState, useLayoutEffect, useRef } from 'react';
import { Line } from '../thread/Reading.jsx';
import { Button } from '../reading/Message.jsx';

// A loose game on the west stone. The whole word stays in one span so
// the Arabic joins correctly. A reset or leaving the file clears the game.
const words = ['بَيْتٌ', 'بِنْتٌ'];
const clues = [
  [
    'مَنْ تَطْرُقُ الْبَابَ؟',
    'Who is knocking at the door?',
    1,
    'تَطْرُقُ الْبَابَ بِنْتٌ مَعَهَا رَغِيفٌ.',
    'A girl with a loaf knocks at the door.',
  ],
  [
    'مَا الَّذِي لَهُ بَابٌ وَنَافِذَتَانِ؟',
    'What has a door and two windows?',
    0,
    'بَيْتٌ لَهُ بَابٌ وَنَافِذَتَانِ.',
    'A house has a door and two windows.',
  ],
  [
    'أَيْنَ تَبِيتُ الدَّجَاجَةُ وَفِرَاخُهَا؟',
    'Where do the hen and her chicks spend the night?',
    0,
    'لَهَا بَيْتٌ مِنْ خَشَبٍ تَسَعُهَا فِيهِ غُرْفَةٌ وَاحِدَةٌ.',
    'She has a wooden house. One room is big enough for her.',
  ],
  [
    'مَنْ رَسَمَتِ الدَّجَاجَةَ عَلَى اللَّوْحِ؟',
    'Who drew the hen on the board?',
    1,
    'رَسَمَتْهَا بِنْتٌ لَمْ تَتْرُكْ مَكَانًا لِلْفِرَاخِ.',
    'A girl who left no room for the chicks drew it.',
  ],
];
export default function Sister() {
  const [open, show] = useState(false);
  const [step, advance] = useState(0);
  const [word, move] = useState(0);
  const [tried, mark] = useState(false);
  const [help, hint] = useState(false);
  const heading = useRef(null);
  const [ar, en, right, after, meaning] = clues[step];
  const won = tried && word === right;
  const last = step === clues.length - 1;
  const next = () => {
    mark(false);
    advance(last ? 0 : step + 1);
    hint(false);
    if (last) move(0);
  };
  useLayoutEffect(() => {
    if (open) {
      heading.current
        ?.closest('.iq-sister')
        ?.querySelector('.rr-switch button[aria-pressed="true"]')
        ?.focus({ preventScroll: true });
      heading.current?.scrollIntoView({ block: 'nearest' });
    }
  }, [step, open]);
  return (
    <section className="iq-first iq-sister">
      <Button flat aria-expanded={open} onClick={() => show(!open)}>
        {open ? 'Leave the stone' : 'Play with Salim’s sister'}
      </Button>
      {open && (
        <>
          <h3 tabIndex={-1} ref={heading}>
            One line, two words{' '}
            <span>
              · {step + 1} / {clues.length}
            </span>
          </h3>
          <div className="iq-work">
            <div className="iq-setting">
              <div className="rr-quote">
                <Line key={step} ar={ar} />
                {help && <p>{en}</p>}
                <Button flat aria-expanded={help} onClick={() => hint(!help)}>
                  {help ? 'Hide the meaning' : 'See the meaning'}
                </Button>
              </div>
              <p>
                Read her question. Move the dots on the middle letter or leave them where they are.
                The first vowel changes with the word.
              </p>
            </div>
            <article className="iq-task">
              <div className="iq-stone" aria-live="polite">
                <Line key={word} ar={words[word]} />
                {help && <div>{word ? 'bint · a girl' : 'bayt · a house'}</div>}
              </div>
              {!won && (
                <div className="rr-switch" role="group" aria-label="Dot position">
                  {[1, 0].map((i) => (
                    <Button
                      key={i}
                      flat
                      aria-pressed={word === i}
                      onClick={() => {
                        move(i);
                        mark(false);
                      }}
                    >
                      {i ? 'One above' : 'Two below'}
                    </Button>
                  ))}
                </div>
              )}
              <div aria-live="polite">
                {tried &&
                  (won ? (
                    <div className="rr-quote">
                      <Line ar={after} />
                      {help && <p>{meaning}</p>}
                    </div>
                  ) : (
                    <p className="rr-mistake">
                      {word
                        ? 'One above makes a nūn. She’s asking for a place to live.'
                        : 'Two below make a yā. She wants to know who did it.'}
                    </p>
                  ))}
                {won && last && (
                  <p>
                    “Now you can take the house home.” Salim’s sister draws a little door on the
                    back of your hand.
                  </p>
                )}
              </div>
              {won ? (
                <Button main onClick={next}>
                  {last ? 'Play again' : 'Her next question'}
                </Button>
              ) : (
                <Button main onClick={() => mark(true)}>
                  Read it to her
                </Button>
              )}
            </article>
          </div>
        </>
      )}
    </section>
  );
}
