# Changes needed from Claude

The foundations branch is local only. The build uses committed assets and does not regenerate artwork, placements, owner files or stills. Asset authoring remains available through `npm run build:opening:assets`.

- `/opening` cannot enter the bedroom because `src/game/scenes/OpeningScene.js`, in `campaignStreamingPictureHints`, requests `opening:focusJourneys-carry` for every place. `public/assets/opening/focusJourneys-carry.png` is absent in both checkouts. The streaming manifest expects a 12 by 9 image. Supply the intended artwork, or defer both this request and `focusJourneysNativeScene().bindCarry()` until the object is needed. Those changes affect the visual layer and were left to you. The loader now identifies the missing file instead of mistaking the HTML fallback for an oversized image.
- `/play` opens a canvas but Firefox reports a font error. `src/revamp/shell/revamp.css` and `src/game/living/courtyard.css` request `/assets/living-world/NotoNaskhArabic.ttf`, which is absent. The existing font and its licence are in `experiments/five/shared/fonts/`. Publish that font at the requested path or update the visual layer to the intended font location.
- `src/services/CampaignCompleteNativeEditionControls.jsx` has an unescaped apostrophe flagged by ESLint. Escape the apostrophe in its JSX text. Screen code is outside this branch's lint scope.

The additional audio registry contains 318 definitions copied from the existing local source manifests, with their matching original placeholder WAV files. Playback uses these below the protected registry's precedence. All copied definitions remain `native-pending`. The protected registry and Eleven v4 recordings were not changed.
