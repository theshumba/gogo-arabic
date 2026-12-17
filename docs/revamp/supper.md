# Supper by the window

After the first errand, open Menu, Homestead, Kitchen. Pick Carrot and tomato soup and choose Cook by the window. Reach for a numbered jar, then work with the food in the picture. The same choices sit below it as labelled buttons. The digits 1 to 9 and 0 operate the ten positions. Meaning, a single hint, undo and a clean restart are always available. Each task waits for you.

Use Keep and go back to return later. A separate draft belongs to each unfinished dish. The day can turn and the pantry can change. The receipt checks the current cupboard and the funds at the moment of service. Bring the main ingredient. Use your own sides or buy the missing ones. Finish for the shelf, or choose Serve at home to put it on a free table. At home match three place cards, take a seat and choose the light for a picture. A labelled harvest can lead back to the garden.

The full book has 145 house dishes, 1,104 seasonal dishes and 1,320 simple variations. Counting only house and seasonal dishes, collapsing crop varieties to food groups and ignoring amounts, names and methods leaves 1,238 different sets of ingredients. The 35 methods share ten kinds of work across six steps. The picture changes with the work, with finished dishes drawn by family. These are game portions and puzzles, never food preparation advice.

`src/revamp/life/windowCook.test.js` takes the whole book through payment with a stocked kitchen and again from empty cupboards with a shopping budget. It covers wrong moves, changes of stock, damaged saves, undo, replay of a receipt and the occupied table. `node scripts/revamp/life/window-study.mjs /tmp/gogo-window` writes the art samples and checks 214 distinct draft Arabic cooking lines for mechanical issues. They await a teacher. These lines add no listening time or measured learning time.

`node scripts/revamp/life/window-play.mjs` starts a private silent Firefox session after a simulated first errand. It plays three dishes in one household, reloads a half-finished soup, matches cards at the table and returns to the kitchen. Pass `--mouse` to replace touch with clicks. Both use keyboard controls too. No personal save is involved.
