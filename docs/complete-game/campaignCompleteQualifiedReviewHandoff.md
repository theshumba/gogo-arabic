# Exact V8 local qualified review

The local review packet and decision intake exist. No reviewer has supplied a decision, no reviewer qualification has been verified, and no language, voice, art, rights or release acceptance is granted.

The product is pinned to .local/campaignCompletePlayableProduct/builds/complete384-story-pocket-v8-20261013T0103Z/final-product.json, SHA256 329bdba484bfcfa6f4e9ff5af49fd060b19d142c8f9a9073e162202d2cc944c0. The sealed descriptor is .local/campaignCompleteQualifiedReview/v8-review-v3/qualified-review-descriptor.json, SHA256 399f4dd79e8137042bc791f978618001b2f64cfedc4758949e17a6ce65c4c6c8.

The packet contains 851 selected NATIVE_WORDS, 30 NATIVE_LETTERS, 39661 source Arabic units, the exact 2591-model openingAudio merge, 1532 destination bindings, 4 aliases, 168 separate Profession playback entries, the compiler-selected 2904-model Native registry, 169 Story episodes, 22 Pocket ayahs, all 7610 media IDs and 384 place IDs. Source pointers resolve through the sealed actual source set to physical compiler-selected files and SHA256. Containing object source preserves teaching and answer context.

The 439 missing literal English meanings remain unresolved: Garden 97, Focus 198 and Profession 144. The 144 exact Profession structural joins are context candidates, not translations. Existing English context, source English meaning claims, proposed literal meanings and verified meanings are distinct. The Pocket text and references were matched byte for byte against the pinned local Quran source; voice audition, recitation assessment and rights remain unreviewed.

## Local review

Open .local/campaignCompleteQualifiedReview/v8-review-v3/review-form.html locally in Firefox. Select the packet JSONL files in that folder to load exact details; each selected file is SHA256 checked. Load source-contexts.jsonl alongside language-source-units.jsonl for answer objects. The TSV sheet and decision-template.json are in the same folder.

Enter reviewer identity and qualification claims, optional local evidence file references, the exact register, method and exclusions. Choose explicit item facets. Media controls load only on the reviewer's request and point to the existing http://127.0.0.1:3250/ byte bindings. This tooling does not start that server, play audio, launch Firefox or evaluate the game.

Retain decisions and download the claims JSON. Put it under a new local file name in the repository and compute its SHA256. Import it with:

`node scripts/campaignCompleteQualifiedReviewIntake.mjs .local/campaignCompleteQualifiedReview/v8-review-v3/qualified-review-descriptor.json 399f4dd79e8137042bc791f978618001b2f64cfedc4758949e17a6ce65c4c6c8 LOCAL_SUBMISSION_PATH LOCAL_SUBMISSION_SHA256`

The intake accepts at most 512 explicitly scoped decisions per batch. It records qualification evidence bytes as unverified claims, binds the packet/product/compiler/source/audio hashes and each item's content hash, and requires the exact audio hash for voice decisions. It creates a new atomic directory under .local/campaignCompleteQualifiedReview/v8-review-v3/decisions; older decisions and the frozen packet are never rewritten. Corrections are proposals and are not applied. Qualified identity and authority require independent evidence outside this source-only tooling.

## Later explicit successor

A new actual product requires its own rights descriptor and context descriptor bound to that product and its actual compiler inputs. The V8 context descriptor and old review decisions cannot be copied as successor approval. For the same full384 curriculum/model scope, use:

`node scripts/campaignCompleteQualifiedReviewSuccessor.mjs NEW_OUTPUT PRODUCT_PATH PRODUCT_SHA256 RIGHTS_DESCRIPTOR_PATH RIGHTS_DESCRIPTOR_SHA256 NEW_CONTEXT_DESCRIPTOR_PATH NEW_CONTEXT_DESCRIPTOR_SHA256`

This entry freezes derived constructor/intake source under another new private name and constructs a separate exact-product packet. It fails on a mismatched or unsupported source scope. The V8 packet is preserved. The successor entry is supplied as source and has not been run because no successor product/context pair has been supplied.

The constructor performs bounded read-only source extraction, parsers and data-only compilation. No tests, fixtures, browser, microphone, audio playback, game play, learner assessment, network, contact, paid service, publication, save edits or owner verdict changes were performed.
