# Exact asset records for the current complete product

The local constructor recorded 7,583 media files and all 384 actual places. No media file or place is release cleared. This is a provenance and unresolved-rights ledger, with no new approval or licence claim.

Run `node --max-old-space-size=512 scripts/campaignCompleteAssetRecordsBuild.mjs .local/campaignCompleteAssetRecords/<new-id>` from the repository root. Each run requires a new directory, pins the current product and evidence hashes, hashes original and served media bytes, extracts only the pinned placement data, and writes at most 64 MiB of private metadata while preserving a 1.5 GiB disk reserve. It never copies media, changes the product, downloads, plays, tests or publishes.

The actual retained run is `.local/campaignCompleteAssetRecords/current-full384-v2/`. It contains 7,582 original media rows and one native SVG icon, representing 6,220 distinct hashes. There are 7,527 exact origin-manifest matches and 54 media rows with matching current catalogue bytes. The remaining rights count is 7,583: 7,529 without exact rights evidence and 54 requiring rights review of existing assertions. Exact policy exclusions and exact noncommercial matches found are both zero; that finding does not clear unmatched derivatives.

Every media row has an exact ID, served path, SHA, byte count, original backing reference, provenance status, exact evidence pointers, rights status, policy status and blockers. Catalogue aliases and file inventory matches count only when their current file bytes also match. Pack categories, downloaded status, filenames, global owner permission and generated art alone grant no clearance. Registered authored builders and local credits are pinned context, without an inferred output-rights binding.

Rights values are `unresolved-no-exact-rights-evidence`, `unresolved-exact-record-needs-rights-review`, or `ineligible-noncommercial`. `verifiedEligible` and `releaseCleared` remain false. Policy exclusions have their own field. Review remains pending or not reviewed. Existing commercial or original-art assertions are preserved as assertions, not promoted into completed rights review.

All 384 place records bind actual ground and static placement assets, including shared cast and fonts. No static asset reference is missing. Exact associations for projected story variants and sound remain incomplete, so no place is cleared. The full 7,615-file served inventory is unchanged. Existing owner verdicts, review records, licences, source artifacts and assets are unchanged.

| Record | SHA-256 |
|---|---|
| Product: `.local/campaignCompletePlayableProduct/builds/complete384-v3-20261013T0000Z/final-product.json` | `abbb10dece383dc6290528b43a1d43a2db2058881a7fb5c5e012b24b85b7988d` |
| Served inventory | `1d9d4798fe72c6b9d504e11a63beacd83cd0fa6cb4b210f2080c63701e66f443` |
| Original source manifest | `a004e0fd5b96b7b7b6f3c4e6e4c0f067100fedab15a7101141348bf0400f3467` |
| Constructor: `scripts/campaignCompleteAssetRecordsBuild.mjs` | `74e4d30443417efa2fa9940ac527b1347fc38ea74360bf11972bdce77ed535e0` |
| Existing licence source: `scripts/asset-library/licences.json` | `6febbc7fd94569929238c384fde4098ecae80baadd6f527dd58df1e32eff187c` |
| Existing scope packs: `docs/scope/packs.json` | `28967df9fa8384103611a0bc59da2e262f5b61bce7f4afe108cd5b0b4998b3cf` |
| Existing catalogue | `361053650a49f9e435c04a4f9abbbfcb9c7b467ec0e2a0964c224d50aeede133` |
| Existing original media inventory | `7005e32d68b959701449008004d148ff142e6cb91e1446d98d20e32622cea74b` |
| `asset-records-descriptor.json` | `c4c21fd68b3ce28d5fc48d588a650311c04a9617777abf029d7ec7bbcaf93a2c` |
| `media-rights-records.jsonl` | `180d1d2639fdc77f83654bc3df6d303d9ae10d0c6bb97aa4f4b93c2f285018c7` |
| `place-asset-records.json` | `4d077a11755bd0883a6c81ea647ebf8903ab6e6f46fc588d2917042dab8653e6` |
| `evidence-inventory.json` | `1b81c3c62541f1c76d447b6203b2dc509d86d9a51cf8b5eea6e981e65ff84395` |
| `construction-receipt.json` | `6ac24bc488520f98c796bfa7ab836c521916cc990e0f3dd5ab688b99940e9002` |
| `actual-constructor-tool.json` | `df5419f11295cba58ea15441793462543c7fc9b41ac933d9b0828cba45653ebb` |

Output names in the table are relative to the retained run. The actual constructor returned exit code 0, copied zero media bytes and left 21,506,211,840 free disk bytes. Tests, suites, browser actions and play-throughs were not run. Exact rights terms, release obligations, any missing derivative mapping and human rights review remain required before a cleared record can replace these unresolved rows.
