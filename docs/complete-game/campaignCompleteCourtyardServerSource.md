# Courtyard server source clarification

The sealed server candidate is free of browser and live-store dependencies after compilation. The earlier `browserFree:false` and `storeFree:false` values came from a constructor label default: only the public-validator branch was classified. They did not identify an unsafe import. The sealed courtyard-v6 files remain unchanged.

The raw source route is host, courtyard cloud policy, courtyard integration, opening placement data and play mode. During the recorded server compilation, play mode was bound to the separate 253-byte normal-only compiler source, SHA `0bf4acf8de02841a8f930be1cc493bcd3febab10eba08e124df80c1bfc99ed79`. The game’s actual mode source was unchanged.

The new parser receipt covers the exact already compiled `.local/campaignCompleteCourtyard/courtyard-v6/compiler/guarded-server-candidate.mjs`. It records zero free browser references, zero browser members reached through global objects, zero `src/store/` inputs and zero live-store construction calls. Its external imports are Node builtins, `ts-fsrs` and `@reduxjs/toolkit`. Reducer definitions do not construct the game's live store.

The filesystem repository and account backend remain inside the explicit guarded host constructor. The shared vault, retained binding migration, permitted current and historical cohorts, authentication, CSRF and rate-limit prerequisites remain required.

Receipt: `.local/campaignCompleteCourtyard/server-import-v1/source-import-receipt.json`, SHA `e761fb2a10ddc23050acd2611b4eb47c02a8734c5ae88ea080a5040d8d73fa72`. This is source parsing only. The server module was not imported or executed, and no listener, account, suite, browser or acceptance run occurred. No core layer or optional host entry replacement is required.
