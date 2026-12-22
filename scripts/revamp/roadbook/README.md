# The harbour

Open [the live page](http://127.0.0.1:3131/scripts/revamp/roadbook/) with the development server running, or use the standalone GoGo-Arabic-Progress.html on the Desktop. They are personal build journals. The release bundle does not include them.

Choose **Pocket view** to leave a small copy of the pier alongside another task. It has the workshop headline and a countdown to the next estimated public update. The full view keeps the remaining game milestones and the release notes. Both show the current count in the browser tab. For a direct link, append `?pocket=1` to the page address. Nothing opens another window or reads browser history.

## How Amal moves

Eight areas each contain eight milestones taken from the brief. This is a practical grouping of the requested work. Every completed milestone moves the walker the same distance, even though the work takes different amounts of time. W covers unfinished work, including partial implementations. B means built and played locally. P means published. A checkpoint needs evidence from its game or release run.

The second view counts distinct adapted subjects in the nine writing lists. The 1,850 rows with non-zero units count once each. Routes, possible readings and alternate endings never multiply the total. A short adaptation can count as a playable draft before its text reaches the proposed length. The first list is conservative. Existing district trials alone do not stand in for their proposed stories. The three hour figures are writing estimates from the time file. They never change by tracking a player or reading a save.

The thin gold bar beneath the pier tracks the 1,838 original subjects. Its clock estimates work on the remaining original drafts at the pace recorded in the last checkpoint. The 12 classical selections appear only in the full writing total of 1,850. Once the original drafts are complete, the thin bar disappears.

Open What’s left under the full game estimate to see each remaining milestone. Work in progress stays visible here until it is playable. The overall percentage counts checkpoints and cannot predict a finish date.

**Original drafts** shows a rough range of working hours for the remaining adaptations that can be written here. A checkpoint with one writer adds all the lists. With four writers the longest list sets the range. A target more than 45 minutes beyond the last update shows Awaiting news until a new checkpoint or the end of the target window. How we estimate shows the time allowed per draft. The gold line covers the lower end and stripes extend to the upper end. The lengths rescale to the upper end of the forecast. No time comes off just for leaving the screen open. Classical selections need a suitable edition and review. Neither the classical selections nor recording, teacher review and playthroughs are part of the drafting estimate.

The work array stores completed Grade 5, 6 and 7 books, reading circles, hearings and investigations in that order. The other count comes from the evening catalogue. Use `node --test scripts/revamp/roadbook/forecast.spec.mjs` to exercise the boundaries and the point when the longest queue changes.

The lamps under the news show how far the current job has come. A lit lamp represents one complete group. A single lit wick means that a group has started. A lamp does not move the overall milestone count.

Choose **Departure board** to see what changed since the public release. The ferry starts at Loading when there are new drafts or milestones. Packed uses a copy of the counts at the point the build was set aside. At sea means the upload has gone to Pages. The public totals only move once the new build can be played and the offline copy opens. Work added after packing waits for another crossing. Tap a different harbour panel or press Escape to put this one away.

Open the harbour log under the latest news to read the last eight checkpoints. Each line compares its tally with the one below. The oldest shows its totals. None of this needs a visitor or a save to stay open.

## Longer readings

Choose Writing, then See by grade. Each of the 140 books and 24 circles has one spine. The 1,620 planned sittings come from the seven proposed grades plus five evenings for each circle. An extended and a short copy share a sitting. In each row the number on the right counts sittings at the planned length. The amount still to write adds each sitting’s individual shortfall. A very long chapter does not erase a short one. This describes the writing here, before teacher review and observation.

Use `node scripts/revamp/roadbook/ribbons.mjs` to calculate the `lengths` field for the checkpoint. It reads the books included in `work` and their registered longer pages. Refresh it whenever a chapter changes, even when the number of available books is unchanged. The board builder checks it against the game.

## Updating the record

Keep up to seven preceding checkpoints in the trail array, newest first. Each entry contains time, release, title, report, milestone count, playable draft count and published draft count. Update the UTC date, next release window, details and confirmed counts in progress.json at a checkpoint. Choose a future window only when a release is in preparation. Use null between releases. Writing rows hold published, playable including published, then proposed counts. Keep the published counts at the exact snapshot used to build the Pages copy.

An optional boat record contains the current public revision in base, the nine packed totals in counts, and the text of the packed milestones in features. Set stage to 1 when the snapshot is frozen and 2 when sent to the public site. Clear the record on a fresh publication. The clock never changes the ferry’s progress.

An optional batch row holds the job name, built count, total and units per lamp. For the Headworks, ten lamps each represent sixteen different faults. Remove the row between jobs.

Run `node scripts/revamp/roadbook/build.mjs` from the project. It checks the record against the available catalogues, then embeds the art, game font, traveller and current data in a single file. A window left open reads the new record within 45 seconds while visible. The Desktop page checks its own file and works without the development server.

Run `node scripts/revamp/roadbook/check.mjs` with the server open to exercise both views and a changed snapshot in disposable Firefox. The script only alters its own temporary copy.
## Arabic pages in the public copy

Run `node scripts/revamp/roadbook/pages.mjs path/to/frozen-source` for the exact release used on Pages. Keep `inventory` in progress.json as an array starting with the eight-character release, then rows with room name, reading words and model words. Keep these figures unchanged between releases.

The count uses the shared text of Mum’s evenings and the four readings and signed notes in each witness file, the first version of each chapter of Three roads, the speakers, papers, written models and closing lines on the first path through District stories, one recollection, question, chosen response and result per letter in By the lamp, handwriting requests and replies, the main case letters and reports, single evenings and serial nights, long letters following the first reply, shelf readings, the first path through each work request, both visits of a conversation, witness lines and the first phrasing of the writing pieces, patterns, hearings, field investigations, the first of the two letters from each kept hearing on the green thread, Basket line requests and replies, the customers’ requests at the brass scales, the Arabic orders and customer notes in the book of repairs, the keeper’s three messages in each glasshouse and the captains’ letters and supper requests in The borrowed sash. For Two paths it counts the requests and receipts, both accounts, follow-up claims, labels and model reports. Each window includes its first possible postal reply on each path. The second reply for the same letter and the incorrect reports stay outside the total. It excludes optional bonuses, free writing, unrelated story paths, opening scenes and drills. Model replies include lines built from word tiles. They are available to players and say nothing about what any individual has written.

The shelf includes the original passages plus each additional passage in the longer edition. The second ribbon is a way to reach the expanded chapter. The shared openings and endings stay in the count once.

We split on sentence endings, strip marks, spacing differences and punctuation, keep Arabic, then count words in only the first occurrence of a sentence across the selection. Two lines that differ only by vowel marks count once here even where the distinction has an important use in the story. This is a measure of text volume. No reading speed or seconds per word are assumed.
