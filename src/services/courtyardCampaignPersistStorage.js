import { validateCourtyardCampaign } from './courtyardCampaignState.js';
import { courtyardCampaignApplySave } from './courtyardCampaignIntegration.js';
const MAX = 4 * 1024 * 1024;
export function courtyardCampaignValidatePersisted(text, mode) {
  if (text === null || text === undefined) return;
  if (typeof text !== 'string' || new TextEncoder().encode(text).length > MAX)
    throw Error('This campaign storage record is too large.');
  const rows = JSON.parse(text);
  if (!rows || Array.isArray(rows) || typeof rows !== 'object')
    throw Error('This campaign storage record is invalid.');
  for (const value of Object.values(rows)) {
    if (typeof value !== 'string') throw Error('This serialized campaign entry is invalid.');
    JSON.parse(value);
  }
  if (rows.courtyardCampaign === undefined) return; // Existing saves have no new leaf.
  const leaf = JSON.parse(rows.courtyardCampaign);
  validateCourtyardCampaign(leaf, mode);
  const root = { courtyardCampaign: leaf };
  for(const key of ['opening','demo','oasisLife','time','villageLife','oasisJourney'])
    if (rows[key] !== undefined) root[key] = JSON.parse(rows[key]);
  courtyardCampaignApplySave(root, mode);
}
export function createCourtyardCampaignPersistStorage(base, mode) {
  let blocked = null;
  return {
    async getItem(key) {
      const raw = await base.getItem(key);
      try {
        courtyardCampaignValidatePersisted(raw, mode);
      } catch (error) {
        blocked = { key, raw, message: error.message };
        throw error;
      }
      return raw;
    },
    async setItem(key, text) {
      if (blocked?.key === key)
        throw Error(
          'The unreadable campaign record is preserved. Export it before deliberately restoring a valid backup.'
        );
      courtyardCampaignValidatePersisted(text, mode);
      return base.setItem(key, text);
    },
    async removeItem(key) {
      if (blocked?.key === key) throw Error('The unreadable campaign record is preserved.');
      // Preserve the existing explicit reset interface; no original courtyard key is accepted.
      if (!key.startsWith('persist:')) throw Error('This is not a campaign persistence key.');
      return base.removeItem(key);
    },
    blockedRecord: () => blocked && { ...blocked },
    async prepareExplicitRestore({ exportedOriginal, validatedBackup }) {
      if (!blocked) return;
      if (exportedOriginal !== blocked.raw || (await base.getItem(blocked.key)) !== blocked.raw)
        throw Error('The preserved record changed. Export its current bytes first.');
      courtyardCampaignApplySave(validatedBackup, mode);
      blocked = null;
    },
  };
}
