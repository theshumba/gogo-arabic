import { useState, useEffect, useRef } from 'react';
import { neighbours, place, lanes } from './town.js';
const assets =
  'ground-eveningsquare house-blue house-arch house-tall stall-orange palm people evening-lantern-post date-basket pot flower'.split(
    ' '
  );
let loading;
function images() {
  return (loading ??= Promise.all(
    assets.map(async (name) => {
      const img = new Image();
      img.src = import.meta.env.BASE_URL + 'assets/opening/' + name + '.png';
      await img.decode();
      return img;
    })
  ));
}
export default function Street({ s, photo, choose }) {
  const ref = useRef(null);
  const hit = useRef([]);
  const [error, setError] = useState(false);
  const person = neighbours[s.id];
  useEffect(() => {
    let closed = false;
    const canvas = ref.current;
    images()
      .then((art) => {
        if (closed) return;
        const c = canvas.getContext('2d');
        hit.current = [];
        c.imageSmoothingEnabled = false;
        const token = (name) =>
          getComputedStyle(canvas)
            .getPropertyValue('--lane-' + name)
            .trim();
        const draw = (i, x, y) => c.drawImage(art[i], x, y);
        const shade = (col, x, y, w, h) => {
          c.fillStyle = token(col);
          c.fillRect(x, y, w, h);
        };
        const shadow = (x, y, w, h) => {
          c.fillStyle = token('shadow');
          c.beginPath();
          c.ellipse(x, y, w, h, 0, 0, Math.PI * 2);
          c.fill();
        };
        const lane = person.lane,
          design = s.designs[lane] || {};
        c.drawImage(art[0], 188, 157, 320, 156, 0, 0, 320, 156);
        const houseTypes = [1, 2, 3];
        for (const [i, x] of [-25, 54, 156, 240].entries()) {
          const type = houseTypes[(i + (design.style ?? lane)) % 3];
          shadow(x + 49, 82, 49, 8);
          draw(type, x, 87 - art[type].height);
        }
        for (const [x, y] of [
          [-5, 86],
          [68, 95],
          [215, 86],
          [283, 85],
          [-15, 146],
          [279, 158],
        ]) {
          shadow(x + 24, y, 22, 5);
          draw(5, x, y - 64);
        }
        for (const x of [99, 151]) {
          shadow(x + 22, 98, 24, 5);
          draw(4, x, 55);
          draw(8, x + 12, 74);
          draw(9, x + 24, 74);
        }
        for (const x of [38, 87, 209, 268]) {
          draw(7, x, 72);
          if (s.period === 2) {
            const g = c.createRadialGradient(x + 6, 86, 0, x + 6, 86, 30);
            g.addColorStop(0, token('glow'));
            g.addColorStop(1, 'transparent');
            c.fillStyle = g;
            c.fillRect(x - 24, 56, 60, 60);
          }
        }
        const trim = design.trim ?? lane % 3;
        for (let i = 0; i < 14; i++) {
          const x = i * 22 + 9;
          draw([10, 9, 8][trim], x, 138 + (i % 3) * 2);
          if (i % 3 === 0) draw(10, x - 9, 136);
        }
        // Ribbons strung between the houses carry the current fair's colours.
        const season = Math.floor(s.day / 7) % 4;
        const colours = ['blossom', 'sky', 'harvest', 'water'];
        for (let x = 0; x < 320; x++) {
          const y = Math.round(6 + 13 * Math.abs(Math.sin((Math.PI * x) / 160)));
          shade('ink', x, y, 1, 1);
          if (x % 16 === 8) {
            const col = (x + 8) % 32 === 0 ? 'gold' : colours[season];
            for (let j = 0; j < 5; j++) shade(col, x - 4 + j, y + 1 + j * 2, 9 - j * 2, 2);
          }
        }
        if (season === 0 || season === 2) {
          for (let i = 0; i < 54; i++) {
            const x = (i * 19 + lane * 9) % 320;
            const y = 111 + ((i * 31 + lane) % 39);
            shade(colours[season], x, y, 2, 1);
          }
        }
        if (season === 3) {
          for (let i = 0; i < 83; i++) {
            const x = (i * 59 + lane) % 320;
            const y = (i * 31 + lane) % 156;
            shade('drop', x, y, 1, 3);
            shade('drop', x - 1, y + 3, 1, 2);
          }
        }
        const location = place(person.id, s.day, s.period);
        for (let j = 0; j < 4; j++) {
          const group = neighbours.filter(
            (n) => n.lane === lane && place(n.id, s.day, s.period) === j
          );
          const people = group.filter((n) => n !== person).slice(0, 2);
          if (j === location) people.push(person);
          people.forEach((n, k) => {
            const x = 40 + j * 63 + k * 16,
              y = k === 2 ? 108 : 85 + ((n.id * 7) % 11);
            shadow(x + 9, y + 23, 9, 3);
            hit.current.push({ id: n.id, x, y });
            c.drawImage(art[6], k === 0 ? 128 : k === 1 ? 64 : 0, n.row * 24, 16, 24, x, y, 16, 24);
            if (n === person && !photo) {
              shade('ink', x + 4, y - 10, 9, 4);
              shade('gold', x + 5, y - 9, 7, 3);
              shade('gold', x + 7, y - 6, 3, 2);
            }
          });
        }
        if (s.period === 2) shade('evening', 0, 0, 320, 156);
        if (s.period === 0) shade('morning', 0, 0, 320, 156);
      })
      .catch(() => {
        if (!closed) setError(true);
      });
    return () => {
      closed = true;
    };
  }, [s, photo, person]);
  return (
    <>
      <canvas
        ref={ref}
        onClick={
          choose
            ? (e) => {
                const r = ref.current.getBoundingClientRect();
                const x = ((e.clientX - r.left) * 320) / r.width;
                const y = ((e.clientY - r.top) * 156) / r.height;
                const found = hit.current.find(
                  (item) => Math.abs(x - item.x - 8) <= 8 && Math.abs(y - item.y - 12) <= 12
                );
                if (found) choose(found.id);
              }
            : undefined
        }
        width="320"
        height="156"
        aria-label={lanes[person.lane] + ' Lane with ' + person.name}
      />
      {error && <p>Street view unavailable. The stalls are still open.</p>}
      {photo && !error && (
        <button
          onClick={() => {
            const a = document.createElement('a');
            a.download = lanes[person.lane] + ' Lane.png';
            a.href = ref.current.toDataURL();
            a.click();
          }}
        >
          Save picture
        </button>
      )}
    </>
  );
}
