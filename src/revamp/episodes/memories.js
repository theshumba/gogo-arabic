// Rehearsals can follow a second path without changing a main-road promise.
export function memories(s, o) {
  const f = o.facts ?? {};
  const id = s.active;
  const route = (k) => s.records[k]?.route || '';
  const morning = route('STO-OAS-1');
  const real = f.loafShared
    ? 'You shared the first loaf with Hassan.'
    : f.loafLayla
      ? 'You followed Layla with your loaf.'
      : f.loafHome
        ? 'You took the first loaf home.'
        : '';
  switch (id) {
    case 'STO-OAS-1':
      return [real, f.cup ? 'Water came first at Fatima’s counter.' : ''].filter(Boolean);
    case 'STO-OAS-2':
      return [
        f.foundRing ? 'Jaddah’s ring was on the table all along.' : '',
        morning[7] === '1'
          ? 'In the story Hassan ate in the shade. Someone has already left him dates today.'
          : '',
      ].filter(Boolean);
    case 'STO-OAS-3':
      return [
        morning[4] === '0'
          ? 'In your story someone brought a cup to a woman with both hands full. Look at Khadija.'
          : '',
        f.springFlowing
          ? 'You’ve already opened the channel. This is how Sami learnt the way.'
          : '',
      ].filter(Boolean);
    case 'STO-OAS-4':
      return [f.foundBag ? 'You found Hassan’s lost bag. Today it’s his prices.' : ''].filter(
        Boolean
      );
    case 'STO-OAS-5':
      return [
        morning[7] === '2'
          ? 'You followed Layla up to see the stones in the first story. Listen for your part.'
          : '',
      ].filter(Boolean);
    case 'STO-OAS-6':
      return [
        route('STO-OAS-3')[10] === '0'
          ? 'You gave Sami one word across the water. Hafsa needs a direction too.'
          : '',
      ].filter(Boolean);
    case 'MAS-OAS':
      return [
        real,
        morning[1] === '1'
          ? 'At Fatima’s counter in your story, you took water first. Watch the stranger.'
          : '',
      ].filter(Boolean);
    case 'STO-LIB-1':
      return [
        route('MAS-OAS')[0] ? 'Nabil tucked a note for Huda into your empty basket.' : '',
      ].filter(Boolean);
    case 'STO-LIB-2':
      return [
        f.camelFiled
          ? 'You already know what became of the book at home. Look for the other half of its slip.'
          : '',
      ].filter(Boolean);
    case 'STO-LIB-3':
      return [
        f.camelFiled
          ? 'Huda has already changed the entry on your road. This story leaves the first meeting with Nadim open for another telling.'
          : '',
        f.camelPartners ? 'Nadim promised to read what you bring him.' : '',
      ].filter(Boolean);
    case 'STO-LIB-4':
      return [
        route('STO-LIB-3')[8] === '0' ? 'Nadim has turned his stand a little closer to Basil.' : '',
      ].filter(Boolean);
    case 'STO-LIB-5':
      return [
        route('STO-LIB-4')[0]
          ? 'Hamid sent a basket up to the hungry watch. You found a place here carrying supper.'
          : '',
      ].filter(Boolean);
    case 'STO-LIB-6':
      return [
        route('STO-LIB-5')[0]
          ? 'There is a fresh watch record on the desk. Latif has his finger on one hour.'
          : '',
      ].filter(Boolean);
    case 'MAS-LIB':
      return [
        route('STO-LIB-4')[0]
          ? 'A pupil’s missing dots sent you up to the roof. Here the same three shapes belong to a much older letter.'
          : '',
      ].filter(Boolean);
    case 'STO-MKT-1':
      return [
        [
          'Adil’s holding a reply to Mazin. His mother has drawn the well where he promised to meet her.',
          'A woman sets a huge bag down on Adil’s foot. She tells him that if Mazin doesn’t want her there, he can tell her to her face.',
          '“He remembered the garment!” Adil had to hear his mother read the three little words at least five times.',
        ][route('STO-LIB-1')[10]],
        route('MAS-LIB')[15]
          ? 'Ilyas’s note for Qasim is still here under the knot in your thread.'
          : '',
      ].filter(Boolean);
    case 'STO-MKT-2':
      return [
        route('STO-MKT-1')[6] === '1'
          ? 'Sanaa made bread with the leaven you left her. A jar of the rest is packed with the salt.'
          : '',
        route('STO-LIB-6')[8]
          ? 'A stranger reports an entire sea in the Oasis. A goat rescued the baker. You know who told you, at least.'
          : '',
      ].filter(Boolean);
    case 'STO-MKT-3':
      return [
        route('STO-MKT-2')[4] === '2'
          ? 'Bashir shouts across to Harun. A bent sign needs mending and the makers will hear about it.'
          : '',
      ].filter(Boolean);
    case 'STO-MKT-4':
      return [
        route('STO-MKT-3')[10] === '0'
          ? 'Salma tucked your little clay nail in cloth with the same marks as the four lids.'
          : '',
      ].filter(Boolean);
    case 'STO-MKT-5':
      return [
        route('STO-MKT-4')[5] === '1'
          ? 'The man who raised his voice above everyone in the square just came in through a little door.'
          : '',
        route('STO-MKT-1')[5] ? 'You know one thing that can lift a hat without hands.' : '',
      ].filter(Boolean);
    case 'STO-MKT-6':
      return [
        route('STO-MKT-1')[6] === '1'
          ? 'A little jar with a question mark waits to travel with the salt sacks.'
          : '',
      ].filter(Boolean);
    case 'MAS-MKT':
      return [
        route('MAS-OAS')[0]
          ? 'At Nabil’s table you had to find out what the stranger meant. Now you are the hungry one.'
          : '',
      ].filter(Boolean);
    case 'STO-FRM-1': {
      const order = route('STO-MKT-6')[4];
      return [
        order
          ? order === '2'
            ? 'Your council left the number alone. There were four sacks on Suhayl’s cart.'
            : 'You helped the council. Suhayl went looking for four salt carts.'
          : 'How did the council read the salt order? Choose either telling.',
        route('STO-MKT-1')[6] === '1'
          ? 'Sanaa’s little cup rode here on the edge of a salt sack.'
          : '',
      ].filter(Boolean);
    }
    case 'STO-FRM-2':
      return [
        route('STO-FRM-1')[4] === '2'
          ? 'You took the hoe with your name on it to help with the morning shift.'
          : '',
      ].filter(Boolean);
    case 'STO-FRM-3':
      return [
        route('STO-FRM-2')[10] === '0'
          ? 'You saw where the water used to go. A strip of green runs to the end of Husam’s orchard.'
          : route('STO-FRM-2')[10] === '1'
            ? 'You kept two shares. The last row of Husam’s orchard is turning brown.'
            : '',
      ].filter(Boolean);
    case 'STO-FRM-4':
      return [
        route('STO-FRM-3')[6] === '2'
          ? 'The ink is still wet on the wrong label. Yahya tells you what he saw, slowly.'
          : '',
        route('STO-OAS-3').length ? 'Yahya counted fish the first time you met him.' : '',
      ].filter(Boolean);
    case 'STO-FRM-5':
      return [
        route('STO-FRM-1')[7]
          ? 'Samah remembers three carrots in a basket, all from the same bed.'
          : '',
        route('STO-MKT-1')[6] === '1'
          ? 'Samah shows you the cup Sanaa sent. The same little question on the lid.'
          : '',
      ].filter(Boolean);
    case 'STO-FRM-6':
      return [
        route('STO-FRM-5')[6] === '1' ? 'They’ve cut the long loaf in two to carry it here.' : '',
        route('STO-FRM-2')[7]
          ? 'Hanan and Shafi still count to three before they move together.'
          : '',
      ].filter(Boolean);
    case 'MAS-FRM':
      return [
        route('STO-FRM-6')[11] === '1'
          ? 'Nuh brushes the crumbs of your last meal together from his pocket.'
          : '',
        route('STO-FRM-6')[1] === '1'
          ? 'Nuh remembers how to repeat instructions before he sets out.'
          : '',
      ].filter(Boolean);
    case 'STO-CMP-1':
      return [
        route('STO-MKT-1')[5] === '1' && route('STO-MKT-1')[6] === '0'
          ? 'There’s a jar in the guest tent. Rida had help carrying it in.'
          : '',
        route('MAS-FRM')[9] === '2'
          ? 'On the road here the miller showed you a row that bends towards the shutters.'
          : '',
      ].filter(Boolean);
    case 'STO-CMP-2':
      return [
        route('STO-OAS-3')[0]
          ? 'You needed a word for where the water was at the Spring. Same word today, no water in sight.'
          : '',
        route('STO-FRM-4')[9] === '0'
          ? 'Yahya’s nine notches in groups of three come back to you.'
          : '',
      ].filter(Boolean);
    case 'STO-CMP-3':
      return [
        route('STO-CMP-1')[11]
          ? 'A blue thread from Rania’s scarf is still wound round your finger.'
          : '',
        route('STO-CMP-2')[5] === '1' ? 'Haniya has a scrap to mend a tear in someone’s coat.' : '',
      ].filter(Boolean);
    case 'STO-CMP-4':
      return [
        route('STO-LIB-6')[0]
          ? 'The little boy before you is telling a story you heard at the archive gate.'
          : '',
        route('STO-CMP-3')[4] === '2'
          ? 'You can leave that knot in the wall unexplained. Your story can be about something else.'
          : '',
        'You can tell the story of your first errand. Other visits give you other things to talk about.',
      ].filter(Boolean);
    case 'STO-CMP-5':
      return [
        route('STO-LIB-5')[8] === '1'
          ? 'You signed for the whole night on the Library roof. Lamis walks to each hill to check it.'
          : route('STO-LIB-5')[8]
            ? 'On the roof you left room for a missing hour. Lamis will trust you with the directions.'
            : '',
        route('STO-MKT-3')[10] === '0' || route('STO-MKT-3')[3] === '1'
          ? 'Siham uses the little clay nail you brought from the makers’ court to pin the corner.'
          : '',
      ].filter(Boolean);
    case 'STO-CMP-6':
      return [
        route('STO-OAS-6')[0] ? 'Hafsa remembers asking you the way in the Oasis.' : '',
        route('STO-CMP-5')[6] === '1'
          ? 'You drew the valley in the east. A note tucked into the map will travel on ahead of you.'
          : '',
      ].filter(Boolean);
    case 'MAS-CMP':
      return [
        route('STO-CMP-6')[8]
          ? 'Before packing up the last tent. Sufyan has a square of sand waiting for you.'
          : '',
        f.bread
          ? 'It started with a little errand for bread. See if Sufyan can draw what you left behind.'
          : '',
      ].filter(Boolean);
    case 'STO-MTN-1':
      return [
        route('STO-MKT-5')[5] === '0'
          ? 'Kamal has kept a space for you. It’s no longer the last seat on a cart.'
          : '',
        route('MAS-CMP')[7] === '1'
          ? 'In your bag, Sufyan’s impossible house. Here you can see another roof from below.'
          : '',
      ].filter(Boolean);
    case 'STO-MTN-2':
      return [
        route('STO-MTN-1')[6] === '1'
          ? 'Latifa was halfway down the path before she heard the rest of your message. Badr has even less distance to cover.'
          : '',
      ].filter(Boolean);
    case 'STO-MTN-3':
      return [
        route('STO-FRM-3')[6]
          ? 'The jars in the cupboard are still wearing the labels you chose for Dalia.'
          : '',
        route('STO-FRM-5')[6] === '1'
          ? 'The baker’s long loaf has arrived. The children want to know if there’s a plate big enough.'
          : '',
      ].filter(Boolean);
    case 'STO-MTN-4':
      return [
        route('STO-MTN-3')[4] === '1'
          ? 'Widad has heard what happened at supper. She says the village has enough wood for a very long storm.'
          : '',
      ].filter(Boolean);
    case 'STO-MTN-5':
      return [
        route('STO-MTN-4')[5] === '0'
          ? 'Samir moved all his blankets down from the hill when you promised a storm. He’s just fetched them back.'
          : '',
      ].filter(Boolean);
    case 'STO-MTN-6':
      return [
        route('STO-CMP-5')[6] === '1'
          ? 'Lamis’s separate correction has nearly caught up with the chart.'
          : '',
        route('STO-MTN-4')[5] === '0'
          ? 'Everyone still remembers what happened when you promised a storm.'
          : '',
      ].filter(Boolean);
    case 'MAS-MTN':
      return [
        route('MAS-FRM')[9] === '2'
          ? 'The path from Adila’s window bends like the row you planted behind the shutters.'
          : '',
        route('STO-MTN-6')[7] === '1'
          ? 'Ruba remembers someone who said he understood a little too readily.'
          : '',
      ].filter(Boolean);
    case 'STO-CST-1':
      return [
        route('STO-MTN-6')[7]
          ? 'Ruba left the second column for you. The two voices from the pass came from somewhere here.'
          : '',
        route('STO-MTN-6')[6] === '2' ? 'Samir has kept his copy of the slate in his sleeve.' : '',
        route('MAS-FRM')[9] === '2'
          ? 'The miller has already told his brother why your wheat took a bend.'
          : '',
      ].filter(Boolean);
    case 'STO-CST-2':
      return [
        route('STO-CST-1')[9] === '0'
          ? 'Fadil still has a space for your mother. Here’s a first line waiting for someone else.'
          : '',
      ].filter(Boolean);
    case 'STO-CST-3':
      return [
        route('STO-MTN-5')[3] === '1'
          ? 'You held a slate up in the light so Layla could see the dots. Here the writing is high on a board.'
          : '',
      ].filter(Boolean);
    case 'STO-CST-4':
      return [
        route('STO-CST-3')[4] === '0'
          ? 'The last time you saw Layla she’d gone round to the far side of a rock.'
          : '',
        route('STO-MTN-6')[14]
          ? 'Ruba’s bag carried your question about the way down to the harbour.'
          : '',
      ].filter(Boolean);
    case 'STO-CST-5':
      return [
        route('STO-CST-1')[10] ? 'The knot Nadia knew is on the lining of your basket.' : '',
        route('STO-MKT-1')[6] === '1'
          ? 'There were forty guests in the market and Sanaa had the jar.'
          : '',
      ].filter(Boolean);
    case 'STO-CST-6':
      return [
        route('STO-CST-3')[9]
          ? 'Luay has begun calling the changes out along the lane. He passes Zaki every evening.'
          : '',
        route('STO-CMP-6')[8]
          ? 'Something you put under a stone in the Camp has made it here before you.'
          : '',
      ].filter(Boolean);
    case 'MAS-CST':
      return [
        route('STO-OAS-5')[4] === '2'
          ? 'Layla has never forgotten telling the class a story and having her secret told for her. Give her the choice this time.'
          : '',
        route('STO-CST-4')[9]
          ? 'You last saw Layla practise a letter where the sea would come and take it away.'
          : '',
      ].filter(Boolean);
    case 'STO-PAL-1':
      return [
        route('STO-FRM-2')[10] === '1'
          ? 'You left the board unchanged at the canal. Husam has brought a line to add.'
          : '',
        route('STO-FRM-2')[10] === '0'
          ? 'You asked for a little from each share. Husam wants it confirmed for another year.'
          : '',
        route('STO-MTN-6')[7] ? 'Husam of the trees. There was another Husam on the mountain.' : '',
      ].filter(Boolean);
    case 'STO-PAL-2':
      return [
        route('STO-MKT-3')[10] ? 'Nabil’s three repairs left their mark on the makers’ court.' : '',
        route('STO-MTN-5')[11]
          ? 'A cup was waiting on a hook behind a curtain. Remember who knocked?'
          : '',
      ].filter(Boolean);
    case 'STO-PAL-3':
      return [
        route('STO-LIB-6')[8]
          ? 'Remember the flood report and the soap. The scholar has heard both.'
          : '',
        route('STO-CST-2')[5]
          ? 'At the boatyard you learnt to describe a broken plank without having to name a culprit.'
          : '',
      ].filter(Boolean);
    case 'STO-PAL-4':
      return [
        route('STO-OAS-2')[11]
          ? 'At the storehouse you counted once and went back for the basket nobody counted.'
          : '',
        route('STO-CST-5')[12] ? 'A cup knocks against the inside of your basket.' : '',
      ].filter(Boolean);
    case 'STO-PAL-5':
      return [
        route('STO-LIB-3')[8] === '1'
          ? 'You spoke about a borrower in front of the other readers. Somebody at the door remembers.'
          : '',
        route('STO-PAL-2')[11]
          ? 'The man who mended the curtain has been asked to mend a cushion.'
          : '',
      ].filter(Boolean);
    case 'STO-PAL-6':
      return [
        route('STO-LIB-5')[8] === '1'
          ? 'Ghassan has the register you signed for the whole night.'
          : '',
        route('MAS-CST')[4] === '2' ? 'There were things you kept between you and Layla.' : '',
        route('STO-PAL-5')[10] ? 'A cushion by the door has come up to the audience hall.' : '',
      ].filter(Boolean);
    case 'MAS-PAL':
      return [
        route('STO-PAL-6')[12] === '1' ? 'You promised Hilal a place at the door.' : '',
        route('STO-PAL-4')[8]
          ? 'An ear of wheat in the stone. You could follow its shape with your eyes shut.'
          : '',
      ].filter(Boolean);
    default:
      return [];
  }
}
