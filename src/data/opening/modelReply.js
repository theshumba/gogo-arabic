// Authored response matching only. Raw input must not be saved as learner evidence.
export const normalizeModelReply = (text) => typeof text === 'string'
  ? text.normalize('NFKC').replace(/[\u064B-\u065F\u0670\u0640]/g, '').replace(/[؟?!.,،؛:]/g, '').replace(/\s+/g, ' ').trim()
  : '';
