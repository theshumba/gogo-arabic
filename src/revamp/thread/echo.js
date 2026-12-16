// Quote a decision only if the player actually made it. No branch selected by
// the game can silently turn into the learner’s account of what happened.
export function echo(v, j, opening) {
  const f = opening?.facts || {};
  const pick = (id) => j.records[id]?.pick ?? -1;
  const happened = (id) => pick(id) >= 0;
  const { s, r, at } = v;
  if (v.done || (!r.step && v.phase === 'decision')) return '';
  switch (s.id) {
    case 'OAS-1':
      return r.step > 1 && f.guidedSami
        ? 'You helped Sami find this word by the well. Sahla needs it out here.'
        : '';
    case 'OAS-2':
      return r.step && f.loafLayla
        ? 'Layla was with you on the way home.'
        : r.step && f.loafShared
          ? 'The other half went to Hassan.'
          : '';
    case 'LIB-1':
      return r.step && f.sawLoaf
        ? 'The book was beside your bed, one floor above Mum’s hidden breakfast.'
        : '';
    case 'MKT-1':
      return r.step === 1
        ? r.pick === 2
          ? 'Munawar lets you ask him to repeat all three instructions.'
          : r.pick === 1
            ? 'Rida takes one last spoonful for the driver.'
            : 'Mazhar has written down how often to feed the jar.'
        : '';
    case 'CMP-1':
      return happened('MKT-5')
        ? 'There is a line of green thread along the cuff, just like the one in the borrowed coat.'
        : '';
    case 'CMP-3':
      return [
        pick('MKT-6') === 0 ? 'Your clay nail is holding the corner down.' : '',
        pick('LIB-4') === 0
          ? 'Lamis remembers the blank hour. She takes your word for it.'
          : pick('LIB-4') === 1
            ? 'Lamis remembers the copied hour. She goes up to check the view herself.'
            : '',
      ]
        .filter(Boolean)
        .join(' ');
    case 'MTN-1':
      return !r.step && pick('CMP-3') === 1
        ? 'Mariam says that second hill cost her an extra mile.'
        : r.step === 1 && pick('MTN-5') === 1
          ? 'Rana remembers the storm that never came. She wants to hear this twice.'
          : '';
    case 'MTN-2':
      return r.step && happened('MTN-3')
        ? 'There are two Laylas on this shore. You remember the letter.'
        : '';
    case 'MTN-3':
      return r.step && happened('MTN-2')
        ? pick('MTN-2') === 0
          ? 'The Layla you need is the one you called “There’s room” to.'
          : 'You once called “Who’s there?” to the other Layla through a curtain.'
        : '';
    case 'MTN-4':
      return pick('MKT-4') === 0
        ? 'Kamal has come up on the seat you gave him.'
        : pick('MKT-4') === 1
          ? 'Kamal is still carrying the blanket you sent him.'
          : '';
    case 'CST-3':
      return pick('OAS-5') === 0
        ? 'Layla used to tell you stories from memory up by the north road.'
        : pick('OAS-5') === 1
          ? 'This time she turns both books upside down herself.'
          : '';
    case 'CST-5':
      return r.step && happened('OAS-7')
        ? 'The other copy mentions Adil’s shoes. You have heard a different account of this fountain before.'
        : '';
    case 'PAL-1':
      return r.step && happened('OAS-4')
        ? 'Yahya comes to the door carrying his own sheet. He will read if the first line can be just for you.'
        : '';
    case 'PAL-2':
      return pick('FRM-1') === 0
        ? 'Husam wants the white stone rule in writing before next year.'
        : pick('FRM-1') === 1
          ? 'Husam has written down what happened on the cloudy day.'
          : '';
    case 'PAL-4':
      return [
        happened('OAS-8') ? 'Hazim leaves a spare bucket at the new door.' : '',
        r.step && happened('MKT-1')
          ? [
              'Mazhar’s careful measurements are on Lubaba’s jar.',
              'Every kitchen on the shore sent a spoonful back.',
              'The boatman’s little cradle is under the bowl.',
            ][pick('MKT-1')]
          : '',
      ]
        .filter(Boolean)
        .join(' ');
    case 'PAL-5':
      return r.step && happened('MTN-2')
        ? 'The patch has a familiar snag at the point where Layla lifted the curtain.'
        : '';
    case 'HOME-2':
      return happened('CST-1')
        ? 'The ear of wheat is still beside the open line. Fadil has been waiting for this evening.'
        : '';
    case 'HOME-4':
      return pick('LIB-3') === 1
        ? 'Mazin sent her five short words. She has come to see for herself.'
        : pick('LIB-3') === 0
          ? 'His mother waited for the weather to cool, as her letter promised.'
          : '';
    case 'HOME-3':
      return (
        {
          'record-room': happened('CST-2') ? 'Zaki’s name is on the passenger list.' : '',
          'rest-house': happened('MTN-4')
            ? 'Kamal and Latifa have set your place between them.'
            : '',
          'camp-arrival': happened('CMP-2')
            ? 'Rania pours into the blue cup. Sahm sits beside her.'
            : '',
          'sorting-yard': happened('FRM-2')
            ? pick('FRM-2') === 0
              ? 'Nuh’s row is still straight.'
              : 'The children show you the elbow in Nuh’s row.'
            : '',
          'evening-square': happened('MKT-7')
            ? pick('MKT-7') === 0
              ? 'The grass is worn through between the two shops.'
              : 'You can read the broken sign across two doors now.'
            : '',
          'library-court': happened('LIB-2') ? 'Basil and Nadim are working at the same desk.' : '',
          'village-corner': f.guidedSami
            ? 'Once he waited for you to show him. Now the traveller waits for him.'
            : '',
        }[at.place] || ''
      );
  }
  return '';
}
export function lastLine(v, j) {
  const choice = v.choice;
  if (!v.done || !choice) return '';
  const s = v.s.id;
  const pick = (id) => j.records[id]?.pick;
  const ending = choice.ending;
  if (s === 'PAL-4' && pick('FRM-4') === 1)
    return ending + ' Layla carries a slice of the long loaf on her shoulder.';
  if (s === 'HOME-4' && pick('PAL-3') != null)
    return (
      ending +
      (pick('PAL-3') === 0
        ? ' You stitch an ear of wheat in the plain corner.'
        : ' You stitch your loop into the plain corner.')
    );
  if (s === 'PAL-1' && pick('LIB-1') === 1 && v.r.pick === 0)
    return 'You tell the camel story from memory while a child holds the book upside down. Halfway through she turns it round for you.';
  return ending;
}
