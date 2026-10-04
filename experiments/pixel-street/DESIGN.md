# The Lantern Lane

Melusi approved the generated street-level picture and asked for a playable version on 4 October 2026. This is a new, isolated experiment using the existing vendored Three.js 0.186.1. It does not replace the campaign or the Spring Souk.

The promise is to inhabit the picture: a following camera, warm plaster buildings, teal woodwork, palms, moving water and a bakery interior. Original authored geometry and nearest-filtered procedural textures create the pixel finish. The generated picture is a reference, never a background or a claim about the runtime.

The small journey: enter the bakery, meet the baker, learn the existing vocabulary word خُبْزٌ (bread, khubz), choose it to request a loaf, then carry the loaf to the neighbour at the fountain. A wrong choice offers a gentle retry. Completion changes the shared table. Free exploration remains available, with restart and a separate local save.

Coordinates use metres, Y up, north along negative Z. The street's spawn is (0, 0, 12). Mesh placement and player collision share the same building/prop definitions. The player is a radius-0.28 circle on flat ground, with substepped wall sliding. Villagers are non-blocking; solid architecture and furniture are blocking. Bakery travel is an explicit door interaction to a separate authored room.

Desktop controls: WASD/arrows walk, Shift runs, drag turns the camera, Q/R also turn, E interacts, Escape pauses. Click clear ground to walk. Touch offers a movement stick and interaction button. No combat, music, faces, accounts or campaign migration.

The first shot has a low following camera, character at lower centre, visible sky, readable building fronts and a fountain as the distant focal point. The street remains open enough for the camera. Texture scale and low internal rendering resolution are consistent across the scene.

Three.js API contracts were checked in the vendored r186 source documentation for WebGLRenderer, CanvasTexture, ExtrudeGeometry and InstancedMesh. No runtime framework or remote asset dependency is added.
