# Blender village example

A small art experiment continued from Devin's unfinished `build.py`. Two houses, a bread stall, well, pool, palms, jars, crates and rocks are real Blender geometry. Four existing faceless characters are composited at their original 16×24 size.

Open `index.html` after building, or the standalone `Go-Go Arabic - Blender Example.html` on the Desktop. The viewer shows the animated village, the existing approved art beside it, and a second camera angle of the same geometry. It works without a server or internet connection.

```sh
blender -b --python docs/stills-blender-test/build.py
python3 docs/stills-blender-test/compose.py
```

Built with Blender 5.2.2 LTS and Pillow 11.3.0. Blender needs access to macOS graphics services even for this background render. In a restricted terminal it crashed at startup; running with that access succeeded.

`build.py` writes raw frames to `/tmp/gogo-blender/` and saves an editable `village.blend` here. Water and canopy motion are keyframed in the saved scene. `compose.py` produces a 16-frame animated WebP, a 4×4 frame sheet, a native 320×240 still, the 4× preview in `png/`, and the viewer. Rendered output is ignored by Git; the builders and viewer template are the reproducible source.

The scene has 16 screen pixels per horizontal world unit. The tilted camera foreshortens north/south distances. Everything is rasterised at the same native resolution, then the whole still is enlarged 4×. This is not a claim that every projected ground square is 16×16.

`things.json` uses Blender-projected object bounds in screen-square coordinates so Stillroom can match circles to scenery and characters. It lists 26 things. Raw world footprints remain in the temporary `scene.json`.

This demonstrates asset production and rendered animation, not a playable 3D engine. The comparison uses different layouts and view heights. There is no movement, collision, camera control or sound, and no integration into the current game. The characters stand in clear foreground positions; a playable version would also need depth ordering and collision.

The models are authored by the builder, not downloaded. Character art is the project's existing `docs/stills/sprites.py` cast; the comparison image is its existing approved village still. No Higgsfield generation or paid service was used. The look awaits Melusi's verdict.
