# Go Go Arabic reference room

500 distinct full-size published screenshots, selected after inspecting 744 candidates. The catalogue keeps source pages, direct image URLs, dimensions, hashes and visually assigned scene tags. It is a reference collection, not a training dataset or a game asset pack. No game installation or purchase is required.

Open `Gogo - Reference Room.command` on the Desktop. It starts Stillroom and opens the reference room. The usual Stillroom launcher also has a References link. The gallery works without internet once its local server is running.

Filter by game, type, scene or saved choice. Start reviewing, then use Yes, No, Favourite or Skip. Y, N and F do the same on a keyboard; arrows move between pictures. Choosing advances automatically unless switched off. Notes and qualities are optional and save alongside the choice. Keep these pictures applies Yes to the currently filtered collection, preserving existing favourites. Undo reverses the last saved action in that browser session. Export choices downloads a backup.

Choices persist on disk in `data/review.json`; each save also writes `data/taste.md`. These files are separate from the owner's existing Stillroom verdicts. Everything starts unreviewed. Inclusion in the library never means approval, and a favourite does not authorise copying its artwork or changing Go Go's content rules.

Before scene work, read that taste record and retrieve relevant examples:

```sh
python3 docs/reference-library/find.py market interiors --limit 8 --output docs/reference-library/data/market-brief.md
```

This saves source-linked notes and a contact sheet. Search excludes No, gives favourites a ranking boost and limits results to two per game. `--kept-only` restricts results to Yes and Favourite. Without enough owner choices, clearly identify references as suggestions. Inspect the full-size pictures, record the specific relationships being applied, then compare the resulting Go Go scene with them. A library does not itself establish good art or retrain the assistant.

The collection includes close matches and selected adjacent approaches, including isometric scenes and a few HD-2D games. Use those for composition or atmosphere, not as approval to replace Go Go's established perspective. Store screenshots may represent different development versions. No claim is made that every source is a launched or currently available game.

Local originals, thumbnails, raw download cache, contact sheets and owner choices are excluded from Git. The selected catalogue, visual selection decisions and tools are committed. Copyright stays with the respective owners. Reuse in a released game or separate model training is not licensed by this collection.

To restore the selected files after losing the local media, run `python3 docs/reference-library/restore.py`. It uses the exact URLs and checksums recorded in the catalogue. Source availability can change. `collect.py` supports additional research candidates; `curate.py` rebuilds the exact 500 from `selection.json` and the local candidate file. Do not overwrite the selected catalogue with a new unreviewed batch.
