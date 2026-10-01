# Find new resources that can improve Gogo Arabic's visual quality

Act as a research specialist in top-down pixel-art games, environment art, animation and technical art. Search the web for practical resources that could materially improve the visual work produced by Codex on my game. I want new discoveries: tools, source code, learning material, production breakdowns, editable examples and usable art resources. Do not return another general game-development toolkit.

## Context

I am a solo founder, not an engineer. My game, Gogo Arabic, is an Arabic-learning RPG built with React 19, Phaser 3.90 and mostly JavaScript/JSX. Codex implements it. I want the coherence, atmosphere, depth and attention to detail of Romestead, Eastward and Core Keeper, with the readability and exploration feel of the Nintendo DS Pokemon games. These are quality references, not instructions to copy their art or assume they use the same technology.

We already have a substantial codebase, bought Kenmi Cute Fantasy packs, VectoRaith assets, maps, characters, a large asset library, screenshots and a visual review tool. We have enough individual objects to build scenes. Some original animation samples were approved, but a subsequent mass-produced animal batch was rejected because it did not approach the Kenmi standard.

A playable bakery courtyard was also rejected: oversized carried bread, food that did not sit convincingly on tables, unsupported lanterns, arbitrarily placed jars, poor rock placement and collision that disagreed with visible objects. Some construction faults have since been corrected, but the overall artistic target remains unmet. Passing tests and completing a gameplay loop did not establish visual quality.

Keep the approved pixel-art direction. Do not recommend an engine migration, a Blender-rendered village, a new 3D look or another bulk batch of weak generated assets. Characters and animals must be faceless. No music, deity characters or romance. Arabic text must remain readable and correctly shaped. Preserve consistent pixel scale and perspective within each scene; larger objects need intentional native dimensions, not arbitrary image resizing.

## Research question

What NEW, verifiable resources can help Codex make these worlds look and move convincingly, and precisely how would we use each resource?

Look beyond repositories. Search specialist artists' teaching, studio breakdowns, practical courses, books with accessible sample material, developer talks, playable demonstrations, annotated scenes, editable source projects, tools and relevant research. Paid resources are welcome when their advantage is clear. Do not assume a newly discovered tool is valuable merely because it uses AI.

Cover the most useful findings across these needs:

1. Environment composition: readable routes, landmarks, building proportions, foreground/background separation, intentional empty space, believable clutter and cohesive districts.
2. Pixel-art construction: silhouettes, material readability, palettes, clusters, consistent perspective, coherent tiles and transitions, and turning a mixed asset collection into a unified scene.
3. Relationships between objects: floor contact, shadows, table surfaces, wall attachments, character hand positions, canopy overlap, drawing order and collision matching the visible solid base.
4. Animation and game feel: multi-direction walking and carrying, convincing work actions, secondary movement, water, smoke, foliage and ambient life. Seek editable examples and explained timing, not only impressive reels.
5. Atmosphere in a Phaser-compatible 2D world: lighting, shadows, restrained effects, depth and camera behaviour while preserving crisp pixels.
6. Tools Codex can operate: documented CLIs, APIs, scripts, editor extensions, exporters, authoring constraints and reusable scene definitions. Specify whether a tool requires human drawing or GUI operation.
7. AI-assisted art where demonstrated: stable style, direction and frame consistency, usable transparency, sprite-sheet structure and native-size cleanup. Separate production-ready sprites from concept images and promotional demos. Show evidence and remaining manual work.
8. Teaching Codex better judgement: explicit visual rules, annotated corrections, reference measurements and practical critiques that can be translated into scene-building decisions. Explain where human artistic judgement remains necessary.

A resource need not cover every category. Prioritise a few strong, demonstrated solutions over a long list of weak possibilities. Do not conclude that tools cannot help without investigating the strongest candidates.

## Strict novelty filter

The exclusion appendix contains 331 repository identifiers recovered from our saved project research, memory, research catalogues, earlier Word documents and the latest toolkit. It is an inventory of prior exposure, not a claim that each repository is current, valid, thoroughly studied or already used. It cannot represent inaccessible past conversations.

