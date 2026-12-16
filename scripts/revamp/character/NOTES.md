# The wardrobe and the harbour

Pause and choose Wardrobe. Outfit supplies everyday cuts and family workwear. Choose Origins for any of the 24 human communities. Workwear keeps the current dimensions, skin tone and mobility support. Try each change in the mirror, in Deliveries for a quick round, or in Harbour for a longer order. Wear outfit applies changes in the world.

Every aid has one of 70 drawings in Aids. They use seven fitting slots and eight active effects. Passive bonuses depend on the setting. Active actions spend charge, build heat or cool the pack, and wear out the tool. A blue bench provides free service. Tools can also be repaired from supplies. A specialist fitting spends materials on either reduced charge use or longer life. After using the aid, a second fitting produces a masterwork. Support choices never spend energy, reduce capacity or change route access.

The harbour has six linked markets. Each has four family counters, one workbench and a service bench. Use either the street or the named controls. Collect two specific supplies using existing Arabic labels. A third supply earns extra material. Each market has a different workbench puzzle with four starting problems. Follow the first address at every handover to make a circuit of all 24 commissions. The second address branches to another family. Both replies can be kept in the book. Use the character’s greeting at a stall to collect its story and earn a guided step before finishing the workbench puzzle. You can bank eight steps.

- Tap the street or use the arrow keys or WASD. E follows the next action. Escape stops a walk or pauses.
- A standard controller can walk with its direction pad or left stick. A acts. Shoulder buttons move through controls. Left and right change selectors. B returns to walking or pauses.
- Each stop and workshop change goes in the existing character save. The fitting room draft stays separate until worn. Undo edits keeps completed work. An interrupted route resumes at the last saved stop.
- WORDS supplies labels, transliteration and meanings. Hints and mistakes never affect Arabic scores. The existing Hear button only records a word after playback.

Run the native studies with `nice -n 15 node scripts/revamp/character/atelier-study.mjs`. This also draws the quays, the cabinet and three sizes of each market. It writes PNGs and things.json to a temporary directory or GOGO_CHARACTER_PROOF.

For a disposable local browser run, use a dedicated copy of the existing vite.play.config.mjs server on an unused loopback port. Set GOGO_BASE_URL to its address and run `nice -n 15 node scripts/revamp/character/harbour.mjs`. This imports the shared silent Firefox launcher. The controller check supplies synthetic button events. Physical controller hardware needs a separate hands-on check.
