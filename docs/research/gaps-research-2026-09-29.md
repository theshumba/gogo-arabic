# Gap research, 29 Sep 2026

Five research passes on what the earlier reports missed: Arabic text, learning inside exploration, children, feel without music or faces, and the character sprites on disk. Web claims were checked by the researchers against live sources; items they could not verify are marked. Companion to `docs/FEEL-GAPS.md`.

## 1. Arabic in the text box

**Current code:** `src/game/ui/ArabicText.js` strips all harakat before shaping (PixelAE has no vowel-mark glyphs). `DialogueBox.js` already reveals Arabic by whole word and switches Arabic lines to Noto Naskh / Amiri at 28px, abandoning the pixel font. React overlays (`DialogueOverlay.jsx`) shape natively and keep harakat.

**Findings**
- True pixel Arabic fonts lose harakat. At 8 to 13px grids a fatha is one pixel. Only PixelGlobal (12px, free, commercial with credit, https://icefields.itch.io/pixelglobal) claims harakat support; Arabixel Adventure (13px, CC BY, https://arabiandev.itch.io/arabixel-adventure-font) and Seven Fifteen (7x15, CC BY, some mark combinations wrong) are the other candidates. All unverified until screenshotted.
- Nobody serious ships letter-by-letter pixel Arabic. Minecraft's Arabic bitmap font drew complaints for years (Mojira MC-169628); the Arabic Pokémon fan translations were never finished. Studios use a clean naskh font at a larger size or bake shaped lines offline.
- If canvas text uses a real Arabic font (Amiri, Noto Naskh) and logical-order Unicode, the browser joins letters and places harakat itself; the reshaper is only needed for PixelAE.
- Harakat get clipped by Phaser's text canvas: set `testString` to an Arabic sample with marks and add top/bottom padding. Line height for vowelled Arabic about 1.6 to 1.8x the font size.
- Letter-by-letter reveal breaks joining. Options: keep word-by-word (current), reveal by grapheme cluster (`Intl.Segmenter`), or reshape the growing prefix each tick so joining is always correct.
- Legibility: a study of children aged 9 to 12 found Arabic at size 10 unreadable and 16 to 18 readable, with Simplified Arabic best (https://eprints.hud.ac.uk/id/eprint/19509/). Researcher's estimate (not measured): true-pixel vowelled Arabic needs a 13 to 16px cell at minimum.

**Direction:** keep harakat in dialogue (strip only for tiny world labels). Arabic line right-aligned on top in a real naskh font drawn at integer scale inside a pixel-art frame, English gloss below in the pixel font. Test PixelGlobal and Arabixel Adventure by screenshot before considering them. Optional: Amiri Quran Colored paints harakat in a second colour (canvas support unverified).

## 2. Learning inside the world

**Precedents**
- **Antura and the Letters** (free, open source, Arabic literacy exploration game with a dog companion): independent evaluation with 600 Syrian refugee children over 7 weeks showed measurable literacy gains (https://antura.org/en/about/impact). The closest proven precedent.
- **Learn Japanese to Survive!** trilogy: a JRPG where enemies are the characters being learned. Proves the frame; criticised for shallow combat and teaching too much at once.
- **Lingo Legend:** every action costs a correct answer, and a wrong answer fails inside the fiction (the card fizzles), so failure does not feel like a red cross.
- **Noun Town:** a grey world regains colour as you learn; small themed batches of about 5 words per spot.
- **Chants of Sennaar, Heaven's Vault:** language is the progression key. Heaven's Vault uses "crossword logic": a wrong guess stays as your reading and is corrected later, never punished.
- **Kana Quest:** the puzzle rules are the script's sounds; impossible to fail a level.
- Gap: there is no Arabic equivalent of Lingo Legend or Influent. Commercial Arabic kids' apps are tracing and quizzes.

**Evidence**
- Meta-analyses: game-based language learning has a medium effect (d about 0.5 to 0.78); adventure games beat non-adventure games on vocabulary; entertainment-first games beat education-first ones.
- Spacing beats cramming on delayed tests; what the player does with a word matters more than the count; retrieval spread across days beats retrieval crammed into one sitting.
- About 12 encounters per word are needed (Nation). Converging product practice, not a research figure: 5 to 10 new words per session, themed by place.
- Intrinsic integration (the learning is the mechanic) made children learn more and play seven times longer by choice than an extrinsic version where questions gated an unrelated game (Habgood and Ainsworth, 2011).

**Direction:** introduce words through objects, signs and people (show the bread, then say خبز). Make recall a story action with in-fiction consequences. Surface due words (ts-fsrs) as world moments: a new person who needs the word, a sign to read. Recap yesterday's words at the start of a session. Teach frequent words first. Wrong answers are gentle and correctable, never punished.

## 3. Children

- **Reading speed** (Hasbrouck and Tindal medians, words per minute aloud): age 6 to 7 about 60, 7 to 8 about 100, 9 to 10 about 133, 11 to 14 about 146 to 150. The spread within an age is about 100 words per minute, so default text speed must suit slow readers, with three speeds and tap to finish the line.
- **Text box:** up to 2 lines, about 35 to 45 characters per line for the youngest, one clause per line, and a text-size setting (personalised size measurably helps comprehension).
- **Opening length:** keep the guided part under about 10 to 20 minutes before real freedom. Pokémon Sun/Moon's long opening tutorial was widely criticised even by its young audience.
- **Session length:** shorter sessions produced better outcomes for young learners (EdTech Hub trial, 5 min beat 9 min for ages 4 to 6). Plan around 10 to 15 minute moments for ages 6 to 8, 15 to 25 for 9 to 12, with frequent small rewards and saves.
- **Touch:** targets at least 2 cm x 2 cm for young children (Nielsen Norman Group). Tapping is easiest; dragging is harder; keep controls away from the bottom edge where wrists rest. No study compares joysticks with tap-to-move in children; default to tap-to-move for younger players, optional joystick for older ones, and test on devices.
- **Guidance:** children attend to visual, non-verbal cues more than text; a guide who appears when the child is stuck works better than a help menu. Praise the action, not the child.
- **Pokémon precedent:** Japanese Pokémon offers a kana-only text mode for young children. Arabic parallel: a fully vowelled mode for learners and children, unvowelled for advanced players.
- **Law (matters for online saving):** COPPA (US, under 13) requires verifiable parental consent before collecting personal information, and persistent analytics identifiers count. The UK Children's Code applies to any service likely to be used by under-18s: high privacy by default, profiling off, data minimisation, no nudges to play longer. Online saving is fine but needs a parent gate or consent flow, anonymised analytics and no chat. PostHog: cookieless mode, IP capture off, no session recording, no identifying children.

## 4. Feel without music, life without faces

**No music**
- Breath of the Wild is the model: a faint "base noise" bed that shifts by place, weather and time, plus birds, insects, water, wind and per-surface footsteps. With no overworld song, "the environmental sounds were the only thing you would always hear".
- A Short Hike gives each area its own sound layer, so players learn the map by ear.
- Footsteps: 2 to 4 variants per surface (sand, stone, grass, wood, water) with slight pitch and timing variation.
- Music-free is a selling point in this market: vocal-only nasheed apps market themselves on it.
- Palette: district ambience beds, footsteps per surface, diegetic sounds (fountain, doors, animals), soft UI sounds, silence as calm.
- Caution (ours, not the researcher's): Quran recitation near the mosque as a place signal is fine; using recitation as a reward jingle or background filler would be disrespectful. Keep recitation for moments where it is meant to be listened to.

**No faces**
- Islamic children's publishing has a long faceless tradition. Learning Roots published faceless characters from 2006 and wrote that emotion without eyes or mouth is limiting "but through the support of body language and context, we were able to get by" (https://www.learningroots.com/blogs/news/face-off-the-real-story-behind-learning-roots-change-from-faceless-characters).
- Sky: Children of the Light used masks to remove facial expression and carries emotion through emotes and stances. Journey's traveller has no face.
- Toolkit: body language and context, emote balloons as the face (!, ?, ..., heart, sweat drop, ZZZ, as Pokémon uses), squash, hop and head tilt, a small sound per emotion, distinct silhouettes and colours, turning toward what the character is attending to. Head-covering and hem sway are good secondary motion.
- Emote bubble packs: OpenGameArt "NPC Expression & Emotion Bubbles" (32 and 64px, open licence); Snoblin QuestDX emotes (swap its music-note emote).

**Licence warning:** the Mana Seed / Seliel licence bans use alongside any AI-generated or AI-assisted work, including code. This project cannot use Mana Seed art at all.

## 5. Character sprites on disk

- **The game already has head coverings.** The player is a paper doll: 12 body outfits (thobes, abayas, robes, cloaks) plus 6 head layers (kufi, ghutra, turban, hijab, hood, none) in `public/assets/sprites/player/`. The 23 NPCs in `public/assets/sprites/npcs/faceless/` are face-free with coverings baked in. All generated by `scripts/sprite-gen/` from monster-quest sheets (CC BY 4.0, credit needed).
- **The problem:** they are 128px frames of chunky generated art shrunk to 64px, so their pixels match neither the ground (Kenmi 16px art at 4x = 64px tiles) nor the buildings (VectoRaith 16px art at 3x). Coverings are flat blocks and look out of style next to the bought art.
- **Other packs:** Kenmi Cute Fantasy (bought, 16px, full modular paper doll with head layers and hats, but eyes drawn and no hijab or turban layer); CaniaEast hijabi sprites (real hijab art, non-commercial, reference only); schwarnhild villager (30x48, credit required); superdark NPCs (front only); Pipoya (no licence file, unresolved); Kenney roguelike characters (CC0, have eyes).
- **Options:**
  - A. Redraw our own cast as true 16px sprites, same 4-direction x 4-frame layout, so the code barely changes. Fully owned. Real pixel-art work: about 12 bodies, 6 coverings, 23 NPCs.
  - B. Use the Kenmi paper doll (bought, already 16px, matches Kenmi tiles exactly) and draw new 16px layers for kufi, ghutra, turban, hijab, thobe and abaya; remove the eye pixels. A bare base body may need extracting.
  - C. Keep the 128px set and shrink it. Cheapest, but the pixel size stays mixed. Stopgap only.
- **Scale:** Kenmi and VectoRaith are both native 16px art, so one world scale is achievable: render both at the same integer scale and make characters 16px wide (16x24 or 16x32).
