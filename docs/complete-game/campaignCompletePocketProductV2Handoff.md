# Pocket compiler successor with original ordinary media

The usable Pocket compiler is `scripts/campaignCompletePocketProductBuildV2.mjs`. Its separate server is `scripts/campaignCompletePocketProductServeV2.mjs`. Both preserve the original compiler, previous local servers and the sealed first Pocket source packet. Root owns the actual combined game build, worker binding and launcher.

The original source manifest contains 47 ordinary-placement media files discovered by its original source closure. They are served by the original media product but are absent from the frozen loader's registered-media map. The first Pocket compiler's equality guard stopped on that distinction before a full game build. V2 admits those exact original closure files through their existing pinned manifest and `ordinaryMedia.actualReferencedMedia` evidence. It retains every original served file and still requires all new media in the actual ordered context. It rejects any unknown registered-media row.

Actual source construction on the pinned Pocket v6 request found 7,559 registered media records and 47 original ordinary-media records, giving 7,606 declared records. The 24 additive Pocket files remain the exact 22 local recitation MP3 aliases and two home-screen files, totalling 2,841,546 bytes. No media was copied. The explicit normalized Recitations layer remains SHA `9e21ae49bd7cd670dec30ad01a2a4f7e208d39aa612f566f4878dfb04ff11d14`; its raw layer remains SHA `53dbcb81c25f019055de92b6476bf4b595d610a8d92c17c7c0b76debb0791027`.

```sh
CAMPAIGN_COMPLETE_PLAYABLE_ROOT_BUILD=1 node --max-old-space-size=2048 scripts/campaignCompletePocketProductBuildV2.mjs REQUEST_FILE REQUEST_SHA256
node scripts/campaignCompletePocketProductServeV2.mjs FINAL_PRODUCT_FILE FINAL_PRODUCT_SHA256
```

The request, product schema, finalizer ABI and server exports remain as described in `campaignCompletePocketProductHandoff.md`. V2 adds the measured registered-media versus ordinary-closure accounting to its additive-media receipt. It retains full source/compiler input accounting, original immutable-media borrowing, the 1.5 GiB reserve, repeated metadata and file-hash checks, exact finite route admission and no-follow request guards. The server binds only its current final product and actual current native artifact descriptor on 127.0.0.1:3250. It was not started here.

This packet includes parser receipts, in-memory Node source compilation and actual ordered source-context construction. It does not include a full game compilation, browser session, play-through, fixture or test suite. Additional Story media requires a separate successor. Real device installation, human language and voice acceptance, audio rights, authenticated hosting, accounts, second-device continuity and player acceptance remain pending.
