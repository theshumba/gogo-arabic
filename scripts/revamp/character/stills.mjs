// Native-size wardrobe studies, with the old cast atlas beside each variation.
// Start a local revamp dev server before running this file.
import { firefox } from '../silent-firefox.mjs';
import fs from 'node:fs';
import path from 'node:path';
const base = process.env.GOGO_BASE_URL || 'http://127.0.0.1:3131';
const out = process.env.GOGO_CHARACTER_PROOF || '/tmp/gogo-wardrobe-dec/studies';
fs.mkdirSync(out, { recursive: true });
const browser = await firefox.launch();
try {
  const page = await browser.newPage({ viewport: { width: 1440, height: 940 } });
  await page.goto(base + '/assets/opening/people.png');
  await page.setContent(
    '<style>body{margin:0;background:black} canvas{image-rendering:pixelated;display:block}</style>'
  );
  const screens = await page.evaluate(async () => {
    const { draw, dyes, outfit, directions } = await import('/src/revamp/character/tailor.js');
    const { PLAYER_LOOKS, CAST_URL, frameRect } = await import('/src/revamp/shell/looks.js');
    const cast = new Image();
    cast.src = CAST_URL;
    await cast.decode();
    const manifest = {};
    for (const [id, rows] of [
      ['before-after', 6],
      ['cut-and-stitch', 8],
      ['gestures', 6],
    ]) {
      const cv = document.createElement('canvas'),
        g = cv.getContext('2d');
      cv.id = id;
      cv.width = id === 'before-after' ? 216 : 112;
      cv.height = rows * 32;
      const zoom = 4;
      cv.style.width = cv.width * zoom + 'px';
      document.body.append(cv);
      const things = [];
      for (let j = 0; j < rows; j++) {
        const old = PLAYER_LOOKS[j];
        const current = outfit(j);
        if (id === 'cut-and-stitch')
          Object.assign(current, {
            width: j % 3,
            height: 2 - (j % 3),
            pattern: (j + 2) % 6,
            detail: j % 4,
            pack: j % 6,
            foot: j % 4,
            support: j % 6,
            body: 15 - j,
            head: 14 - j,
            skin: j % 7,
          });
        for (let i = 0; i < (id === 'before-after' ? 8 : 4); i++) {
          const before = i < 4 && id === 'before-after';
          const dir = id === 'gestures' ? 'down' : directions[i % 4];
          const x = 8 + i * 26,
            y = 4 + j * 32;
          g.fillStyle = dyes[before ? 13 : 3][1];
          g.fillRect(x - 8, y - 4, 34, 32);
          if (before) {
            const f = frameRect(old.row, dir);
            g.drawImage(cast, f.x, f.y, 16, 24, x, y, 16, 24);
          } else
            draw(
              g,
              { ...current, gesture: j },
              x,
              y,
              dir,
              0,
              id === 'gestures' ? 'emote' : 'idle',
              id === 'gestures' ? i : 0
            );
          things.push({
            name: before ? old.label : 'Cut ' + (j + 1),
            kind: 'player',
            x: x / 16,
            y: y / 16,
            w: 1,
            h: 1.5,
            note: dir,
          });
        }
      }
      manifest[id + '.png'] = { label: id, squarePx: 16, zoom, camera: [0, 0], things };
    }
    const { drawYard } = await import('/src/revamp/character/yard.js');
    const { defaultCharacter } = await import('/src/revamp/character/profile.js');
    const { start, commission, xy, stops, desk } = await import('/src/revamp/character/round.js');
    const canvas = document.createElement('canvas');
    canvas.id = 'delivery';
    canvas.width = 240;
    canvas.height = 160;
    document.body.append(canvas);
    canvas.style.width = '960px';
    const game = start(defaultCharacter(6), 3);
    drawYard(canvas.getContext('2d'), game);
    const layout = commission(game.id);
    manifest['delivery.png'] = {
      label: 'Delivery',
      squarePx: 16,
      zoom: 4,
      camera: [0, 0],
      things: [
        ...stops.map((p, i) => ({ name: layout.stations[i], p, kind: 'stall' })),
        ...layout.rough.map((p) => ({ name: 'Rough floor', p, kind: 'terrain' })),
        { name: 'Counter mat', kind: 'mat', p: desk },
        { name: 'Player', kind: 'walker', p: game.pos },
      ].map(({ name, p, kind }) => ({ name, kind, w: 1, h: 1, x: xy(p)[0], y: xy(p)[1] })),
    };
    const { portrait } = await import('/src/revamp/character/portrait.js');
    const portraitSheet = document.createElement('canvas');
    portraitSheet.id = 'shop';
    portraitSheet.width = 168;
    portraitSheet.height = 92;
    document.body.append(portraitSheet);
    portraitSheet.style.width = '1008px';
    const pen = portraitSheet.getContext('2d'),
      things = [];
    for (let i = 0; i < 6; i++) {
      const x = (i % 3) * 56,
        y = Math.floor(i / 3) * 46;
      pen.save();
      pen.translate(x, y);
      portrait(
        pen,
        { ...outfit([0, 1, 6, 5, 7, 4][i]), pack: i, gesture: i },
        ['down', 'down', 'left', 'right', 'up', 'down'][i],
        i === 5 ? 'emote' : 'idle',
        1
      );
      pen.restore();
      things.push({
        name: 'Portrait ' + i,
        kind: 'walker',
        x: (x + 20) / 16,
        y: (y + 14) / 16,
        w: 1,
        h: 1.5,
      });
    }
    manifest['shop.png'] = { label: 'Tailor', squarePx: 16, zoom: 6, camera: [0, 0], things };
    return manifest;
  });
  for (const filename of Object.keys(screens))
    await page.locator('#' + filename.split('.')[0]).screenshot({ path: path.join(out, filename) });
  fs.writeFileSync(path.join(out, 'things.json'), JSON.stringify({ screens }, null, 2));
} finally {
  await browser.close();
}
