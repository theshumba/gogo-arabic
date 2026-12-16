// Margins share a limited set of chisels. Blue shadows run down the right
// face of a building. Use a one-pixel break where two highlights meet.
export function chisels(ink) {
  const { r, dot, line, rnd, oval, record } = ink;
  const row = (x, y, n, c) => r(x, y, n, 1, c);
  function polygon(points, c) {
    const ys = points.map(([, y]) => y);
    for (let y = Math.min(...ys); y < Math.max(...ys); y++) {
      const xs = [];
      for (let i = 0; i < points.length; i++) {
        const [u, v] = points[i],
          [x2, y2] = points[(i + 1) % points.length];
        if ((v <= y && y2 > y) || (y2 <= y && v > y))
          xs.push(Math.round(u + ((y - v) * (x2 - u)) / (y2 - v)));
      }
      xs.sort((a, b) => a - b);
      for (let i = 0; i < xs.length; i += 2) row(xs[i], y, xs[i + 1] - xs[i] + 1, c);
    }
  }
  function bands(y, stops) {
    let top = 0;
    for (const [n, tone] of stops) {
      const next = Math.round(y * n);
      r(0, top, 240, next - top, tone);
      if (top > 0) for (let i = 0; i < 27; i++) row(rnd(240), top - rnd(3) - 1, 1 + rnd(6), tone);
      top = next;
    }
  }
  function sky(y, stars = 0) {
    bands(y, [
      [0.33, 'sky'],
      [0.62, 'mid'],
      [0.84, 'low'],
      [1, 'haze'],
    ]);
    for (let i = 0; i < stars; i++) {
      const x = rnd(240),
        a = rnd(Math.floor(y * 0.68));
      dot(x, a, i % 5 ? 'cloud' : 'paper');
      if (i % 14 === 0) {
        line(x, a - 2, x, a + 2, 'cloud');
        row(x - 1, a, 3, 'chalk');
        dot(x, a, 'white');
      }
    }
    for (let i = 0; i < (stars ? 5 : 13); i++) {
      const x = rnd(255) - 14,
        b = 3 + rnd(Math.floor(y * 0.62));
      row(x, b, 12 + rnd(18), 'cloud');
      row(x + 3, b - 1, 4 + rnd(8), 'cloud');
      row(x + 12, b + 1, 4 + rnd(9), 'cloud');
      row(x - 4, b, 2, 'cloud');
      if (!stars) {
        row(x + 7, b - 2, rnd(5), 'paper');
        row(x + 5, b - 1, 4, 'paper');
      }
    }
  }
  function ridge(y, peaks, c, light) {
    polygon([[0, y], ...peaks, [240, y]], c);
    if (light)
      for (let i = 1; i < peaks.length - 1; i++) {
        const [x, a] = peaks[i],
          [u, b] = peaks[i - 1];
        if (b <= a) continue;
        polygon(
          [
            [u, b],
            [x, a],
            [x - 4, a + 6],
            [x - 2, a + 5],
            [x - 7, b + 2],
            [u + 4, b - 1],
          ],
          light
        );
      }
  }
  function water(y, b, hue, glint, width = 7) {
    r(0, y, 240, b - y, hue);
    for (let i = 0; i < (b - y) * 6; i++) {
      const x = rnd(240),
        z = y + rnd(b - y);
      row(x, z, 1 + rnd(5), rnd(4) ? 'pool' : 'blue');
    }
    if (glint)
      for (let j = 0; j < b - y; j++) {
        const d = width + Math.floor(j / 3);
        row(glint - d + rnd(d), y + j, rnd(d + 2), j % 3 === 0 ? 'chalk' : 'sand');
        row(glint + rnd(d), y + j, 1 + rnd(4), j % 3 === 0 ? 'paper' : 'peach');
      }
    row(0, y, 240, 'aqua');
  }
  function rampart(y, c, gild, shade, shine) {
    let t = -1;
    while (t < 240) {
      const h = 4 + rnd(11),
        w = 7 + rnd(15),
        z = y - h;
      r(t, z, w + 3, h, c);
      r(t, z, w / 4, h, shade);
      row(t + Math.floor(w / 4), z, w * 0.8, gild);
      if (rnd(5) === 0) {
        oval(t + 5, z - 2, 4, 3, c);
        line(t + 5, z - 6, t + 5, z, c);
        row(t + 3, z - 4, 3, gild);
        row(t, z, 11, shade);
      }
      if (rnd(3)) {
        for (let x = t + 3; x < t + w - 2; x += 4)
          r(x, z + 3, 2, 2, rnd(4) || !shine ? shade : shine);
      } else {
        for (let x = t; x < t + w; x += 4) r(x, z - 2, 2, 2, c);
      }
      t += w;
    }
  }
  function arch(x, y, rad, h, c) {
    oval(x, y + rad, rad, rad, c);
    r(x - rad, y + rad, rad * 2 + 1, h - rad, c);
  }
  function strata(x, y, w, h, shade, bright, n = 25) {
    for (let j = 0; j < n; j++) {
      row(x + rnd(w - 3), y + rnd(h), 1 + rnd(4), rnd(4) ? shade : bright);
    }
  }
  function frond(x, y, v, u, k, tone, edge) {
    // The leaves have weight. The stem rises to its elbow then turns down.
    const dx = Math.abs(v - x),
      s = Math.sign(v - x) || 1;
    for (let i = 0; i <= dx; i++) {
      const n = i / Math.max(1, dx),
        z = Math.round(y + (u - y) * n - k * 4 * n * (1 - n));
      r(x + i * s, z, 1, 2 + Math.sin(n * 3.14) * 2, tone);
      if (i > 1 && i % 2 === 0) r(x + i * s, z + 2, 1, 1 + rnd(4), tone);
      if (i < dx * 0.85) dot(x + i * s, z, edge);
    }
  }
  function palm(
    x,
    y,
    h,
    lean,
    scale,
    shade = 'forest',
    main = 'pine',
    top = 'cedar',
    light = 'leaf'
  ) {
    const u = x + lean,
      b = y - h;
    record('Date palm', u - scale, b - scale * 0.5, scale * 2, h + scale * 0.5);
    for (let i = 0; i < h; i++) {
      const j = i / h,
        v = x + lean * j * j,
        w = Math.max(2, Math.round((scale / 4) * (1 - j * 0.42)));
      row(v, y - i, w, shade);
      if (i % 4 < 3) row(v, y - i, Math.ceil(w * 0.52), i % 4 === 2 ? main : top);
    }
    frond(u, b, u - scale, b + 8, 6, shade, top);
    frond(u, b, u + scale + 3, b + 6, 6, shade, top);
    frond(u, b, u - scale * 0.8, b - 3, 6, main, light);
    frond(u, b, u + scale, b - 2, 6, main, light);
    frond(u, b, u - scale * 0.5, b + 12, 5, main, top);
    frond(u, b, u + scale * 0.63, b + 10, 5, main, top);
    frond(u, b, u + scale * 0.5, b - 7, 4, top, light);
    frond(u, b, u - scale * 0.4, b - 6, 3, top, light);
    r(u - 2, b, 5, 3, shade);
  }
  function plant(x, y, n = 7, c = 'cedar', br = 'pear', blossoms = false) {
    for (let i = 0; i < n; i++) {
      const dx = rnd(12) - 6,
        dy = 2 + rnd(8);
      line(x, y, x + dx, y - dy, c);
      line(x + dx, y - dy + 1, x + dx * 0.55, y - dy / 2, br);
      if (blossoms && i % 3 === 0) {
        row(x + dx - 1, y - dy, 3, 'pink');
        dot(x + dx, y - dy - 1, 'paper');
      }
    }
  }
  function tether(x, y, u, v, slack, c, point) {
    for (let i = x; i <= u; i++) {
      const a = (i - x) / (u - x);
      const j = y + (v - y) * a + slack * 4 * a * (1 - a);
      dot(i, j, c);
      point?.(i, Math.round(j));
    }
  }
  function lamp(x, y, drop) {
    record('Brass lantern', x - 4, y + drop, 9, 13);
    line(x, y, x, y + drop, 'night');
    const z = y + drop;
    r(x - 1, z, 3, 2, 'night');
    r(x - 3, z + 2, 7, 8, 'deep');
    r(x - 4, z + 3, 9, 1, 'night');
    r(x - 4, z + 10, 9, 1, 'night');
    r(x - 1, z + 11, 3, 2, 'deep');
    r(x - 2, z + 4, 5, 5, 'flame');
    r(x - 1, z + 5, 2, 4, 'white');
    r(x + 1, z + 4, 1, 6, 'warm');
    row(x - 3, z + 3, 5, 'sand');
    dot(x, z + 1, 'gold');
    row(x - 3, z + 10, 4, 'gold');
  }
  function textile(x, y, w, h, c, edge, detail) {
    r(x, y, w, h, c);
    [1, 3, h - 4, h - 2].forEach((n, i) => row(x, y + n, w, i % 3 ? edge : detail));
    for (let i = x + 4; i < x + w - 2; i += 8) {
      const z = y + Math.floor(h / 2);
      for (let j = -3; j <= 3; j++) row(i - 3 + Math.abs(j), z + j, 7 - 2 * Math.abs(j), edge);
      for (let j = -1; j <= 1; j++) row(i - 1 + Math.abs(j), z + j, 3 - 2 * Math.abs(j), detail);
      if (i + 4 < x + w) dot(i + 4, z, detail);
    }
    for (let i = x + 1; i < x + w; i += 3) r(i, y + h, 1, 2, edge);
  }
  function awning(x, y, n, w, h, shade, bright, pale = 'chalk') {
    record('Scalloped awning', x - h / 2, y, n * w + h / 2, h + 5);
    const left = Math.round(x - h / 2);
    r(left - 1, y + h - 1, n * w + 2, 5, 'deep');
    for (let i = 0; i < n; i++) {
      const a = i * w;
      for (let j = 0; j <= h; j++) {
        const v = x + a - Math.round(j / 2);
        row(v, y + j, w, i % 2 ? pale : bright);
        dot(v + w - 1, y + j, i % 2 ? 'sand' : shade);
      }
      r(left + a, y + h + 1, w, 3, i % 2 ? 'sand' : shade);
      r(left + a + 1, y + h + 4, w - 2, 2, i % 2 ? 'sand' : shade);
      row(left + a + 1, y + h + 4, w - 3, i % 2 ? 'chalk' : bright);
      dot(left + a + Math.floor(w * 0.5), y + h + 6, 'gold');
    }
    row(x - 1, y - 1, n * w + 2, 'earth');
  }
  return {
    ...ink,
    row,
    polygon,
    sky,
    ridge,
    water,
    rampart,
    arch,
    strata,
    palm,
    plant,
    tether,
    lamp,
    textile,
    awning,
  };
}
