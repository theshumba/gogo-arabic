// Inclusive ticks from six to eight. Afternoon and overnight readings would
// need a new scene. These are appointments inside Khadija’s story only.
const fullHours = ['السَّادِسَةُ', 'السَّابِعَةُ', 'الثَّامِنَةُ'];
const names = ['six', 'seven', 'eight'];
const parts = [
  ['', 'o’clock'],
  ['وَخَمْسُ دَقَائِقَ', 'Five past'],
  ['وَعَشْرُ دَقَائِقَ', 'Ten past'],
  ['وَالرُّبْعُ', 'Quarter past'],
  ['وَالثُّلُثُ', 'Twenty past'],
  ['وَخَمْسٌ وَعِشْرُونَ دَقِيقَةً', 'Twenty-five past'],
  ['وَالنِّصْفُ', 'Half past'],
  ['إِلَّا خَمْسًا وَعِشْرِينَ دَقِيقَةً', 'Twenty-five to'],
  ['إِلَّا ثُلُثًا', 'Twenty to'],
  ['إِلَّا رُبْعًا', 'Quarter to'],
  ['إِلَّا عَشْرَ دَقَائِقَ', 'Ten to'],
  ['إِلَّا خَمْسَ دَقَائِقَ', 'Five to'],
];
export const times = Array.from({ length: 25 }, (_, i) => {
  const minute = i % 12,
    hour = Math.floor(i / 12),
    spoken = hour + Number(minute > 6),
    [part, phrase] = parts[minute];
  const digits = String(6 + hour) + ':' + String(minute * 5).padStart(2, '0');
  const ar = 'السَّاعَةُ ' + fullHours[spoken] + (minute ? ' ' + part : '');
  const en = minute
    ? phrase + ' ' + names[spoken]
    : names[spoken][0].toUpperCase() + names[spoken].slice(1) + ' ' + phrase;
  return { ar, en, digits };
});
export const places = [
  'At the mill',
  'The bakery',
  'In the schoolyard',
  'The bridge',
  'The clock shop',
  'At the flagpole',
];
// Four visits to each location. Practise
// the difference between half past, past and to. Each shortcut can
// also be reached using the five-minute buttons.
export function adjust(chosen, amount) {
  if (
    !Number.isInteger(chosen) ||
    chosen < 0 ||
    chosen >= times.length ||
    ![-12, -3, -1, 1, 3, 12].includes(amount)
  )
    return chosen;
  return Math.max(0, Math.min(times.length - 1, chosen + amount));
}
export const durations = [
  { ar: 'خَمْسُ دَقَائِقَ', en: 'Five minutes' },
  { ar: 'عَشْرُ دَقَائِقَ', en: 'Ten minutes' },
  { ar: 'رُبْعُ سَاعَةٍ', en: 'A quarter of an hour' },
  { ar: 'ثُلُثُ سَاعَةٍ', en: 'Twenty minutes' },
  { ar: 'خَمْسٌ وَعِشْرُونَ دَقِيقَةً', en: 'Twenty-five minutes' },
  { ar: 'نِصْفُ سَاعَةٍ', en: 'Half an hour' },
  { ar: 'خَمْسٌ وَثَلَاثُونَ دَقِيقَةً', en: 'Thirty-five minutes' },
  { ar: 'أَرْبَعُونَ دَقِيقَةً', en: 'Forty minutes' },
  { ar: 'ثَلَاثَةُ أَرْبَاعِ سَاعَةٍ', en: 'Three quarters of an hour' },
  { ar: 'خَمْسُونَ دَقِيقَةً', en: 'Fifty minutes' },
  { ar: 'خَمْسٌ وَخَمْسُونَ دَقِيقَةً', en: 'Fifty-five minutes' },
  { ar: 'سَاعَةٌ وَاحِدَةٌ', en: 'One hour' },
];
