// Close-ups on the travelling counter. The player can study the three objects
// before the seller reshuffles them. All miniatures are drawn at source size.
import { paint as p, threads } from '../../art/craft/pixel.js';
export const loads = [
  'khubz tamr jarra asal qalam habl misbah',
  'risala ibra bitaqa hibr mistara sunduq kitab',
  'mizan jazar mitraqa dirham fanus qumash salla',
  'badhra lawh tuffah tibn siniyya qamh rumman',
  'shay minshafa khayt daftar kharita huzma hasir',
  'battaniya sabun qidr miqyas hatab miftah milaqa',
  'tadhkira mishbak haqiba busula ribat shiraa anjar',
  'waraqa maqass tabashir zahra kursi khatm sijill',
].map((s) => s.split(' '));
const {
  ink,
  shade,
  walnut,
  timber,
  cedar,
  oak,
  straw,
  gilt,
  ivory,
  frost,
  red,
  blush,
  grass,
  leaf,
  lemon,
  deep,
  sky,
  mist,
} = p;
const [, , , jade, foam] = threads.lagoon,
  [, copper, amber, orange] = threads.brick;
const [, berry, purple, rose] = threads.plum;
function figures(b, x, y) {
  const rect = (dx, dy, w, h, color) => b.r(x + dx, y + dy, w, h, color);
  const point = (dx, dy, c) => b.d(x + dx, y + dy, c);
  const line = (dx, dy, xx, yy, c) => b.l(x + dx, y + dy, x + xx, y + yy, c);
  const oval = (dx, dy, w, h, c) => b.oval(x + dx, y + dy, w, h, c);
  const gem = (dx, dy, w, c) => b.gem(x + dx, y + dy, w, c);
  function block(dx, dy, w, h, c, lit) {
    rect(dx, dy, w, h, ink);
    rect(dx + 1, dy + 1, w - 2, h - 2, c);
    if (lit) {
      rect(dx + 1, dy + 1, w - 2, 1, lit);
      rect(dx + 1, dy + 1, 1, h - 2, lit);
    }
  }
  function bead(dx, dy, w, h, c, lit) {
    oval(dx, dy, w, h, ink);
    oval(dx, dy, w - 1, h - 1, c);
    if (lit) rect(dx - Math.max(1, w - 2), dy - Math.max(1, h - 2), Math.max(1, w - 2), 1, lit);
  }
  function text(dx, dy, n, c = cedar) {
    for (let i = 0; i < n; i++) rect(dx + (i % 2), dy + 2 * i, 6 - (i % 3), 1, c);
  }
  function page(d, e, w, h, edge = straw) {
    block(d, e, w, h, edge, ivory);
    rect(d + 2, e + 2, w - 4, h - 4, frost);
  }
  function leafOn(dx, dy, c = grass) {
    line(dx, dy, dx + 1, dy - 4, ink);
    line(dx + 1, dy - 2, dx + 5, dy - 4, c);
    line(dx + 2, dy - 2, dx + 4, dy - 2, c);
    rect(dx + 2, dy - 3, 3, 1, leaf);
    point(dx + 2, dy - 3, lemon);
  }
  function handles(dx, dy, w, h) {
    block(dx, dy, w, h, oak, straw);
    rect(dx + 2, dy + 2, w - 4, h - 2, gilt);
  }
  function cover(t, l, band) {
    block(-7, -8, 14, 17, t, l);
    rect(-5, -7, 1, 14, band);
    rect(-6, 5, 12, 2, oak);
    rect(-5, 5, 10, 1, frost);
    rect(-4, 0, 10, 1, band);
  }
  function stick(d, e, u, v, c, l) {
    line(d - 1, e, u - 1, v, ink);
    line(d + 1, e, u + 1, v, ink);
    line(d - 1, e - 1, u - 1, v - 1, ink);
    line(d, e, u, v, c);
    line(d, e - 1, u, v - 1, l);
  }
  function bundle(a, z, c, l) {
    for (let j = a; j <= z; j++) {
      line(-9, j, 9, j - 2, (j - a) % 3 === 0 ? l : c);
    }
    rect(-3, a - 1, 2, z - a + 1, ink);
    rect(4, a - 2, 2, z - a + 1, ink);
    rect(-3, a - 1, 1, z - a + 1, red);
    rect(4, a - 2, 1, z - a + 1, blush);
  }
  function fruit(v, w, c, l) {
    for (const [a, b] of [
      [-1, -2],
      [-5, 3],
      [4, 3],
    ]) {
      leafOn(a, b - 3);
      bead(a, b, v, w, c, l);
      oval(a - 1, b - 1, v - 2, w - 2, l);
      point(a - 2, b - 2, ivory);
    }
  }
  return {
    khubz() {
      bead(0, 2, 10, 6, cedar, straw);
      oval(-1, 1, 8, 4, oak);
      oval(-2, 0, 6, 3, straw);
      for (let i = -6; i < 6; i += 5) {
        line(i, 2, i + 3, -2, timber);
        line(i + 1, 2, i + 4, -2, ivory);
      }
      rect(-5, 5, 10, 1, straw);
    },
    tamr() {
      bead(0, 4, 10, 4, deep, sky);
      oval(0, 3, 9, 2, mist);
      for (const [a, b] of [
        [-6, 1],
        [6, 1],
        [-2, -3],
        [3, -2],
        [-2, 2],
        [3, 2],
      ]) {
        bead(a, b, 3, 3, walnut, oak);
        rect(a, b, 2, 2, timber);
        point(a, b - 1, straw);
      }
    },
    jarra() {
      bead(5, 0, 4, 5, cedar, straw);
      oval(5, 0, 2, 3, gilt);
      bead(-1, 2, 7, 6, timber, straw);
      oval(-2, 1, 5, 5, cedar);
      rect(-4, -7, 7, 6, ink);
      rect(-3, -7, 5, 7, oak);
      bead(-1, -7, 5, 2, timber, straw);
      rect(-7, 1, 13, 2, deep);
      rect(-6, 1, 9, 1, foam);
      rect(-5, 3, 2, 2, oak);
    },
    asal() {
      block(-6, -4, 12, 12, amber, orange);
      rect(-5, 0, 10, 5, oak);
      rect(-4, 0, 8, 3, gilt);
      block(-5, -8, 10, 5, timber, straw);
      rect(-6, -5, 12, 2, straw);
      rect(1, -4, 2, 6, orange);
      rect(2, -4, 1, 5, ivory);
      point(-1, 1, orange);
      rect(-4, 4, 8, 1, cedar);
    },
    qalam() {
      stick(-7, 6, 7, -7, red, oak);
      line(-6, 7, 8, -6, timber);
      line(-9, 9, -5, 5, ink);
      line(-8, 7, -6, 5, straw);
      line(4, -5, 7, -2, ink);
      line(5, -6, 8, -3, gilt);
      line(-4, 3, -3, 5, shade);
      rect(-10, 9, 6, 1, deep);
    },
    habl() {
      for (let i = 0; i < 3; i++) {
        bead(-1, 4 - 3 * i, 8, 4, cedar, straw);
        oval(-1, 3 - 3 * i, 7, 2, oak);
      }
      oval(-1, -3, 5, 2, walnut);
      oval(-1, -3, 3, 1, gilt);
      rect(-4, -7, 2, 14, timber);
      rect(-4, -6, 1, 12, ivory);
      line(5, 2, 9, 6, ink);
      line(6, 2, 10, 6, oak);
      rect(8, 5, 3, 2, cedar);
    },
    misbah() {
      bead(6, 2, 4, 3, oak, straw);
      oval(6, 2, 2, 1, gilt);
      bead(0, 3, 7, 4, timber, oak);
      rect(-6, 2, 12, 2, straw);
      line(-5, 4, -10, -1, ink);
      line(-5, 3, -10, -2, cedar);
      line(-4, 1, -9, -2, straw);
      rect(-9, -5, 2, 3, ink);
      gem(-8, -7, 3, orange);
      gem(-8, -7, 1, ivory);
      block(-5, 6, 10, 3, oak);
      rect(-3, -3, 6, 3, walnut);
      rect(-2, -3, 4, 2, straw);
      point(0, -4, ink);
    },
    risala() {
      page(-10, -5, 20, 13);
      line(-9, 6, 0, -1, cedar);
      line(8, 6, -1, -1, cedar);
      line(-9, -4, 0, 2, walnut);
      line(8, -4, -1, 2, walnut);
      bead(-1, 2, 3, 3, red, blush);
      point(-1, 1, gilt);
    },
    ibra() {
      for (let i = 0; i < 3; i++) {
        line(-9, 8 + i, 6, -7 + i, i === 1 ? mist : ink);
      }
      bead(6, -6, 3, 3, sky, ivory);
      line(5, -6, 7, -6, shade);
      line(6, -6, 9, 3, red);
      line(9, 3, 4, 7, red);
      line(4, 7, -1, 5, red);
      line(-1, 5, -3, 7, blush);
    },
    bitaqa() {
      page(-9, -5, 18, 12, sky);
      rect(-6, -2, 4, 5, jade);
      text(-1, -2, 3, deep);
      rect(-3, -7, 6, 3, ink);
      rect(-2, -6, 4, 2, oak);
    },
    hibr() {
      block(-7, -3, 14, 11, deep, sky);
      rect(-6, 1, 12, 5, shade);
      rect(-5, 0, 1, 5, mist);
      block(-5, -7, 10, 5, deep, sky);
      block(-4, -9, 8, 4, cedar, oak);
      gem(2, 2, 3, sky);
      gem(2, 3, 2, deep);
    },
    mistara() {
      block(-11, -3, 22, 8, oak, straw);
      rect(-10, 1, 20, 2, straw);
      for (let i = -9; i < 10; i += 2) rect(i, -2, 1, i % 3 ? 2 : 4, walnut);
      point(8, 2, ink);
    },
    sunduq() {
      block(-9, -6, 18, 14, timber, oak);
      rect(-10, -2, 20, 3, ink);
      rect(-9, -2, 18, 1, cedar);
      rect(-7, 2, 14, 4, cedar);
      for (let i of [-6, 4]) rect(i, -5, 2, 12, walnut);
      block(-2, -1, 5, 5, oak, straw);
      point(0, 1, ink);
    },
    kitab() {
      cover(deep, sky, jade);
      gem(1, -2, 4, straw);
      gem(1, -2, 2, deep);
      rect(2, 5, 2, 5, red);
    },
    mizan() {
      rect(-1, -7, 3, 14, walnut);
      rect(0, -7, 1, 14, oak);
      block(-6, 5, 13, 4, timber, straw);
      block(-8, -6, 17, 3, oak, straw);
      gem(0, -6, 3, ink);
      gem(0, -6, 2, oak);
      for (let a of [-7, 7]) {
        line(a, -4, a - 3, 2, ink);
        line(a, -4, a + 3, 2, ink);
        bead(a, 2, 4, 2, oak, straw);
        rect(a - 4, 1, 9, 1, gilt);
      }
    },
    jazar() {
      for (let a of [-5, 3]) {
        leafOn(a + 1, -5);
        line(a + 1, -6, a - 3, -9, grass);
        line(a, -6, a - 3, -8, leaf);
        for (let i = 0; i < 13; i++) {
          let n = Math.floor((12 - i) / 4);
          rect(a + 2 - n - Math.floor(i / 3), i - 5, 3 + n * 2, 1, ink);
          rect(a + 3 - n - Math.floor(i / 3), i - 5, 1 + n * 2, 1, i % 3 ? orange : amber);
          point(a + 3 - n - Math.floor(i / 3), i - 5, straw);
        }
      }
    },
    mitraqa() {
      stick(-5, 8, 3, -6, cedar, oak);
      line(-4, 8, 4, -6, walnut);
      for (let i = 0; i < 6; i++)
        line(-3, i - 9, 10, i - 3, i === 0 || i === 5 ? ink : i === 1 ? mist : deep);
      line(-3, -9, -3, -4, shade);
      line(9, -3, 9, 2, shade);
      line(-1, -8, -1, -3, sky);
    },
    dirham() {
      bead(0, 0, 8, 8, deep, sky);
      oval(-1, -1, 6, 6, sky);
      oval(-1, -1, 5, 5, mist);
      gem(-1, -1, 4, deep);
      gem(-1, -1, 2, mist);
      point(-1, -1, deep);
      line(-5, -4, -2, -6, ivory);
      rect(2, 4, 3, 1, sky);
    },
    fanus() {
      bead(0, -7, 3, 3, oak, straw);
      block(-6, -5, 13, 12, timber, oak);
      rect(-4, -3, 9, 8, orange);
      rect(-3, -3, 7, 7, straw);
      gem(0, 1, 3, frost);
      for (let i of [-3, 3]) rect(i, -3, 1, 8, cedar);
      block(-7, -6, 15, 4, deep, sky);
      block(-7, 5, 15, 4, deep, sky);
    },
    qumash() {
      for (let [i, c, l] of [
        [0, deep, sky],
        [1, grass, lemon],
        [2, red, blush],
      ]) {
        block(-9 + i, 4 - i * 5, 18, 5, c, l);
        rect(-7 + i, 6 - i * 5, 5, 1, l);
        rect(3 + i, 5 - i * 5, 1, 3, gilt);
        rect(5 + i, 5 - i * 5, 1, 3, ivory);
      }
    },
    salla() {
      bead(0, 0, 8, 8, timber, oak);
      oval(0, 0, 6, 6, gilt);
      block(-10, -1, 21, 4, timber, straw);
      for (let k = 0; k < 6; k++) {
        let d = Math.floor(k / 2);
        rect(d - 9, 3 + k, 19 - d * 2, 1, ink);
        if (k !== 5) rect(d - 8, 3 + k, 17 - d * 2, 1, k % 2 ? cedar : oak);
      }
      for (let j = -6; j <= 6; j += 3) {
        rect(j, 3, 1, 5, walnut);
        point(j, 4, straw);
      }
    },
    badhra() {
      bead(0, 3, 6, 5, walnut, oak);
      oval(-1, 2, 4, 3, cedar);
      line(-4, 3, 2, 0, straw);
      point(-4, 2, ivory);
      for (let i = -6; i <= 6; i += 3) point(i, -5, timber);
    },
    lawh() {
      block(-11, -4, 22, 11, timber, straw);
      rect(-10, -1, 20, 5, oak);
      rect(-10, -2, 20, 1, cedar);
      rect(-10, 4, 20, 1, walnut);
      rect(-9, 2, 8, 1, cedar);
      rect(3, 1, 6, 1, straw);
      oval(2, 1, 3, 1, cedar);
      point(2, 1, ink);
    },
    tuffah() {
      fruit(5, 5, red, blush);
    },
    tibn() {
      bundle(-3, 8, oak, straw);
      for (let k = -4; k <= 4; k += 2) {
        line(k, 1, k - 6, -7 + (k % 3), cedar);
        line(k, 0, k + 6, -8 - (k % 3), oak);
      }
      rect(-3, -4, 1, 12, timber);
      rect(4, -5, 1, 12, timber);
    },
    siniyya() {
      for (let a of [-9, 9]) {
        bead(a, 0, 3, 3, deep, sky);
        oval(a, 0, 1, 1, gilt);
      }
      bead(0, 1, 10, 6, deep, sky);
      oval(0, 0, 9, 4, mist);
      oval(0, 0, 7, 3, jade);
      oval(0, 0, 6, 2, foam);
      rect(-3, -1, 5, 1, frost);
    },
    qamh() {
      for (let a of [-6, 0, 6]) {
        let o = a === 0 ? 0 : 3;
        line(0, 8, a, -8 + o, timber);
        for (let j = 0; j < 4; j++) {
          let xx = a - Math.sign(a) * j;
          for (let s of [-1, 1]) {
            line(xx, 2 * j - 6 + o, xx + s * 3, 2 * j - 8 + o, walnut);
            line(xx, 2 * j - 7 + o, xx + s * 3, 2 * j - 9 + o, oak);
            point(xx + s, 2 * j - 8 + o, straw);
          }
        }
      }
      rect(-2, 5, 5, 2, red);
    },
    rumman() {
      bead(0, 2, 8, 7, red, blush);
      oval(-2, 1, 5, 5, blush);
      rect(-3, -6, 7, 3, copper);
      for (let a of [-3, 0, 3]) rect(a, -9, 1, 4, red);
      oval(1, 3, 5, 4, ivory);
      for (let a of [-2, 1, 4])
        for (let j of [1, 4]) {
          rect(a, j, 2, 2, red);
          point(a, j, blush);
        }
    },
    shay() {
      bead(6, 2, 4, 4, sky, mist);
      oval(6, 2, 2, 2, gilt);
      bead(0, 7, 10, 2, deep, sky);
      bead(-1, 1, 7, 6, deep, mist);
      oval(-2, 1, 5, 4, sky);
      bead(-1, -3, 7, 3, mist, frost);
      oval(-1, -3, 5, 2, timber);
      rect(-3, -4, 4, 1, oak);
      line(-4, -7, -3, -10, ivory);
      line(0, -6, 1, -9, frost);
    },
    minshafa() {
      block(-7, -8, 15, 15, sky, ivory);
      rect(-6, -7, 9, 13, mist);
      rect(3, -7, 1, 13, deep);
      for (let i of [1, 3]) rect(-6, i, 9, 1, jade);
      for (let i = -6; i < 7; i += 2) rect(i, 7, 1, 2, deep);
    },
    khayt() {
      block(-5, -6, 11, 14, purple, rose);
      for (let i = -4; i < 6; i += 2) line(-4, i, 4, i - 2, rose);
      for (let i of [-8, 6]) block(-7, i, 15, 4, cedar, straw);
      line(3, 2, 8, 3, purple);
      line(8, 3, 9, 7, berry);
      line(9, 7, 12, 7, rose);
    },
    daftar() {
      cover(leaf, lemon, grass);
      rect(-3, -5, 8, 6, frost);
      text(-2, -4, 2, grass);
      for (let j = -6; j < 5; j += 3) rect(-8, j, 4, 1, ink);
    },
    kharita() {
      page(-10, -6, 21, 14);
      rect(-3, -6, 1, 13, oak);
      rect(3, -5, 1, 13, straw);
      line(-9, 5, -3, 0, leaf);
      line(-3, 0, 2, 2, grass);
      line(2, 2, 7, -4, jade);
      line(-8, -3, 7, 5, sky);
      line(-8, -4, 7, 4, mist);
      gem(6, -2, 2, red);
      gem(-7, 3, 1, red);
    },
    huzma() {
      bead(0, 3, 9, 6, red, blush);
      oval(-1, 1, 7, 4, blush);
      line(-5, -1, 1, 7, copper);
      line(5, -1, 0, 7, red);
      for (let a of [-3, 3]) {
        gem(a, -5, 4, ink);
        gem(a, -5, 3, red);
        point(a, -6, gilt);
      }
      block(-4, -4, 9, 4, oak, straw);
    },
    hasir() {
      block(-10, -4, 18, 12, oak, straw);
      for (let k = 0; k < 5; k++) rect(-9, 2 * k - 3, 15, 1, cedar);
      for (let k of [-6, -4, 2]) rect(k, -3, 1, 10, grass);
      for (let i = -3; i < 8; i += 2) rect(-12, i, 2, 1, timber);
      block(4, -6, 7, 12, oak, straw);
      bead(7, 6, 3, 3, cedar, straw);
      point(7, 6, walnut);
    },
    battaniya() {
      block(-10, -5, 21, 14, berry, blush);
      rect(-9, -4, 19, 8, purple);
      rect(-8, -3, 17, 6, rose);
      for (let i of [-6, 0, 6]) {
        gem(i, 0, 3, berry);
        gem(i, 0, 1, gilt);
      }
      for (let i = -8; i < 9; i += 2) rect(i, 5, 1, 4, straw);
    },
    sabun() {
      bead(-1, 3, 9, 5, jade, foam);
      oval(-2, 2, 7, 4, mist);
      rect(-6, 0, 7, 1, frost);
      rect(-2, 2, 5, 1, jade);
      for (let [a, k] of [
        [5, -4],
        [-3, -7],
        [-7, -4],
      ]) {
        oval(a, k, 2, 2, sky);
        oval(a, k, 1, 1, mist);
        point(a - 1, k - 1, frost);
      }
    },
    qidr() {
      for (let k of [-9, 9]) bead(k, 0, 3, 2, deep, mist);
      bead(0, 2, 8, 7, shade, deep);
      oval(-1, 2, 6, 5, deep);
      rect(-7, -1, 15, 3, sky);
      rect(-5, 3, 2, 2, mist);
      bead(0, -3, 10, 3, deep, sky);
      rect(-7, -4, 13, 1, mist);
      block(-2, -8, 5, 5, walnut, oak);
    },
    miqyas() {
      block(-5, -10, 11, 16, mist, frost);
      rect(-3, -7, 3, 13, deep);
      rect(-2, -2, 2, 7, blush);
      bead(-1, 5, 4, 4, red, blush);
      for (let i = -8; i < 2; i += 2) rect(1, i, i % 4 ? 2 : 3, 1, ink);
    },
    hatab() {
      for (let [a, j] of [
        [-6, 6],
        [0, 6],
        [-3, 1],
      ]) {
        for (let k = 0; k < 6; k++)
          line(a, j + k - 3, a + 9, j + k - 9, k === 0 || k === 5 ? ink : k === 1 ? cedar : walnut);
        bead(a, j, 3, 3, oak, straw);
        point(a, j, timber);
      }
    },
    miftah() {
      stick(-8, 7, 4, -5, cedar, straw);
      line(-7, 6, -4, 9, ink);
      line(-5, 4, -2, 7, walnut);
      line(-6, 4, -3, 7, oak);
      bead(4, -4, 5, 5, oak, ivory);
      oval(4, -4, 3, 3, walnut);
      oval(4, -4, 2, 2, gilt);
    },
    milaqa() {
      stick(-7, 8, 3, -2, deep, sky);
      bead(4, -4, 5, 5, deep, sky);
      oval(4, -5, 3, 3, sky);
      rect(3, -7, 3, 2, mist);
      point(2, -5, frost);
    },
    tadhkira() {
      block(-10, -4, 21, 10, orange, straw);
      rect(-9, -2, 18, 6, straw);
      rect(3, -3, 1, 8, walnut);
      text(-6, -1, 3, red);
      gem(6, 1, 2, red);
      for (let a of [-10, 10]) rect(a, 0, 1, 2, gilt);
    },
    mishbak() {
      block(-9, -7, 16, 5, deep, sky);
      block(-9, 5, 15, 4, deep, sky);
      block(-9, -7, 5, 16, deep, sky);
      rect(2, -1, 3, 11, ink);
      rect(2, 0, 1, 9, mist);
      block(-1, -1, 9, 4, timber, oak);
      rect(-1, 9, 9, 2, shade);
      rect(0, 9, 6, 1, sky);
    },
    haqiba() {
      handles(-5, -9, 11, 7);
      block(-10, -5, 21, 14, timber, oak);
      rect(-8, -2, 17, 8, cedar);
      for (let i of [-6, 5]) {
        rect(i, -4, 2, 12, walnut);
        rect(i, 0, 2, 3, straw);
      }
      block(-2, -1, 5, 4, timber, straw);
    },
    busula() {
      bead(0, -8, 3, 3, oak, straw);
      bead(0, 1, 9, 8, cedar, straw);
      oval(0, 1, 7, 6, deep);
      oval(0, 1, 6, 5, mist);
      for (let k of [-1, 1]) {
        point(k * 5, 1, ink);
        point(0, 1 + k * 5, ink);
        line(0, 1, k * 4, 1 - k * 4, k === 1 ? red : deep);
        line(0, 2, k * 3, 1 - k * 4, k === 1 ? blush : sky);
      }
      gem(0, 1, 1, ink);
    },
    ribat() {
      for (let i of [-1, 1]) {
        bead(i * 5, -2, 5, 5, red, blush);
        oval(i * 5, -1, 3, 2, copper);
        for (let k = 0; k < 5; k++)
          line(i * (k - 1), 0, i * (k + 4), 8, k === 0 || k === 4 ? ink : k === 1 ? blush : red);
      }
      block(-3, -4, 7, 7, red, blush);
    },
    shiraa() {
      rect(-3, -10, 2, 20, ink);
      rect(-3, -9, 1, 18, cedar);
      for (let i = 0; i < 15; i++) {
        let k = Math.round(10 * Math.sin(i / 8.5));
        rect(-1, i - 9, k + 1, 1, deep);
        if (k > 1) rect(-1, i - 9, k, 1, i % 5 === 1 ? straw : frost);
      }
      line(-7, 6, 10, 6, walnut);
      line(-4, -10, -8, -7, red);
      rect(-7, -8, 4, 2, blush);
    },
    anjar() {
      bead(0, -7, 3, 3, deep, sky);
      point(0, -7, gilt);
      block(-5, -5, 11, 4, deep, sky);
      block(-2, -4, 5, 13, deep, sky);
      for (let i of [-1, 1]) {
        for (let k = 0; k < 4; k++)
          line(0, 6 + k, i * 8, 1 + k, k === 3 ? ink : k === 0 ? sky : deep);
        gem(i * 8, 1, 3, ink);
        gem(i * 8, 1, 2, deep);
        point(i * 8, 0, mist);
      }
    },
    waraqa() {
      page(-7, -9, 15, 19);
      for (let i = 0; i < 5; i++) rect(7 - i, -9, i + 1, 5 - i, oak);
      rect(-4, -5, 6, 1, sky);
      rect(-4, -2, 9, 1, mist);
      rect(-4, 1, 9, 1, mist);
      rect(-4, 4, 9, 1, mist);
    },
    maqass() {
      for (let i of [-1, 1]) {
        stick(-5 * i, 4, 8 * i, -8, deep, sky);
        bead(-5 * i, 5, 4, 4, red, blush);
        oval(-5 * i, 5, 2, 2, gilt);
      }
      gem(0, -1, 2, shade);
      point(0, -1, ivory);
    },
    tabashir() {
      for (let i of [-6, 0, 6]) {
        block(i - 2, -7 + Math.sign(i), 5, 15, sky, frost);
        rect(i - 1, -5 + Math.sign(i), 2, 11, i === -6 ? mist : i === 6 ? blush : ivory);
      }
      rect(-6, 9, 10, 1, ivory);
      point(-9, 8, sky);
    },
    zahra() {
      line(1, 9, 0, -4, grass);
      line(2, 9, 1, -4, leaf);
      leafOn(0, 8);
      line(0, 6, -6, 3, grass);
      line(-1, 4, -5, 3, leaf);
      for (let [a, j] of [
        [-4, -5],
        [4, -5],
        [0, -7],
        [-3, -1],
        [3, -1],
      ])
        bead(a, j, 3, 3, red, blush);
      bead(0, -4, 3, 3, oak, straw);
    },
    kursi() {
      for (let k of [-6, 5]) block(k, -9, 3, 19, cedar, oak);
      block(-6, -9, 14, 6, walnut, oak);
      rect(-3, -7, 8, 2, cedar);
      block(-8, 0, 18, 6, walnut, oak);
      rect(-7, 0, 16, 3, red);
      rect(-6, 0, 14, 1, blush);
    },
    khatm() {
      bead(1, -5, 5, 5, timber, oak);
      block(-2, -3, 7, 7, cedar, oak);
      block(-6, 1, 15, 5, walnut, straw);
      bead(-2, 7, 8, 3, red, blush);
      rect(-5, 6, 6, 2, copper);
      point(-4, 6, straw);
    },
    sijill() {
      for (let i of [-1, 1]) {
        page(i === -1 ? -11 : 0, -6, 12, 14, cedar);
        text(i === -1 ? -8 : 3, -3, 4, timber);
      }
      rect(0, -6, 1, 14, walnut);
      rect(1, 0, 2, 10, red);
      rect(-8, -4, 6, 1, grass);
    },
  };
}
export function item(b, id, x = 0, y = 0) {
  const draw = figures(b, x, y)[id];
  if (typeof draw !== 'function' || !loads.flat().includes(id))
    throw new Error('Missing parcel ' + id);
  draw();
}
export const setOut = (ids) => (b) =>
  ids.forEach((id, i) => {
    const x = 48 + i * 72;
    b.oval(x, 105, 11, 2, timber, 0.22);
    item(b, id, x, 97);
  });
