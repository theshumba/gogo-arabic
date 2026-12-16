// Each line follows the family order in regions.js. One deliberately small
// story in three parts: a visible clue, a find, and evidence of a return.
// Names after the instrument select a drawing, never a new animal.
import { families } from '../regions.js';

// Landmark | drawing | field instrument | objective | buried evidence | keeper's conclusion | aftercare
const leaves = [
  `The grafting oak|oak|sap|Share the stored rain between the old and young oaks|a copper grafting label|The grand old tree bears two varieties on one trunk.|Water gathers under the fresh litter instead of running down the path.
Split spruce pass|pine|track|Connect the marked openings along the winter corridor|a numbered survey stake|The first winter path bent around the sheltered hollow.|A continuous strip of cover reaches the pass.
The cane pavilion|bamboo|plots|Keep the young canes inside their growing beds|a knotted planting measure|The older plots were exactly one cane apart.|Pale bamboo tips break the surface inside the new boundary.
The buried grove|trunk|sequence|Read the numbered rings from the core to the bark|a bark impression in clay|A mason copied the bark before the wood was buried.|The new gravel walk keeps boots off the shallow prints.`,
  `High branch house|oak|light|Aim the observation mirrors up to the nest ledges|a folding sight rule|The notches let the observer count from the ground.|More branches stay undisturbed above the station.
The dew veil|net|sap|Share the collected mist across the moss terraces|a pierced collection cup|A single strand of cloth once carried dew into the cup.|Drops gather all along the upper seam.
The root maze|roots|tide|Take the survey float past the roots into the nursery|a little lead-free sounding weight|The nursery stayed linked to the channel at low water.|Clear water reaches the sheltered root pockets.
Fern umbrellas|caps|plots|Mark a boundary around the damp logs|a drawing on a birch strip|The ring shifted outwards from one fallen tree.|A second line of caps rises beyond the oldest log.`,
  `White-letter house|well|scale|Balance the salt blocks on the post sled|a ceramic address slip|Evening parcels went by weight, not size.|The marked path skirts the shallow pools.
The caravan fan|sail|track|Join the old route poles through the drift|a wooden bell collar|The pack train stopped in the lee of this ridge.|Low wind fences hold the dune edge in place.
The sun gallery|glass|light|Turn the glare away from the shaded walk|a ground glass bead|Each bead was sanded until its reflection dimmed.|The quiet strip behind the screen stays shaded.
Seven flood steps|canyon|sequence|Read the flood marks in rising order|a red survey tablet|The top line sits above the lintel of the first house.|The drain below the ledge is clear of silt.
The date garden|palms|sap|Divide the canal flow between the date rows|a half-round sluice tile|Two orchards shared the gate on alternating mornings.|New fronds show on the younger row.
Ochre shelves|canyon|sort|Return the bands of colour to their printed order|an ochre rubbing|A painter recorded the slope before the lower shelf rose.|Root cover holds the loose earth on the lower terrace.`,
  `The blue moraine|ice|sequence|Log the numbered edge stakes from oldest to newest|an enamel year plate|The date was stamped again when the edge moved.|The viewing line now follows stable stone.
The melt chamber|cave|sap|Share meltwater between the covered channels|a carved ice gauge|The oldest mark measures a trickle, not a flood.|Water trickles clear beneath the viewing bench.
The seal watch|ice|tide|Guide the remote float along the open water|a brass viewing tube|The watch could count open pools from behind the glass.|The open-water boundary remains clear.
Willow shelter|pine|track|Join the observation posts beside the herd route|a strip of woven wool|The posts once carried cloth instead of numbers.|The protected route now passes the willow bed.
Two warm pools|vent|scale|Balance the warm and cold returns on the model|a glazed mixing disc|A dark band marks where two channels met.|The little sedge beds receive an even trickle.`,
  `The reef window|reef|light|Guide reflected light to the observation pane|a square of green viewing glass|The first window was fitted into a shallow wall.|A clean pane makes the nursery visible without a landing.
The kelp canopy|kelp|tide|Steer the survey float down the open feeding lane|a polished kelp weight|The heavy pieces held the original lines apart.|Loose fibre no longer catches on the guides.
The sounding deck|winch|scale|Balance the cable drum with its counterweights|a stamped depth washer|Two stamped washers identified the longest descent.|The new cable guide keeps the sampling lane clear.
Black plume watch|vent|sequence|Set the distant plume readers in height order|a ceramic viewing collar|This collar held a camera high above the plume.|Fresh readings arrive without touching the vent.
The reed raft|roots|track|Join the anchorage marks along the raft edge|a bundle of woven rings|A ring marked each place where the raft could be tied.|Reeds shelter the quiet side of the anchorage.
Arch under glass|arch|sort|Rebuild the order of the submerged street tiles|a street name in blue glaze|The old street turned inland before the last arch.|Copies of the paving replace loose finds in the display.
The tideline|reef|plots|Keep the feeding flats outside the walking route|a shell-patterned marker|A second set of prints was made at high water.|The new boundary leaves a wide patch of feeding ground.`,
  `Blackstone works|vent|track|Link the cold survey platforms around the cooling seams|a kiln setter made of basalt|A row of setters once supported a cooling shelf.|A marked observation line keeps people on the cold deck.
Fireweed bank|caps|plots|Lay a protective screen above the first shoots|a pressed leaf in pale clay|The first sprout left its shape in a wet tile.|A strip of flowers replaces the loose grey drift.
The dark strand|glass|light|Turn the bright reflection onto a measuring screen|a polished black disc|A tiny dulled patch marks the angle used by the old survey.|A low shade keeps the walkway free from glare.
Yellow ring station|vent|sort|Align the mineral bands on the sealed display|a banded enamel sample|Three different rims were recorded on a single plate.|A clear panel lets visitors read the colour from the path.`,
  `The hay exchange|mill|scale|Weigh the forage shares for the resting plots|a tiny balance pan|The older scale has a shallow pan for dry grass.|A bare strip greens up during its rest.
Baobab bend|oak|track|Join the posts along the open migration corridor|a stone path marker|The path split here to leave the shaded hollow free.|The repaired fence leaves a wide gap at the bend.
The feather spring|well|sap|Fill the two old watering basins|a fired clay dipper|A long handle let visitors draw from the path.|Fresh grass spreads along the repaired basin.
The grain fan|mill|sort|Line up the seed labels with their store shelves|a seal from the first grain bin|The label used to sit on a lid instead of a sack.|The nursery now has a separate bed for each seed lot.
The high hide|net|sequence|Follow the hide markers from the lowest pool upwards|an old shutter catch|A small catch kept the viewing slot quiet.|The outer pool stays quiet during the count.
Cypress crossing|roots|tide|Guide the float past the boardwalk footings|a wooden peg with a notched head|The notch held the boardwalk above the wet ground.|The raised walk leaves the roots uncovered.
The clover beds|caps|plots|Open a continuous strip of flowers through the meadow|a slotted hive marker|One slot was left blank for the late flowers.|Clover now blooms on both sides of the path.`,
  `Prism gallery|crystal|light|Turn the survey lamps onto the quartz screen|a glass lamp guard|The first lamps were shielded with blue glass.|The sheltered alcove can stay dark.
The dim chamber|cave|plots|Keep the working lamps off the observation wall|a plate dotted with pinholes|Each pinhole corresponds to a spot on the wall.|Visitors can watch the glow without flooding the wall with light.
Copper staircase|winch|sort|Restore the strata samples to their shelf order|a copper sample ticket|The stamp shows the shelf once stood upside down.|A copy tray keeps the original layers intact.
The cool passage|vent|scale|Balance the two cooling loops on the model|a tiny testing wheel|One wheel measured the flow in both branches.|The sheltered observation room opens for a longer shift.
The drip arcade|arch|sap|Share the underground stream between two moss beds|a grooved lintel fragment|The groove carried water over the entrance.|The moss ledge keeps its moisture throughout the day.`,
  `The rain roof|glass|sap|Split the collected water between roof gardens|a downpipe finial|Rain passed through a row of tiny roof gardens.|The dry side of the roof has a new line of shoots.
The weather kite|sail|sequence|Read the gust record from the low flag up|a fabric wind scale|Each stripe was once a separate pennant.|The streamers now turn freely above the herb deck.
The pale ribbon|scope|light|Send the recording beam across the night plate|a dark exposure slide|A narrow slit made the longest night trace.|The cabin lights no longer spill onto the observation pane.
The crosswind loft|sail|tide|Pilot the model glider between the canyon markers|a tiny wooden wing rib|The old gliding model turned on a single pin.|The viewing platform leaves the outer nesting ledge quiet.
The hanging arcade|arch|track|Join the old paving marks across the model span|a tile from the ivy arch|The underside still bears the line of the first span.|Ivy is guided around the joints instead of through them.`,
  `The address stack|tower|sort|Slide the street numbers into delivery order|a punched address card|One whole block used the same letter box.|A signed route now leads through the shade.
Courtyard spring|well|sap|Divide the cistern supply between shared taps|a little brass tap plate|The earliest taps shared one opening time.|The fig tree receives the overflow from the last tap.
High window house|tower|scale|Balance the demonstration lift before moving the plan|a copper floor token|The original drawing counted the roof as a floor.|The indoor garden is open at both ends.
The dyers’ arcade|arch|light|Reflect the stall colours into the reading booth|a sample of dyed cotton|The receipt used the colour of the cloth as its mark.|A shaded awning keeps the mint trays cool.
The index wall|glass|plots|Reconnect the address lamps on the street grid|a grid printed on copper|A missing corner once held a list of night addresses.|The new display uses fewer lamps after closing.`,
  `The loading arm|winch|sequence|Visit the rail stops in the shift order|a porcelain platform badge|The last train stopped one bay beyond the clock.|The quiet walk beside the tracks has reopened.
The growing ring|glass|sap|Share filtered water between seedling trays|a slotted mesh frame|The frame was made for two rows of seedlings.|A fresh row of lettuce reaches the window.
Second-use shed|tower|scale|Balance the two trays of reusable metal|a flattened measuring spoon|A single spoon became a useful shim for the scale.|The sorted metal leaves room for a thistle bed.
The lost subway|cave|track|Connect the dry sections of the old map|a folded platform plan|A tiny arrow points above the line of an old flood.|Water can run under the repaired path again.
The ribbed hull|winch|tide|Pilot the survey float around the marked hulls|a timber tally tag|Each rib carried a letter as well as a number.|The protected grass bed is clear of loose timber.`,
  `The parcel ring|scope|tide|Guide the model parcel through the drifting hoops|a ceramic address disc|The holes held a return label on either side.|Loose packing is collected before it reaches the growing room.
Twilight terrace|glass|scale|Balance the day and night heat stores on the model|a two-tone recorder plate|Pale and dark halves were measured separately.|The border plants now have an even light cycle.
The reflected ridge|ice|light|Turn the mirror panels to copy the peak line|an engraved horizon strip|The second line is the reflection, not another hill.|The observation screen now shades the lily bed.
The folding plain|tower|plots|Open the flexible floor squares in the marked pattern|a flexible tile hinge|The two halves fit together only when the tile lies flat.|The folding path leaves the planting trays undisturbed.
Red tide station|canyon|sort|Match the layers on the dust collector|a rust-stained filter strip|The finer dust settled beneath the coarse grains.|A second filter protects the wheat trays.
The shadow clock|scope|sequence|Record the moving shadows in order|a marked brass dial|The narrow marks sit closer together near the rim.|The covered observation bench is in use again.
The docking fork|winch|track|Join the open berths in the docking model|a nickel berth marker|The first berth faced the service station.|The growing shelves are clear of delivery crates.`,
];
export const profiles = new Map();
for (const [c, group] of leaves.entries()) {
  const rows = group.split('\n');
  families[c].forEach((f, id) => {
    const [name, art, rule, objective, find, note, after] = rows[id].split('|');
    profiles.set(f.type, { name, art, rule, objective, find, note, after, c, id });
  });
}
