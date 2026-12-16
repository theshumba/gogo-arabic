import { jobs } from './occupations.js';
import { validCount } from './practice.js';

// Three lesson words for each story, anchored to the workshop's existing
// word list. The first also labels its piece in the keepsake cabinet.
const indices = [
  '012 304 210',
  '045 231 140',
  '603 243 713',
  '032 154 203',
  '246 365 416',
  '410 132 530',
  '401 243 102',
  '013 325 421',
  '024 125 420',
  '120 043 354',
  '104 301 205',
  '041 352 504',
  '150 340 510',
  '041 136 230',
  '205 340 520',
  '140 210 352',
  '201 315 405',
  '051 512 410',
  '153 350 425',
  '034 134 230',
  '305 401 254',
  '103 203 405',
  '013 213 510',
  '312 421 514',
  '104 320 654',
  '014 235 451',
  '013 125 320',
  '041 213 534',
  '023 402 520',
  '104 501 210',
  '012 120 354',
  '015 310 243',
  '032 103 452',
  '123 052 325',
  '105 041 450',
  '120 341 432',
  '041 150 340',
  '231 130 532',
  '120 310 241',
  '321 051 421',
  '015 213 340',
  '051 134 230',
];
export function wordForStory(job, spec, n = 0) {
  return job.words[Number(indices[job.index].split(' ')[spec][n])];
}
export function collected(books, id) {
  return (
    validCount(id) &&
    id < jobs.length * 3 &&
    books[Math.floor(id / 3)]?.workshops?.[id % 3]?.complete === 3
  );
}
export function cleanShelf(ids, books) {
  return Array.isArray(ids)
    ? Array.from(new Set(ids.filter((id) => collected(books, id)))).slice(0, 3)
    : [];
}
export function exhibit(state, id) {
  if (!collected(state.books, id)) return state;
  const shelf = state.shelf || [];
  if (shelf.includes(id)) return { ...state, shelf: shelf.filter((n) => n !== id) };
  if (shelf.length >= 3) return state;
  return { ...state, shelf: [...shelf, id] };
}
