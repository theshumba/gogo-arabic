# The Spring Souk

Three outdoor visual treatments requested by Melusi on 3 October 2026: animated film, handcrafted miniature and realistic cinematic. Open `index.html`, or the copy in `~/Desktop/GoGo-3D-Oasis-Experiment/`.

The viewer starts with three AI-generated art studies. The **Actual Blender renders** button shows the corresponding editable source scene. The generated studies add architecture, plants, materials and activity beyond the model. They are art direction, not evidence that those added details exist as 3D objects.

The source is an original procedural Blender town with 6,657 scene objects. It includes eight market stalls, a tiled fountain, canals and two bridges, terraced buildings, an observatory, a rooftop reading pergola, a bakery, dye vats and drying cloth, pottery shelving, a waterwheel, citrus trees, date palms, herb beds, a cart, lanterns and a faceless cast. The three source renders share this geometry and vary the camera, material treatment and lighting.

The Desktop folder contains three editable files: `oasis-animated.blend`, `oasis-miniature.blend` and `oasis-cinematic.blend`. The direct renders are 2,800 × 2,100 pixels; the art studies are 1,448 × 1,086 pixels. The files were rendered locally in Blender 5.2.2 using Cycles on the Apple M4 Mac. No installation was needed.

The built-in Image Generation tool created the artistic treatments. Higgsfield's account preference was checked, but no Higgsfield generation was submitted. The exact image prompts are in `PROMPTS.md`. The initial animated study used the first Blender preview as a layout reference; the miniature also used the corrected final source render. The cinematic study used the animated art as its reference.

To rebuild a source scene with Blender 5.2:

```sh
blender -b --python build.py -- --style miniature
blender -b --python build.py -- --style animated
blender -b --python build.py -- --style cinematic
```

`build.py` saves the editable files to the Desktop delivery folder and renders into `png/`. Each build also writes projected mesh bounds for the review tool. `things.json` combines those bounds for the direct renders only. Generated art does not have meaningful object geometry metadata. No owner review records were changed.

These are still-image experiments. There are no implemented collisions, NPC behaviour, playable routes, learning activities or game-engine integration. The current GoGo game is unchanged. Nothing was purchased, pushed or deployed.