Do not recommend any listed repository. Treat casing differences, renamed repositories, mirrors, repackaged tutorials and forks offering essentially the same material as duplicates. Do not recommend a familiar repository because you found a new article that simply links to it. You may mention the existing engine or tools when explaining compatibility, but they must not count as discoveries.

Also already familiar: Phaser Editor and its MCP, Tiled and automapping, LDtk, Aseprite, Pixelorama, Krita, LibreSprite, Piskel, Kenney, Kenmi Cute Fantasy, VectoRaith, Pipoya, generic itch.io/OpenGameArt/Freesound directories, Rex plugins, Grid Engine, Ink, Yarn Spinner, CastleDB, Howler, Zod, XState, Dexie, Repomix, Context7, GitHub MCP, Playwright, Vitest, Supabase, Colyseus, Nakama, Tauri, Electron, Capacitor, ElevenLabs, Inworld, Higgsfield, Mana Seed/Seliel, Romestead's Beartwigs production interview, and the games named above. PokemonUnity and OpenArabic were also recorded by name without an unambiguous repository identifier.

A genuinely new specific plug-in, course, pack or technical breakdown for an existing tool can qualify if it supplies a materially different capability. Name that precise resource and explain the difference. Do not list the parent tool again. Do not reintroduce Mana Seed/Seliel assets, which our project records flag as unsuitable for its AI-assisted production.

## Evidence and output

Use current primary sources wherever possible. Open the actual resource page, repository, documentation or creator's demonstration. Search snippets and second-hand lists are discovery aids, not proof. Do not invent sources, prices, licences, maintenance status, compatibility or quality claims. Mark anything you cannot verify. State the research date.

Start with the five strongest discoveries, ordered by likely visual improvement for this project. Then provide a compact comparison of up to 15 strong candidates; fewer is fine if the evidence is weak. For each candidate include:

- Exact name and direct source link, plus an example image, video, playable demo or editable file where available. Say whether you actually inspected the visual example.
- The specific visual failure it addresses and why this is new relative to the exclusions.
- What Codex would receive or operate: source files, rules, a command, an API, an editable scene, a lesson or another concrete input.
- How it fits React/Phaser 3.90, or what would need translating from another engine.
- The human skill and manual cleanup still required. A GUI-only tool can be valuable, but explain who operates it.
- Verified cost and relevant usage terms, including separate code/asset licences and AI-use restrictions. Use “unverified” when necessary.
- A small, visible trial with a clear comparison: what we would build, what output we would inspect and what would establish improvement. Distinguish measurable correctness from aesthetic judgement.

For the top five, add one precise file, tutorial section, chapter, command or example to start with, if verified. Label your recommendations and proposed trials as your judgement, separate from the source's demonstrated capabilities.

Finish with a practical combination of the best resources for one convincing bakery courtyard: environment composition, correctly scaled props and supports, a character performing a complete task, coherent movement/collision and atmosphere. Explain how this combination would change Codex's actual work. Preserve the eventual full-game ambition; the courtyard is the first proof, not the whole product.

Do not fill the answer with backend, multiplayer, testing-framework, Arabic-dataset or generic productivity recommendations. Do not substitute a hiring brief for this research. Research only. Do not make purchases, create accounts or change the project.

## Repository exclusion appendix

Exclude every identifier below, including equivalent renamed or mirrored versions. Names are lowercased solely for deduplication. They are historical references, not newly verified recommendations.

