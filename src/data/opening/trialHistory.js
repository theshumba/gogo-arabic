// Keep each district's original pass, alongside a bounded window of recent attempts.
// The authored district registry is finite; repeated practice cannot grow this archive.
export function retainOpeningTrialHistory(history, completion) {
  const records = [...(Array.isArray(history) ? history : []), completion];
  const firstPasses = new Set(), retained = new Set();
  for (const [index, record] of records.entries()) {
    const district = record?.district || 'village';
    if (record?.status === 'passed' && !firstPasses.has(district)) {
      firstPasses.add(district); retained.add(index);
    }
  }
  for (let index = Math.max(0, records.length - 8); index < records.length; index++) retained.add(index);
  return records.filter((_, index) => retained.has(index));
}
