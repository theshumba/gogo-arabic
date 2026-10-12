The current Boatyard host cannot run a whole journey through visible direction buttons because those buttons are not connected to its world or scene. No runtime candidate, new whole identity or readiness manifest was created.

The actual canonical `OpeningWorld.jsx` SHA256 is `f60265532f0dcba0013a148916a31bd60274038bb84d95a0e7be2a103c5d70cb`; `OpeningScene.js` is `5adc9a3b9555e4aa70cb070c7bd7cdfa2eafbaac4a4299fb12d867fd24ce0f41`. Both match the frozen original 240-file Boatyard runtime in the V13 policy.

`OpeningWorld.jsx:404` renders Run/Walk and Look or talk. It imports neither WorldAccess host nor guide and renders no direction buttons. The `/opening` route in `routes.jsx:468` mounts this world directly. The older Mobile TouchControls belongs to the separate GameLayout/WorldScene HUD and provides an Interact button, not the missing Boatyard direction route.

`OpeningScene.js:531` makes Look select `targetAt(x+dx,y+dy)` from the real walker's current facing. It can identify the exact person or interaction in that front tile after a genuine settled approach. It does not move or turn the player. `OpeningScene.js:560` obtains movement from physical keyboard keys before the original walker tick; it has no WorldAccess input consumer. Its public command handler exposes close/freeze/talk/run/walk/travel, with no direction command.

The existing `WorldAccessControls.jsx` has Move up/left/down/right and Look controls. Its host/guide, scene-input integration and source application remain in a separate candidate package. Connecting them would require a separately declared product/host application. It is not an existing input route on the unchanged Boatyard host and was not applied here.

The read-only source findings and actual closed0 tool result are `.local/boatyardPublicControlContinuation/current-source-gap.json` and `current-source-tool.json`. The inspection changed no existing files and launched no browser, build, account, plan or whole. It performed no canvas-failure cause or trace diagnosis. The failed Beginner12 and Letters13 wholes remain failed. All 1500/1000/6000/max2, physical placement, collision, target, story, learning, trial, reload, recovery and source gates remain unchanged.

This is a source gap record, not a speculative continuation packet or game acceptance. A later explicit host/input application would need its own actual source/compiler/input proof and new whole identity; the V13 Travel connection must not relabel it as normal13.
