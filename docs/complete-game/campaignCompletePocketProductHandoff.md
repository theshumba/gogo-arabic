# Pocket compiler and finite media server

This source packet adds a separate compiler and local server for the exact 22 existing recitation clips and two Pocket home-screen files. The original compiler, both previous servers, current launchers and original media manifest stay pinned. Root owns the actual game build, native worker binding, finalizer and launcher.

The recitation packet declares public aliases in `media.file`; the frozen loader reads `media.destination`. The explicit adapter at `.local/campaignCompletePocketProduct/media-abi-v1/layer-overlay.json`, SHA `9e21ae49bd7cd670dec30ad01a2a4f7e208d39aa612f566f4878dfb04ff11d14`, adds an identical destination to each of its 22 media rows. All 12 source rows, original backing paths, hashes, sizes and source evidence remain identical. The raw layer SHA `53dbcb81c25f019055de92b6476bf4b595d610a8d92c17c7c0b76debb0791027` remains the pinned ancestor. The adapter descriptor SHA is `5c32bccaa93b8a7902cf4cb6a5e0462f6c74bdd96aab6a48427a9fa4e1e17cff`.

`scripts/campaignCompletePocketProductBuild.mjs` takes the existing build-request shape plus exact `recitationDescriptor`, `recitationFiniteMedia`, `pocketDescriptor`, `originalRecitationLayerPinned`, `normalizedRecitationLayer` and `recitationMediaABI` references. Its actual `layers` list must contain the normalized layer and retain the Pocket source and integration layers. The source-only request anchor is `.local/campaignCompletePlayableProduct/requests/complete384-pocket-v6.json`, SHA `844ff8b09673b59adb46328d9b873c9831d4434f6e0b827d87a969237786330f`. Root can construct a later request with the same exact media pins.

```sh
CAMPAIGN_COMPLETE_PLAYABLE_ROOT_BUILD=1 node --max-old-space-size=2048 scripts/campaignCompletePocketProductBuild.mjs REQUEST_FILE REQUEST_SHA256
```

The compiler uses the original source loader, original closure checks and complete compiler input accounting. It verifies that registered media consists of the exact original manifest plus these 24 additions. It borrows all original served media and each additive file, records an `additive-media.json` receipt, and rechecks exact metadata, backing-file hashes and file identity after compilation. The output remains a schema-1 `campaign-complete-local-core-product` in the original private build namespace. No media files are copied. The 1.5 GiB reserve and existing compiler headroom remain in force.

`scripts/campaignCompletePocketProductServe.mjs` exports the same `loadCampaignCompletePlayableProduct` and `serveCampaignCompletePlayableProduct` functions and root/origin constants as the previous 3250 server, so Root can make a separate launcher successor. Its CLI is:

```sh
node scripts/campaignCompletePocketProductServe.mjs FINAL_PRODUCT_FILE FINAL_PRODUCT_SHA256
```

The server requires the schema-1 final product, its exact core and native receipts, the actual applied layers, and the pinned additive media receipt. Final routes must equal the precise union of core routes and native artifacts. It admits only each declared recitation alias backed by its exact regular original MP3 and the two exact home-screen files. It does not serve the asset-library directory. Native artifacts are admitted only when present in the current pinned artifact descriptor under the original native namespace or `.local/campaignCompletePocketRecitations/builds/`. The worker descriptor must bind the actual current core and core inventory.

The server preserves GET/HEAD-only handling, the 127.0.0.1:3250 binding, host checks, normalized finite routes, ordinary-file and no-symlink checks, no-follow file opens, startup checksums, request-time file identity checks, SHA headers, no-store caching and existing request deadlines. Original 3001 and 3248 listeners are untouched. No listener was started during source construction.

The source receipt records actual parser and in-memory source compilation output with every physical compiler input. It records no full game build, listener, browser, play-through, fixture, test suite, download or deployment. Real phone installation, human recitation and voice review, audio rights, authenticated hosting, accounts, second-device continuity and player acceptance remain pending. Any additional Story media requires a separately pinned successor rather than widening this packet's 24-file admission.
