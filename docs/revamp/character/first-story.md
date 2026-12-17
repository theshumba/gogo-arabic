# My story

From New game, keep one of the six looks or open My story. Try family clothes, pick a memory, then change the cut, colour, fit, aids or greeting. Keep story returns to the first screen. A different starter look can still be chosen. Begin is the only point at which the game replaces a journey.

The six balconies look over the districts in the harbour. The hanging cloth carries the family stitch from the loom. With reduced motion on, the preview holds one walking or greeting pose.

There are two memories for each of 24 human families. The chosen line stays with that family. Look at the object named below the line in its actual room to see what remains, then greet that family at their stall. Both depend on the current family. A different greeting can replace the one learnt from the memory. After setting out, use Wardrobe, Origins and Wear outfit to change it.

Fit also offers the player, the teacher or quiet reading for the six opening replies that have a pair of matching V4 files. This only affects exact matches, including two later callbacks. A separate reading of a single word retains its original audio. Quiet still applies to everything. No childhood line has a recording or teacher sign-off.

## Working files

- `src/revamp/character/yesterday.js` connects the childhood answer, gesture, physical object and family reply.
- `scripts/revamp/character/terrace-study.mjs` draws all 24 balcony comparisons at native scale before enlargement.
- `scripts/revamp/character/first-story.mjs` takes a new character from the title to the bedroom in a disposable quiet Firefox session.
- `scripts/revamp/character/recollections.mjs` opens the actual rooms using an earned-route fixture. With no arguments it visits both answers for all 24 backgrounds. Supply zero-based indices for specific families.

The editor and the English notes add no credited learning time. A saved history is a string of 24 digits, one per family. Zero means no answer. Invalid or older records return to the blank history and original player voice.
## In other rooms

The traveller in the inquiry desk, the evening seats, the trade counter, the market stall, expedition fields, quarters, interiors and routes, the first cistern, the crew rooms and the cup uses the chosen character. A shop outfit chosen at the farm still takes precedence at the stall. A walking stick, loose crutch or wheelchair travels with the saddle on a horse or camel and returns when the rider dismounts. Fitted supports stay on the rider.

The player uses a separate cached drawing per direction and walking frame. Other people keep their original rows. The three pairs made by `scripts/revamp/character/travel-study.mjs` use the classroom, grove and Palace artwork.
