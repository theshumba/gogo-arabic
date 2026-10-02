# Discoveries for the whole GoGo Arabic game

2 October 2026 · Research and proposed integration only

The most useful discoveries make GoGo's places, people and Arabic learning work together. Keep the approved native pixel look and the existing engine. Build around authored places, physical object relationships, purposeful jobs and evidence of learning. No demonstrated blocking limitation justifies changing engines.

The shortlist contains **24 candidates: 13 new resources in the accessible records, three new capabilities from known sources, and eight known resources worth using better**. This is below the requested 25 to 40 because additional leads were duplicates, weak fits or insufficiently checked. The ten below deserve the closest attention. Full evidence, permissions, costs, human work and trial details for every entry are in [resources.json](resources.json); the readable filterable version is [the local guide](index.html).

“New” is limited to a text and URL comparison against 1,279 accessible records, including the research vault, saved Word documents, newer repository studies, world-design research, project documents and memories. The [inventory](prior-inventory.json) preserves file checksums; [novelty checks](novelty-checks.json) preserve matching records. This does not establish what may exist in inaccessible conversations.

## The ten strongest investigations

### 1. Ludomotion: make every destination a place

**New resource.** Joris Dormans describes places through destinations, approaches, surrounding space and secondary entrances. Both the abstract diagram and the annotated implemented level were inspected. The useful lesson is the relationship between the journey and its destination, not the game's rendering style or combat. [The Place](https://www.ludomotion.com/blogs/the-place/), [Level Generation](https://www.ludomotion.com/blogs/level-generation/).

**What changes in GoGo:** a grove has a waterworks that explains its channels; a port has a loading yard that explains its paths; a school has a clear arrival and a quieter reading corner. An early obstacle can become the shorter return route after helping someone. This supplies a reason to revisit a district beyond collecting another object.

Start with an authored destination/approach/return sketch before placing terrain in Tiled. Keep existing world and exit identities. The first comparison uses the same owned art in two grove layouts. Medium effort, mostly composition and connection work. A successful path check proves access; only looking at the scene establishes whether the destination feels inviting. The articles are references, not an asset or code licence.

### 2. Cooperative pathfinding: give busy places room to breathe

**New resource.** David Silver's paper explains reservation of future positions, a wait action and bounded cooperative search. Its limitations matter: prioritized paths are order-sensitive and can fail even when a solution exists. [AAAI record and paper](https://ojs.aaai.org/index.php/AIIDE/article/view/18726).

**What changes in GoGo:** two workers can approach a stall without merging into each other; a customer occupies a service position; somebody waits or yields at a doorway. Existing courtyard code already has grid paths and some reserved-square handling. The gap is coordinated movement and sensible recovery, not absence of pathfinding.

Start with the paper's reservation table and one narrow souk entrance. Add time reservations only where congestion requires them, including opposite-direction edge swaps. Give the scene a passing bay and explicit work slots. Large effort because job ownership, blocked routes and offscreen journeys must agree. Do not promise universal deadlock freedom. Measure the outcome and inspect whether the waiting looks natural. No external implementation was imported or run.

### 3. Crystallize: language jobs that grow with the player

