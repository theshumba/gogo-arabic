# The second ribbon

In The long shelf, choose a book and use **Read the longer chapter** on a page with an extended reading. An extra question at the end sends you back to the original reader. The original ending, the recommendation slip and a favourite stay with the same book. To revisit an earlier chapter, open **Ribbon** in the short edition. In a completed book choose **Read again**.

The longer reading has a separate position for each chapter. **Short edition** returns to the page where you left the shorter text. The two versions can share a paragraph without sharing a page number. Finishing the longer reading takes you to the original evidence question. Both readings are part of one sitting. There is no extra book or study time for choosing the longer view.

## How a passage fits

The file for each chapter contains only the additions. A tilde gives its subtitle. Lines beginning with @ add word help. A colon and a number insert new passages after that many original paragraphs. Zero comes before the original opening. An Arabic paragraph and its English caption share a line. The final ! row sets the extra question and points into the new passages only, starting at one. Each added paragraph is at most 50 words.

The original order remains intact. The new chapter has to meet the proposed word count for the grade before it opens. Its glossary keeps vowel marks for words that look alike. Story text only loads when selected. The second ribbon holds a chapter reference and a number. Journey copies made before this feature still open. No private writing travels with a ribbon.

Check the joined text with `node_modules/.bin/vitest run --maxWorkers=1 src/revamp/bookshelf/long.test.js`. For the first two titles use `GOGO_LONG=SHE-4-05,SHE-6-01 node scripts/revamp/bookshelf/play.mjs` in a free, silent Firefox slot. It starts a temporary copy, switches between lengths, closes and reopens the shelf, answers both sets of questions and leaves the player's own save alone.
