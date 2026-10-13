# Existing English meaning harvest

The actual full384 native index has439 unresolved sentence/audio models: Garden97, Focus198 and Profession144. The local exact-ID harvest found0 reusable existing English meanings and leaves439 unresolved. No definition was invented, translated or obtained online.

The constructor reads the selected final data sources, existing workspace vocabulary and content, original learning data, gathered Quran word records and the gathered521MB Wiktionary file as a bounded stream. It checks1880 input references and22899 bilingual literal records. No source parse failures occurred. Only a record with the exact registered ID, identical Arabic and an explicit English meaning field can join; field text is copied verbatim with file hashes and field/line citations. English job titles or instructions do not qualify as sentence meanings.

Focus line objects and the registered Garden/Profession audio rows retain Arabic/source metadata without an English field. Garden author keys use a different prefix shape from the registered audio IDs; this harvest does not silently alter either ID. General word definitions cannot stand in for the full fictional sentences. The remaining rows need separately authored, reviewed English meaning data before native teaching selection can include them. This is a scoped local-data finding, not a claim that no such text exists anywhere.

Run: `node --max-old-space-size=256 scripts/campaignCompleteExistingMeaningHarvest.mjs --id <fresh-edition>`. Default immutable index SHA256 is`e272a4fa6c2c46eb871dfca3bebee3175498cc958a870b468db246fc878e7930`, and final source manifest SHA256 is`a004e0fd5b96b7b7b6f3c4e6e4c0f067100fedab15a7101141348bf0400f3467`. Outputs are private mapping, unresolved per-row citations, input inventory and a digest descriptor under`.local/campaignCompleteExistingMeaningHarvest/existing-meaning-v1/`; existing runtime, index, native packs and sealed files remain unchanged.

Tests, browser work, reviews and play-throughs were not run. Local data joins would not establish qualified language, human-recording, rights, player or owner acceptance.
