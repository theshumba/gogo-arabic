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
    default:
      return [];
  }
}
