import { buildBackup, readBackup } from './saveManager.js';
import { courtyardCampaignApplySave } from './courtyardCampaignIntegration.js';
export const COURTYARD_CAMPAIGN_BACKUP_MAX_BYTES = 4 * 1024 * 1024;
export function courtyardCampaignExportBackup(root, mode) {
  courtyardCampaignApplySave(root, mode);
  return buildBackup(root); // Preserve the public codec's exact string, not a second JSON wrapper.
}
export function courtyardCampaignReadBackup(text, mode) {
  if (
    typeof text !== 'string' ||
    new TextEncoder().encode(text).length > COURTYARD_CAMPAIGN_BACKUP_MAX_BYTES
  )
    throw Error('This campaign backup is too large or is not text.');
  let envelope;
  try {
    envelope = JSON.parse(text);
  } catch {
    throw Error('This campaign backup cannot be read.');
  }
  if ((envelope.mode || 'normal') !== mode)
    throw Error('This backup belongs to the other play mode.');
  const saved = readBackup(text);
  return { ...saved, data: courtyardCampaignApplySave(saved.data, mode) };
}
export async function courtyardCampaignImportBackup(text, mode, { applySave }) {
  const saved = courtyardCampaignReadBackup(text, mode);
  // The host's existing full applySave must persist only this validated cohort. No previous leaf fallback.
  await applySave(saved.data);
  return saved;
}
