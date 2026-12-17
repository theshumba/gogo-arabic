// The portrait is made here from the approved miniature sheet and the exact
// sentences the player selected. Browser shaping keeps the Arabic joined.
import { inks, swatch } from '../life/pixels.js';
import { cover, chosenLines, quoted } from './page.js';
import { folio, bookSlots } from './folio.js';
export function leafPortrait(s, family) {
  const page = document.createElement('canvas'),
    book = document.createElement('canvas');
  const w = 1240,
    h = 1850;
  page.width = w;
  page.height = h;
  book.width = 320;
  book.height = 224;
  folio(book.getContext('2d'), { hand: s.hand });
  const g = page.getContext('2d');
  g.imageSmoothingEnabled = false;
  const bg = s.hand === 1 ? inks.plum : swatch(13),
    accent = s.hand === 1 ? inks.red : inks.jade;
  function frame(x, y, a, b, c) {
    g.fillStyle = c;
    g.fillRect(x, y, a, b);
  }
  frame(0, 0, w, h, bg);
  frame(14, 14, w - 28, h - 28, inks.gold);
  frame(19, 19, w - 38, h - 38, accent);
  frame(29, 29, w - 58, h - 58, inks.cream);
  function text(raw, x, y, width, size, colour, dir = 'center') {
    g.font = '600 ' + size + 'px ' + family;
    g.direction = 'rtl';
    g.textAlign = dir;
    g.fillStyle = colour;
    g.fillText(raw, x, y, width);
  }
  text(cover.title[0], w / 2, 110, w - 200, 62, bg);
  text(cover.captions[s.hand][0], w / 2, 171, w - 200, 42, inks.ink);
  chosenLines(s).forEach((n, i) => {
    const q = quoted(i, n);
    const y = 204 + i * 181;
    frame(78, y - 7, w - 156, 2, inks.linen);
    const [u, v] = bookSlots[i];
    g.drawImage(book, u - 1, v - 1, 58, 68, w - 203, y + 13, 116, 136);
    const size = s.hand === 1 ? 48 : 44;
    g.font = '600 ' + size + 'px ' + family;
    const row = q.pair[0],
      max = w - 306;
    if (g.measureText(row).width <= max) text(row, w - 240, y + 94, max, size, inks.ink, 'right');
    else {
      const words = row.split(' ');
      let best = Infinity,
        segments;
      for (let j = 1; j < words.length; j++) {
        const parts = [words.slice(0, j).join(' '), words.slice(j).join(' ')];
        const larger = Math.max(...parts.map((p) => g.measureText(p).width));
        if (larger < best) {
          best = larger;
          segments = parts;
        }
      }
      text(segments[0], w - 240, y + 60, max, size, inks.ink, 'right');
      text(segments[1], w - 240, y + 133, max, size, inks.ink, 'right');
    }
  });
  frame(78, h - 204, w - 156, 2, inks.linen);
  text(cover.mark[0], w / 2, h - 132, w - 210, 46, bg);
  g.drawImage(book, 285, 184, 29, 26, w / 2 - 43, h - 114, 87, 78);
  return page.toDataURL('image/png');
}
