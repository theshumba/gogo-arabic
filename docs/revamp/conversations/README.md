# Conversations

Open Conversations after Mum’s first errand. The four rooms use original draft Arabic and captions based on RETURN List 7. They are quiet activities with optional word pacing. No voice recognition, new recordings or outside services are involved.

- Two speakers opens on the roads you have reached. Take a note for a listener who missed the talk. On returning, read the second speaker against the first.
- Between two people follows the same roads. A message goes across the bridge. The return visit brings a new misunderstanding. The conversation at home waits for the manuscript and the homecoming.
- The ring of cushions opens at the Palace. Choose a position, recognise and rebuild the opposing summary, recall the evidence, then challenge or accept the scribe’s claim. In the next meeting you must take the other seat.
- Teach a lesson opens once the PAL-1 encounter with Sadiqa has begun. Watch how each pupil approaches the same idea. The eight pupil cards are profiles, separate from the conversations.

The second visit starts with your own words. Type or choose from the word tray and compare your argument with a model. The screen asks for three distinct Arabic words before comparison. It cannot assess meaning, grammar or fluency. A guided exact-word reply remains available on either visit. All private words, drafts and rehearsal choices stay out of the archive.

A finished visit records one integer under `gogo-revamp:conversations-v1`. The three bits indicate side, use of own wording and use of assistance. Two visits fill a topic. Later rehearsals cannot replace that record. There is no real-time waiting period.

Use `node scripts/revamp/conversations/audit.mjs --repeated` for actual counts across both visits. Pass `--complete` to require every List 7 subject. A local index can be compared by setting `GOGO_TALK_INDEX` to the TSV path. The topic index and RETURN time estimates are planning material. The text still needs teacher and subject review. The silent local playthrough in `scripts/revamp/conversations/play.mjs` uses a disposable Firefox context on port 3198.
