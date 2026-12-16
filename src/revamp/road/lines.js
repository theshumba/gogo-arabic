// Unrecorded dialogue is a draft for review. A sound key is only attached to
// a matching line in the local V4 register, never to a translated paraphrase.
import { store } from '../../store/store.js';
import { setOpeningFact } from '../../store/slices/openingSlice.js';

export const keep = (id) => ({ kind: 'run', run: () => store.dispatch(setOpeningFact(id)) });
export const line = (who, en, ar, sound) => ({ kind: 'line', who, ar, en, sound });
export const ask = (who, en, options, ar) => ({ kind: 'ask', who, en, options, ar });
export const option = (key, label, then) => ({ key, label, then });
export const word = (key, ar, then, voice) => ({ key, ar, then, voice });
export const later = (en = 'Another time') => option('later', en);
export const question = (who, activity, en, options, ar, hint) => ({
  kind: 'choice',
  step: { who, activity: 'road.' + activity, en, options, ar, hint },
});
export const miss = (key, ar, gentle, voice, remember) => ({
  key,
  ar,
  voice,
  gentle,
  correct: false,
  miss: remember ? keep(remember).run : undefined,
});
export const revisit = (who, en, options) => ask(who, en, [...options, later()]);
