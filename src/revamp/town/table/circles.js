// The table gathers two witnesses to a modest local puzzle. The first speaker is
// never prescribed. Any of the twenty residents can open their lane’s story.
const streets = [
  [
    'The narrow shadow',
    'At noon there is space for a single chair under the acacia. Two people always arrive with books.',
    'Carpenter|kursi|I have a second chair in the shop. We could move both seats to follow the patch of shade.|Follow the shade|Two readers now move together as the shade shifts. Other people have started leaving space for them.|Book',
    'Weaver|qumash|A length of my light cloth could stretch the shade all the way to the steps.|Cover the steps|The first day under the new awning, six readers came. One read a whole chapter aloud.|Cloth roll',
  ],
  [
    'One light still on',
    'A single lamp stays lit long after the amber stalls close. Nobody wants the last person to have to pack alone.',
    'Tea seller|misbah|I left the lamp beside the kettle. Whoever finishes last could pour a last cup for the lane.|Keep the kettle warm|Our last cup has become a chance to exchange tomorrow’s orders. We have yet to run out of chairs.|Teapot',
    'Courier|tariq|The road runs past every stall on my last round. I could take a different neighbour with me each evening.|Walk back together|Two people now close the shutters and go home together. I hear them testing each other on street names.|Lantern',
  ],
  [
    'For the next harvest',
    'The apricot growers miss sitting together for lunch. Every crate seems to be due at a different time.',
    'Baker|ghadaa|I can serve lunch in the orchard if each family brings a board to sit on.|Lay a long table|Our first orchard table has an apricot trunk through the middle. A small child took the place between two branches.|Loaf',
    'Bookbinder|kitab|Let everyone add a page to a book that travels with the crates. Even late pickers can join in.|Send round a book|The lunch book came back full of sketches, recipes and an extremely detailed description of a nap.|Book',
  ],
  [
    'A turn in the pattern',
    'A white space breaks a row of blue tiles in the courtyard. People turn there even when they mean to go straight on.',
    'Potter|murabba|The missing square used to carry a little arrow to the well. Nobody remembers where it went.|Restore the arrow|A new tile points to the well. Someone chalked a tiny cup beside it on the first morning.|Water jug',
    'Gardener|nabta|My first plant stood in that gap. If we keep it open I could add a very small courtyard garden.|Plant the gap|There is a tiny green island in the tiles. Children take the long way round to count the leaves.|Leaf pot',
  ],
  [
    'The unclaimed roll',
    'Every evening one roll sits on the bread counter. It has a neat little crease down the middle.',
    'Baker|khubz|I leave that bread for the late shift. Could we put a board up so they know?|Name the late shelf|The last roll vanishes before the shutters close. Now someone leaves a little jar of jam beside it.|Loaf',
    'Courier|haqiba|My bag goes past three night workers. I can collect the roll and take turns at each door.|Start a supper round|Our late supper round has grown. The third house sends the empty bag back full of oranges.|Fruit bowl',
  ],
  [
    'The long farewell',
    'Travellers wait at opposite ends of the caravan ground. Neither side can see when the first cart is ready.',
    'Dyer|ribat|I could tie a bright ribbon on the arch at departure time. Both groups can see the top.|Raise a ribbon|A bright knot now appears just before departure. Families use the last few minutes to wave across the yard.|Thread',
    'Tea seller|shay|We all come for tea before a long journey. Put the departure slate next to the kettle.|Post a tea notice|Everybody reads the slate over a cup. I had time to finish my tea before the last cart left.|Teacup',
  ],
  [
    'The sound of cedar',
    'A store of cedar boards has come to us with one request. Make something the lane can share.',
    'Bookbinder|raff|One shelf would let us leave a book where anybody could pick it up on the way to work.|Open a street library|The first book on our cedar shelf was returned with two more. All three have a different bookmark.|Book',
    'Carpenter|tawila|I can make a low table where children can copy the joinery patterns they see in our windows.|Build a drawing table|Someone drew a whole street on the new table’s first sheet of paper. Every house has a very large door.|Ink pot',
  ],
  [
    'Before the clay dries',
    'Little handprints keep appearing on the edge of the clay stall. The owner has offered a whole tray for the children.',
    'Potter|alama|One mark from each visitor would turn a slab into a record of the fair. A date in the corner would finish it.|Remember this fair|The new clay tablet hangs by the stall. Even the tallest merchant left a tiny fingertip in a corner.|Pebble tray',
    'Weaver|tasmeem|Could I copy those shapes into a design for our curtains? The children could choose the border.|Weave the prints|Small prints march across the new curtain. The last one is upside down by popular request.|Cloth roll',
  ],
  [
    'The bright tray',
    'A bright copper tray flashes into the shops each morning. Somebody has polished it until the sky shows in it.',
    'Carpenter|itar|A frame on the shady side of the arch would show that beautiful polish without the glare.|Frame the tray|The tray is up in the arch. Visitors look into it for a glimpse of the courtyard behind them.|Blue vase',
    'Tea seller|siniyya|We could put the tray back to work. The market has a table long enough for it now.|Serve the whole row|The first round went down an entire row of stalls. The last customer brought it back shining.|Teacup',
  ],
  [
    'A date for every door',
    'A harvest basket has arrived at the smallest house. Its label says to give everyone in the lane a turn.',
    'Beekeeper|tamr|I can bring the dates round with my jars. There is a space in the middle of every tray.|Make a tasting round|A date and a taste of honey reached every house. I keep finding tiny thank-you notes under the jars.|Honey jar',
    'Baker|fatur|We could bake tomorrow’s breakfast and invite the smallest house to open the shutters.|Share an early meal|Our smallest house opened the biggest breakfast of the year. The basket went home full of rolls.|Date plate',
  ],
  [
    'A very quiet corner',
    'The bench below the dovecote was moved to make room for a meeting. Two regular readers are looking for it.',
    'Gardener|sukun|The lemon beds have a patch of quiet that nobody uses. I can keep a path open.|Move to the lemon beds|The bench now smells of lemon leaves. We keep a little gap at each end for a book bag.|Leaf pot',
    'Bookbinder|qiraa|I could give reading its own hour beside the old dovecote. A simple sign would do.|Set a reading hour|The first quiet hour drew a crowd. We watched someone finish a whole book in perfect silence.|Scroll',
  ],
  [
    'Half a fig',
    'A little plate stands beside the fig stalls. Everyone knows it used to mean something, but nobody agrees what.',
    'Baker|tabaq|My aunt left half of her first fig on that plate for whoever swept the street. I would like to keep doing that.|Save the first fig|The half fig now sits on a warm roll, ready for the first break after sweeping.|Fruit bowl',
    'Potter|qiyas|My family used it as the measurement for a small serving. We could give every stall a matching plate.|Make equal servings|A row of little plates now runs the length of the market. Customers can compare the figs side by side.|Date plate',
  ],
  [
    'A gate without a path',
    'The garden has a new side gate. Beyond it there is just enough room for a short path or a very small bed.',
    'Courier|masar|A level path would let me bring letters to the benches, even on a muddy morning.|Open a shortcut|The post now reaches the morning readers. Three replies were written on the same bench before lunch.|Letter',
    'Beekeeper|zahra|A flower in every corner could make a little calendar. We can write down which corner opens first.|Start a flower clock|Four corners have labels and a little notebook hangs on the gate. Today’s entry is a drawing of a bud.|Blossom',
  ],
  [
    'The last strip of blue',
    'A roll of deep indigo has just enough left for one last piece. We want it to belong to everyone.',
    'Weaver|sitar|A curtain at the public writing desk would keep the afternoon light off the paper.|Shade the writing desk|The writing corner is blue and cool. Even the ink pot is casting a deep blue shadow.|Ink pot',
    'Dyer|lawn|We lose the colour of a good year as soon as we sell it. Could we keep a sample from each season?|Save a colour record|Our first permanent colour book opens with a wide stripe of indigo. The next page is waiting for spring.|Cloth roll',
  ],
  [
    'The scent on the page',
    'A sprig of jasmine turned up in a returned library book. Several readers asked for the very same copy.',
    'Bookbinder|waraqa|Every sheet of paper in the back of that book has room for a reader to name a favourite plant.|Make a reader’s garden|The little list at the back now fills two pages. One reader added a tiny map to the jasmine gate.|Book',
    'Gardener|hadiqa|Why stop at the book? We can arrange a reading place in the garden beside the vine.|Read by the vine|A low seat waits beside the jasmine. The library has given us a box for books to go back in the morning.|Cut roses',
  ],
  [
    'The sour end',
    'The lemon stand has two queues and only one small sign. Visitors keep joining the wrong one.',
    'Dyer|color_yellow|We could give the sharp lemonade a yellow pennant. A green one could mark the sweeter jug.|Fly two pennants|Even the people at the back can choose a queue. The pennants are visible over the tallest hats.|Thread',
    'Potter|jarra|A tall jar for the sharp drink and a round one for the sweet drink would help even in the evening.|Change the jugs|Two silhouettes now stand in the window. Children draw them in the dust to send their orders in.|Water jug',
  ],
  [
    'Three kinds of mint',
    'Three neighbours have brought mint for the morning tea. Each thinks the others have brought exactly the same sort.',
    'Tea seller|shay|I can pour three little cups of tea for each visitor. Let the guests describe the difference.|Host a tasting|The most popular description so far is “like opening the window early”. I have no idea which cup that was.|Teapot',
    'Gardener|ism|Give each pot the name of the street it came from. We can look at them again in a month.|Grow them side by side|The pots stand in street order on a sunny step. New leaves have already changed two minds.|Leaf pot',
  ],
  [
    'The olive bench',
    'An olive press is closing its old courtyard for repairs. There is a season to find a second use for the waiting bench.',
    'Carpenter|raha|The porters have nowhere to take a rest at the top of the slope. I could take the bench there.|Give the porters a seat|A porter left a folded cloth on the bench as a cushion for the next person up the slope.|Cloth roll',
    'Beekeeper|asal|Let us hold our honey exchange beside the new press. That bench has just enough space for a row of little jars.|Open a jar exchange|The jars line up in order of colour. A visitor found the exact shade of the old courtyard doors.|Honey jar',
  ],
  [
    'An orange in the window',
    'One orange in an upstairs window can be seen across the whole fruit market. People keep asking when it will come down.',
    'Courier|nafidha|The room behind the window is our collection point. We could take the orange down after the final letter leaves.|Signal the last post|When the orange disappears everyone knows the afternoon post is away. Fewer people have to run up the stairs.|Letter',
    'Baker|ghurub|The last batch of cakes comes out at sunset. I could put the orange up when they are ready.|Announce the cakes|The orange came up just as the sky changed colour. The first customer brought a matching orange plate.|Fruit bowl',
  ],
  [
    'A palm-sized patch',
    'There is a small square missing from a market canopy. At midday a perfect patch of sunlight crosses the floor.',
    'Weaver|shams|I could keep a border round it. The sun would show the fruit sellers when it was time to swap shifts.|Keep a sun mark|When the bright square touches the post, the first stall changes hands. Everyone else follows.|Scroll',
    'Dyer|qumash|A small square of striped cloth could shade the person who ties up all our parcels.|Patch the canopy|The parcel desk is striped in pink and blue. Our first parcel went out in a matching wrapper.|Cloth roll',
  ],
  [
    'The back of the page',
    'The paper shop has a pile of sheets printed on only one side. The blank half should get a turn.',
    'Bookbinder|hikaya|I could sew a small book with the blank sides facing out. Each visitor adds a line to a story.|Bind a shared tale|The latest chapter has a rather long argument about a missing lunch. A small reader has drawn the sandwich.|Book',
    'Courier|kharita|Let the last person home draw a map for the next visitor. We can leave a stack by the gate.|Draw pocket maps|Every map has a different route to the same well. The longest passes three cake shops.|Scroll',
  ],
  [
    'A mat for the crossing',
    'A broad reed mat has arrived at the ferry steps. It is too large for any boat on the route.',
    'Tea seller|hasir|Set the mat by the waiting shelter. People could have their first cup while they watch the boats come in.|Open a ferry tea stop|A row of shoes now lines the mat before the first sailing. We keep one cup ready for the captain.|Teacup',
    'Weaver|abbara|I could copy the pattern into small seat covers. Each ferry could carry a piece of the same design.|Cover the seats|The boats all carry the same border now. Children try to line it up across the gap at the landing.|Thread',
  ],
  [
    'The last rose of the fair',
    'Only one rose remains on the long display table. Two people have asked to keep the memory of it.',
    'Dyer|zahra|Let me draw the flower while it is still here. We could put the outline on next year’s invitations.|Print invitations|The first proof has one petal folded over, just as we saw it on the final morning.|Letter',
    'Potter|jarra|I would like a jar just the size of the stem. Every year we could put the last rose in it.|Begin a yearly display|The new vase carries this year’s date on its base. A little card explains why there is space for only one stem.|Cut roses',
  ],
  [
    'One white line',
    'A white stripe runs all the way across the warehouse yard. The new arrivals keep asking which side to stand on.',
    'Carpenter|tabur|I remember the old queue for weighing. I can put up a board showing where the line begins.|Mark the scales|The new board carries a drawing of the scales. Even the smallest carts can see it from the gate.|Pebble tray',
    'Courier|marsa|The stripe points to the anchorage. Add a small arrow and the porters can use it to meet the boats.|Point to the boats|A new white arrow leads to the water. The first boat sent back a parcel of maps for our visitors.|Scroll',
  ],
  [
    'Enough for a loop',
    'The silk stalls have saved a whole basket of narrow ends. No scrap is long enough to make a scarf.',
    'Weaver|dafira|A braid could join three colours at a time. We could hang it by the entrance and let each stall add a piece.|Braid the market colours|Our braid has reached the second stall. The newest twist is the colour of the sky after rain.|Thread',
    'Bookbinder|ribat|A tiny ribbon would save the page in a schoolbook. I can bring a box of books before the end of term.|Give readers bookmarks|A bright loop now peeks out of every beginner’s reader. Even closed books look busy.|Book',
  ],
];
export const circles = streets.map(([title, opening, ...paths]) => ({
  title,
  opening,
  paths: paths.map((line) => {
    const [job, word, reply, action, ending, keepsake] = line.split('|');
    return { job, word, reply, action, ending, keepsake };
  }),
}));
