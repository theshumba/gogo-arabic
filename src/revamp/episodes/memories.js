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
    default:
      return [];
  }
}