**New resource.** The CHI 2016 paper describes situated jobs combined with spaced repetition, including requests that lead to a world action and repeated, growing tasks. Its evidence is Japanese learning in short-term play; it does not establish long-term Arabic outcomes. [Author-hosted paper](https://www.cs.cornell.edu/~eland/papers/chi2016.pdf).

**What changes in GoGo:** water learned at home becomes useful in the grove and later understood at a market stall. The action has a consequence, while the word returns under a different cue. A learner who cannot read starts with sound, a demonstration and a clear object choice.

This exposed an important local gap. Some current selectors treat card existence as learning; the local FSRS helper also returns retrievability 1.0 for a new card. Neither should qualify a player for a trial. Keep separate evidence for encounter, actual playback, assisted use and unaided recall, including the modality. The first trial deliberately creates a card without a correct answer and confirms that it cannot unlock the district check. Large effort across activity, curriculum and save boundaries. Do not import the paper's punitive confidence mechanic.

### 4. Wildermyth: stories that choose the right people and remember outcomes

**New resource.** The developer guides distinguish the people and facts required for an event from the changes it leaves behind. Required roles, matching order, distinct actors and editor test variations are concrete authoring mechanisms. [Writer's Guide](https://wildermyth.com/wiki/Writer%27s_Guide), [Story Inputs and Outputs](https://wildermyth.com/wiki/Story_Inputs_and_Outputs), [Comic Editor Reference](https://wildermyth.com/wiki/Comic_Editor_Reference).

**What changes in GoGo:** a courier acknowledges a kept promise, a school receives the delivered materials, and a return visit shows their use. An absent optional character does not strand the main adventure. A short authored story can respond to the player's history without branching into an unmanageable script.

Start with one three-part promise: offered, fulfilled, remembered. Select an eligible event from Redux facts, then play it through the installed Ink system. Commands apply rewards once. Medium effort, with writing and consequence design remaining human work. Borrow the mechanism only. No proprietary editor, artwork, romance, deity content or other game material belongs in GoGo.

### 5. TilePipe2: author missing terrain combinations deliberately

**New resource.** The repository's actual `13_part_no_symmetry.json` ruleset supplies a concrete editable example. It combines authored parts using explicit masks and indexes. PNG output is documented; Tiled export is listed as future work, so it is not an integration claim. [Repository and rules](https://github.com/aleksandrbazhin/TilePipe), [starting JSON](https://github.com/aleksandrbazhin/TilePipe/blob/master/examples/rulesets/13_part_no_symmetry.json).

**What changes in GoGo:** an irrigation bend, cave edge or garden path can have consistent inside corners instead of improvised seams. The no-symmetry example is useful where rotating a tile would rotate its painted light.

First establish that the existing tileset and Tiled terrain tools lack a needed combination. If so, prepare original edge parts, export a PNG and register it in Tiled. Medium effort, no engine dependency. The MIT code notice was inspected; it does not clear every example image or third-party input. The visible trial is one L-shaped bank beside current Kenmi ground. An atlas that joins correctly can still look repetitive or too busy.

### 6. Pixel Composer: keep effects editable after export

**New resource.** The public source contains export-node code and editable welcome projects, including `200 Smokesim.pxc`. The exporter was read; the binary project was fetched but its graph was not opened. A published editor screenshot was inspected. The CLI documentation explicitly covers pre-1.18 behaviour, so present automation remains untested. [Creator page](https://makham.itch.io/pixel-composer), [export source](https://github.com/Ttanasart-pt/Pixel-Composer/blob/main/scripts/node_export/node_export.gml), [CLI documentation](https://docs.pixel-composer.com/misc/command_line.html).

**What changes in GoGo:** a small smoke or water loop can retain an editable recipe instead of becoming a one-off image. Exported frames use the existing renderer. Start from one restrained smoke effect, not the publisher's spectacular explosions.

Medium effort, optional after existing animation is tried. The seller displayed US$15; older documentation's US$10 is stale. Source is MIT, while sample artwork can carry other rights. A source build adds GameMaker tooling, so “open source” does not mean effortless local use. Buy nothing for the first comparison. Test whether the visual improvement warrants the authoring cost.

### 7. Cyangmou: settle projection and proportions before placement

**New resource.** Thomas Feichtmeir's guide distinguishes different projections commonly grouped under “isometric.” The creator's graphical-projection chart was opened, alongside the cover and description. The full 40-chart archive was not inspected. [Creator's guide](https://cyangmou.itch.io/isometric-games-dont-exist).

**What changes in GoGo:** roofs, tabletops, doors and people agree about the viewing angle. A beautiful downloaded object can be rejected before it produces an impossible surface or mismatched scale in six different scenes.

Start with a native-scale comparison of one person, doorway, worktable and roof from the approved direction. Record their visible planes and relationship, not a universal real-world measurement. Small effort, high value before more content. The free/name-your-price teaching resource needs no runtime integration. Its redistribution conditions refer to an unread bundled readme, so link to it rather than ship charts. The same creator's separate Vienna 1480 room offers another useful lesson in purposeful object descriptions, catalogued separately.

### 8. Pixel-art normal-map research: know when extra lighting hurts

**New resource.** Moreira, Coutinho and Chaimowicz compare several ways to derive surface directions for lighting. The paper and page-three illustrations were inspected. Baked shading and colour details can be misread as geometry, so a quick conversion is not a reliable shortcut to richer materials. [Paper](https://arxiv.org/abs/2212.09692).

**What changes in GoGo:** this discovery limits the build as much as it expands it. Correct placement, coherent painted light and restrained atmosphere should come first. If a lantern scene still needs more depth, compare one manually controlled lighting treatment against the existing approach.

Large effort if adopted, because extra texture data, art maintenance and device rendering all become dependencies. No lighting integration or benchmark was performed here. The first test uses identical room art and camera, with a single lantern. Reject swelling surfaces, grain and contradictory shadows. This is a late optional experiment, not a reason to revive Blender or relight the whole library automatically.

### 9. Aseprite slices: name the points where objects belong

**New capability from a known source.** Slices export named regions and pivots alongside sprite metadata. Installed Phaser 3.90 reads Aseprite animation tags and timing, but the inspected importer does not turn slice metadata into gameplay attachments. [Slice documentation](https://www.aseprite.org/docs/slices/), [CLI documentation](https://www.aseprite.org/docs/cli/).

**What changes in GoGo:** a bowl's resting point, a table's usable top, a person's feet and their hand grip can share explicit native-pixel definitions. This directly addresses the rejected carried bread, unsupported lanterns and inconsistent floor contact.

Medium effort. Author a tiny sidecar adapter for support, grip, collision footprint and drawing order. Preserve coordinate transforms when frames are trimmed or flipped. Numeric frame names must match the installed importer. Start with one carry-turn-place action and one table reused in home, school and market. Simple JSON can prove the idea without purchasing Aseprite. The FAQ displayed US$19.99 and permits commercial original artwork; that does not clear purchased pack uploads or redistribution of the editor.

### 10. Tiled templates: repair a placement rule once

**New capability from a known source.** Automapping was already known. The useful addition is object-template inheritance combined with typed classes and object references. Tiled 1.12.0 is installed; its pinned template documentation was read alongside official property and automapping guidance. [Templates](https://docs.mapeditor.org/en/stable/manual/using-templates/), [custom properties](https://doc.mapeditor.org/en/latest/manual/custom-properties/).

**What changes in GoGo:** tables share their surface and access definitions; a bowl points to its actual support; a lantern points to a bracket. The authoring process can flag a broken relationship before screenshots reveal it.

Medium effort. The current loader needs resolved plain JSON, so detach/flatten templates during export where necessary. A validator, which must be built, checks support, footprints and reachable interaction positions. Tiled itself does not certify those meanings or artistic quality. Move one table definition and compare its instances in three places. This uses installed tooling and existing maps rather than adding another editor. Input art retains its own licence.

## Coverage across the requested areas

| Area | Useful combination | Current evidence and next decision |
|---|---|---|
| Beautiful places | Ludomotion, Cyangmou, existing reference library, Vienna 1480 | Destination, approach, density and purposeful objects. Architectural-history source Archnet could not be fully opened; do not claim historical authenticity from an inaccessible plan. |
| Objects that belong | Aseprite anchors, Tiled classes, shared placement validation | Fix native scale, support, collision and depth together. Artwork may still need redrawing. |
| Animation and atmosphere | Saint11, current animations/animals, optional Pixel Composer, Howler | Actual tutorial frames inspected. Carrying must retain grip and silhouette. Water, cloth and work sounds provide life without music. |
| Engine and world systems | Existing Phaser, Silver, Gaffer | Current engine has culling and context handlers. Main risks are state/asset ownership, crowded movement and transition ordering. No measured need to migrate. |
| Better building tools | Installed Tiled, explicit sidecars, optional Aseprite/TilePipe | Plain files and export validation are operable by a coding agent. Pixel Composer CLI requires a real version check before automation. |
| Living world | Existing courtyard simulation, cooperative routes, story consequences | Jobs should consume and produce visible things. Schedules currently establish availability, not complete commuting. Farms, markets, fishing and travel must share state. |
| Complete adventure | Existing world/district/master structure, Wildermyth, Emily Short, Ink | One clear story spine plus meaningful optional return visits. Keep eligibility and dialogue priority separate; one runtime executes both. |
| Arabic experience | Crystallize, existing FSRS, W3C ALReq, AKT paper | Teach before testing; separate modalities and assistance. Layout guidance is not pedagogy. Stroke feedback is a later research prototype, not a ready Arabic tutor. |
| Dependable whole | Existing saves, Phaser ownership, MDN storage, accessibility guidance | Offline packs and progress saves have different lifecycles. Voice, timers and fast repeated input cannot be compulsory gates. Real phone performance remains unmeasured. |
| Unexpected discoveries | Projection taxonomy, historical room interpretation, cooperative planning, normal-map comparison | Transfer mechanisms without importing incompatible art, cultural claims or an unnecessary tool stack. |

## What the existing code changes about the recommendation

The campaign and courtyard currently save separately. Integration needs an explicit migration and one owner of jobs and progress. Copying scene state into another store would create two versions of the same world. Ink already bridges to Redux, so another narrative engine adds no demonstrated value.

Writing already exists: `WritingCanvas` scores grid overlap, and `CalligraphyTracing` compares drawn pixels with a target. A separate self-assessment activity does not mean the whole game lacks drawing. Neither inspected score establishes stroke order. Current pronunciation uses speech recognition and a text-similarity heuristic, including tashkeel removal. It cannot establish correct vowel length or phonetic pronunciation. No sufficiently verified new Classical Arabic pronunciation assessor reached the shortlist.

The standalone courtyard adds word IDs to `heard` without connected voice playback. The campaign's card-existence checks and new-card retrievability need careful interpretation. Existing progress should be preserved during migration, but missing evidence must not be fabricated as mastery. The plan provides supported practice without taking already earned manuscript pages away.

Boot currently loads all eight core map JSON files and iterates the full Kenmi catalogue. Travel emits the zone change before destination assets finish and can continue after a load error. These are source-grounded expansion risks, not measured failures from this session. The precache script's broad inclusion policy would also need reconsidering as the content grows.

## Adoption and remaining evidence

Use the new design methods, installed Tiled, current Phaser/Ink/FSRS/Howler and existing cleared art first. Aseprite is a useful authoring option once ownership is established; TilePipe and Pixel Composer should earn their place through small visible comparisons. Keep normal-map work and stroke analysis later. PixelLab's exact skeleton guide was already in prior research, so it is **known**, not a new discovery. Retro Diffusion's specific API fields are new capabilities; both AI services remain conditional because output rights, current cost and reliable frame quality are unverified.

No newly discovered art pack is cleared for shipping. Code licences, editor licences, owned inputs and reference screenshots are separate questions. External pictures are linked, not copied into this report folder. No research source grants implicit model-training permission for publisher art or purchased packs.

The next authorised build would begin with six visible comparisons using owned assets, followed by motion, a connected Oasis route, and expansion through all eight worlds. That ordered route and its acceptance evidence are in [integration-plan.md](integration-plan.md). This investigation did not run the game, new tools or full game tests; it inspected sources and visual examples. The research guide is a local document, not evidence that the proposed game changes already exist.
