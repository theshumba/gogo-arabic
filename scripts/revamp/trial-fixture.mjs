import { READY, READY_WITH_PAYLOAD } from './worlds.mjs';

// Pass trials the way a player who learned every word would: heard, taught, answered, then the trial.
export async function passTrials(page, keys) {
  await page.clock.setSystemTime(await page.evaluate(() => Date.now() + 3 * 3600_000));
  await page.waitForTimeout(300);
  return page.evaluate(
    async ([ks, ready, withPayload]) => {
      const { store } = window.__gogoRevamp;
      const s = await import('/src/store/slices/openingSlice.js');
      const { NATIVE_TRIALS } = await import('/src/data/oasis/districtTrials.js');
      if (!store.getState().opening.profile) store.dispatch(s.setOpeningProfile('reader'));
      for (const f of ['errand', 'bread', 'delivered']) store.dispatch(s.setOpeningFact(f));
      const failed = [];
      for (const k of ks) {
        for (const f of [
          'metKhadija',
          'metRashid',
          'stop_north',
          'stop_east',
          'stop_west',
          'caravanSurveyed',
        ])
          store.dispatch(s.setOpeningFact(f));
        for (const a of Object.values(ready)) store.dispatch({ type: `opening/${a}` });
        for (const d of withPayload) store.dispatch(s.rememberCoastalPlayerIntegration(d));
        const T = NATIVE_TRIALS[k],
          now = Date.now(),
          t0 = now - 3 * 3600_000;
        for (const id of T.words) {
          const w = store.getState().opening.words[id];
          if (!w?.heardAt) store.dispatch(s.hearOpeningWord({ id, at: t0 }));
          if (!w?.taughtAt)
            store.dispatch(s.teachOpeningWord({ id, modality: 'read', at: t0, context: 'play' }));
          const mod = store.getState().opening.words[id]?.primary || 'read';
          store.dispatch(
            s.answerOpeningWord({
              id,
              modality: mod,
              correct: true,
              at: now - 60_000,
              token: `pw-${k}-${id}-${Math.random()}`,
              context: 'play',
            })
          );
        }
        store.dispatch(s.leaveOpeningTrial());
        store.dispatch(
          s.startOpeningTrial({
            at: Date.now(),
            token: `pwt-${k}-${Math.random()}`,
            calm: true,
            words: [...T.words],
            district: k === 'village' ? undefined : k,
          })
        );
        for (const id of T.words)
          store.dispatch(
            s.answerOpeningTrial({
              id,
              correct: true,
              assisted: false,
              at: Date.now(),
              token: `pwa-${k}-${id}-${Math.random()}`,
              context: 'trial',
            })
          );
        if (!store.getState().opening.facts[T.fact]) failed.push(k);
      }
      return failed;
    },
    [keys, READY, READY_WITH_PAYLOAD]
  );
}