- 16patsle/phaser3-lightning-plugin
- 4ian/gdevelop
- a16z-infra/ai-town
- aaron5670/simple-realtime-phaser-3-platformer
- abetusk/noixer
- acquati/touchscreen-joystick-for-phaser-3
- acreteam/ac-decomp
- ajv-validator/ajv
- akash-coded/mern
- akshitireddy/interactive-llm-powered-npcs
- alimokhammad/arabicttstrain
- alirezarezvani/claude-code-skill-factory
- alirezarezvani/claude-skills
- andrigamerita/acnlwa-decomp
- andygbannister/qurantools
- annoraaq/grid-engine
- anthropics/claude-code
- anuken/mindustry
- appsbu-de/phaser_plugin_pathfinding
- appy-one/acebase
- arbml/calliar
- arbml/masader
- aresmush/ares-weather-plugin
- arielchen07/city-builder-game
- arkyris/blazinwfc
- aseprite/aseprite
- atravita-mods/ginger-island-mainland-adjustments
- audacity/audacity
- austinshelby/simple-ts-fsrs
- awweather/inventory-tutorial
- basxto/lpc-spritesheet-collection
- binarylip/scheduleviewer
- birdman1104/phaser3-js-boilerplate
- bnjasim/quranic-corpus
- bpkennedy/simple-dialogue
- bradtraversy/ambient-sound-mixer
- browndragon/phaser3-autotile
- btd/rollup-plugin-visualizer
- bubkoo/html-to-image
- caerind/awesomecppgamedev
- camel-lab/camel_arabic_frequency_lists
- camel-lab/camel_morph
- camel-lab/camel_tools
- choudel/choudel_pixelart_public
- chromedevtools/devtools-frontend
- citybound/citybound
- clavixdev/clavix
- clduab11/thinkrank
- code-charity/wish-factory
- colinhacks/zod
- colyseus/colyseus
- cookandy/stardew-mods
- craigbeswetherick/typescript-phaser3-react-redux-boilerplate
- css-modules/css-modules
- cuyler36/acse
- cypress-visual-regression/cypress-visual-regression
- danielart/phaser-rpg-template
- deanljohnson/questify
- deepnight/ldtk
- deijin27/ranseilink
- devloos/monster-quest
- devshareacademy/monster-tamer
- dexie/dexie.js
- dhlab-basel/arabic-shaping
- dinasor/arabic_reshaper_lua
- djtanner/stardew-schedules
- ds-pokemon-hacking/ctrmap-ce
- ds-pokemon-hacking/ctrmapv
- ds-pokemon-hacking/pmc
- ds-pokemon-hacking/pokescript
- ds-pokemon-hacking/swan
- ds-pokemon-rom-editor/dspre
- ds-pokemon-rom-editor/scrcmd-database
- electron/electron
- elizawy/lpc
- erkoknoll/helbreath-base-game
- exqt/pixel-font-maker
- fahad0samara/node-advanced-real-time-game
- fimeg/networkchronicles
- flareteam/flare-engine
- flareteam/flare-game
- florianvazelle/phaser3-vjoy-plugin
- flyngmt/acgc-pc-port
- foliojs/pdfkit
- frostfalcon/frostsbw2editor
- frostfalcon/frostsgen5editor
- garystanton/phaser3-merged-input
- gecko0307/phaser-rpg
- ghostty-org/ghostty
- ghrabla/express-js-mongodb-mvc-rest-api
- github/github-mcp-server
- gitzain/quran101
- globalquran/assets
- goldbergyoni/nodebestpractices
- goldfire/howler.js
- google/fonts
- googlechrome/lighthouse-ci
- grovegs/behaviourtree
- grunt-lucas/porytiles
- h9-tect/arabic_nlp_preprocessing
- hajimehoshi/bitmapfont
- harbourmasters/shipwright
- harfbuzz/harfbuzz
- harfbuzz/harfbuzzjs
- hawkins/phaser-dialogue
- heroiclabs/nakama
- higgsfield-ai/skills
- hossambalaha/hmbd-v1
- htdt/godogen
- huderlem/porymap
- huderlem/poryscript
- huderlem/poryscript-pls
- i18next/i18next
- i18next/i18next-cli
- i18next/react-i18next
- ial32/pokemonndstools
- ikraamg/forestrpg
- imcynic/acgc-deluxe-pc-port
- informalpenguins/phaser-vjoy-plugin
- inkle/ink
- inkle/ink-library
- inkle/inkjs
- inkle/inky
- israksu/hijja2
- isrish/hijja
- jackachulian/gmtkgamejam2023
- jakearchibald/idb
- jamalamch/arabic-bitmap-font
- janl/mustache.js
- javierhimura/andt
- jeremyckahn/farmhand
- jgordon510/16px-rpg-engine
- jimimimi/economia
- jimp-dev/jimp
- jisphording/simplescifirpg
- jojoee/phaser-examples
- jsx-eslint/eslint-plugin-react
- kentonmurray/buckwalter
- klembot/twinejs
- konato-debug/pokemon-phaser
- koreezgames/phaser3-particle-editor
- kyegomez/ai-civilization
- levnikolaevich/claude-code-skills
- liberatedpixelcup/universal-lpc-spritesheet-character-generator
- libresprite/libresprite
- linuxscout/mishkal
- linuxscout/pyarabic
- linuxscout/qalsadi
- linuxscout/qutrub
- linuxscout/tashaphyne
- loppansson/kenney-pixel-platformer
- louy/javascript-arabic-reshaper
- makrohn/universal-lpc-spritesheet
- mapbox/mapbox-gl-rtl-text
- mapeditor/tiled
- markusmoenig/eldiron
- maruno17/pokemon-essentials
- mdarvishi5124/sorena
- mdarvishi5124/unixel
- mehdisadeghi/noqte
- mehreenmehreen/muharaf
- michaelsboost/arabengo
- minenice55/snowdon-engine
- mittagessen/kraken
- modelcontextprotocol/servers
- mohamaddarvishi/hayyan
- mohamaddarvishi/rooyin
- mohanchandrass/sentient_npc---lightweight-offline-voice-interactive-npc-dialogue-framework
- montrealcorpustools/montreal-forced-aligner
- mozilla/pontoon
- mubarakhalketbi/game-asset-mcp
- mubasharunity/onscreenpointer
- mugen87/yuka
- muges/ambientsounds
- mxgmn/wavefunctioncollapse
- myflashlab/rtl-bitmapfont
- nemesis567/node-phaser-rtms
- nicolo-ribaudo/harfbuzzjs
- nikkorn/mistreevous
- niklasvh/html2canvas
- nkholski/phaser-animated-tiles
- nnlp-il/arabic-resources
- nodemailer/nodemailer
- notofonts/arabic
- nouran-khallaf/arabic_cefr_classified-list
- odrick/free-tex-packer-core
- ohf-voice/piper1-gpl
- olawalejoseph/rpg-game
- ondras/rot.js
- open-spaced-repetition/awesome-fsrs
- open-spaced-repetition/free-spaced-repetition-scheduler
- open-spaced-repetition/fsrs-rs
- open-spaced-repetition/fsrs.js
- open-spaced-repetition/fsrs4anki
- open-spaced-repetition/r-fsrs
- open-spaced-repetition/ts-fsrs
- openai/whisper
- opencv/opencv
- opengameart/liberatedpixelcup
- opmonteam/opmon
- orama-interactive/pixelorama
- paddlepaddle/paddleocr
- phaserjs/custom-build
- phaserjs/editor-mcp-server
- phaserjs/examples
- phaserjs/phaser
- phaserjs/template-react
- phaserjs/template-svelte
- phaserjs/template-vite
- photonstorm/phaser
- photonstorm/phaser3-examples
- pierpo/phaser3-simple-rpg
- piskelapp/piskel
- platinummaster/swissarmyknife
- pokeapi/api-data
- pokeapi/pokeapi
- pokeapi/sprites
- pokemodding/pokeblack
- pokemon-essentials/pokemon-essentials
- pokemon-essentials/pokemongodotessentials
- posthog/posthog-js
- pret/ds_disassembly_tools
- pret/pmd-red
- pret/pmd-sky
- pret/pokecrystal
- pret/pokediamond
- pret/pokeemerald
- pret/pokefirered
- pret/pokegold
- pret/pokeheartgold
- pret/pokeplatinum
- pret/pokered
- pret/pokeruby
- pret/pokeyellow
- pret/pret.github.io
- prettymuchbryce/easystarjs
- projectfluent/fluent.js
- protectwise/troika
- punkpeye/awesome-mcp-servers
- pythonarcade/community-rpg
- qazasaz/quranwbw
- qcri/arabic-handwritten-characters-dataset
- qiao/pathfinding.js
- quillraven/quilly-crawler
- raiper34/awesome-phaser
- recharts/recharts
- relative-ci/bundle-stats
- remarkablegames/phaser-rpg
- resend/resend-node
- rexrainbow/phaser3-rex-notes
- rh-hideout/pokeemerald-expansion
- rickcarlino/femto-fsrs
- risan/quran-json
- rockykev/phaser3-rpg
- rt2zz/redux-persist
- saint11/saint11tutorials
- salah-sal/arabic-wordnet-v4
- saltygrandpa/salty_crafting
- samidyfr/game-decompilations
- samme/phaser-plugin-advanced-timing
- selmetwa/arabic-virtual-keyboard
- shawnhymel/phaser-plugin-virtual-gamepad
- sheerst/pokewilds
- shomykohai/advanced-quest-system-example
- simpleluke/japanese-learning-rpg
- skytemple/c-of-time
- skytemple/explorerscript
- skytemple/skytemple
- skytemple/skytemple-files
- skytemple/skytemple-ssb-debugger
- slattz/acnl_reditor
- slattz/acnl_research
- smenigat/thousand-most-common-words
- smogon/pokemon-showdown
- snakers4/silero-vad
- socketio/socket.io
- soimy/maxrects-packer
- solarus-games/solarus
- solidzoro/zpix-pixel-font
- sporadic-labs/phaser-lifecycle-plugin
- sporadic-labs/phaser-navmesh
- springload/react-accessible-accordion
- statelyai/xstate
- stephanvermeire/phaser-bitmapfont-generator
- straker/tiled-automap-example
- subzerox9/tiled-mcp-server
- t-affeldt/regional_weather
- tapio/7drl-2016
- tarteelai/quranic-universal-library
- tauri-apps/tauri
- teamaquashideout/team-aquas-asset-repo
- techbot/jigs-rpg-engine
- tesseract-ocr/tesseract
- theshumba/arabic-game-clean-room
- theshumba/gogo-arabic-visual-fix
- thyagoluciano/sm2
- tmedwards/tweego
- tresor11/phaser-rpg-game
- trifindo/pokemon-ds-map-studio
- tuxemon/tuxemon
- tylerlong/liberated-pixel-cup
- uimarshall/phaser3-tb-rpg-games
- universal-team/wildedit
- universaldependencies/ud_arabic-nyuad
- universaldependencies/ud_arabic-padt
- universaldependencies/ud_arabic-pud
- unknown-horizons/unknown-horizons
- upstash/context7
- vincentdouchin/dungeon-survivors
- visual-regression-tracker/visual-regression-tracker
- vitejs/vite
- vitest-dev/vitest
- w3c/alreq
- wesnoth/wesnoth
- wetheinternet/lpc-generator
- widelands/widelands
- xeuorux/pokemon-tectonic
- xxmichibxx/batch-cia-3ds-decryptor-redux
- y-lohse/inkjs
- yamadashy/repomix
- yantra-core/sutra
- yarnspinnertool/yarneditor
- yarnspinnertool/yarnspinner
- yarnspinnertool/ysdocs
- yt-dlp/yt-dlp
- zachtaylor/jpokemon
- zbyron/phaser-rpg-battlesystem
- zeldaret/mm
- zeldaret/oot
- zeldaret/ph
- zeldaret/tmc

Also exclude the already-recorded gist `benfrankel/5332a90d681506292e973eab4efa91e8` as a new discovery.

Before submitting your answer, remove duplicate or excluded recommendations. If a category has no credible new finding, say so. Return the research findings, not this exclusion list repeated back to me.
