# Evening stories in the Oasis

After the errand, pause and open **Evening stories**. Sit with Jaddah to read about two neighbours who blame the same cloud. In the morning Omar asks what really happened. Follow his six questions, choose a final question of your own, then look for **Two brothers and one door**. Once you have told both stories, each remembers your choice in the other.

The optional shelf has 16 invitations and eight street discoveries. Its clues come from the same location table the streets use. A visit opens that story, including any saved work, without requiring completion of an earlier tale.

- Eight pages per story, plus one six-turn morning conversation. The time of day belongs to the story. There is no waiting for a clock.
- Step through the words, show the English, or open the three-word reference. Each morning answer can be assembled from pieces or typed with optional vowel marks. The notebook supplies a model. Other natural answers may differ from it.
- The first chosen ending stays on the shelf. Practice leaves it alone. A discovery survives leaving before the first answer.
- The local journey copy includes the story file through `gogo-revamp:evenings-v1`. It stores small indices for progress, placed pieces, help, retries, typed completions and the ending. It never stores typed text. An unreadable or changed copy prevents overwriting and shows an alert.

## Scope

These are compact, original reading drafts for EVE-OAS-01 through EVE-OAS-24 in List 3. The other worlds and the serial nights remain outside this batch. A qualified Arabic teacher should review the vowel marks, language level, meanings and accepted responses. No new recordings, live conversations, elapsed study time or estimated hours are credited.

The six story files supply the core scenes, glossary, listener tasks, misplaced pieces and closing choices. The two pauses files expand the scenes while preserving page numbers. Questions supplies each listener’s side. Neighbours links the twelve pairs. Native paintings use the shared cast sheet and the traveller’s chosen look.

## Local proofs

Run from the project root with the installed dependencies.

```sh
nice -n 15 node node_modules/vitest/vitest.mjs run src/revamp/evenings --maxWorkers=1
nice -n 15 node node_modules/vite/bin/vite.js --config scripts/revamp/vite.play.config.mjs --port 3187
```

With the local server running, run one muted Firefox script at a time.

```sh
nice -n 15 node scripts/revamp/evenings/pictures.mjs
nice -n 15 node scripts/revamp/evenings/play.mjs
```

Pictures and object coordinates land in `/tmp/gogo-evenings`. The play script uses a disposable profile with simulated prior Oasis trials and room entry. It walks to the actual objects, opens each invitation, and uses the real controls for a complete roof story. Tests cover the full set of 24, both directions of each pair and journal recovery.
