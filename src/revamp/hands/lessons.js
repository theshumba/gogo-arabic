import { WORDS } from '../../data/opening/learning.js';
import { mix } from '../study/text.js';
import { ids } from './archive.js';
import { bowls } from './bowls.js';
import { teeth } from './teeth.js';
import { joins, extras, lines } from './joins.js';

function word(id) {
  if (extras[id]) {
    const [ar, tr, en] = extras[id];
    return { id, ar, tr, en };
  }
  const { ar, tr, en } = WORDS[id];
  return { id, ar, tr, en };
}
function rack(names) {
  return names.split(' ').map(word);
}
function hearing(id) {
  if (lines[id]) {
    const [line, at, tr, en, gloss] = lines[id];
    const ar = line.split(' ')[at].replace(/[.،؟]/gu, '');
    return { id, line, at, ar, tr, en, gloss, speaker: 'Arabic narrator' };
  }
  const w = word(id);
  return {
    ...w,
    line: w.ar,
    at: 0,
    gloss: w.en,
    speaker: id === 'myHouse' ? 'Arabic teacher' : undefined,
  };
}
export const lessons = [...bowls, ...teeth, ...joins].map((row, i) => {
  const [
    name,
    glyph,
    near,
    title,
    clue,
    search,
    copy,
    listen,
    deliver,
    request,
    answer,
    meaning,
    wrongOne,
    wrongTwo,
  ] = row;
  const id = ids[i],
    number = i + 1;
  const cards = rack(search);
  const mail = rack(deliver);
  return {
    id,
    name,
    number,
    glyph,
    near,
    title,
    clue,
    racks: [mix(cards.slice(0, 6), id), mix(cards.slice(6), id + 'b')],
    copy: rack(copy),
    listen: hearing(listen),
    send: mail[0],
    mail: mix(mail, id + 'd'),
    request,
    answer,
    meaning,
    feedback: { [mail[1].id]: wrongOne, [mail[2].id]: wrongTwo },
    marks: number >= 29 && number <= 32,
  };
});
