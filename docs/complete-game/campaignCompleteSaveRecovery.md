# Complete edition save and recovery

This separate source addition connects the existing three-slot SaveLoadMenu to the complete 384-room edition. Its guided panel offers a current-game backup, slot saving, file or slot preview, an explicit load action and recovery copies. Normal and demo use the existing playMode namespace; normal storage names and the separate demo IndexedDB database remain unchanged.

The panel is the default export of `src/components/SaveLoad/CampaignCompleteSaveRecovery.jsx`, with `onClose`, `mode` and `onLoaded` props. Entry imports it after choosing the page mode and mounting the real Provider/PersistGate. The title route is `/?mode=normal|demo&view=saves`; the successful resume route remains inside the complete edition at `/?mode=normal|demo`. Native backup controls call `campaignCompleteDownloadBackup` from `src/services/campaignCompleteSaveRecovery.js`, and import controls open the same guided panel.

The final source is selected by `.local/campaignCompletePreview/preparations/20261012220721331-64434/source-manifest.json`, SHA256 `a004e0fd5b96b7b7b6f3c4e6e4c0f067100fedab15a7101141348bf0400f3467`. Every existing save decoder, home/Focus/profession validator, store, playMode and IndexedDB adapter stays byte exact. The panel uses their actual saveManager, readBackup, migrateState and loadSave functions. It does not manufacture normal parents or reinterpret demo evidence.

Current state is retained before a load. Each overwritten slot also gets its previous raw record kept before the existing atomic slot write. A malformed slot does not prevent the other slots from appearing. Untouched records can be downloaded when their strict checks fail; they cannot be loaded as progress until the same original checks pass. Recovery copies remain in the selected mode's existing storage scope. No delete control is exposed in this edition's panel.

File imports are bounded at 64 MiB and previewed before state changes. After loadSave, the addition flushes the real persistor and reads back every configured root and nested save field before calling Entry's resume callback. The root/nested key declaration is derived from the exact selected store source. A failed retention attempts to restore the prior validated backup, keeps the recovery copy and surfaces a message. No claimed successful browser save follows a swallowed persistence error.

Construction command:

```sh
node --max-old-space-size=256 scripts/campaignCompleteSaveRecoveryPrepare.mjs --id save-recovery-v1
```

It creates five sparse source rows, no media rows, exact before/after hashes, a dependency inventory and `ready.json` under `.local/campaignCompleteSaveRecovery/save-recovery-v1/`. Root alone compiles these rows with the Entry and Native layers and the immutable full384 media. No complete source tree or media tree is copied.

The installed source transformer is used during construction. Tests, browser work and play-throughs are skipped by the user's current instruction. Actual normal full-parent backup, player, native, offline, device, qualified and owner acceptance remain pending. Existing owner saves, all earlier frozen source packets and main3001 remain untouched.
