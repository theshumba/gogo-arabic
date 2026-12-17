# Letters by hand

Find the slate board in the Library script class or choose **Letters by hand** in the menu. All 36 sheets are optional. Open one by number, visit the four sides of the rug in any order, then look for the finished sheet in the wall pigeonholes. On a narrow screen, **Room** unfolds the classroom.

Tasnim has two racks of six words. Pick all the words with the target letter, mark or gap and check where it falls. Hamid offers two models. Copy with the model visible, cover it or use a fingertip and compare the result on practice paper. Type or tap the Arabic letters to confirm the spelling. On sheets 29 to 32, enter the vowel signs too. The game checks the entered word and makes no judgement about penmanship.

Wafa offers one existing Arabic recording. A longer recording plays whole and the task names the word to pick out. The captions and quiet route support reading from memory. Najwa asks a question. You can cover the line and rebuild her exact wording before deciding which of three labels to write. Each mistaken label has its own consequence and can be corrected. Rafiq wants both little knots found. The cartographer wants a reason for every gap in the valley.

## Scope

The Library rows HAN-01 through HAN-36 in the private List 1 table correspond in order to `ids` in `src/revamp/hands/archive.js`. Each sheet has twelve search slots, two copies, a dictated or read word, and one word to deliver. In total there are 432 search slots across 188 different written words and 144 written answers. Three copies deliberately contrast a form without the target mark. There are 36 different existing V4 takes including seven sentence cues. No new speech was generated. The additional questions and replies are draft Arabic pending language review. No study time or independent mastery is awarded here.

The optional key `gogo-revamp:hands-v1` stores the sheet, desk and an integer for each attempted sheet. Bits 0 to 5 represent the two racks, two copies, dictation and delivery. Bit 6 records completing the dictation from the recording without seeing the caption or model. Entered words and pen strokes are private to the open task. Leaving the task clears them. Existing saves need no change.

## Local evidence

- `scripts/revamp/hands/audit.mjs` takes the path to the private story list. It checks bindings and runs the mechanical Arabic checks.
- `scripts/revamp/hands/stills.mjs` builds the native classroom comparison and object ledgers in a local directory given by `GOGO_ESTATE_PROOF`.
- `scripts/revamp/hands/play.mjs` opens a disposable muted Firefox against a local Vite server. It exercises touch keys, typed Arabic, practice paper, gamepad, reload, alternate deliveries and the stored stamps. Use `GOGO_HAND_IDS` for a comma-separated selection. No real profile or owner save is used.
