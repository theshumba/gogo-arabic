# Read in steps

At the reading room, choose The borrowed ladder and open the first note from Omar. Choose **Read in steps**. The guide follows the note without turning a page. Pick **Letters**, **Short lines** or **From memory**. The starting choice comes from the reading part of My Arabic. You can change it inside the guide without changing your profile.

- In Letters, touch a word. The strip below shows the letters and their marks. Pick a letter to see it lit inside the joined word. The names describe the written marks. How the whole word sounds can depend on its neighbours.
- In Short lines, choose a word for a possible meaning. **Whole meaning** shows the translation of the full passage when the writer supplied one. The pieces are short reading windows of up to six words. They do not mark grammatical boundaries.
- In From memory, cover the words and put them back in order. A single word becomes a letter exercise. The letters stay with their marks. Use **Look back** as often as you like. If all the pieces look alike, study the letters instead.

Use the arrows to move, Enter to choose and Escape to return. No network connection is needed. A recording is offered only for an exact match from the existing register with sound enabled. A reading example, a possible word meaning and a whole-passage translation serve different purposes. Some words have no entry.

## Positions in the game

| Writing list | Where to open the guide |
| --- | --- |
| Stories | District captions, handwriting requests, Mum’s evenings and witness accounts, Three roads, pages of the manuscript |
| Cases | The most recently opened note |
| Evenings | The current page, including serials and their long openings |
| Letters | A letter or an enclosure |
| Books and reading circles | An individual reading page |
| Work | The client’s first request |
| Conversations | A speaker’s note, evidence or a question |
| Writing | The source text in the margin or under Read the source again |
| Inquiries | Examples on the pattern desk and opened evidence in hearings or investigations |

The guide receives the visible passage, never the choices behind it. On a listening turn the note stays hidden until the learner has asked to read. Where a task records independent reading, opening help can mark the visit as assisted. Rebuilding a line in the guide awards no score, time or claim of independent knowledge. Closing the guide discards those choices. The game keeps its normal story record.

## Coverage

`node scripts/revamp/study/margins.mjs .` runs the selected reading inventory through the letter and reconstruction rules. It checks the order of the text, the name of each letter and the exact pieces in every tray. The table counts occurrences including repetitions. It measures the text the tool can take apart, without claiming that every speaker has an English gloss or that a teacher has approved a reading level.

`node scripts/revamp/study/lamp.mjs` opens the ladder in a quiet, disposable Firefox profile. It uses the same note with a keyboard and a 320-pixel touch screen. The rest of the case stays open after the guide closes.
