// The saved trial already owns order, deadline, progress and mistakes.
// Resume only its unplayed tail. Leaving it never earns a district or a page.
import { store } from '../../store/store.js';
import { shelveOpeningTrial } from '../../store/slices/openingSlice.js';
import { NATIVE_TRIALS } from '../../data/oasis/districtTrials.js';
import { WORDS } from '../../data/opening/learning.js';
import { WORLDS } from '../atlas.js';
import { pageForTrial } from './manuscript.js';

export function challengeLabel(t) {
  if (t?.status !== 'active') return null;
  const fact = NATIVE_TRIALS[t.district || 'village']?.fact;
  const district = WORLDS.flatMap((w) => w.districts).find((d) => d.fact === fact);
  const page = pageForTrial(t.district);
  return (
    (district?.en || page?.short || 'Challenge') + ' · ' + (t.index + 1) + ' / ' + t.words.length
  );
}

export function resumeTrial(t, now = Date.now()) {
  const label = challengeLabel(t);
  if (!label) return [];
  const later = () => [{ kind: 'run', run: () => store.dispatch(shelveOpeningTrial(t.id)) }];
  const expired = t.deadline && now > t.deadline;
  const valid = t.words.slice(t.index).length && t.words.slice(t.index).every((id) => WORDS[id]);
  if (expired || !valid)
    return [
      {
        kind: 'line',
        en: expired
          ? 'Time ran out while you were away. Your practice is safe. Visit the teacher to try again.'
          : 'This challenge has changed. Visit the teacher to start again.',
      },
      ...later(),
    ];
  return [
    {
      kind: 'ask',
      en: label,
      options: [
        {
          key: 'resume',
          label: 'Continue the challenge',
          then: () => [
            ...t.words
              .slice(t.index)
              .map((word, i) => ({
                kind: 'quiz',
                word,
                trial: true,
                counter: t.index + i + 1 + ' / ' + t.words.length,
              })),
            {
              kind: 'do',
              run: () => {
                const done = store.getState().opening.trial;
                const passed = done?.status === 'passed';
                const missed = (done?.missed || [])
                  .slice(0, 4)
                  .map((id) => WORDS[id]?.en)
                  .filter(Boolean)
                  .join(', ');
                return [
                  {
                    kind: 'line',
                    en: passed
                      ? 'Every word accounted for. The road is open again.'
                      : missed
                        ? 'Practise these words before you return. ' + missed + '.'
                        : 'Come back to the teacher for another try.',
                  },
                ];
              },
            },
          ],
        },
        { key: 'later', label: 'End this attempt and keep my practice', then: later },
      ],
    },
  ];
}
