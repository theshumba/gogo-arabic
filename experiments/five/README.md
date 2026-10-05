# Five playable openings

The same opening (bedroom, Mum, Palm Village, Fatima's bakery, learning خُبْزٌ, carrying the bread home, Shaykh Tariq opening the road) built five ways so the look and feel can be judged by playing. Isolated from the main game; each variation has its own save key `gogo-five-learning-<id>` (saves from before the learning build are left behind).

Since 5 Oct it carries the first hour of the learning journey (`docs/LEARNING-JOURNEY.md`), shared by all five: Mum's sign quietly finds the player's level; for a player who has never seen the letters, Fatima spells خُبْزٌ (خ ب ز), then ا, ي and ت light up on their own in بَابٌ, زَبِيبٌ and بَيْتٌ, and Mum's sign بَيْتِي becomes readable. Players who know the letters or read well get Fatima's moment in Arabic instead. The village's sixteen words are learned from their cards (see, hear, choose, say), come back as reviews, and Shaykh Tariq's trial opens at all sixteen learned and 97% strong, each asked the way it was learned. Speaking practice records and plays back on the device only.

| Folder | Look | Art | Movement |
|---|---|---|---|
| `v1-pixel` | DS pixel, native 16 px, whole-number zoom | Owned (Kenmi, VectoRaith, approved cast) | Square by square |
| `v2-hd2d` | Pixel cut-outs in a lit 3D scene, depth blur | Owned, same as v1 | Square by square |
| `v3-toon` | Cel-shaded 3D with ink outlines, fixed tilted camera | Original, built in code (`shared/kit3d.js`) | Square by square |
| `v4-chunky` | Low-poly 3D at low resolution, dithered, golden light | Original, same models as v3 | Free walking |
| `v5-storybook` | Painted 2D picture book, ink and watercolour | Original, drawn in code | Free walking |

Shared: `shared/data.js` (places, people, words, letters, the village's trial words), `shared/learning.js` (the one-new-letter rule, progress, reviews), `shared/core.js` (movement, story, learning, save), `shared/ui.js` (text box, word and letter cards, practice, trial, word book), `shared/audio.js`.

- Run: double-click `Open Five Variations.command`, or `node experiments/five/serve.mjs` and open `http://127.0.0.1:3190/` in Firefox.
- Learning rules check (no browser): `node experiments/five/tests/check-learning.mjs`.
- Full first-hour playthrough (silent, Firefox, all three levels): `node experiments/five/tests/play.mjs <folder>`; screenshots land in `tests/shots/` (not committed).
- Pixel assets: `python3 experiments/five/tools/build-pixel.py`. Arabic audio: `node experiments/five/tools/make-audio.mjs` (macOS Majed voice, a stand-in for real recordings).
- `?mute` on any variation URL silences it; `?quick` brings reviews round in seconds instead of 45 seconds, for testing.
