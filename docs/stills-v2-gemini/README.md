# Gemini 3.8 Flash Oasis Stills

44 numbered design screens for Gogo Arabic: one symbolic overview, six full district maps, eighteen same-spot screen-size views, twelve outdoor moments, six connected interiors, and a 25-person cast sheet.

## Open the viewer

Open directly in any browser:

```sh
open /Users/theshumba/Documents/GitHub/gogo-arabic/docs/stills-v2-gemini/index.html
```

Use the dropdown or left/right arrow keys to move through the stills. Click **Phone**, **Laptop**, or **Monitor** to compare the exact same spot at different viewports. Press **F** to toggle Fit (contain) and Fill (cover), or **H** to hide the controls.

## Rebuild

From the repository root:

```sh
python3 docs/stills-v2-gemini/build.py
python3 docs/stills-v2-gemini/validate.py
```

## Screen standards and resolution

Every scene is composed at the native 16 px grid and scaled once with nearest-neighbour sampling:

- **Full district maps:** 72 × 48 squares at 1× (1152 × 768 px); Caravan Road is 80 × 52 squares (1280 × 832 px).
- **Phone (landscape):** 22 × 12 squares at 2× (704 × 384 px).
- **Laptop:** 30 × 19 squares at 3× (1440 × 912 px).
- **Monitor:** 40 × 22 squares at 4× (2560 × 1408 px).
- **Outdoor moments and interiors:** 30 × 19 squares at 3× (1440 × 912 px).
- **Overview:** 40 × 24 squares at 2× (1280 × 768 px).
- **Cast sheet:** 40 × 27 squares at 3× (1920 × 1296 px).

## Composition highlights

1. **Clear focal points:** Each district is built around an unmistakable landmark:
   - *Palm Village:* The shared well square and Fatima's bread stall.
   - *Palm Groves:* The central canal crossing, date sorting yard, and harvest wagon.
   - *The Spring:* The sandstone cliff, double waterfalls, and causeway leading into the hidden cave.
   - *The Souk:* The central marble fountain plaza with four distinct trade stalls and eastern caravanserai.
   - *Scholars' Quarter:* The architectural axis of the courtyard mosque, minaret, and palm madrasa.
   - *Caravan Road:* The desert highway framed by ancient obelisks, camel enclosure, and fortress ruins.

2. **Clean object placement:** No random jars or props on walkways. Storage vessels sit against walls, bread rests on tables or stalls, and tools are placed beside work stations.

3. **Faceless cast:** 25 individuals with front, side, and back profiles. Varied head coverings (hijab, khimar, shayla, kufi, ghutra, turban), traditional garments (thobe, abaya, dress, bisht, tunic), multiple skin tones, and age variation.

4. **Review tool integration:** `things.json` records 4,181 visible object bounds in map squares, native camera offsets, and zoom levels. The review tool picks up `png/` automatically.
