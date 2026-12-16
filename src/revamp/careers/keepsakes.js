// Tiny enamel scenes for the maker's cabinet. The scenes are drawn on
// the same sixteen-pixel grid as the room. The order follows the chapters.
import { inks, tools, ornament } from '../life/pixels.js';
const {
  ink,
  edge,
  oak,
  sand,
  cream,
  glint,
  gold,
  rust,
  red,
  violet,
  night,
  grey,
  limestone,
  leaf,
  pine,
  green,
  lime,
  jade,
  sea,
  water,
  air,
  plum,
  linen,
  blush,
  shade,
} = inks;
export function keepsake(g, id, x = 0, y = 0) {
  g.save();
  g.translate(x, y);
  const t = tools(g);
  const { r, line, box, dot, gem, oval, tile } = t;
  const mark = (n, x, y, c) => ornament(t, n, x, y, c, false);
  const row = (xs, f) => xs.forEach((x, i) => f(x, i));
  const tray = (y = 12) => {
    box(1, y, 14, 3, oak);
    r(2, y, 12, 1, sand);
  };
  const plank = (x, y, w, c) => {
    box(x, y, w, 4, c);
    r(x + 1, y + 1, w - 2, 1, cream);
  };
  const loaf = (x, y, c = sand) => {
    oval(x, y, 3, 2, ink);
    oval(x, y, 2, 1, c);
    dot(x - 1, y - 1, cream);
    dot(x + 1, y - 1, cream);
  };
  const bun = (x, y, n) => {
    for (let k = 0; k < n; k++) loaf(x, y - k * 2);
  };
  const paper = (x = 2, y = 1, w = 12, h = 14, c = cream) => {
    box(x, y, w, h, c);
    r(x + 1, y + 1, w - 2, 1, glint);
    for (let j = 4; j < h - 2; j += 3) r(x + 2, y + j, w - 4, 1, linen);
  };
  const cover = (x, y, c, w = 6, h = 11) => {
    box(x, y, w, h, c);
    r(x + 2, y + 1, 1, h - 2, ink);
    r(x + 3, y + 3, w - 4, 2, gold);
  };
  const paperclip = (x, y, c) => {
    box(x, y, 4, 4, c);
    dot(x + 1, y + 1, glint);
  };
  const list = (c, n = 3) => {
    paper();
    r(4, 3, 8, 2, c);
    for (let j = 0; j < n; j++) {
      dot(4, 7 + j * 2, c);
      r(6, 7 + j * 2, 5, 1, oak);
    }
  };
  const field = (c = leaf) => {
    box(1, 3, 14, 11, cream);
    for (let i = 0; i < 3; i++) r(3 + i * 4, 5, 2, 7, c);
  };
  const stripe = (x, y, w, h, c, u = cream, k = 0) => {
    box(x, y, w, h, c);
    tile(x + 1, y + 1, w - 2, h - 2, k, c, u);
    r(x + 1, y + 1, w - 2, 1, glint);
  };
  const stone = (x, y, c) => {
    box(x, y, 6, 5, c);
    r(x + 1, y + 1, 2, 1, glint);
  };
  const lines = (a, c = rust) => {
    for (let i = 1; i < a.length; i++) line(...a[i - 1], ...a[i], c);
  };
  const diagram = (a, c = rust) => {
    paper(1, 2, 14, 12);
    lines(a, c);
    gem(...a[0], jade);
    gem(...a.at(-1), red);
  };
  const clock = (c = jade, h = 1) => {
    oval(8, 8, 7, 7, ink);
    oval(8, 8, 6, 6, c);
    oval(8, 8, 5, 5, cream);
    for (const i of [-4, 4]) {
      dot(8, 8 + i, oak);
      dot(8 + i, 8, oak);
    }
    line(8, 8, 8, 4, ink);
    line(8, 8, 8 + 3 * h, 10, ink);
    dot(8, 8, red);
  };
  const jar = (x, y, c) => {
    box(x - 2, y - 8, 5, 3, oak);
    box(x - 3, y - 6, 7, 7, c);
    r(x - 2, y - 4, 5, 2, cream);
    dot(x, y - 4, edge);
  };
  const seat = (x, y, c) => {
    box(x, y - 5, 6, 6, c);
    r(x, y - 1, 6, 2, edge);
    r(x, y + 1, 1, 2, ink);
    r(x + 5, y + 1, 1, 2, ink);
  };
  const sack = (x, y, c) => {
    box(x - 1, y - 8, 3, 3, c);
    box(x - 2, y - 6, 5, 7, linen);
    r(x - 1, y - 5, 3, 2, c);
  };
  const load = (c = oak) => {
    tray(10);
    for (const x of [4, 11]) {
      oval(x, 13, 2, 2, ink);
      dot(x, 13, sand);
    }
    box(2, 5, 12, 6, c);
  };
  const rail = (y = 3) => {
    r(1, y, 14, 2, ink);
    r(2, y, 12, 1, sand);
  };
  const basket = (y, c) => {
    box(2, y, 12, 6, oak);
    r(1, y, 14, 2, ink);
    r(2, y, 12, 1, c);
    for (const x of [4, 7, 10]) r(x, y + 2, 1, 3, sand);
  };
  const mountain = (c = jade, d = air) => {
    box(1, 2, 14, 12, d);
    for (let i = 0; i < 6; i++) r(6 - i, 6 + i, 2 * i + 1, 1, c);
    for (let i = 0; i < 4; i++) r(11 - i, 8 + i, 2 * i + 1, 1, pine);
    line(4, 8, 6, 6, glint);
    dot(7, 7, glint);
  };
  const stand = (c = oak) => {
    plank(1, 3, 14, c);
    r(3, 7, 2, 7, edge);
    r(11, 7, 2, 7, edge);
  };
  const sail = (c = cream) => {
    r(7, 1, 1, 11, ink);
    for (let j = 0; j < 8; j++) {
      r(6 - Math.floor(j * 0.7), 2 + j, 1 + Math.floor(j * 0.7), 1, c);
      r(8, 3 + j, 1 + Math.floor(j / 2), 1, water);
    }
    line(6, 2, 1, 9, edge);
    line(8, 3, 12, 10, jade);
  };
  const seal = (x, y, c = red) => {
    oval(x, y, 2, 2, ink);
    gem(x, y, c);
    dot(x, y, cream);
  };
  const jug = (c) => {
    oval(8, 9, 5, 5, ink);
    oval(8, 9, 4, 4, c);
    box(5, 3, 7, 4, c);
    r(5, 9, 7, 1, cream);
    r(7, 9, 3, 2, gold);
  };
  const wheel = (x, y, c) => {
    oval(x, y, 3, 3, ink);
    oval(x, y, 2, 2, c);
    gem(x, y, sand);
    dot(x, y, ink);
  };
  const arch = (x, y, c) => {
    box(x, y, 7, 10, c);
    r(x + 2, y + 4, 3, 6, edge);
    r(x + 3, y + 3, 1, 1, edge);
  };
  const lamp = (x, y, c = gold) => {
    box(x - 2, y - 6, 5, 7, c);
    r(x - 1, y - 7, 3, 1, ink);
    r(x, y - 4, 1, 3, glint);
  };
  const cabinet = () => {
    switch (id) {
      // Food hall
      case 0:
        tray();
        bun(4, 10, 3);
        bun(11, 10, 2);
        break;
      case 1:
        tray();
        oval(8, 8, 6, 4, ink);
        oval(8, 8, 5, 3, sand);
        for (const u of [5, 8, 11]) {
          dot(u, 7, edge);
          dot(u, 9, edge);
        }
        break;
      case 2:
        box(2, 4, 12, 11, rust);
        r(3, 9, 10, 5, ink);
        for (const u of [4, 8, 11]) gem(u, 12, gold);
        mark('Teapot', 8, 8, sea);
        break;
      case 3:
        sack(4, 11, rust);
        sack(11, 11, jade);
        sack(8, 14, plum);
        break;
      case 4:
        clock(oak, -1);
        mark('Book', 8, 15);
        break;
      case 5:
        rail(6);
        rail(12);
        for (const u of [2, 7, 11]) {
          paperclip(u, 2, jade);
          paperclip(u, 8, red);
        }
        break;
      case 6:
        plank(1, 10, 14, oak);
        plank(5, 6, 10, oak);
        mark('Fruit bowl', 9, 7);
        mark('Teacup', 5, 12);
        break;
      case 7:
        tray();
        jar(4, 11, rust);
        jar(11, 11, jade);
        r(3, 6, 3, 1, gold);
        r(10, 6, 3, 1, gold);
        break;
      case 8:
        seat(1, 11, jade);
        seat(9, 11, rust);
        mark('Date plate', 8, 9);
        break;
      case 9:
        tray();
        mark('Teapot', 9, 9, sea);
        mark('Teacup', 5, 12);
        r(1, 11, 14, 1, gold);
        break;
      case 10:
        mark('Date plate', 6, 8);
        mark('Date plate', 10, 12);
        mark('Date plate', 5, 15);
        break;
      case 11:
        seat(5, 12, sea);
        rail(2);
        r(2, 4, 12, 3, green);
        for (const u of [3, 6, 9, 12]) r(u, 4, 1, 4, cream);
        break;
      case 12:
        jar(5, 13, rust);
        jar(11, 11, water);
        line(11, 3, 14, 1, ink);
        gem(14, 1, sand);
        break;
      case 13:
        basket(9, leaf);
        for (const u of [3, 7, 11]) {
          oval(u + 1, 7, 2, 2, rust);
          dot(u, 6, gold);
        }
        gem(8, 4, green);
        break;
      case 14:
        rail(13);
        for (const u of [2, 7, 11]) {
          box(u, 5, 4, 8, sea);
          r(u + 1, 8, 2, 2, cream);
        }
        break;
      case 15:
        tray();
        oval(7, 9, 6, 3, ink);
        oval(7, 9, 5, 2, water);
        oval(7, 8, 5, 2, cream);
        gem(7, 8, leaf);
        mark('Teacup', 11, 13);
        break;
      case 16:
        box(1, 3, 14, 9, edge);
        box(3, 4, 10, 7, sand);
        mark('Teacup', 5, 9);
        mark('Teacup', 11, 9);
        r(2, 10, 12, 1, jade);
        break;
      case 17:
        stand();
        stripe(2, 4, 12, 6, plum, gold, 1);
        mark('Fruit bowl', 8, 8);
        break;
      // Field and garden
      case 18:
        field(leaf);
        row([2, 6, 10], (u, j) => {
          box(u, 6, 4, 5, sand);
          r(u, 5, 4, 2, [red, jade, violet][j]);
        });
        break;
      case 19:
        rail(12);
        mark('Blossom', 4, 13);
        mark('Cut roses', 11, 13);
        gem(8, 4, glint);
        break;
      case 20:
        cover(3, 2, plum, 10, 12);
        seal(9, 9, gold);
        break;
      case 21:
        field(oak);
        for (let j = 0; j < 3; j++) for (const u of [4, 8, 12]) dot(u, j * 2 + 6, lime);
        break;
      case 22:
        load();
        sack(5, 10, gold);
        sack(10, 10, green);
        break;
      case 23:
        stone(2, 3, green);
        stone(8, 3, sand);
        stone(2, 8, leaf);
        stone(8, 8, linen);
        break;
      case 24:
        box(1, 1, 14, 13, air);
        r(7, 2, 1, 10, oak);
        rail(12);
        mark('Blossom', 8, 12, rust);
        break;
      case 25:
        stripe(1, 2, 6, 12, jade, cream, 2);
        stripe(5, 8, 10, 6, jade, cream, 1);
        gem(4, 10, gold);
        break;
      case 26:
        rail(2);
        for (let j = 0; j < 12; j++) r(2 + j, 3, 1, 3 + (j % 2), j % 2 ? green : leaf);
        seat(4, 12, linen);
        break;
      case 27:
        r(6, 3, 2, 12, oak);
        for (const a of [1, 4, 10, 13]) line(7, 2, a, 4 + (a % 3), leaf);
        box(7, 7, 7, 5, sand);
        r(9, 9, 3, 1, edge);
        break;
      case 28:
        basket(9, gold);
        row([4, 8, 12], (u, j) => {
          oval(u, 7, 2, 2, j === 1 ? red : green);
          dot(u - 1, 6, cream);
        });
        break;
      case 29:
        basket(8, jade);
        oval(8, 7, 6, 3, ink);
        oval(8, 7, 5, 2, sand);
        gem(8, 6, jade);
        break;
      case 30:
        stand();
        box(3, 9, 10, 6, limestone);
        r(4, 10, 8, 2, sea);
        r(7, 5, 1, 5, edge);
        paperclip(6, 8, oak);
        break;
      case 31:
        field(water);
        for (let i = 0; i < 4; i++) plank(i * 2 + 1, 5 + i * 2, 7, limestone);
        break;
      case 32:
        box(1, 2, 14, 12, air);
        r(2, 8, 12, 5, sea);
        r(5, 4, 2, 4, edge);
        r(5, 8, 2, 3, jade);
        r(4, 10, 5, 1, water);
        break;
      case 33:
        stand();
        box(1, 7, 14, 6, sand);
        line(2, 8, 12, 11, oak);
        line(2, 11, 12, 8, oak);
        break;
      case 34:
        diagram(
          [
            [3, 10],
            [3, 6],
            [12, 6],
            [12, 10],
          ],
          sea
        );
        r(4, 9, 7, 2, jade);
        break;
      case 35:
        list(leaf);
        r(6, 8, 6, 1, rust);
        r(6, 10, 4, 1, rust);
        mark('Thread', 11, 14, leaf);
        break;
      case 36:
        rail(13);
        for (const u of [1, 6, 11]) {
          box(u, 5, 4, 8, oak);
          r(u, 5, 4, 2, green);
          dot(u + 2, 9, cream);
        }
        break;
      case 37:
        rail(3);
        for (const u of [2, 6, 10]) {
          line(u, 4, u, 12, oak);
          line(u + 2, 5, u + 2, 12, edge);
          gem(u + 1, 12, gold);
        }
        break;
      case 38:
        row([2, 5, 1], (u, j) => {
          plank(u, 3 + j * 4, 10, j === 1 ? cream : linen);
          r(u + 5, 3 + j * 4, 2, 4, j === 1 ? leaf : rust);
        });
        break;
      case 39:
        mountain();
        oval(5, 5, 3, 1, glint);
        oval(11, 6, 2, 1, cream);
        dot(8, 4, water);
        break;
      case 40:
        box(4, 2, 8, 12, water);
        r(5, 8, 6, 5, sea);
        for (let j = 0; j < 4; j++) r(5, j * 2 + 4, j % 2 ? 3 : 2, 1, ink);
        break;
      case 41:
        mountain();
        r(8, 1, 1, 10, ink);
        r(8, 1, 6, 2, red);
        r(8, 4, 4, 1, gold);
        break;
      // Makers
      case 42:
        rail(7);
        rail(13);
        mark('Water jug', 9, 8);
        mark('Teacup', 4, 13);
        mark('Teacup', 11, 13);
        break;
      case 43:
        box(2, 1, 12, 14, oak);
        stripe(4, 3, 8, 7, edge, sand);
        gem(10, 11, gold);
        break;
      case 44:
        stand();
        plank(0, 3, 8, sand);
        plank(8, 3, 8, oak);
        r(7, 3, 2, 4, gold);
        break;
      case 45:
        jug(sea);
        box(5, 1, 7, 3, water);
        break;
      case 46:
        box(1, 5, 6, 7, sand);
        jug(rust);
        break;
      case 47:
        oval(8, 8, 7, 7, ink);
        oval(8, 8, 6, 6, jade);
        oval(8, 8, 4, 4, water);
        lines(
          [
            [4, 4],
            [9, 8],
            [6, 13],
          ],
          cream
        );
        line(9, 8, 13, 6, glint);
        gem(6, 8, jade);
        break;
      case 48:
        row([4, 11, 7], (u, j) => {
          oval(u, j === 2 ? 10 : 6, 3, 3, ink);
          oval(u, j === 2 ? 10 : 6, 2, 2, [cream, grey, linen][j]);
        });
        break;
      case 49:
        mark('Thread', 6, 10, water);
        mark('Thread', 11, 14, cream);
        line(6, 4, 12, 2, jade);
        break;
      case 50:
        stripe(1, 2, 14, 12, plum, gold, 1);
        r(2, 7, 12, 3, jade);
        for (const u of [4, 8, 12]) gem(u, 8, cream);
        break;
      case 51:
        stripe(1, 4, 14, 6, jade, cream, 2);
        stripe(7, 2, 6, 12, rust, gold, 0);
        break;
      case 52:
        stripe(2, 2, 12, 9, sea, water, 3);
        plank(3, 10, 10, jade);
        r(4, 12, 8, 1, gold);
        break;
      case 53:
        stripe(1, 2, 14, 12, oak, linen, 4);
        stripe(5, 5, 8, 7, red, blush, 1);
        break;
      case 54:
        for (let j = 0; j < 4; j++) plank(4 - j, j * 2 + 2, 8 + j * 2, j === 2 ? water : rust);
        rail(12);
        break;
      case 55:
        stand();
        box(2, 5, 6, 7, water);
        box(8, 5, 6, 7, cream);
        r(4, 7, 2, 3, jade);
        r(10, 7, 2, 3, rust);
        break;
      case 56:
        row([1, 6, 11], (u, j) => stripe(u, 4, 4, 9, [jade, sea, air][j], glint, 3));
        break;
      case 57:
        stripe(1, 3, 10, 10, rust, gold, 1);
        stripe(8, 7, 7, 7, plum, cream);
        break;
      case 58:
        rail(1);
        for (const u of [2, 11]) stripe(u, 3, 4, 11, plum, gold, 2);
        r(1, 7, 14, 1, gold);
        break;
      case 59:
        box(1, 6, 14, 9, oak);
        stripe(3, 2, 10, 9, sea, cream);
        plank(2, 10, 12, edge);
        gem(7, 12, gold);
        break;
      case 60:
        plank(1, 6, 14, oak);
        box(5, 7, 6, 5, gold);
        r(6, 8, 4, 2, edge);
        dot(8, 10, glint);
        break;
      case 61:
        stand();
        plank(2, 5, 12, sea);
        plank(3, 9, 10, leaf);
        r(5, 7, 6, 1, glint);
        r(5, 11, 6, 1, cream);
        break;
      case 62:
        box(3, 4, 10, 10, oak);
        stripe(3, 4, 10, 5, linen, edge, 1);
        seal(8, 9);
        r(4, 12, 8, 1, cream);
        break;
      // Paper and learning
      case 63:
        cover(2, 2, jade, 11, 13);
        for (let i = 4; i < 14; i += 2) r(2, i, 3, 1, gold);
        mark('Thread', 12, 13, red);
        break;
      case 64:
        paper(1, 3, 7, 10);
        paper(8, 3, 7, 10);
        lines(
          [
            [3, 9],
            [6, 6],
            [9, 10],
            [12, 6],
          ],
          sea
        );
        dot(4, 5, red);
        break;
      case 65:
        stand();
        box(4, 8, 8, 5, plum);
        r(7, 1, 2, 8, grey);
        tray(12);
        break;
      case 66:
        rail(12);
        row([2, 6, 10], (u, j) => cover(u, j + 3, [jade, rust, plum][j], 4, 10 - j));
        break;
      case 67:
        paper(1, 1, 8, 9);
        paper(7, 6, 8, 9);
        r(3, 4, 4, 1, jade);
        r(9, 9, 4, 1, jade);
        line(5, 6, 11, 11, red);
        break;
      case 68:
        clock(plum);
        cover(1, 7, sea, 6, 8);
        break;
      case 69:
        list(grey);
        mark('Ink pot', 12, 14, night);
        break;
      case 70:
        plank(1, 4, 14, cream);
        plank(3, 8, 10, cream);
        r(3, 6, 10, 1, ink);
        r(5, 10, 6, 1, jade);
        break;
      case 71:
        paper();
        box(4, 8, 8, 5, glint, oak);
        r(4, 4, 7, 1, plum);
        break;
      case 72:
        for (let j = 0; j < 3; j++) plank(1 + j * 3, 2 + j * 3, 7, limestone);
        mark('Book', 6, 15, red);
        break;
      case 73:
        box(1, 2, 14, 11, pine);
        for (const u of [3, 7, 11]) {
          r(u, 5, 2, 1, glint);
          r(u, 6, 1, 3, cream);
        }
        r(9, 11, 4, 1, cream);
        break;
      case 74:
        box(2, 2, 12, 12, sea);
        for (let j = 0; j < 10; j++) r(3, 3 + j, j + 1, 1, gold);
        line(3, 12, 12, 3, cream);
        break;
      case 75:
        cover(2, 2, rust, 12, 12);
        paper(5, 3, 8, 9);
        r(7, 5, 1, 5, plum);
        r(9, 5, 2, 5, sea);
        break;
      case 76:
        paper(1, 2, 7, 11);
        paper(8, 2, 7, 11);
        for (const u of [3, 10]) r(u, 4, 3, 2, u === 3 ? leaf : red);
        break;
      case 77:
        list(red);
        r(4, 12, 7, 1, jade);
        gem(12, 11, jade);
        break;
      case 78:
        diagram([
          [3, 10],
          [6, 6],
          [12, 8],
        ]);
        oval(10, 6, 3, 3, ink);
        oval(10, 6, 2, 2, water);
        line(8, 8, 5, 12, ink);
        break;
      case 79:
        box(1, 6, 14, 8, oak);
        mark('Scroll', 8, 10, red);
        gem(8, 12, gold);
        break;
      case 80:
        mountain();
        r(2, 10, 12, 2, water);
        plank(2, 8, 12, oak);
        break;
      case 81:
        diagram(
          [
            [3, 10],
            [6, 7],
            [10, 7],
            [12, 4],
          ],
          leaf
        );
        for (const u of [7, 9]) dot(u, 7, cream);
        break;
      case 82:
        box(1, 2, 14, 12, plum);
        r(2, 8, 12, 5, jade);
        for (const u of [4, 8, 11]) {
          gem(u, 6, gold);
          r(u, 9, 1, 2, sand);
        }
        break;
      case 83:
        paper();
        r(4, 3, 8, 1, edge);
        wheel(7, 8, sea);
        dot(11, 12, plum);
        break;
      // Quay and road
      case 84:
        clock(sea);
        lines(
          [
            [6, 5],
            [8, 2],
            [10, 5],
          ],
          red
        );
        break;
      case 85:
        mountain(leaf);
        box(10, 5, 4, 7, sand);
        r(10, 4, 4, 2, rust);
        break;
      case 86:
        plank(1, 11, 14, oak);
        lamp(4, 10);
        lamp(11, 10, water);
        break;
      case 87:
        stripe(1, 3, 14, 9, sea, cream, 2);
        r(1, 12, 5, 1, ink);
        r(11, 12, 4, 1, ink);
        break;
      case 88:
        sail(linen);
        r(3, 8, 3, 2, rust);
        tray();
        break;
      case 89:
        basket(9, sand);
        wheel(5, 7, linen);
        wheel(10, 6, sand);
        break;
      case 90:
        sail(cream);
        plank(1, 10, 14, rust);
        r(3, 14, 10, 1, sea);
        break;
      case 91:
        box(1, 3, 14, 10, water);
        plank(2, 5, 12, oak);
        plank(4, 8, 8, sand);
        paperclip(6, 6, rust);
        break;
      case 92:
        clock(rust);
        plank(2, 11, 12, oak);
        break;
      case 93:
        arch(1, 4, red);
        arch(8, 4, jade);
        break;
      case 94:
        load(sea);
        wheel(4, 12, oak);
        wheel(11, 12, oak);
        break;
      case 95:
        load();
        box(5, 1, 6, 10, linen);
        r(7, 2, 1, 8, rust);
        break;
      case 96:
        diagram(
          [
            [3, 9],
            [5, 4],
            [9, 10],
            [12, 6],
          ],
          leaf
        );
        break;
      case 97:
        mountain(grey);
        line(6, 6, 8, 8, cream);
        gem(11, 4, gold);
        break;
      case 98:
        diagram([
          [3, 10],
          [7, 6],
          [12, 10],
        ]);
        gem(7, 6, plum);
        break;
      case 99:
        box(1, 4, 14, 9, air);
        lines(
          [
            [2, 6],
            [8, 10],
            [13, 6],
          ],
          jade
        );
        seal(8, 9);
        break;
      case 100:
        box(2, 4, 12, 10, sand);
        r(7, 5, 2, 8, cream);
        r(3, 8, 10, 1, cream);
        seal(8, 8);
        break;
      case 101:
        arch(2, 2, jade);
        arch(7, 5, water);
        gem(5, 4, gold);
        gem(10, 7, gold);
        break;
      case 102:
        plank(1, 3, 8, linen);
        plank(7, 9, 8, sand);
        box(7, 4, 3, 8, oak);
        dot(8, 5, gold);
        dot(8, 10, gold);
        break;
      case 103:
        for (let i = 0; i < 4; i++) plank(1 + i * 2, 10 - i * 2, 7, i % 2 ? linen : limestone);
        break;
      case 104:
        diagram(
          [
            [3, 4],
            [8, 4],
            [8, 10],
            [12, 10],
          ],
          leaf
        );
        lines(
          [
            [3, 6],
            [6, 6],
            [6, 11],
            [11, 11],
          ],
          sea
        );
        break;
      // The square
      case 105:
        rail(2);
        basket(7, red);
        line(3, 4, 4, 7, ink);
        line(12, 4, 11, 7, ink);
        paperclip(7, 9, cream);
        break;
      case 106:
        paper(1, 3, 10, 10);
        paper(5, 5, 10, 10);
        r(7, 7, 6, 1, rust);
        r(7, 9, 6, 1, jade);
        break;
      case 107:
        load(linen);
        r(3, 5, 10, 2, edge);
        break;
      case 108:
        stripe(1, 3, 14, 10, jade, water, 3);
        r(6, 3, 2, 10, cream);
        break;
      case 109:
        tray();
        jar(4, 11, water);
        mark('Glass flask', 11, 12);
        break;
      case 110:
        list(pine);
        paperclip(9, 9, glint);
        break;
      case 111:
        clock(violet, -1);
        gem(11, 6, sea);
        break;
      case 112:
        stand();
        stone(5, 4, water);
        r(6, 5, 4, 3, jade);
        break;
      case 113:
        seat(1, 11, green);
        cover(9, 4, plum, 5, 9);
        tray(13);
        break;
      case 114:
        oval(7, 5, 4, 4, pine);
        oval(7, 5, 2, 2, lime);
        r(6, 7, 3, 8, ink);
        r(7, 8, 1, 6, gold);
        r(9, 12, 3, 2, gold);
        break;
      case 115:
        tray();
        mark('Teacup', 4, 12);
        mark('Teacup', 11, 12);
        mark('Blossom', 8, 9, leaf);
        break;
      case 116:
        box(4, 2, 8, 7, oak);
        box(1, 5, 14, 9, rust);
        paperclip(9, 8, gold);
        break;
      case 117:
        diagram(
          [
            [3, 10],
            [3, 6],
            [8, 4],
            [12, 6],
            [12, 10],
          ],
          oak
        );
        r(7, 7, 1, 6, edge);
        gem(7, 7, leaf);
        break;
      case 118:
        field(rust);
        r(4, 5, 8, 7, cream);
        for (const u of [5, 9]) for (const j of [5, 10]) r(u, j, 2, 2, oak);
        break;
      case 119:
        stand();
        plank(1, 11, 14, jade);
        for (const u of [4, 7, 10]) dot(u, 1, sea);
        break;
      case 120:
        plank(1, 4, 14, oak);
        line(3, 8, 12, 13, ink);
        line(12, 8, 3, 13, ink);
        paperclip(7, 1, water);
        break;
      case 121:
        clock(leaf, -1);
        paperclip(10, 10, rust);
        break;
      case 122:
        paper(1, 2, 14, 12);
        r(3, 4, 10, 2, red);
        r(3, 7, 5, 5, leaf);
        r(8, 7, 5, 5, sea);
        break;
      case 123:
        tray();
        mark('Teacup', 5, 11);
        mark('Teacup', 11, 11);
        mark('Teacup', 8, 7);
        break;
      case 124:
        basket(9, rust);
        paperclip(2, 4, red);
        paperclip(7, 3, sea);
        paperclip(10, 6, green);
        break;
      case 125:
        load(leaf);
        r(3, 2, 10, 2, cream);
        r(3, 2, 2, 3, red);
        r(7, 2, 2, 3, red);
        r(11, 2, 2, 3, red);
        break;
    }
  };
  cabinet();
  g.restore();
}
export function displayShelf(g, shown, x = 228, y = 16) {
  const { box, r } = tools(g);
  box(x, y, 64, 25, edge);
  box(x + 1, y + 19, 62, 5, oak);
  for (let i = 0; i < 3; i++) {
    box(x + 3 + i * 20, y + 2, 18, 17, linen);
    r(x + 4 + i * 20, y + 15, 16, 3, shade);
    if (shown[i] != null) keepsake(g, shown[i], x + 4 + i * 20, y + 2);
  }
}
