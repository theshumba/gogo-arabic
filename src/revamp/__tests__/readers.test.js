import { expect, test } from 'vitest';
import { SPRING_ROUTE_LINES as lines } from '../../data/oasis/springRoute.js';
import { PHRASES } from '../../../experiments/five/shared/data.js';
import { pageVoice, voiceFor } from '../shell/sound.js';
import { itinerary } from '../thread/journal.js';

test('the family voices stay distinct from the teaching voices', () => {
  expect(pageVoice({ who: 'Fatima', ar: PHRASES.hadhaKhubz.ar, sound: 'hadhaKhubz' }).speaker).toBe(
    'Fatima'
  );
  for (const text of ['أُرِيدُ خُبْزًا مِنْ فَضْلِكِ', 'أُرِيدُ مَاءً مِنْ فَضْلِكِ']) {
    expect(voiceFor('', text, 'Player').speaker).toBe('Player');
  }
  expect(itinerary('HOME-1')[0].reading.ar).toContain('قَابَلْتِ');
});
test('the waterfall has a narrator but no isolated voice for behind', () => {
  const line = pageVoice({
    who: 'Khadija',
    ar: lines.springRouteBehind.ar,
    sound: 'springRouteBehind',
  });
  expect(line.speaker).toBe('Arabic narrator');
  expect(line.text).toBe(lines.springRouteBehind.ar);
  expect(line.modelId).toBe('eleven_v4');
  expect(voiceFor('khalf', 'خَلْفَ')).toBeFalsy();
  expect(voiceFor('springRouteBehind', lines.springRouteBehindFalls.ar)).toBeFalsy();
  expect(voiceFor('springRouteWhere', lines.springRouteWhere.ar, 'Player')).toBeFalsy();
});
