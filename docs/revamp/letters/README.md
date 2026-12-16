# Long letters

From Letters, open the sorting room. Each of twelve writers gets a drawer as their district opens. A saved exchange remains readable. The original 48 short letters have their own inbox and progress.

These are original, captioned Arabic drafts using the 180 topics in RETURN List 4 in source order. Each writer has fifteen exchanges. Some prompts have been recast for family play, including Sami’s teapot, Rida’s delivery slip and Lubaba’s packing problem. Arabic and captions still need an editorial reading.

- Four decisions per story give 720 turns. Each reply changes the next letter or closing note. The 1,620 incoming and closing passages and 1,440 possible replies include alternatives, so a single reading sees only one path.
- Each story includes a distinct language clue. Find the word in the first note, then read the explanation. Use the paced silent reader, step through individual words or open an English caption.
- Pick an intention, then build the Arabic with tiles or type the supplied reply with or without vowel marks. Only Send records the choice. Rehearsal allows a different path without changing the delivered replies.
- There are 46 optional extra sheets. Sakina’s last postscript opens after binding the manuscript at the Palace.
- A count of all alternatives and enclosures gives 17,852 Arabic words separated by whitespace, including 2,104 on extra sheets. The reading estimates in RETURN do not measure this edition.

The archive stores only thread identifiers and reply choices under `gogo-revamp:correspondence-v1`. The private draft, reading position and rehearsal are temporary. No new audio is included.

Run `node scripts/revamp/letters/audit.mjs --repeated` for counts and duplicate lines. The tests in `src/revamp/letters/threads.test.js` follow all 2,880 choice paths. With the shared Firefox slot free, `node scripts/revamp/letters/play.mjs` exercises the screens locally on port 3198 with sound muted.
