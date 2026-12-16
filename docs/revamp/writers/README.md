# Writing room

After the first errand, open Writing room from the game menu. The first guest arrives late for supper. Help him find his seat, then turn the same meal into eight different pages. At the end you can read the beginning last or put it first.

The room starts with the desk on the left, where you can revisit a reader’s words. Choose the writing table in the middle to return to work. The press on the right opens your shelf and the steps lead to other commissions. These controls also have text equivalents. The walk never holds up the next line. On the keyboard, use arrows and Enter. On a controller, use the pad and the primary button. Escape or the secondary button goes back.

## Five ways to write

- **A personal book** has eight kinds of page, including directions, a correction, a promise and two columns for two different accounts. The first book can be started at home. Further books need access to the Library binders.
- **Visitors** arrive from places you have reached. Each comes with one unfamiliar problem. You can ask for a reading and a translation. Each note is given once. Afterwards you can read the answer on your shelf. These are guided exchanges, with no grading of speech or inference of skill.
- **The harbour paper** opens at the Coast. Compare reports, write for Luay’s readers and answer a letter a week later in story time. You can turn straight to that week.
- **Long projects** follow a commission from first reader to handover. The village guide has twenty decisions, including cutting a third from a piece of copy, checking changed facts, rewriting an opening and assembling a shorter reading copy. Keep the editorial record on the shelf.
- **Plays** use the quiet prompter route. Prepare two actors’ cues over twenty scenes and direct their performance from your own script. Take the second part if you like. Ask the prompter if you need the line again. The first farce centres on two goats at a village feast. The animals stay offstage.

Mark a detail in the source, try the editor’s task when one appears, and choose an opening and an ending. Both choices affect the response. Reconstruct at least one line from word tiles or type it in Arabic. Punctuation and vowel marks may be left out. Any marks supplied must agree. The model check can compare the selected words in order. It cannot judge free composition. Revisions leave the existing page in place until the replacement is ready.

## Personal writing

Add any private paragraph between the two lines. Choose Download this work to keep a local plain text copy before leaving. The download contains your guided Arabic, any personal additions and page headings. A working draft may replace its old page in this copy. A finished village guide also offers a clean reading copy without editorial notes. Closing the room discards private paragraphs, and a reload clears them too. You can return to your paragraphs while the room stays open. The guided lines remain in the game.

The existing game archive contains only the small `gogo-revamp:writers-v1` record. Each stored page is a pair of indices into static draft lines. An open draft stores the page number, margin progress, whether a recall happened, the chosen indices, the active line, tile indices and which lines have been practised. Typed practice and personal prose stay out of the file. The independent validator in `archive.js` restricts IDs, properties and lengths. If a newer or invalid file is present it is left alone. The room offers a local text copy if storage is unavailable.

## Review

These are individual adaptations of subjects in the private RETURN List 8, with new Arabic lines, Latin readings and explanations. They remain drafts for language review. The word cards use the existing dictionary and offer a matching V4 clip only where available and sound is enabled. Longer lines are silent. A scene is an exchange and a page is a guided short composition with space for more. Neither represents the proposed study durations. The writing room gives no campaign or test credit and adds no time to the measured language total.

Run `node scripts/revamp/writers/audit.mjs /path/to/11-List-8-writing.tsv` locally. It checks source IDs, pages, words and mechanical Arabic marks. There are 192 proposed subjects and 28 structural prompts in that source, with 792 proposed steps. The audit prints actual current coverage separately. The source itself is never read at runtime or published.

Focused tests use `node node_modules/vitest/vitest.mjs run src/revamp/writers --maxWorkers=1`. The study script in `scripts/revamp/writers/study.mjs` needs a separate temporary `GOGO_ESTATE_PROOF` folder. It compares the existing scribe workshop with the new visiting room and writes its placement record. The muted Firefox exercise `scripts/revamp/writers/play.mjs` needs the local play build at `GOGO_BASE_URL` and a temporary output folder in `GOGO_WRITER_PLAY`. Its disposable profile starts after the first errand. The Coast visit uses the existing trial fixture through Mountain. The writing record starts empty.
