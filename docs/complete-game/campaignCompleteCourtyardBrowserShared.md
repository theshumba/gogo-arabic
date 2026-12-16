# Shared browser courtyard validation

The actual V9 core pulled the 10,214,605-byte portable Courtyard public codec into the browser through `src/store/store.js` and `src/services/campaignCompleteCourtyardCloudPolicy.js`. That codec duplicates data already present in the normal runtime. V9 emitted 33,197,206 shell bytes; adding the unchanged 1,175,435-byte V8 shell overhead projected 34,372,641 bytes, above the existing 33,554,432-byte cap.

The new sparse successor changes exactly those two import specifiers from `campaignCompleteCourtyardPublicCodec.js` to the existing `campaignCompleteCourtyardPublicEntry.js`. That entry calls the same predecessor decoder and the same courtyard root validator through shared runtime modules. Validation, the courtyard leaf, public V6 fingerprint, save ownership and historical V4/V5 fingerprints are unchanged. No cap is raised.

The portable compiled codec and the pure compiled server candidate remain frozen in courtyard-v6. The browser's successor points to shared source; the unstarted account server candidate retains its portable validator. None of the original constructor, templates, server sidecar, source files or handoffs changed.

Append `.local/campaignCompleteCourtyard/browser-shared-v1/layer-overlay.json`, SHA `60f52c151385d6740cec4b23ceee0e0b8e21699c94383da1ccd8c8b9fc130221`, after the V9 ordered layers. Descriptor: `.local/campaignCompleteCourtyard/browser-shared-v1/source-successor.json`, SHA `4c57272ed5e085951b51040a6e2adfbdf9256c27f1476edc92a648e3e0ffdc3a`.

The store source changes from `f02266f15d16a63f890beff1d322a3620aa868e6a8071b9a71dd8cc7f44607c7` to `8cef8dbb570870ea1fe6b223a3985f1b6952e2a8c898e003c5611a33d3a14a75`. The courtyard cloud policy changes from `935daed9f7c238d60131a0b55bb7d46518b401c44b7c4b6c65839608ac370fe1` to `ee1bbf794d25d49ab9a75f71775e35ecbd3f0bfe51a4816a99b56331c7e84be0`.

Both new sources passed the installed parser. Root owns the next complete compilation and its measured shell size. The native worker needs an explicit source-cohort successor for this changed browser binding. No module execution, suite, browser, listener, audio or acceptance run occurred here.
