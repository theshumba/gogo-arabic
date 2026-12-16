# Expeditions

Finish the first errand. Open Pause, Expeditions. The chart, full field walk, regional port, neighbourhood and interiors keep their existing progress. Choose **Quarter** to visit the local keeper. The Logbook wall album tracks replies and unfinished care routes.

## Offline tables

In **Expeditions → Logbook**, select Worlds CSV, Biomes CSV or Travel CSV. Each is a UTF-8 file with a header. The browser builds these from the game files already in memory. There is no export server. In a spreadsheet keep the **Site ID** column as text, or join on **Site key** to preserve values like 1.10.

From the repository root, after the project's dependencies are installed, run

```sh
node scripts/revamp/expedition/export.mjs --out /tmp/gogo-atlas
```

This writes the same three files as the game. The default directory is also /tmp/gogo-atlas. The script writes outside the repository and replaces those three export files in the selected directory. It never reads a player's save. Keep regenerated tables out of version control.

| File            |  Rows | What each row represents                                                                                                                                                                                        |
| --------------- | ----: | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| GoGo-worlds.csv |   300 | One world with supercluster, size, gravity, local day, climate, hazard, population, sponsor, signatures, seed, keeper and Arabic wall label, all nine addresses, possible services and site keys                |
| GoGo-biomes.csv | 1,280 | One site with family, terrain, flora, fauna, weather pool, temperature and humidity, hazard, resources, sound and colour notes, mechanics, season, care supply, route, survey orders and first day's conditions |
| GoGo-routes.csv |     9 | The eight specialist services and the caravan fallback, including base fares, duration, arrival provisions, cooldowns, eligibility and the steering exercise                                                    |

A sound palette describes the intended ambience. The export makes no claim that each suggested sound has a recording. Music is off throughout these places. Animal labels refer to real animals or groups. Station observations can come from sheltered enclosures. The climate and population numbers are fictional game settings.

## What varies

Twelve superclusters contain 25 worlds each. A world owns two to seven field sites. Each of the 64 terrain families has 20 variants distributed across its region. World IDs are zero-based. Their site suffixes are family variant numbers and can skip numbers locally.

The regional names, climate envelopes, flora, fauna, resources and hazards are in `src/revamp/expedition/regions.js`. In `routes.js`, a world seed is `mix(27011 + worldId)`. A site seed is `mix(worldSeed + variant)`. The variant selects one of five survey advantages and one of four peak seasons. Four seasons of six expedition days form a year. The same site and turn produce the same weather. The local day length in hours is descriptive.

The quarter on each world is a shared settlement for its field sites. `quarters/memories.js` holds 300 individually written memories and their replies. Each of the 25 wall pictures has a treatment in every region. Some benches allow any tile exchange. Others require a shared row or column, or two tiles sharing an edge. The guide works from the current arrangement. Names and faceless cast rows are assigned from a roster. The twelve regional buildings, five frontage styles, four workshops, back-street stalls and nature details are reusable drawings. The seed places each world's buildings, roads, plantings and shortcuts.

Each quarter uses a 60 by 40 grid. Twelve plans supply the bend positions and hall offsets. Its outside circuit connects four shops and four visitor stalls even in poor conditions. A crossing opens in clear weather. Another opens at four out of five habitat points. A player who restores the wall may permanently open one of these routes. A shelter earns a fare and a garden raises habitat by up to two points. Return after a day has passed to visit a witness, recover the keeper's reply and get a sample and a fare.

Each terrain family has one written care project and outcome. Each biome has its own service ticket. At the dispatch stall read the supply label, collect two or three stamps in order along the original route and follow the receiving clerk's current weather instruction. The courier route remains usable if conditions change mid-journey. Successful delivery advances one day, restores up to two habitat points, refills provisions, earns one fare and adds a seal to the hall. Meet all four neighbours for one additional sample per world.

## Travel

The caravan is free, takes two days and arrives with four provisions. All other modes take one day and arrive fully provisioned. Fares are reduced by applicable career benefits. A ground mount serves woodland, desert and prairie. Sea vessels serve wet forest and marine regions. Rail serves underground, city and industrial worlds. A glider requires gravity below 1 g. The airship checks for clear destination weather at departure. The orbital elevator serves industrial and orbital worlds. A jump gate requires an exact prior site visit and two days since the last gate arrival. A ship built with six samples can travel anywhere at no fare.

Direct travel is always available for eligible routes. **Pilot this route** adds a turn-based steering board with four gold signals. Read the dispatch label and steer over eight steps. The command buttons preview their effect including current, lift, inertia or switches. An undo and a safe route guide are available. Steering progress lasts until another boarding, travel or day change. Travel cost is charged only at arrival. Each first piloted arrival by a given mode on a world earns one sample. Direct trips give no pilot stamps.

## Saves and checks

Legacy saves retain the key `gogo-revamp:expeditions-v1`. Optional `quarters` records hold coordinates, puzzle order, service and meeting masks, route stamps and the local choice. `pilot` stores the current departure and `passages` holds world-level travel badges. Unknown saved coordinates fall back to the hall when a road is no longer open. No export contains names or activity from the player's own record.

```sh
nice -n 15 node_modules/.bin/vitest run src/revamp/expedition --maxWorkers=1
```

For the isolated desktop and phone journey use the local muted Firefox wrapper via `scripts/revamp/expedition/quarter-play.mjs` with `GOGO_BASE_URL` set to a local Vite play server. `scripts/revamp/expedition/quarters.mjs` produces native art studies, enlargements and placements under /tmp/gogo-quarters. Use a single disposable browser slot for either script.
