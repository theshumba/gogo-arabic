# Five playable openings

The same ten-minute opening (bedroom, Mum, Palm Village, Fatima's bakery, learning خُبْزٌ, carrying the bread home, Shaykh Tariq opening the road) built five ways so the look and feel can be judged by playing. Isolated from the main game; each variation has its own save key `gogo-five-<id>`.

| Folder | Look | Art | Movement |
|---|---|---|---|
| `v1-pixel` | DS pixel, native 16 px, whole-number zoom | Owned (Kenmi, VectoRaith, approved cast) | Square by square |
| `v2-hd2d` | Pixel cut-outs in a lit 3D scene, depth blur | Owned, same as v1 | Square by square |
| `v3-toon` | Cel-shaded 3D with ink outlines, fixed tilted camera | Original, built in code (`shared/kit3d.js`) | Square by square |
| `v4-chunky` | Low-poly 3D at low resolution, dithered, golden light | Original, same models as v3 | Free walking |
| `v5-storybook` | Painted 2D picture book, ink and watercolour | Original, drawn in code | Free walking |

Shared: `shared/data.js` (places, people, words), `shared/core.js` (movement, story, save), `shared/ui.js` (text box, word cards, word book), `shared/audio.js`.

- Run: double-click `Open Five Variations.command`, or `node experiments/five/serve.mjs` and open `http://127.0.0.1:3190/` in Firefox.
- Full playthrough check (silent, Firefox): `node experiments/five/tests/play.mjs <folder>`; screenshots land in `tests/shots/` (not committed).
- Pixel assets: `python3 experiments/five/tools/build-pixel.py`. Arabic audio: `node experiments/five/tools/make-audio.mjs` (macOS Majed voice, a stand-in for real recordings).
- `?mute` on any variation URL silences it.
