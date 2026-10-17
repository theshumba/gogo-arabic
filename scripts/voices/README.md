# Gogo Arabic voices

`node scripts/voices/catalogue.mjs` collects existing ordinary speech into `.local/elevenlabs-v4/queue.json`. The rebuilt opening's characters and narrator come first, followed by its words, campaign dialogue and remaining vocabulary. Existing Quran recordings are outside this catalogue.

`python3 scripts/voices/generate.py` expects `ELEVENLABS_API_KEYS` as a JSON array in the process environment. Do not save credentials in the repository. It requires Eleven v4 access, uses only each account's reported remaining allowance, and never changes billing or buys credits.

Completed clips go in `public/assets/voices/v4/`, with playback bindings and source metadata in `src/data/opening/elevenV4Audio.json`. Each batch uses the original-text character timings to cut independent clips. Full batch responses and the resumable queue stay in ignored `.local/elevenlabs-v4/`. API errors stop the run; generated clips and cached responses can be resumed without regenerating them.

The game prefers these completed recordings and keeps its original voice for any unfinished line. English character lines keep their speaker; stage directions use the narrator. Arabic teaching and campaign audio are generated speech, pending native pronunciation review.
