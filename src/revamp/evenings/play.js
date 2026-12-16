import { compareWritten, canonical } from '../study/text.js';
import { eveningPlaces, homecoming } from '../story/rooftops.js';
import { fresh, validId } from './log.js';
import { library, books } from './catalogue.js';

import { worldOf, worldById, isReached } from '../atlas.js';
import { neighbours } from './tales/neighbours.js';

import { palaceButton } from './tales/coast/letters.js';
// Only the final exchange changes. Keep each conversation stable during the retelling.
const shakir = { ...library['EVE-CST-09'], ...palaceButton };
const lubaba = { ...library['EVE-CST-22'], listener: 'Lubaba' };
export function withAudience(book, files) {
  if (!book) return book;
  const file = files?.[book.id];
  if (book.id === shakir.id && file?.audience === 'Shakir') return shakir;
  if (book.id === lubaba.id && file?.ending === 0) return lubaba;
  return book;
}
export const atPalace = (opening, placeId) =>
  isReached(worldById('palace'), opening, placeId) ||
  !!(opening?.facts?.boundManuscript || opening?.facts?.royalMasterPassed);
export function nextDoor(id, files) {
  const pair = neighbours[id];
  if (!pair) return null;
  const other = files[pair.sibling];
  return {
    book: withAudience(library[pair.sibling], files),
    clue: openTo(files, pair.sibling) ? null : eveningPlaces[pair.sibling]?.clue,
    news: isDone(other) ? pair.news[other.ending] : null,
  };
}

export const openTo = (files, id) => validId(id) && (!eveningPlaces[id] || !!files[id]);
export const isDone = (file) => file?.ending != null;
export const regions = {
  OAS: { id: 'oasis', name: 'Oasis' },
  LIB: { id: 'library', name: 'Library' },
  MKT: { id: 'market', name: 'Marketplace' },
  FRM: { id: 'farm', name: 'Farmland' },
  CMP: { id: 'camp', name: 'Camp' },
  MTN: { id: 'mountain', name: 'Mountain' },
  CST: { id: 'coast', name: 'Coast' },
  PAL: { id: 'palace', name: 'Palace' },
  HOM: { id: 'home', name: 'Home' },
};
export function shelves(opening, placeId, files) {
  const home = homecoming(opening?.facts);
  const earned = Object.keys(regions).filter((code) => {
    if (code === 'HOM') return home || Object.keys(files).some((id) => library[id]?.world === code);
    const world = worldById(regions[code].id);
    return (
      isReached(world, opening, placeId) ||
      opening?.facts?.[world.master.fact] ||
      opening?.facts?.boundManuscript ||
      Object.keys(files).some((id) => library[id]?.world === code)
    );
  });
  return {
    earned,
    local:
      home && worldOf(placeId)?.id === 'oasis'
        ? 'HOM'
        : earned.find((code) => regions[code].id === worldOf(placeId)?.id),
  };
}
export function invitation(files, current, world = library[current]?.world || 'OAS') {
  const free = books.filter((b) => b.world === world && openTo(files, b.id));
  return (
    free.find((b) => b.id === current && !isDone(files[b.id])) ||
    free.find((b) => files[b.id] && !isDone(files[b.id])) ||
    free.find((b) => !isDone(files[b.id])) ||
    free.find((b) => b.id === current) ||
    free[0]
  );
}
export function progress(file, book) {
  if (!file) return 'New';
  if (isDone(file)) return 'Retold';
  if (file.page < 8) return 'Read ' + (file.page + 1) + ' of 8';
  if (file.turn < 6) return 'Retell ' + (file.turn + 1) + ' of 6';
  if (Array.isArray(book?.proof?.right) && !file.proven)
    return book.proof.heading + ' · ' + (file.slate.length + 1) + ' of ' + book.proof.right.length;
  return book?.proof && !file.proven ? book.proof.heading : 'Last question';
}
export function spoken(turn, slate) {
  return [...slate].map((i) => turn.choices[i]).join(' ');
}
// This compares a particular line from the notebook, not arbitrary Arabic speech.
// Keep typed content entirely out of the event log, the archive and the save.
export function attempt(turn, slate, typed) {
  const answer = typed ?? spoken(turn, slate);
  const result = compareWritten(answer, turn.ar);
  if (result === 'exact' || result === 'letters') return { ok: true, result };
  const words = ' ' + canonical(answer, false) + ' ';
  if (words.includes(' ' + canonical(turn.choices[3], false) + ' '))
    return { ok: false, message: turn.repair };
  return {
    ok: false,
    message:
      typed == null
        ? 'You have the right pieces. Try the order in the notebook.'
        : 'This differs from the notebook. Show its line to compare the words.',
  };
}
export function action(log, event) {
  const { type, value } = event;
  const arriving = type === 'visit' || type === 'street';
  const id = arriving ? value : log.current;
  if (!validId(id) || (!openTo(log.files, id) && type !== 'street')) return log;
  const file = log.files[id] || fresh();
  const { turn, page, slate } = file;
  const amend = (changes) => ({
    ...log,
    rev: log.rev + 1,
    current: id,
    files: { ...log.files, [id]: { ...file, ...changes } },
  });
  if (arriving) return log.current === id ? log : amend({});
  if (isDone(file)) return log;
  if (type === 'help') {
    const help = file.help | (1 << (page + turn + (file.proven ? 1 : 0)));
    return help === file.help ? log : amend({ help });
  }
  if (page === 7 && id === 'EVE-CST-09' && type === 'shakir')
    return amend({ page: 8, audience: 'Shakir' });
  if (page < 8) return type === 'next' ? amend({ page: page + 1 }) : log;
  if (turn === 6 && library[id].proof && !file.proven) {
    const proof = library[id].proof;
    if (Array.isArray(proof.right)) {
      const at = slate.length;
      if (type !== proof.method || value !== proof.right[at]) return log;
      return at + 1 === proof.right.length
        ? amend({ slate: '', proven: true })
        : amend({ slate: slate + at });
    }
    if (proof.note.sequence) {
      if (type === 'card' && typeof value === 'string' && /^[0-2]$/.test(value)) {
        const at = slate.indexOf(value);
        return amend({ slate: at < 0 ? slate + value : slate.slice(0, at) });
      }
      if (type === 'prove' && value === slate && slate.length === 3) {
        const missed = [...slate].findIndex((v, i) => v !== proof.right[i]);
        if (missed >= 0) return amend({ slate: slate.slice(0, missed) });
      } else return log;
    }
    return type === 'prove' && value === proof.right ? amend({ proven: true, slate: '' }) : log;
  }
  if (turn === 6)
    return type === 'end' && (value === 0 || value === 1) ? amend({ ending: value }) : log;
  if (type === 'undo' && slate) return amend({ slate: slate.slice(0, -1) });
  if (
    type === 'tile' &&
    slate.length < 3 &&
    typeof value === 'string' &&
    /^[0-3]$/.test(value) &&
    !slate.includes(value)
  )
    return amend({ slate: slate + value });
  if (type === 'answer' && (typeof value === 'string' || (value == null && slate.length === 3))) {
    if (attempt(library[id].turns[turn], slate, value).ok)
      return amend({
        turn: turn + 1,
        slate: '',
        typed: file.typed | (value == null ? 0 : 1 << turn),
      });
    return amend({ slate: '', repair: file.repair | (1 << turn) });
  }
  return log;
}
