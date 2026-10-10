import { wordModality, modalityStrength } from '../opening/learning.js';
import { normalizeModelReply } from '../opening/modelReply.js';
import { seaOfInkTurn, seaOfInkConversation } from './seaOfInk.js';
import { SEA_OF_INK_LINES } from './seaOfInkLines.js';
import { SEA_OF_INK_TASK_WORDS, SEA_OF_INK_WORDS } from './seaOfInkCurriculum.js';
export const seaOfInkProfile = (o) =>
  ['beginner', 'reader', 'letters'].includes(o?.profile) ? o.profile : 'beginner';
export const seaOfInkWordsTaught = (o, ids = SEA_OF_INK_TASK_WORDS, demo = false) =>
  demo ||
  ids.every(
    (id) => o?.words?.[id]?.taughtAt && o.words[id].modalities?.[wordModality(o, id)]?.taughtAt
  );
export const seaOfInkNeededWord = (o) =>
  SEA_OF_INK_TASK_WORDS.find((id) => !seaOfInkWordsTaught(o, [id])) || null;
export const seaOfInkCanWrite = (o, s, demo = false) =>
  Boolean(
    seaOfInkProfile(o) !== 'beginner' &&
    seaOfInkTurn(s)?.familiarWrite &&
    seaOfInkTurn(s).choices.every((id) => demo || s.practised.includes(id)) &&
    (demo || SEA_OF_INK_TASK_WORDS.every((id) => o.words?.[id]?.modalities?.read?.taughtAt))
  );
export const seaOfInkWrittenReply = (s, text) =>
  typeof text === 'string' && text.length <= 300
    ? seaOfInkTurn(s)?.choices.find(
        (id) => normalizeModelReply(text) === normalizeModelReply(SEA_OF_INK_LINES[id].ar)
      ) || null
    : null;
// Optional review preparation, never a campaign trial or story/page gate.
export function seaOfInkOptionalReadiness(root, now = Date.now()) {
  const ids = Object.keys(SEA_OF_INK_WORDS),
    opening = root?.opening;
  return {
    optional: true,
    words: ids,
    ready: ids.every((id) =>
      (() => {
        const word = opening?.words?.[id],
          record =
            word?.modalities?.[wordModality({ ...opening, words: opening?.words || {} }, id)];
        return Boolean(
          word?.taughtAt &&
          record?.taughtAt &&
          record.delayedRecallAt >= record.taughtAt + 45000 &&
          record.independent > 0 &&
          record.lastCorrect &&
          modalityStrength(record, now) >= 0.97
        );
      })()
    ),
    spokenCompetenceAssessed: false,
  };
}
