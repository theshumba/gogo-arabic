# Existing-sheet layouts used by the catalogue

The older `src/data/kenmiCatalog.js` assigns 16px cells heuristically. It is not used as proof of individual-object or animation boundaries here.

These Kenmi PNGs were opened and inspected at enlarged pixel scale on 1 October 2026:

- Chicken `chicken-02.png`, 256x512: 32x32 cells, each row one sequence. Other numbered chickens share that layout.
- Cow `cow-07.png`, 256x480: 32x32 cells, each row one sequence. Numbered cow variants share that layout.
- Horse `horse-01.png`, 256x480: 32x32 cells, each row one sequence.
- Mouse `mouse-03.png`, 320x128: 32x32 cells, each row one sequence.
- Desert camel `camel-1.png`, 480x288: 48x32 cells, each row one sequence.
- Base food icons, 128x192: 16x16 static cells. Base icon sheets use the same native atlas grid; empty cells are omitted. Crops are identified by row and column, not invented item names.

Each row preview keeps the full native frame canvas and skips transparent trailing cells. Row numbers are used where action names have not been confirmed from author metadata. These clips are previews of existing art, including faces that would require editing before production. Rows may include directional and action variants; no distinct-design count is claimed for them.

Aseprite JSON imports use the authored frame rectangles, durations and frame tags. Rotated or trimmed atlases are left whole rather than reconstructed incorrectly. The ten approved original samples use their authored JSON. The existing Kenmi fountain and chimney-smoke strips retain the dimensions already reviewed in the approved fuller-world viewer.

Everything else stays as an individual source file or a whole sheet with unknown boundaries. The inventory report separately counts unknown sheets. A full file inventory does not imply every undocumented atlas has been hand-segmented.
