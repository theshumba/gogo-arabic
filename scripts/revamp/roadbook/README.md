# The harbour

Open [the live page](http://127.0.0.1:3131/scripts/revamp/roadbook/) with the development server running, or use the standalone GoGo-Arabic-Progress.html on the Desktop. They are personal build journals. The release bundle does not include them.

## How Amal moves

Eight areas each contain eight milestones taken from the brief. This is a practical grouping of the requested work. Every completed milestone moves the walker the same distance, even though the work takes different amounts of time. W covers unfinished work, including partial implementations. B means built and played locally. P means published. A checkpoint needs evidence from its game or release run.

The second view counts distinct adapted subjects in the nine writing lists. The 1,850 rows with non-zero units count once each. Routes, possible readings and alternate endings never multiply the total. A short adaptation can count as a playable draft before its text reaches the proposed length. The first list is conservative. Existing district trials alone do not stand in for their proposed stories. The three hour figures are writing estimates from the time file. They never change by tracking a player or reading a save.

Open the harbour log under the latest news to read the last eight checkpoints. Each line compares its tally with the one below. The oldest shows its totals. None of this needs a visitor or a save to stay open.

## Updating the record

Keep up to seven preceding checkpoints in the trail array, newest first. Each entry contains time, release, title, report, milestone count, playable draft count and published draft count. Update the UTC date, next release window, details and confirmed counts in progress.json at a checkpoint. Choose a future window only when a release is in preparation. Use null between releases. Writing rows hold published, playable including published, then proposed counts. Keep the published counts at the exact snapshot used to build the Pages copy.

Run `node scripts/revamp/roadbook/build.mjs` from the project. It checks the record against the available catalogues, then embeds the art, game font, traveller and current data in a single file. A window left open reads the new record within 45 seconds while visible. The Desktop page checks its own file and works without the development server.

Run `node scripts/revamp/roadbook/check.mjs` with the server open to exercise both views and a changed snapshot in disposable Firefox. The script only alters its own temporary copy.
