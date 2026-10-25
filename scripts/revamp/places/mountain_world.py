"""The Mountain Village, the sixth world: six district maps and their rooms (from Codex's Mountain).

In story order down the mountain path: the Arrival bend (Mahir), a switchback climbing past the rest
house; the Healer's court (Anwar) round its herb terraces and the clinic; Hearth Lane (Nayla), a lane of
stone houses round the long table under the old oak; the Weather station (Nadir) on the rocks under a
granite cliff; the Shelter yard (Basim), a walled yard between its two shelters; the Pass gate (Nabil),
the stream crossing below the gate towers, with Adila in the scholar's house.

Every district is far bigger than a screen (60x42 to 66x46 squares), built round one centrepiece, framed
by cliffs, spruce woods, walls and streams, with a path that bends and widens, work grouped where it
happens, animals, smoke, cloth and water that move, and ground that varies (meadow, snow with drifts,
worn earth and trodden snow, flagstones, scree).
Run: python3 scripts/revamp/places/mountain_world.py [district ids...]
"""
import math
import random
import sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE))
from common import Outdoor, shop_room, rect_squares, blit, SQ   # noqa: E402
import exterior_kit as K                                         # noqa: E402
import mountain_kit as N                                         # noqa: E402
import farm_kit as F                                             # noqa: E402
import grove_kit as G                                            # noqa: E402
import library_kit as B                                          # noqa: E402
import market_kit as M                                           # noqa: E402
import caravan_kit as C                                          # noqa: E402
import camp_kit as A                                             # noqa: E402
import interior_kit as IK                                        # noqa: E402

# Each district: width, height, the columns where the path comes in at the top and leaves at the bottom.
LAYOUT = {
    'mountain-arrival': (64, 44, [18, 19, 20, 21], [30, 31, 32, 33]),
    'healer-court': (60, 42, [30, 31, 32, 33], [20, 21, 22, 23]),
    'hearth-lane': (66, 42, [20, 21, 22, 23], [44, 45, 46, 47]),
    'weather-station': (62, 44, [44, 45, 46, 47], [18, 19, 20, 21]),
    'shelter-yard': (60, 42, [18, 19, 20, 21], [38, 39, 40, 41]),
    'pass-gate': (64, 46, [38, 39, 40, 41], [18, 19, 20, 21]),
}
ORDER = list(LAYOUT)
CAMP = ('departure-circle', 26)        # the Camp's last district and the row its path arrives on
COAST = ('harbour-quay', 1)            # the Coast's first district and the row the path arrives on there
PASSED = {'mountain-arrival': 'mountainArrivalPassed', 'healer-court': 'mountainHealerPassed', 'hearth-lane': 'mountainHearthPassed',
          'weather-station': 'mountainWeatherPassed', 'shelter-yard': 'mountainShelterPassed', 'pass-gate': 'mountainMasterPassed'}
FRONT = {}                             # room id -> the square outside its door, filled as the districts are built


def grey(im):
    """Turn desert stone to mountain granite: keep the light, cool the colour."""
    out = im.copy(); px = out.load()
    for y in range(out.height):
        for x in range(out.width):
            r, g, b, a = px[x, y]
            l = (r * 3 + g * 6 + b) // 10
            px[x, y] = (int(l * 0.92), int(l * 0.92), min(255, int(l * 1.0 + 6)), a)
    return out


class Map:
    """One district under construction: the Outdoor place plus the squares the path keeps open, the snow,
    and the deep woods painted into the ground after everything else."""

    def __init__(self, pid, label, label_ar, seed):
        self.id = pid
        self.w, self.h, self.top, self.bottom = LAYOUT[pid]
        self.o = Outdoor(pid, label, label_ar, self.w, self.h, seed=seed)
        self.p, self.g = self.o.p, self.o.g
        self.seed = seed
        self.keep = set()
        self.snowy = set()
        self.backdrop = []
        self.wet = set()
        self.placed = []
        self.woods = set()
        N.paint_meadow(self.g, seed)
        self.edges()
        raw = self.p.obj

        def obj(name, kind, img, x, y, solid='base', **kw):
            sq = raw(name, kind, img, x, y, solid=solid, **kw)
            self.placed.append((name, kind, sq))
            return sq
        self.p.obj = obj

    # ---------------------------------------------------------------- doors to the neighbours
    def edges(self):
        i = ORDER.index(self.id)
        if i == 0:
            prev, cols, row = CAMP[0], self.top, CAMP[1]
        else:
            prev = ORDER[i - 1]
            pw, ph, _, pb = LAYOUT[prev]
            cols, row = pb, ph - 2
        for c, pc in zip(self.top, cols):
            self.p.door((c, 0), prev, (pc, row), 'up', kind='path')
        if i == len(ORDER) - 1:
            nxt, cols, row = COAST[0], self.bottom, COAST[1]
        else:
            nxt = ORDER[i + 1]
            cols, row = LAYOUT[nxt][2], 1
        for c, nc in zip(self.bottom, cols):
            self.p.door((c, self.h - 1), nxt, (nc, row), 'down', kind='path', when=PASSED[self.id])
        self.p.start(self.top[1], 1, 'down')
        self.keep |= {(c, y) for c in self.top for y in (0, 1)} | {(c, y) for c in self.bottom for y in (self.h - 1, self.h - 2)}

    # ---------------------------------------------------------------- ground
    def band(self, pts, width=4.0, clip=True):
        """Squares whose centres lie within half the width of a polyline; pts are (x, y) or (x, y, width)."""
        pts = [(p[0], p[1], p[2] if len(p) > 2 else width) for p in pts]
        out = set()
        lo_x, hi_x, lo_y, hi_y = (0, self.w, 0, self.h) if clip else (-6, self.w + 6, -6, self.h + 6)
        for (x0, y0, w0), (x1, y1, w1) in zip(pts, pts[1:]):
            L2 = (x1 - x0) ** 2 + (y1 - y0) ** 2 or 1e-9
            for x in range(max(lo_x, int(min(x0, x1) - 4)), min(hi_x, int(max(x0, x1) + 5))):
                for y in range(max(lo_y, int(min(y0, y1) - 4)), min(hi_y, int(max(y0, y1) + 5))):
                    cx, cy = x + 0.5, y + 0.5
                    t = max(0.0, min(1.0, ((cx - x0) * (x1 - x0) + (cy - y0) * (y1 - y0)) / L2))
                    dist = math.hypot(cx - (x0 + t * (x1 - x0)), cy - (y0 + t * (y1 - y0)))
                    if dist <= (w0 + t * (w1 - w0)) / 2 + 1e-6:
                        out.add((x, y))
        return out

    def trail(self, pts, width=4.0, snowy=False, seed=None, keep=True):
        sq = self.band(pts, width)
        N.paint_trail(self.g, sorted(sq), seed=seed or self.seed + len(self.keep), snowy=snowy)
        if keep:
            self.keep |= sq
        return sq

    def snow(self, squares, seed=None, drifts=6, soften=7):
        squares = [(x, y) for x, y in squares if 0 <= x < self.w and 0 <= y < self.h]
        N.paint_snowfield(self.g, squares, seed=seed or self.seed + 3, drifts=drifts, soften=soften)
        self.snowy |= set(squares)

    def snowcover(self, fn, seed=None, drifts=12, melt=()):
        """Lying snow from a density per square (fn(x, y) -> 0..1): full where it is 1, ragged patches
        where it falls off, none at 0. melt: squares kept bare (round fires, at doors)."""
        melt = set(melt)
        dens = [[0.0 if (x, y) in melt else fn(x, y) for x in range(self.w)] for y in range(self.h)]
        sd = seed or self.seed + 5
        mask = N.snow_cover_mask(dens, sd)
        N.paint_snow_mask(self.g, mask, sd, drifts)
        for y in range(self.h):
            for x in range(self.w):
                if mask[y * SQ:(y + 1) * SQ, x * SQ:(x + 1) * SQ].mean() > 0.35:
                    self.snowy.add((x, y))
        return mask

    def rect(self, x0, y0, x1, y1):
        return [(x, y) for x in range(max(0, x0), min(self.w, x1 + 1)) for y in range(max(0, y0), min(self.h, y1 + 1))]

    def ellipse(self, cx, cy, rx, ry):
        return [(x, y) for x in range(self.w) for y in range(self.h) if ((x + 0.5 - cx) / rx) ** 2 + ((y + 0.5 - cy) / ry) ** 2 <= 1.0]

    def paint(self, piece, x, y):
        img = piece[0] if isinstance(piece, tuple) else piece
        blit(self.g, img, int(x), int(y))

    def ledge(self, x0, x1, lip, face=2, top='meadow', left=False, right=False, stairs=()):
        """A terrace edge: the shelf above, its lip on row `lip` and a stone face below, solid, with stairs
        (3 wide, at the given left columns) that are the only ways down."""
        img, _ = N.ledge(x1 - x0 + 1, top_rows=2, face_rows=face, top=top, back=False, left=left, right=right)
        self.paint(img, x0 * SQ, (lip - 1) * SQ)
        self.p.block(*self.rect(x0, lip, x1, lip + face))
        for sc in stairs:
            st, _ = N.stairs(True, top)
            self.paint(st, sc * SQ, lip * SQ)
            for x in range(sc, sc + 3):
                for y in range(lip, lip + face + 1):
                    self.p.solid.discard((x, y))
        return img

    def outcrop(self, x0, y0, x1, y1, top='meadow', face=1):
        """A low outcrop of granite: a small raised block, all of it solid."""
        top_rows = y1 - y0 + 1 - face
        img, _ = N.ledge(x1 - x0 + 1, top_rows=top_rows, face_rows=face, top=top, back=True, left=True, right=True)
        self.paint(img, x0 * SQ, y0 * SQ)
        self.p.block(*self.rect(x0, y0, x1, y1))

    def platform(self, x0, y0, x1, y1, face=2, top='meadow', stairs=()):
        """A raised block of rock with a walkable top (x0+1..x1-1, y0+1..lip-1) and a face below."""
        top_rows = y1 - y0 + 1 - face
        img, _ = N.ledge(x1 - x0 + 1, top_rows=top_rows, face_rows=face, top=top, back=True, left=True, right=True)
        self.paint(img, x0 * SQ, y0 * SQ)
        lip = y0 + top_rows - 1
        self.p.block(*self.rect(x0, y0, x1, y0), *self.rect(x0, y0, x0, y1), *self.rect(x1, y0, x1, y1), *self.rect(x0, lip, x1, y1))
        for sc in stairs:
            st, _ = N.stairs(True, top)
            self.paint(st, sc * SQ, lip * SQ)
            for x in range(sc, sc + 3):
                for y in range(lip, y1 + 1):
                    self.p.solid.discard((x, y))
        return lip

    def stream(self, pts, width=2.6, flow=(0, 1), seed=None, crossing=()):
        """A stream along a polyline; run its ends past the map edge or into a waterfall for open ends."""
        allsq = self.band(pts, width, clip=False)
        frames, (x0, y0), water = N.stream_frames(sorted(allsq), seed=seed or self.seed + 9, flow=flow, clip=(0, 0, self.w - 1, self.h - 1))
        sq = {q for q in allsq if 0 <= q[0] < self.w and 0 <= q[1] < self.h}
        self.p.obj('stream', 'water', frames[0], x0 * SQ, y0 * SQ, solid=None, flat=True, frames=frames[1:], fps=4)
        self.p.block(*[q for q in sq if q not in crossing])
        self.p.flowing(*[q for q in water if q not in crossing])
        self.wet |= set(water) - set(crossing)
        return sq

    def cascade(self, col, lip, top='meadow'):
        """A waterfall over a ledge face, its water three squares wide from col (col+1 is the middle)."""
        fr = [N.cascade(f, top)[0] for f in range(6)]
        # over the streams that run into it (they are flat), under everything that stands
        self.p.obj('waterfall', 'water', fr[0], col * SQ, (lip - 1) * SQ, solid=None, depth=-50000 + lip, frames=fr[1:], fps=6)
        sq = self.rect(col, lip - 1, col + 2, lip + 3)
        self.p.block(*sq)
        self.wet |= {(col + 1, y) for y in range(lip - 1, lip + 4)}
        self.p.flowing(*[(col + 1, y) for y in range(lip - 1, lip + 4)])
        self.p.sound('water', (col + 1, lip + 2), radius=7, volume=0.6)

    # ---------------------------------------------------------------- things
    def put(self, name, kind, piece, c, r, solid=None, look=None, frames=None, fps=6, shadow=True, dx=0, dy=0, depth=None, when=None):
        """A standing piece whose foot sits on row r, centred on the solid squares (default: the squares
        its width covers on row r, starting at column c)."""
        img, m = piece
        wsq = max(1, (img.width + 15) // 16)
        solid = [(c + i, r) for i in range(wsq)] if solid is None else solid
        xs = [q[0] for q in solid] or [c]
        cx = (min(xs) + max(xs) + 1) * SQ / 2
        x = int(cx - img.width / 2) + dx
        y = (r + 1) * SQ - img.height + dy
        return self.o.stand(name, kind, piece, x, y, solid=solid, look=look, frames=frames, fps=fps, shadow=shadow, depth=depth, when=when)

    def spruce(self, c, r, size='big', snow=False, look=None):
        img, m = N.spruce(size, snow, seed=c * 7 + r * 3)
        self.o.stand('spruce', 'tree', (img, m), c * SQ + 8 - img.width // 2, (r + 1) * SQ - img.height, solid=[(c, r)], look=look)

    def tree(self, kind, c, r, look=None):
        img, m = {'oak': N.oak, 'birch': N.birch}[kind]()
        self.o.stand(kind, 'tree', (img, m), c * SQ + 8 - img.width // 2, (r + 1) * SQ - img.height + 2, solid=[(c, r)], look=look)

    def forest(self, squares, snow=False, seed=1, density=0.9, sizes=('big', 'big', 'big', 'medium'), snow_mix=0.0):
        """A wood that frames an edge: every square solid, spruces packed in staggered rows. Trees whose
        crown could hang over an open square stand in the place; the rest are painted into the ground."""
        bank = {(x + dx, y + dy) for x, y in self.wet for dx in (-1, 0, 1) for dy in (-1, 0, 1)}
        region = {q for q in squares if 0 <= q[0] < self.w and 0 <= q[1] < self.h and q not in bank}
        self.p.block(*region)
        self.woods |= region
        rng = random.Random(seed)
        ys = sorted({q[1] for q in region})
        for r in ys:
            for c in sorted({q[0] for q in region if q[1] == r}):
                if (c + r) % 2 or rng.random() > density:
                    continue
                size = rng.choice(sizes)
                sn = snow or rng.random() < snow_mix
                img, m = N.spruce(size, sn, seed=c * 7 + r * 3)
                x = c * SQ + 8 - img.width // 2 + rng.randint(-3, 3)
                y = (r + 1) * SQ - img.height + rng.randint(-2, 2)
                crown = {(c + dx, r - dy) for dx in (-1, 0, 1) for dy in (0, 1, 2, 3)} | {(c, r + 1)}
                if any(0 <= q[0] < self.w and 0 <= q[1] < self.h and q not in region for q in crown):
                    self.o.stand('spruce', 'tree', (img, m), x, y, solid=[(c, r)])
                else:
                    self.backdrop.append((y + img.height, img, x, y))

    def rock(self, c, r, kind='rock_m1', look=None):
        img, m = N.decor(kind, snow=(c, r) in self.snowy)
        w = 2 if img.width > 18 else 1
        self.put('rock', 'rock', (img, m), c, r, solid=[(c + i, r) for i in range(w)], look=look)

    def animals(self, kind, spots, look=None, fps=1):
        for i, (c, r) in enumerate(spots):
            if kind == 'goat':
                pieces = [K.goat(i % 2), K.goat(1 - i % 2)]
            elif kind == 'hen':
                pieces = [K.hen(0, i % 3), K.hen(1, i % 3)]
            else:
                pieces = [F.animal(kind, f) for f in range(2)]
            img = pieces[0][0]
            self.o.stand(kind, 'animal', (img, {'anchor': img.height}), c * SQ + (16 - img.width) // 2, (r + 1) * SQ - img.height - 1,
                         solid=[(c, r)], frames=[pieces[1][0]], fps=fps + (i % 2), look=look if i == 0 else None)

    def house(self, name, col, row, w=5, h=4, door=1, to=None, at=None, look=None, smoke=True, **kw):
        kw.setdefault('seed', col * 3 + row)
        piece = N.cottage(w, door, h, **kw)
        self.o.building(name, piece, col, row, to, at, look=look)
        if to:
            FRONT[to] = (col + door, row + h)
        self.keep.add((col + door, row + h))
        if smoke and kw.get('chimney', True):
            fr, _ = K.chimney_smoke()
            cx = piece[1]['chimney']
            self.p.obj('chimney smoke', 'animation', fr[0], col * SQ + cx - 3, row * SQ - 24, solid=None, depth=(row + h) * SQ + 200, frames=fr[1:], fps=5)
        return piece

    def wall(self, x0, y, n, snow=False):
        img, mm = N.stone_wall(n, seed=x0 * 3 + y, snow=snow)
        self.o.stand('stone wall', 'wall', (img, mm), x0 * SQ, (y + 1) * SQ - img.height + 1, solid=[(x0 + i, y) for i in range(n)])

    def wall_v(self, x, y0, n, snow=False):
        img, m = N.stone_wall_v(n, seed=x + y0 * 5, snow=snow)
        # a low wall seen from above throws a narrow shade along its east side, not a tall shadow
        from PIL import Image as _I
        sh = _I.new('RGBA', (4, img.height - 4), (40, 20, 16, 60))
        self.shadow_strips = getattr(self, 'shadow_strips', []) + [(sh, x * SQ + 13, (y0 + n) * SQ - img.height + 6)]
        self.o.stand('stone wall', 'wall', (img, m), x * SQ, (y0 + n) * SQ - img.height, solid=[(x, y0 + i) for i in range(n)], shadow=False)

    def rocks(self, cx, cy, big='rock_big', n=4, seed=None, scree=True):
        """A natural cluster of granite: one big rock with smaller ones tumbled round it on free squares,
        and loose scree at their feet."""
        rng = random.Random(seed or cx * 31 + cy)
        self.rock(cx, cy, big)
        spots = [(cx - 1, cy), (cx + 2, cy), (cx, cy + 1), (cx + 1, cy + 1), (cx - 1, cy - 1), (cx + 2, cy - 1), (cx + 1, cy - 1), (cx - 1, cy + 1)]
        rng.shuffle(spots)
        k = 0
        for q in spots:
            if k >= n:
                break
            if self.free(q) and (q[0], q[1] - 1) not in self.keep:
                self.rock(q[0], q[1], rng.choice(('rock_m1', 'rock_m2', 'boulder', 'rock_m1', 'rock_s1')))
                k += 1
        if scree and (cx, cy) not in self.snowy:
            N.paint_scree(self.g, [q for q in self.ellipse(cx + 1, cy + 0.6, 2.6, 1.6) if q not in self.snowy], seed=cx + cy, density=34)

    def fence(self, x0, y, n, gate=False):
        img, m = F.rail_fence(n, gate=gate)
        self.o.stand('fence', 'fence', (img, m), x0 * SQ, (y + 1) * SQ - img.height, solid=[(x0 + i, y) for i in range(n)])

    def fence_v(self, x, y0, n):
        img, m = N.fence_v(n)
        self.o.stand('fence', 'fence', (img, m), x * SQ, (y0 + n) * SQ - img.height + 2, solid=[(x, y0 + i) for i in range(n)])

    def pen(self, x0, y0, x1, y1, gate=None):
        """A post-and-rail pen from Kenmi's fence pieces, one standing piece per row so whatever is inside
        sorts between them; gate: (x, y1) of a gap in the bottom rail."""
        from PIL import Image as _I
        sheet = _I.open(N.KENMI / 'base/outdoor-decoration/fences.png').convert('RGBA')
        tile = lambda c, r: sheet.crop((c * 16, r * 16, c * 16 + 16, r * 16 + 16))
        for y in range(y0, y1 + 1):
            if y not in (y0, y1):
                for x in (x0, x1):
                    self.o.stand('fence', 'fence', (tile(0, 1), {'anchor': 16, 'foot': (5, 11)}), x * SQ, y * SQ, solid=[(x, y)])
                continue
            row = _I.new('RGBA', ((x1 - x0 + 1) * SQ, SQ), (0, 0, 0, 0))
            solid = []
            for x in range(x0, x1 + 1):
                if gate and (x, y) == tuple(gate):
                    continue
                left_end = x == x0 or (gate and y == y1 and x == gate[0] + 1)
                right_end = x == x1 or (gate and y == y1 and x == gate[0] - 1)
                t = tile(1, 0) if left_end and not right_end else tile(3, 0) if right_end and not left_end else tile(0, 3) if left_end else tile(2, 0)
                row.alpha_composite(t, ((x - x0) * SQ, 0))
                solid.append((x, y))
            self.o.stand('fence', 'fence', (row, {'anchor': 16}), x0 * SQ, y * SQ, solid=solid)

    def person(self, pid, cast, x, y, facing, name, **kw):
        self.o.person(pid, cast, x, y, facing, name, **kw)

    # ---------------------------------------------------------------- dressing and checks
    def free(self, q):
        return (0 <= q[0] < self.w and 0 <= q[1] < self.h and q not in self.p.solid and q not in self.keep
                and q not in {(p['x'], p['y']) for p in self.p.people})

    def dress(self, region=None, flowers=40, tufts=30, stones=24, seed=None):
        """Wildflowers, grass tufts and small stones in the open meadow (painted, so never in the way),
        kept off the path, the snow, doors and anything solid."""
        rng = random.Random(seed or self.seed + 77)
        region = list(region or self.rect(0, 0, self.w - 1, self.h - 1))
        doors = {(d['x'], d['y'] + dy) for d in self.p.doors for dy in (-1, 0, 1)}
        spots = [q for q in region if self.free(q) and q not in self.snowy and q not in doors]
        rng.shuffle(spots)
        for q in spots[:flowers]:
            img, _ = N.wildflowers(rng.randrange(15))
            self.paint(img, q[0] * SQ + rng.randint(0, 16 - img.width), q[1] * SQ + rng.randint(0, 16 - img.height))
        for q in spots[flowers:flowers + tufts]:
            img, _ = K.grass_tuft(rng.randrange(3))
            self.paint(img, q[0] * SQ + rng.randint(0, 4), q[1] * SQ + rng.randint(2, 6))
        for q in spots[flowers + tufts:flowers + tufts + stones]:
            img, _ = N.decor(rng.choice(('rock_s1', 'rock_s2')))
            self.paint(img, q[0] * SQ + rng.randint(-1, 3), q[1] * SQ + rng.randint(0, 4))

    def check(self):
        """Rules of the look the place kit cannot see: nobody stands in front of a door or on the square a
        door sets the player down on, and the path is never blocked by a thing."""
        fronts = set()
        for d in self.p.doors:
            fronts.add((d['x'], d['y'] + (1 if d['y'] < self.h - 1 or d['kind'] != 'path' else -1)))
            if d['kind'] == 'path':
                fronts.add((d['x'], 1 if d['y'] == 0 else self.h - 2))
        for pe in self.p.people:
            if (pe['x'], pe['y']) in fronts:
                raise SystemExit(f"{self.id}: {pe['id']} stands in front of a door at {(pe['x'], pe['y'])}")
        bad = [q for q in fronts if q in self.p.solid]
        if bad:
            raise SystemExit(f'{self.id}: something solid in front of a door at {sorted(bad)[:4]}')
        # a thing to look at never borders an open square nobody can reach: a tap there would do nothing
        for facts in self.p.states():
            solid = self.p.solid_in(facts)
            people = {(q['x'], q['y']) for q in self.p.people if self.p.active(q, facts)}
            doors = {(d['x'], d['y']) for d in self.p.doors if self.p.active(d, facts)}
            start = (self.p.start_at['x'], self.p.start_at['y'])
            reach, todo = {start}, [start]
            while todo:
                cx, cy = todo.pop()
                for q in ((cx + 1, cy), (cx - 1, cy), (cx, cy + 1), (cx, cy - 1)):
                    if 0 <= q[0] < self.w and 0 <= q[1] < self.h and q not in solid and q not in people and q not in reach:
                        reach.add(q); todo.append(q)
            for lk in self.p.looks:
                if not self.p.active(lk, facts):
                    continue
                for x, y in lk['squares']:
                    for q in ((x + 1, y), (x - 1, y), (x, y + 1), (x, y - 1)):
                        if 0 <= q[0] < self.w and 0 <= q[1] < self.h and q not in solid and q not in people and q not in doors and q not in reach:
                            raise SystemExit(f"{self.id}: {lk['name']} borders {q}, which nobody can reach")
        # nothing stands in water, and no wood grows in it
        for name, kind, sq in self.placed:
            if kind not in ('water', 'stone') and set(sq) & self.wet:
                raise SystemExit(f'{self.id}: {name} stands in the water at {sorted(set(sq) & self.wet)[:3]}')
        if self.woods & self.wet:
            raise SystemExit(f'{self.id}: a wood grows in the water at {sorted(self.woods & self.wet)[:3]}')
        # nobody is hidden behind a standing thing drawn in front of them
        for pe in self.p.people:
            px, py = pe['x'] * SQ, pe['y'] * SQ - 8
            for o in self.p.objects:
                if o['depth'] <= pe['y'] * SQ + SQ or o['kind'] in ('water', 'stone', 'animation'):
                    continue
                w_, h_ = o['img'].size
                ox0, oy0, ox1, oy1 = max(px, o['x']), max(py, o['y']), min(px + 16, o['x'] + w_), min(py + 24, o['y'] + h_)
                if ox1 > ox0 and oy1 > oy0:
                    a = __import__('numpy').array(o['img'].crop((ox0 - o['x'], oy0 - o['y'], ox1 - o['x'], oy1 - o['y'])))[:, :, 3] > 0
                    if a.sum() > 16 * 24 * 0.3:
                        raise SystemExit(f"{self.id}: {pe['id']} is hidden behind {o['name']}")

    def finish(self):
        self.check()
        for sh, x, y in getattr(self, 'shadow_strips', []):
            blit(self.g, sh, x, y)
        p = self.o.finish()
        for depth, img, x, y in sorted(self.backdrop, key=lambda b: b[0]):
            sh, _ = K.cast_shadow(img, img.height)
            blit(p.ground, sh, x, y)
            blit(p.ground, img, x, y)
        return p

    def ascii(self):
        rows = []
        people = {(pe['x'], pe['y']) for pe in self.p.people}
        doors = {(d['x'], d['y']) for d in self.p.doors}
        for y in range(self.h):
            rows.append(''.join('P' if (x, y) in people else 'D' if (x, y) in doors else '#' if (x, y) in self.p.solid else '.' if (x, y) in self.keep else ' ' for x in range(self.w)))
        return '\n'.join(rows)


# ------------------------------------------------------------------ the six districts
def mountain_arrival():
    """The Arrival bend. The path drops through a notch in the snowy cliffs, swings east past the rest
    house, down the first stairs to the last bend where Kamal rests by the travellers' cairns, back west
    along the middle terrace, down the second stairs and out across the lower meadow. A stream falls over
    both terraces on the east side."""
    m = Map('mountain-arrival', 'The Arrival bend', 'مُنْعَطَفُ الْوُصُولِ', seed=311)
    W, H = m.w, m.h
    # ---- ground: snow on the heights, the path, scree under the faces
    m.snow(m.rect(0, 0, 15, 4) + m.rect(24, 0, W - 1, 4) + m.rect(14, 0, 25, 2) + m.rect(16, 3, 17, 6) + m.rect(22, 3, 23, 5), drifts=10)
    path = m.trail([(19.8, -1), (19.8, 5), (20.4, 8.5), (22, 11.2), (25, 13, 3.2), (30, 13.8, 3.0), (37, 14, 3.0), (40.2, 14.8, 3.2), (41.5, 16.6), (41.5, 20.6),
                    (41, 22.4), (39, 23.6), (33, 24.3), (25, 24.4), (20, 25.2), (17.4, 27), (16.5, 29), (16.5, 34.6), (17.6, 36.6),
                    (21, 38.2), (27, 39.4), (30.6, 40.6), (31.8, 42), (31.8, 44.5)], 3.6)
    m.trail([(43, 15), (46, 14.4), (48.5, 14.6, 1.6)], 2.0, keep=False)                    # the side track to the pen gate
    N.paint_scree(m.g, m.rect(0, 20, W - 1, 20) + m.rect(0, 33, W - 1, 33) + m.rect(0, 7, 15, 7) + m.rect(24, 7, 56, 7), seed=4)
    N.snow_prints(m.g, [(20 * SQ + 2, 0), (20 * SQ, 5 * SQ), (21 * SQ, 8 * SQ)], spacing=6)
    # ---- the cliffs at the top and the two terrace edges
    m.ledge(0, 15, 4, 2, top='snow', right=True)
    m.ledge(24, W - 1, 4, 2, top='snow', left=True)
    m.ledge(0, W - 1, 17, 2, stairs=[40])
    m.ledge(0, W - 1, 30, 2, stairs=[15])
    # ---- the stream: from the east cliff, over both terraces, off the bottom edge
    m.cascade(57, 4, top='snow')
    m.stream([(58.5, 6.5), (58.5, 9), (59.6, 12), (59.2, 15), (59.5, 19)], 2.4, flow=(0, 1))
    m.cascade(58, 17)
    m.stream([(59.5, 19.5), (59.4, 22), (57.8, 25), (58.5, 32)], 2.4, flow=(0, 1))
    m.cascade(57, 30)
    m.stream([(58.5, 32.5), (58.2, 36), (56.8, 39), (57.2, 42), (56.5, 47)], 2.6, flow=(0, 1))
    # ---- woods framing both sides
    m.forest(m.rect(0, 0, 13, 3), snow=True, seed=1, density=0.8)
    m.forest(m.rect(26, 0, 55, 3) + m.rect(61, 0, W - 1, 3), snow=True, seed=2, density=0.8)
    m.forest(m.rect(0, 7, 4, 16) + m.rect(5, 7, 6, 9), seed=3, snow_mix=0.3)
    m.forest(m.rect(61, 7, W - 1, 16) + m.rect(61, 20, W - 1, 29) + m.rect(60, 34, W - 1, H - 1), seed=4, snow_mix=0.2)
    m.forest(m.rect(0, 20, 5, 29) + m.rect(6, 27, 9, 29), seed=5)
    m.forest(m.rect(0, 34, 7, H - 1) + m.rect(8, 40, 11, H - 1), seed=6)
    # ---- the rest house and its yard
    m.house('the rest house', 25, 7, w=7, h=5, door=3, to='rest-house', at=(5, 6),
            look={'word': None, 'text': 'The rest house. Smoke from the chimney, warm light in the windows.'})
    m.put('woodpile', 'wood', N.woodpile(), 23, 10, look={'word': None, 'text': 'Firewood for the rest house.'})
    m.put('chopping block', 'block', N.chopping_block(), 23, 11, solid=[])
    m.put('split logs', 'wood', N.decor('firewood_tall'), 24, 9, solid=[(24, 9)])
    m.put('bench', 'seat', K.bench(), 29, 12, solid=[(29, 12), (30, 12)])
    m.put('planter', 'plant', N.planter(1), 27, 12)
    rag = [N.rag_post(f)[0] for f in range(3)]
    m.put('weather post', 'post', (rag[0], {'anchor': 44}), 33, 12, frames=rag[1:], fps=4)
    m.p.look('weather post', [(33, 12)], word=None, text='The weather post.')
    lf = [K.laundry_line(f)[0] for f in range(2)]
    m.put('laundry', 'laundry', (lf[0], {'anchor': 32}), 34, 10, solid=[(34, 10), (36, 10)], frames=lf[1:], fps=1)
    m.put('water barrel', 'barrel', N.water_barrel(0), 32, 11, solid=[(32, 11)])
    m.put('signpost', 'sign', N.signpost(), 23, 6, solid=[(23, 6)])
    # ---- the sheep pen east of the house
    m.pen(46, 8, 56, 14, gate=(48, 14))
    m.animals('sheep', [(49, 10), (52, 9), (54, 12), (50, 12), (53, 11)])
    m.put('trough', 'trough', K.trough(), 47, 9, solid=[(47, 9), (48, 9)])
    m.put('hay', 'hay', G.straw_stack(), 55, 9, solid=[(55, 9)])
    m.p.look('sheep pen', [(51, 14), (52, 14)], word=None, text='The sheep pen. Thick wool, and every one of them watching you.')
    # ---- the goats and the old apple trees on the west of the upper terrace
    for c, r in ((9, 12), (14, 10)):
        m.put('apple tree', 'tree', F.fruit_tree('apple', seed=c), c, r, solid=[(c, r)])
    m.animals('goat', [(11, 14), (8, 15), (13, 13)])
    m.wall(5, 16, 11)
    m.rock(16, 9, 'rock_big'); m.rock(7, 10, 'rock_m1')
    # ---- the last bend: the travellers' cairns, Kamal resting, Latifa watching from above
    m.p.look('the last bend', [(40, 22), (41, 22)], word=None, text='The last bend of the path, steep and stony.', walkable=True)
    m.put('cairn', 'cairn', N.cairn_big(1), 47, 21, look={'word': None, 'text': 'Every traveller who reaches the last bend adds a stone.'})
    for i, (c, r) in enumerate(((48, 22), (46, 23))):
        img, mm = A.cairn()
        m.put('cairn', 'cairn', (grey(img), mm), c, r)
    m.rock(45, 24, 'rock_cluster')
    m.put('cairn', 'cairn', (grey(A.cairn()[0]), A.cairn()[1]), 46, 15)
    # ---- the middle terrace: a cart left by the path, birches by the stream, boulders under the face
    m.put('cart', 'cart', K.cart(True), 26, 21, solid=[(x, y) for x in range(26, 29) for y in (20, 21)])
    for c, r in ((51, 26), (54, 22), (49, 28), (55, 27)):
        m.tree('birch', c, r)
    m.rock(31, 20, 'rock_heap'); m.rock(12, 21, 'rock_heap'); m.rock(20, 28, 'rock_m2'); m.rock(36, 28, 'rock_big')
    m.put('fallen log', 'log', N.decor('log_moss'), 9, 23, solid=[(9, 23), (10, 23)])
    m.spruce(29, 28); m.spruce(31, 27, 'medium'); m.spruce(8, 25); m.spruce(38, 28, 'medium'); m.spruce(14, 28)
    m.animals('goat', [(23, 27), (26, 28), (21, 28), (34, 27)])
    m.put('hay', 'hay', G.straw_stack(), 24, 28, solid=[(24, 28)])
    m.put('bench', 'seat', K.bench(), 35, 20, solid=[(35, 20), (36, 20)])
    m.put('trough', 'trough', K.trough(), 18, 21, solid=[(18, 21), (19, 21)])
    m.rocks(43, 27, 'rock_cluster', n=3)
    # ---- the lower meadow: sheep in the walled field, the way out framed by walls
    m.wall(37, 35, 16); m.wall_v(37, 36, 6); m.wall_v(52, 36, 6)
    m.animals('sheep', [(40, 37), (44, 38), (47, 40), (42, 40), (49, 38)])
    m.wall(12, 42, 17); m.wall(35, 42, 3); m.wall(38, 42, 15)
    m.put('hay', 'hay', G.straw_stack(), 50, 37, solid=[(50, 37)])
    m.tree('oak', 24, 35)
    m.rock(13, 37, 'rock_m1'); m.spruce(10, 36); m.spruce(27, 41, 'medium')
    # ---- people
    m.person('mahir', 'ridgemahirteacher', 22, 7, 'down', 'Mahir', note='the teacher who meets travellers; gives the trial')
    m.person('kamal', 'ridgekamaltraveller', 45, 22, 'left', 'Kamal', note='the tired traveller on the bend', when='!step:mountainArrival:2')
    m.person('latifa', 'ridgelatifawatcher', 45, 15, 'down', 'Latifa', talk=['I watch the path. You came up it faster than most.'])
    m.p.sound('fire', (28, 9), radius=5, volume=0.4)
    m.dress(flowers=70, tufts=40, stones=30)
    return m.finish()


def healer_court():
    """The Healer's court. The clinic, limewashed and the biggest house on the mountain, faces a small court
    of granite flagstones with the well in the middle. West of it four herb terraces step down the slope,
    each held by a stone face; east of it the waiting garden has benches in the sun under apple trees.
    The path comes in through the woods, crosses the court and leaves past the lavender and the hives."""
    m = Map('healer-court', "The Healer's court", 'سَاحَةُ الطَّبِيبِ', seed=321)
    W, H = m.w, m.h
    # ---- ground
    m.snowcover(lambda x, y: max(0.0, 1.0 - y / 5.0), drifts=4)
    N.flagstones(m.g, m.rect(30, 12, 44, 19), seed=5)
    m.keep |= set(m.rect(30, 12, 44, 19))
    m.trail([(31.5, -1), (31.5, 5), (31, 9), (31.5, 12.5)], 3.6)
    m.trail([(33, 19.5), (31, 23), (27, 27), (23.5, 31), (21.6, 35), (21.6, 42.5)], 3.6)
    m.trail([(39.5, 11.4), (39.5, 12.4)], 2.0, keep=False)
    m.trail([(30, 14.5), (25.5, 14.5), (25.5, 9), (25.5, 23.5), (26.5, 26)], 1.8)            # the walk along the terraces
    N.paint_scree(m.g, m.rect(46, 4, 54, 5), seed=3)
    # ---- the herb terraces: four shelves stepping down, each held by a stone face
    herbs = ((0.6, 1.0, 0.85), (1.0, 0.7, 0.95), (0.9, 0.95, 0.6), (0.75, 0.85, 1.0))
    for k, lip in enumerate((8, 13, 18, 23)):
        m.ledge(4, 23, lip, 1, left=True, right=True)
        for i, bx in enumerate((6, 11, 16)):
            bed, _ = G.seedling_bed(4, 2, herbs[k][i], seed=k * 5 + i + 40)
            m.paint(bed, bx * SQ, (lip - 3) * SQ)
            m.p.block(*m.rect(bx, lip - 3, bx + 3, lip - 2))
        m.put('lavender', 'plant', N.decor('lavender_s' if k % 2 else 'redflower_s'), 21, lip - 2, solid=[(21, lip - 2)])
    m.p.look('herb beds', [(13, 11), (14, 11)], word=None, text='Mint, thyme and sage in neat beds.', walkable=True)
    hr = [N.herb_rack(f)[0] for f in range(2)]
    m.put('drying herbs', 'herbs', (hr[0], {'anchor': 29}), 27, 9, solid=[(27, 9), (29, 9)], frames=hr[1:], fps=1)
    m.put('basket', 'basket', K.basket(3), 22, 16, solid=[(22, 16)])
    m.put('watering jar', 'jar', K.jar(0), 5, 16, solid=[(5, 16)])
    # ---- the clinic and the court
    m.house('the clinic', 36, 6, w=8, h=5, door=3, to='clinic', at=(5, 6), wall='lime', seed=8,
            look={'word': 'iyada', 'text': 'The clinic: thick stone walls, clean white steps.'})
    m.paint(N.stone_steps(2, 1), 38 * SQ + 8, 11 * SQ - 2)
    m.put('well', 'well', K.well(), 36, 16, solid=[(36, 15), (37, 15), (36, 16), (37, 16)], look={'word': None, 'text': 'Clean water for the clinic.'})
    m.put('bucket', 'bucket', K.bucket(), 38, 16, solid=[])
    m.put('trough', 'trough', K.trough(), 42, 18, solid=[(42, 18), (43, 18)])
    m.put('bench', 'seat', K.bench(), 31, 17, solid=[(31, 17), (32, 17)])
    m.put('planter', 'plant', N.planter(0), 35, 11, solid=[(35, 11)])
    m.put('planter', 'plant', N.planter(4), 44, 11, solid=[(44, 11)])
    for i, (c, r) in enumerate(((42, 12), (43, 12))):
        m.put('crate', 'crate', K.crate(i), c, r, solid=[(c, r)])
    lf = [K.laundry_line(f)[0] for f in range(2)]
    m.put('towels', 'laundry', (lf[0], {'anchor': 32}), 46, 9, solid=[(46, 9), (48, 9)], frames=lf[1:], fps=1)
    m.put('cart', 'cart', K.cart(True), 33, 9, solid=[(33, 8), (34, 8), (35, 8), (33, 9), (34, 9), (35, 9)])
    m.put('sacks', 'sack', K.sack(1), 34, 11, solid=[(34, 11)])
    # ---- the waiting garden
    for c, r in ((47, 13), (51, 17), (47, 21), (52, 13)):
        m.put('apple tree', 'tree', F.fruit_tree('apple', seed=c + r), c, r, solid=[(c, r)])
    for c, r in ((46, 15), (49, 19), (45, 19)):
        m.put('bench', 'seat', K.bench(), c, r, solid=[(c, r), (c + 1, r)])
    m.p.look('waiting garden', [(50, 15)], word=None, text='The waiting garden: benches in the sun, out of the wet hall.', walkable=True)
    for c, r in ((51, 21), (49, 22)):
        m.put('flowers', 'plant', N.decor('redflower'), c, r, solid=[(c, r), (c + 1, r)], shadow=False)
    m.wall(45, 24, 10); m.wall_v(54, 11, 13)
    # ---- the cottage and its hens, the woodshed, the lavender and the hives
    m.house('a cottage', 44, 27, w=5, h=4, door=1, seed=12)
    m.animals('hen', [(43, 32), (46, 33), (41, 31), (48, 32)], fps=2)
    m.put('woodpile', 'wood', N.woodpile(), 49, 30, solid=[(49, 30), (50, 30)])
    m.put('chopping block', 'block', N.chopping_block(), 51, 31, solid=[])
    m.put('split logs', 'wood', N.decor('firewood_tall'), 50, 33, solid=[(50, 33)])
    for r in range(30, 38):
        for c in range(27, 40):
            if (c, r) in m.keep or (c + r) % 2:
                continue
            img, _ = N.decor('lavender_s' if (c * 3 + r) % 5 else 'redflower_s')
            m.paint(img, c * SQ, r * SQ + 2)
    m.p.look('lavender', [(33, 34), (34, 34)], word=None, text='Lavender for the clinic: for sleep, and for the smell of clean linen.', walkable=True)
    for i, (c, r) in enumerate(((36, 28), (38, 28), (40, 28))):
        m.put('beehive', 'hive', N.skep(i), c, r, solid=[(c, r)])
    m.p.look('beehives', [(38, 29)], word=None, text='Three straw hives. Honey for sore throats, wax for the clinic candles.', walkable=True)
    m.put('woodshed logs', 'wood', N.log_stack(3), 14, 30, solid=[(14, 30), (15, 30), (16, 30)])
    m.put('woodpile', 'wood', N.woodpile(), 17, 30, solid=[(17, 30), (18, 30)])
    m.put('chopping block', 'block', N.chopping_block(), 16, 31, solid=[])
    m.put('bench', 'seat', K.bench(), 12, 33, solid=[(12, 33), (13, 33)])
    # ---- the stream on the east edge and the woods round the court
    m.stream([(57.5, -2), (57.5, 6), (56.4, 12), (57.6, 20), (56.8, 28), (57.8, 36), (57, 45)], 2.6, flow=(0, 1))
    m.forest(m.rect(0, 0, 26, 4) + m.rect(0, 5, 3, H - 1) + m.rect(4, 26, 9, H - 1) + m.rect(10, 35, 17, H - 1), seed=11, snow_mix=0.25)
    m.forest(m.rect(37, 0, 54, 3) + m.rect(42, 4, 45, 4), seed=12, snow_mix=0.35)
    m.forest(m.rect(59, 0, W - 1, H - 1), seed=13)
    m.forest(m.rect(24, 40, 55, H - 1) + m.rect(42, 36, 55, 39), seed=14)
    m.rock(26, 31, 'rock_big'); m.rock(52, 26, 'rock_m1'); m.rock(11, 28, 'rock_heap'); m.rock(19, 37, 'rock_m2')
    m.spruce(13, 26); m.spruce(10, 31, 'medium'); m.tree('birch', 53, 35); m.tree('birch', 29, 26); m.tree('birch', 19, 27)
    for c, r in ((35, 24), (41, 22), (38, 26)):
        m.put('apple tree', 'tree', F.fruit_tree('apple', seed=c * 7 + r), c, r, solid=[(c, r)])
    m.put('bench', 'seat', K.bench(), 36, 22, solid=[(36, 22), (37, 22)])
    m.put('bush', 'plant', N.decor('bush_leafy'), 43, 25, solid=[(43, 25)]); m.put('bush', 'plant', N.decor('bush_dark'), 32, 27, solid=[(32, 27)])
    m.animals('goat', [(39, 24)])
    # ---- people
    m.person('anwar', 'courtanwarhealer', 41, 13, 'down', 'Anwar', note='the healer; gives the trial')
    m.person('badr', 'courtbadrvisitor', 44, 16, 'left', 'Badr', note='waiting in the court')
    m.person('samar', 'courtsamargardener', 10, 11, 'down', 'Samar', note='in the herb garden')
    m.dress(flowers=60, tufts=36, stones=20)
    return m.finish()


def hearth_lane():
    """Hearth Lane. The lane comes down past the baker's oven into the green, where the two households'
    long table stands under the old oak, the outdoor hearth steaming beside it and bunting overhead.
    Stone houses ring the green, every door facing the table: Salwa's house, the hearth kitchen, Fawzi's
    store and their neighbours. The lane leaves to the south-east between the vegetable plots and the
    orchard."""
    m = Map('hearth-lane', 'Hearth Lane', 'دَرْبُ الْمَوْقِدِ', seed=331)
    W, H = m.w, m.h
    # ---- ground: snow on the heights, the lane, the trodden ring round the table
    m.snowcover(lambda x, y: max(0.0, 1.0 - max(0, y - 2) / 4.0), drifts=6)
    m.trail([(21.5, -1), (21.5, 7), (21.8, 11), (23.5, 13.6), (27, 15)], 3.6)
    m.trail([(39, 23.4), (42, 26), (44.6, 30), (45.6, 35), (45.6, 42.5)], 3.6)
    ring = m.band([(24, 17), (28, 15.4), (36, 15.4), (40, 17), (40.4, 21), (38, 23.6), (28, 23.6), (24.4, 21.4), (24, 17)], 2.0)
    N.paint_trail(m.g, sorted(ring), seed=40, wobble=3.0, soften=5, pebbles=0.4)
    m.keep |= ring
    for (x0, y0, x1, y1) in ((27.5, 12.4, 27.5, 14.6), (34.5, 12.4, 34.5, 14.6), (41.5, 12.4, 40.5, 15.6), (15.5, 17.4, 23, 17.4), (14.5, 24.4, 23.6, 21.6),
                             (47.5, 17.4, 41, 18), (48.5, 25.4, 40.6, 22), (24.5, 31.4, 26.5, 24.4), (32.5, 32.4, 32.5, 24.4)):
        m.trail([(x0, y0), (x1, y1)], 1.2)
    m.put('well', 'well', K.well(), 19, 21, solid=[(19, 20), (20, 20), (19, 21), (20, 21)], look={'word': None, 'text': 'The village well. Every pot on the long table was filled here.'})
    # ---- the heights: a cliff with the lane coming down through the gap, the stream falling over it
    m.ledge(0, 17, 4, 2, top='snow', right=True)
    m.ledge(26, W - 1, 4, 2, top='snow', left=True)
    m.stream([(62.5, -2), (62.5, 3.5)], 2.4, flow=(0, 1))
    m.cascade(61, 4, top='snow')
    m.stream([(62.5, 7.5), (62.5, 9), (61.4, 16), (62.6, 26), (61.6, 34), (62.4, 45)], 2.6, flow=(0, 1))
    m.forest(m.rect(0, 0, 15, 3), snow=True, seed=21, density=0.85)
    m.forest(m.rect(28, 0, W - 1, 3), snow=True, seed=22, density=0.85)
    # ---- the houses round the green
    m.house("Salwa's house", 25, 8, w=5, h=4, door=2, seed=31, look={'word': None, 'text': "Salwa's house. The children are watching from the window."})
    m.house('the hearth kitchen', 31, 7, w=7, h=5, door=3, to='hearth-kitchen', at=(5, 6), seed=32,
            look={'word': None, 'text': 'The hearth kitchen. Something is already simmering.'})
    m.house("Fawzi's store", 39, 8, w=5, h=4, door=2, roof='wood', seed=33, look={'word': None, 'text': "Fawzi's store: sacks of flour and lentils, carefully counted."})
    m.house('a house', 11, 13, w=5, h=4, door=4, seed=34)
    m.house('a house', 10, 20, w=6, h=4, door=4, roof='wood', seed=35)
    m.house('a house', 46, 13, w=5, h=4, door=1, roof='wood', seed=36)
    m.house('a house', 47, 21, w=5, h=4, door=1, seed=37)
    m.house('a house', 22, 27, w=6, h=4, door=2, seed=38)
    m.house('a house', 30, 28, w=5, h=4, door=2, roof='wood', seed=39)
    # ---- the green: the old oak, the long table, the hearth, bunting
    m.tree('oak', 32, 17)
    m.put('long table', 'table', N.long_table(7), 28, 19, solid=[(x, 19) for x in range(28, 35)])
    m.p.look('long table', [(x, 19) for x in range(28, 35)], word=None, text='The long table, set for both households.')
    for c in (28, 32):
        m.put('bench', 'seat', K.bench(), c, 18, solid=[(c, 18), (c + 1, 18)])
        m.put('bench', 'seat', K.bench(), c + 1, 20, solid=[(c + 1, 20), (c + 2, 20)])
    hp = [N.hearth_pot(f)[0] for f in range(3)]
    m.put('hearth', 'hearth', (hp[0], {'anchor': 33}), 37, 18, solid=[(37, 18), (38, 18)], frames=hp[1:], fps=5,
          look={'word': None, 'text': 'The outdoor hearth. The big pot has been on since noon.'})
    m.p.sound('fire', (37, 18), radius=6, volume=0.6)
    for c, r in ((25, 16), (38, 16)):
        m.put('bunting', 'bunting', N.decor('bunting'), c, r, solid=[(c, r), (c + 1, r)])
    for c, r in ((26, 21), (39, 20)):
        m.put('bread basket', 'basket', K.basket(1), c, r, solid=[(c, r)])
    m.put('water jar', 'jar', K.jar(1), 36, 21, solid=[(36, 21)])
    # ---- the baker's oven by the lane
    ov = [N.bread_oven(f)[0] for f in range(3)]
    m.put('bread oven', 'oven', (ov[0], {'anchor': 29}), 17, 9, solid=[(17, 9), (18, 9)], frames=ov[1:], fps=4)
    m.put('split logs', 'wood', N.decor('firewood_wide'), 15, 9, solid=[(15, 9), (16, 9)])
    m.put('flour sacks', 'sack', K.sack(0), 19, 8, solid=[(19, 8)])
    m.put('bread basket', 'basket', K.basket(2), 16, 10, solid=[(16, 10)])
    # ---- Fawzi's store and the kitchen yard
    for i, (c, r) in enumerate(((44, 11), (44, 10), (38, 11))):
        m.put('sack', 'sack', K.sack(i % 2), c, r, solid=[(c, r)])
    m.put('crate', 'crate', K.crate(0), 43, 12, solid=[(43, 12)])
    m.put('scale', 'scale', M.big_scale(), 45, 12, solid=[(46, 12)])
    m.put('woodpile', 'wood', N.woodpile(), 31, 12, solid=[(31, 12), (32, 12)])
    m.put('pot', 'jar', K.jar(0), 36, 12, solid=[(36, 12)])
    m.put('planter', 'plant', N.planter(2), 26, 12, solid=[(26, 12)])
    m.put('planter', 'plant', N.planter(5), 16, 16, solid=[(16, 16)])
    m.put('planter', 'plant', N.planter(1), 46, 17, solid=[(46, 17)])
    # ---- life round the houses: laundry, hens, a goat, the plots and the orchard
    lf = [K.laundry_line(f)[0] for f in range(2)]
    m.put('laundry', 'laundry', (lf[0], {'anchor': 32}), 11, 18, solid=[(11, 18), (13, 18)], frames=lf[1:], fps=1)
    lf = [K.laundry_line(f)[0] for f in range(2)]
    m.put('laundry', 'laundry', (lf[0], {'anchor': 32}), 51, 19, solid=[(51, 19), (53, 19)], frames=lf[1:], fps=1)
    m.animals('hen', [(29, 25), (35, 26), (27, 26), (37, 25)], fps=2)
    m.pen(53, 11, 59, 17)
    m.animals('goat', [(55, 13), (57, 15), (56, 16)])
    m.put('hay', 'hay', G.straw_stack(), 58, 12, solid=[(58, 12)])
    for i, (bx, by) in enumerate(((4, 27), (9, 27), (4, 30), (9, 30), (14, 32))):
        bed, _ = G.seedling_bed(4, 2, 0.8 + 0.05 * i, seed=60 + i)
        m.paint(bed, bx * SQ, by * SQ)
        m.p.block(*m.rect(bx, by, bx + 3, by + 1))
    m.fence(3, 25, 15); m.fence_v(3, 26, 9); m.fence(4, 34, 8)
    m.put('water barrel', 'barrel', N.water_barrel(1), 14, 29, solid=[(14, 29)])
    m.put('scarecrow post', 'post', N.signpost(), 16, 27, solid=[(16, 27)])
    for c, r in ((51, 29), (55, 31), (51, 34), (55, 36), (58, 33)):
        m.put('apple tree', 'tree', F.fruit_tree('apple', seed=c * r), c, r, solid=[(c, r)])
    m.wall(49, 27, 11); m.wall_v(49, 28, 9)
    m.put('cart', 'cart', K.cart(False), 40, 30, solid=[(x, y) for x in range(40, 43) for y in (29, 30)])
    # ---- the stream and the woods
    m.forest(m.rect(0, 5, 3, 24) + m.rect(4, 5, 8, 9) + m.rect(0, 36, 14, H - 1) + m.rect(15, 38, 26, H - 1), seed=23, snow_mix=0.2)
    m.forest(m.rect(64, 0, W - 1, H - 1) + m.rect(50, 39, 60, H - 1), seed=24, snow_mix=0.2)
    m.forest(m.rect(27, 37, 43, H - 1) + m.rect(36, 34, 41, 36), seed=25)
    m.tree('birch', 7, 15); m.tree('birch', 58, 22); m.tree('birch', 19, 34); m.tree('birch', 44, 6)
    m.rock(42, 33, 'rock_m1'); m.rock(5, 21, 'rock_big'); m.rock(55, 24, 'rock_heap')
    # ---- people
    m.person('nayla', 'hearthnaylaorganiser', 36, 19, 'left', 'Nayla', note='the hearth organiser; gives the trial')
    m.person('salwa', 'hearthsalwahousehold', 28, 12, 'down', 'Salwa', note='at her door')
    m.person('fawzi', 'hearthfawzikeeper', 42, 12, 'down', 'Fawzi', note='at his store')
    m.person('lubna', 'hearthlubnaneighbour', 31, 21, 'up', 'Lubna', note='carrying the portions')
    m.person('rashid', 'hearthrashidbaker', 19, 10, 'left', 'Rashid', note='the baker')
    m.person('khadija', 'passkhadijaresthost', 27, 19, 'right', 'Khadija', note='setting the table')
    m.dress(flowers=60, tufts=36, stones=20)
    return m.finish()


def weather_station():
    """The Weather station. A tall granite cliff closes the top of the map. Right under it, in the middle,
    the upper station stands on a broad shelf of rock reached by stone stairs: three rain vessels, the vane
    and the pennant. The covered route runs west along the cliff foot in the shade of the overhang; the
    weather hut stands east by the path down from the gap. The lower station waits by the path, which
    winds south-west between rock fields and the last of the snow to the stairs down."""
    m = Map('weather-station', 'The Weather station', 'مَحَطَّةُ الطَّقْسِ', seed=341)
    W, H = m.w, m.h
    # ---- ground: deep snow above the cliff, a snowline that breaks up down the slope
    m.snowcover(lambda x, y: 1.0 if y < 8 else max(0.0, 0.85 - (y - 12) * 0.03), drifts=14)
    route = m.trail([(26.4, 12.4), (18, 12.6), (8, 12.4), (1, 12.6)], 2.2)
    for c in range(2, 26, 3):
        m.paint(N.flat_stones(1, seed=c), c * SQ, 12 * SQ)
    N.flagstones(m.g, m.rect(28, 13, 38, 15), seed=13)
    m.trail([(45.5, -1), (45.5, 8), (45, 13), (43, 17.6), (38, 21.5), (30, 24.6), (24.5, 28), (21, 32), (19.6, 35), (19.6, 44.5)], 3.6)
    m.trail([(50.5, 16.4), (47, 15.5)], 1.8, keep=False)
    m.trail([(39, 21.2), (33, 20.4), (33, 19.6, 2.4)], 2.6)
    m.trail([(27, 12.6), (27, 14), (26, 19), (30, 20.4)], 1.8)
    # the overhang: deep shade along the cliff foot over the covered route
    from PIL import Image as _I
    shade = _I.new('RGBA', (43 * SQ, 2 * SQ), (0, 0, 0, 0))
    for y in range(2 * SQ):
        a = int(120 * (1 - y / (2 * SQ)) ** 1.2)
        for x in range(43 * SQ):
            if a > 60 or (x + y) % 2 == 0:
                shade.putpixel((x, y), (28, 30, 50, a))
    m.paint(shade, 0, 11 * SQ)
    m.p.look('covered route', [(14, 12), (15, 12)], word=None, text='The covered route runs under the cliff, out of the wind.', walkable=True)
    for c in (4, 11, 18, 24):
        m.put('lantern', 'lantern', K.lantern_post(), c, 13, solid=[(c, 13)])
    # ---- the granite cliff, four rows of stone, with icicles under the lip
    m.ledge(0, 42, 6, 4, top='snow', right=True)
    m.ledge(49, W - 1, 6, 4, top='snow', left=True)
    m.forest(m.rect(0, 0, 40, 4), snow=True, seed=31, density=0.8)
    m.forest(m.rect(51, 0, W - 1, 4), snow=True, seed=32, density=0.8)
    rng = random.Random(5)
    for x in list(range(2, 42 * SQ, 3)) + list(range(49 * SQ + 4, W * SQ - 2, 3)):
        if rng.random() < 0.45:
            ln = rng.randint(2, 6)
            for k in range(ln):
                m.g.putpixel((x, 7 * SQ + 4 + k), (214, 232, 246, 255) if k < ln - 1 else (240, 250, 255, 255))
    # ---- the upper station on its shelf of rock, in the middle under the cliff
    lip = m.platform(27, 12, 39, 18, face=2, top='snow', stairs=[32])
    for c in (30, 33, 36):
        m.put('rain vessel', 'vessel', N.rain_vessel(True), c, 13, solid=[(c, 13)])
    m.p.look('upper station', [(31, 14), (35, 14)], word=None, text='The upper station.', walkable=True)
    m.put('weather vane', 'post', N.vane(), 28, 13, solid=[(28, 13)])
    fl = [B.flag_pole(f)[0] for f in range(2)]
    m.put('pennant', 'flag', (fl[0], {'anchor': 39}), 38, 13, solid=[(38, 13)], frames=fl[1:], fps=2)
    # ---- the weather hut by the path, the lower station further down
    m.house('the weather hut', 49, 12, w=5, h=4, door=1, to='weather-hut', at=(4, 6), chimney=False, smoke=False, seed=14,
            look={'word': None, 'text': "The weather hut, where Widad keeps the old records."})
    m.put('woodpile', 'wood', N.woodpile(), 52, 16, solid=[(52, 16), (53, 16)])
    m.put('bench', 'seat', K.bench(), 47, 13, solid=[(47, 13), (48, 13)]) if (47, 13) not in m.keep else None
    m.put('water barrel', 'barrel', N.water_barrel(0), 54, 15, solid=[(54, 15)])
    N.flagstones(m.g, m.rect(34, 25, 38, 27), seed=17)
    for c in (35, 36):
        m.put('rain vessel', 'vessel', N.rain_vessel(False), c, 25, solid=[(c, 25)])
    m.p.look('lower station', [(36, 26)], word=None, text='The lower station: two vessels, nearly empty.', walkable=True)
    m.put('bench', 'seat', K.bench(), 38, 27, solid=[(38, 27), (39, 27)])
    m.put('boots', 'boots', N.decor('stump'), 40, 27, solid=[(40, 27)])
    # ---- rock fields, boulders, scree, wind-bent spruces
    for cx, cy, big in ((6, 18, 'rock_cluster'), (19, 17, 'rock_big'), (11, 27, 'rock_heap'), (32, 31, 'rock_cluster'), (48, 25, 'rock_cluster'),
                        (55, 33, 'rock_big'), (5, 34, 'rock_heap'), (43, 32, 'rock_cluster'), (14, 22, 'rock_big'), (46, 20, 'rock_heap'),
                        (54, 21, 'rock_heap'), (27, 35, 'rock_big'), (57, 27, 'rock_heap'), (23, 22, 'rock_cluster')):
        m.rocks(cx, cy, big, n=4)
    for c, r in ((17, 15), (8, 22), (37, 33), (51, 29), (58, 30), (14, 31), (45, 28), (22, 15), (20, 26), (41, 25), (9, 14), (26, 30)):
        m.spruce(c, r, 'big', snow=(c + r) % 2 == 0)
    m.spruce(33, 23, 'medium', snow=True); m.spruce(52, 19, 'medium'); m.spruce(12, 33, 'medium', snow=True)
    m.forest(m.rect(0, 14, 3, H - 1) + m.rect(4, 36, 9, H - 1), seed=33, snow_mix=0.5)
    m.forest(m.rect(60, 11, W - 1, H - 1) + m.rect(55, 36, 59, H - 1) + m.rect(57, 11, 59, 14), seed=34, snow_mix=0.5)
    # ---- the stairs down at the south and the way out
    m.ledge(4, 54, 38, 2, stairs=[18], left=True, right=True)
    m.forest(m.rect(4, 41, 16, H - 1) + m.rect(23, 41, 54, H - 1), seed=35, snow_mix=0.3)
    m.put('cairn', 'cairn', N.cairn_big(3), 23, 36, solid=[(23, 36)])
    m.put('cairn', 'cairn', N.cairn_big(5), 16, 37, solid=[(16, 37)])
    # ---- people
    m.person('nadir', 'weathernadircoordinator', 49, 17, 'left', 'Nadir', note='the station keeper; gives the trial')
    m.person('husam', 'weatherhusamvisitor', 38, 26, 'down', 'Husam', note='the visitor')
    m.person('bushra', 'weatherbushramessenger', 25, 32, 'down', 'Bushra', note='the messenger')
    m.person('aziz', 'weatherazizobserver', 34, 14, 'up', 'Aziz', note='watching the sky')
    m.dress(flowers=24, tufts=30, stones=30)
    return m.finish()


def shelter_yard():
    """The Shelter yard. A drystone wall heavy with snow closes a yard between the two shelters: the upper
    one with half its roof gone and the ladder and new slates waiting, the lower one with snow blown under
    its door. Imad's workshop stands across the yard with planks on the sawhorse; in the middle the new
    curtain is being sewn by the fire and blankets air on the lines. Sheep shelter outside the west wall."""
    m = Map('shelter-yard', 'The Shelter yard', 'سَاحَةُ الْمَلَاجِئِ', seed=351)
    W, H = m.w, m.h
    # ---- ground: snow nearly everywhere, bare round the fire and at the doors
    melt = set(m.ellipse(29.5, 21, 3.2, 2.4)) | set(m.rect(37, 15, 39, 15)) | set(m.rect(24, 15, 26, 16))
    m.snowcover(lambda x, y: 1.0 if y < 8 else 0.93, drifts=26)
    N.paint_trail(m.g, m.ellipse(29.5, 21, 2.6, 2.0), seed=8, snowy=True, wobble=3.0, soften=5, pebbles=0.3)
    N.paint_trail(m.g, m.ellipse(29.5, 21, 1.6, 1.2), seed=9, wobble=3.0, soften=5, pebbles=0.3)
    m.trail([(19.5, -1), (19.5, 6), (19.6, 10.5), (23, 15), (29, 18), (34, 22.5), (38.5, 27), (39.5, 31), (39.5, 36), (39.5, 42.5)], 3.4, snowy=True)
    m.trail([(25.5, 15.4), (23, 15)], 1.8, snowy=True); m.trail([(38.5, 15.4), (34, 19)], 1.8, snowy=True)
    m.trail([(36.5, 29.4), (37, 28)], 1.6, snowy=True)
    N.snow_prints(m.g, [(17 * SQ, 18 * SQ), (20 * SQ, 20 * SQ), (24 * SQ + 4, 21 * SQ)], spacing=6)
    N.snow_prints(m.g, [(43 * SQ, 20 * SQ), (40 * SQ, 24 * SQ), (35 * SQ, 26 * SQ)], spacing=6)
    N.snow_prints(m.g, [(8 * SQ, 30 * SQ), (11 * SQ, 33 * SQ), (16 * SQ, 35 * SQ)], spacing=6)
    m.ledge(0, 15, 4, 2, top='snow', right=True)
    m.ledge(24, W - 1, 4, 2, top='snow', left=True)
    m.stream([(53.5, -2), (53.5, 3.5)], 2.4, flow=(0, 1))
    m.cascade(52, 4, top='snow')
    m.stream([(53.5, 7.5), (53.5, 9), (52.4, 16), (53.6, 24), (52.6, 32), (53.4, 45)], 2.4, flow=(0, 1))
    m.forest(m.rect(0, 0, 13, 3), snow=True, seed=41, density=0.85)
    m.forest(m.rect(26, 0, W - 1, 3), snow=True, seed=42, density=0.85)
    # ---- the yard wall, with gates north and south
    m.wall(14, 9, 4, snow=True); m.wall(22, 9, 23, snow=True)
    m.wall(14, 31, 24, snow=True); m.wall(42, 31, 3, snow=True)
    m.wall_v(14, 10, 21, snow=True); m.wall_v(44, 10, 21, snow=True)
    # ---- the two shelters and the workshop
    m.house('the upper shelter', 23, 11, w=5, h=4, door=2, roof='wood', broken_roof=True, chimney=False, smoke=False, glow=False, seed=51,
            look={'word': 'malja', 'text': 'The upper shelter. Part of its roof is missing.'})
    m.put('ladder', 'ladder', G.ladder_lean(), 22, 13, solid=[(22, 13)])
    m.put('slates', 'slates', N.slates(2), 20, 14, solid=[(20, 14), (21, 14)])
    m.house('the lower shelter', 34, 25, w=5, h=4, door=2, chimney=False, smoke=False, glow=False, seed=52,
            look={'word': None, 'text': 'The lower shelter. Snow has blown in under the door.'})
    N.paint_snowfield(m.g, [(36, 28)], seed=3, drifts=0, soften=2)
    m.house('the workshop', 36, 11, w=6, h=4, door=2, to='shelter-workshop', at=(5, 6), roof='wood', seed=53,
            look={'word': None, 'text': "Imad's workshop. Sawdust on the step."})
    rng = random.Random(4)
    for i in range(22):
        m.g.putpixel((38 * SQ + rng.randint(-4, 18), 15 * SQ + rng.randint(0, 8)), (222, 188, 132, 255))
    # ---- the work: timber, the sawhorse, the sewing frame by the fire, blankets
    m.put('timber', 'timber', M.timber(), 32, 13, solid=[(32, 13), (33, 13)], look={'word': None, 'text': 'Four planks. That is all there is.'})
    m.put('sawhorse', 'sawhorse', N.sawhorse(), 33, 16, solid=[(33, 16), (34, 16)])
    m.put('woodpile', 'wood', N.woodpile(), 42, 13, solid=[(42, 13), (43, 13)])
    m.put('log stack', 'wood', N.log_stack(3), 41, 17, solid=[(41, 17), (42, 17), (43, 17)])
    m.put('sewing frame', 'frame', A.weaving_frame(True), 21, 21, solid=[(21, 21), (24, 21)])
    fr = [A.campfire(f)[0] for f in range(4)]
    m.g.alpha_composite(A.fire_glow(40, 60), (29 * SQ + 8 - 40, 21 * SQ + 8 - 40))
    m.put('fire', 'fire', (fr[0], {'anchor': 22}), 29, 21, solid=[(29, 21)], frames=fr[1:], fps=6)
    m.p.sound('fire', (29, 21), radius=6, volume=0.5)
    for c, r in ((27, 23), (30, 19)):
        m.put('log seat', 'log', N.decor('log'), c, r, solid=[(c, r), (c + 1, r)])
    m.put('kettle', 'jar', K.jar(1), 31, 22, solid=[(31, 22)])
    for c, r in ((16, 17), (16, 24)):
        bl = [N.blanket_line(f)[0] for f in range(2)]
        m.put('blankets', 'laundry', (bl[0], {'anchor': 31}), c, r, solid=[(c, r), (c + 2, r)], frames=bl[1:], fps=1)
    for c, r in ((20, 26), (21, 27), (16, 21), (19, 28)):
        m.put('blankets', 'wool', N.blanket_pile(c + r), c, r, solid=[(c, r)])
    m.put('sled', 'sled', N.sled(), 17, 12, solid=[])
    m.put('water barrel', 'barrel', N.water_barrel(2), 15, 30, solid=[(15, 30)])
    m.put('crates', 'crate', K.crate(1), 41, 28, solid=[(41, 28)])
    m.put('crates', 'crate', K.crate(0), 42, 28, solid=[(42, 28)])
    m.put('hand cart', 'cart', K.cart(False), 27, 28, solid=[(x, y) for x in range(27, 30) for y in (27, 28)])
    m.put('bucket', 'bucket', K.bucket(), 33, 29, solid=[])
    # ---- outside: sheep in the lee of the wall, the woods, the stream
    m.pen(3, 17, 11, 27)
    m.animals('sheep', [(5, 19), (8, 20), (6, 23), (9, 24), (4, 25)])
    m.put('hay', 'hay', G.straw_stack(), 7, 19, solid=[(7, 19)])
    m.put('trough', 'trough', K.trough(), 9, 26, solid=[(9, 26), (10, 26)])
    m.forest(m.rect(0, 7, 1, 15) + m.rect(0, 29, 11, H - 1), snow=True, seed=43, density=0.85)
    m.forest(m.rect(56, 7, W - 1, H - 1) + m.rect(46, 34, 50, H - 1), snow=True, seed=44, density=0.85)
    m.forest(m.rect(12, 35, 35, H - 1), snow=True, seed=45, density=0.85)
    for c, r in ((48, 12), (49, 20), (47, 27), (6, 10), (9, 13), (50, 30)):
        m.spruce(c, r, 'big', snow=True)
    m.rock(4, 14, 'rock_big'); m.rock(43, 35, 'rock_m1'); m.rock(48, 16, 'rock_cluster'); m.put('log stack', 'wood', N.log_stack(3), 46, 23)
    # ---- people
    m.person('basim', 'shelterbasimcoordinator', 22, 10, 'down', 'Basim', note='the shelter keeper; gives the trial')
    m.person('samir', 'sheltersamirestvisitor', 27, 16, 'left', 'Samir', note='by the upper shelter')
    m.person('rana', 'shelterranastopvisitor', 34, 29, 'right', 'Rana', note='at the lower shelter')
    m.person('rahat', 'shelterrahatclothmaker', 23, 22, 'up', 'Rahat', note='sewing the curtain')
    m.person('nuha', 'shelternuhastorekeeper', 19, 22, 'left', 'Nuha', note='airing the bedding')
    m.dress(flowers=0, tufts=6, stones=8)
    return m.finish()


def pass_gate():
    """The Pass gate. The road comes down from the shelters past the travellers' loads and the pack horse,
    crosses the stream on stepping stones and runs to the gate: two snow-capped towers in the gap between
    granite cliffs, with the register board and the plan table beside it. Adila's house stands in its
    walled garden on the west; the first station is a stone hut up the side path to the east."""
    m = Map('pass-gate', 'The Pass gate', 'بَوَّابَةُ الْمَمَرِّ', seed=361)
    W, H = m.w, m.h
    stream_pts = [(57.5, 9.5), (57, 14), (53, 20), (46, 25), (36, 28.4), (28, 29), (20, 29.2), (12, 28), (4, 30), (-3, 31)]
    near = m.band(stream_pts, 4.6)
    # ---- ground: snow lying all over, thinner along the stream where it melts
    m.snowcover(lambda x, y: 0.55 if (x, y) in near else (1.0 if y < 9 or y > 36 else 0.9), drifts=26)
    m.trail([(39.5, -1), (39.5, 6), (38, 11), (34, 16), (29, 20), (25.4, 24), (23.6, 27), (23.5, 32), (21.5, 35), (19.6, 38), (19.6, 46.5)], 3.6, snowy=True)
    m.trail([(8.5, 12.4), (12, 14.5), (20, 16.5), (31, 17.5)], 2.0, snowy=True)
    m.trail([(39, 10), (46, 12), (53.5, 13.6)], 2.0, snowy=True)
    N.snow_prints(m.g, [(40 * SQ, 2 * SQ), (39 * SQ, 9 * SQ), (34 * SQ, 15 * SQ)], spacing=6)
    # ---- the stream from the east cliff across the valley, the stepping stones where the road crosses it
    crossing = {(x, y) for x in range(22, 26) for y in (28, 29, 30)}
    m.cascade(56, 6, top='snow')
    sq = m.stream(stream_pts, 3.2, flow=(-1, 0), crossing=crossing)
    for i, (x, y) in enumerate(sorted(crossing)):
        if (x, y) in sq:
            st = __import__('spring_kit').stepping_stone(i % 2)[0]
            m.p.obj('crossing stone', 'stone', st, x * SQ + 1, y * SQ + 4, solid=None, depth=-60000)
    m.p.water = [w for w in m.p.water if tuple(w) not in crossing]
    m.keep |= crossing
    m.p.look('the crossing', [(23, 26), (24, 26)], word=None, text='Stones across the stream.', walkable=True)
    m.p.sound('water', (24, 29), radius=8)
    for c, r in ((19, 27), (27, 31), (30, 27)):
        m.put('reeds', 'plant', N.decor('tall_grass'), c, r, solid=[], shadow=False)
    # ---- the cliffs and the gate between them
    m.ledge(0, 15, 37, 2, top='snow', right=True)
    m.ledge(24, W - 1, 37, 2, top='snow', left=True)
    gate = N.pass_gate(4)
    m.o.stand('the pass gate', 'gate', gate, 16 * SQ, 42 * SQ - gate[0].height, solid=m.rect(16, 38, 17, 41) + m.rect(22, 38, 23, 41))
    m.p.look('gate', [(17, 37)], word=None, text='The pass gate. Beyond it the road climbs to the high pass.')
    m.put('register board', 'board', B.join_board(), 25, 34, solid=[(25, 34), (26, 34)],
          look={'word': None, 'text': 'The register board: every name that went over, and every name that came back.'})
    m.put('plan table', 'table', A.chart_table(), 13, 34, solid=[(13, 34), (14, 34), (15, 34)])
    for c, r in ((15, 43), (24, 43), (16, 45), (23, 45)):
        img, mm = A.cairn()
        m.put('cairn', 'cairn', (grey(img), mm), c, r, solid=[(c, r)])
    for c, r in ((26, 25), (21, 24)):
        m.put('cairn', 'cairn', N.cairn_big(c), c, r, solid=[(c, r)])
    for c in (12, 27):
        m.put('lantern', 'lantern', K.lantern_post(), c, 36, solid=[(c, 36)])
    # ---- the travellers' loads and the pack horse
    hr = [C.horse(f)[0] for f in range(2)]
    m.put('pack horse', 'animal', (hr[0], {'anchor': 26}), 30, 13, solid=[(30, 13), (31, 13)], frames=hr[1:], fps=1)
    m.put('rail', 'rail', M.hitching_rail(3), 29, 11, solid=[(29, 11), (30, 11), (31, 11)])
    for i, (c, r) in enumerate(((33, 12), (34, 12), (33, 13))):
        m.put('load', 'bundle', A.bundle(i + 2), c, r, solid=[(c, r)])
    m.put('rope', 'rope', C.rope_coil(), 35, 13, solid=[])
    m.put('crate', 'crate', K.crate(0), 35, 12, solid=[(35, 12)])
    m.put('sled', 'sled', N.sled(), 28, 14, solid=[])
    # ---- Adila's house in its walled garden
    m.house("the scholar's house", 6, 7, w=6, h=5, door=2, to='scholar-house', at=(5, 6), books=True, seed=61,
            look={'word': None, 'text': "Adila's house. Books are stacked in the window."})
    m.wall(3, 13, 5, snow=True); m.wall(10, 13, 5, snow=True)
    m.spruce(4, 9, 'medium', snow=True); m.rock(3, 12, 'rock_m1'); m.rock(14, 12, 'rock_m2')
    m.put('bench', 'seat', K.bench(), 10, 12, solid=[(10, 12), (11, 12)])
    m.put('planter', 'plant', N.planter(3), 5, 12, solid=[(5, 12)])
    m.put('books', 'books', K.crate(1), 12, 12, solid=[(12, 12)])
    m.tree('birch', 13, 10)
    # ---- the first station up the side path
    m.house('the first station', 52, 9, w=4, h=4, door=1, chimney=False, smoke=False, glow=False, seed=62,
            look={'word': None, 'text': 'A stone hut: the first station on the pass road.'})
    m.p.look('first station', [(55, 14), (56, 14)], word=None, text='The first station.', walkable=True)
    m.put('cairn', 'cairn', N.cairn_big(9), 51, 13, solid=[(51, 13)])
    # ---- rocks and woods
    for cx, cy, big in ((6, 19, 'rock_cluster'), (44, 17, 'rock_big'), (49, 32, 'rock_heap'), (34, 33, 'rock_big'), (7, 33, 'rock_heap'),
                        (30, 22, 'rock_cluster'), (15, 22, 'rock_heap'), (54, 27, 'rock_big'), (41, 34, 'rock_heap'), (25, 8, 'rock_heap'), (48, 7, 'rock_big')):
        m.rocks(cx, cy, big, n=3)
    for c, r in ((18, 20), (44, 30), (10, 25), (50, 15), (37, 21), (29, 34), (41, 15), (20, 9), (13, 17), (31, 7), (47, 11), (56, 33), (37, 6)):
        m.spruce(c, r, 'big', snow=True)
    m.spruce(23, 13, 'medium', snow=True); m.spruce(9, 30, 'medium', snow=True)
    for c, r in ((16, 9), (34, 22), (46, 8), (55, 29), (12, 32), (52, 35), (30, 9), (6, 24)):
        m.spruce(c, r, 'big', snow=True)
    N.snow_prints(m.g, [(56 * SQ, 15 * SQ), (54 * SQ, 20 * SQ), (48 * SQ, 24 * SQ)], spacing=6)
    N.snow_prints(m.g, [(9 * SQ, 14 * SQ), (8 * SQ, 20 * SQ), (11 * SQ, 26 * SQ)], spacing=6)
    # firewood for the guides who wait at the gate
    m.put('woodpile', 'wood', N.woodpile(), 42, 9, solid=[(42, 9), (43, 9)])
    m.forest(m.rect(0, 0, 36, 4) + m.rect(43, 0, W - 1, 4), snow=True, seed=51, density=0.85)
    m.forest(m.rect(0, 15, 2, 35) + m.rect(0, 5, 2, 6), snow=True, seed=52, density=0.85)
    m.forest(m.rect(59, 5, W - 1, 35) + m.rect(57, 15, 58, 22), snow=True, seed=53, density=0.85)
    m.forest(m.rect(0, 41, 13, H - 1) + m.rect(26, 41, W - 1, H - 1), snow=True, seed=54, density=0.85)
    # ---- people
    m.person('nabil', 'passnabilcoordinator', 27, 23, 'left', 'Nabil', note='the pass coordinator; gives the trial')
    m.person('sawsan', 'passsawsanplanner', 16, 35, 'left', 'Sawsan', note='with the plan')
    m.person('mariam', 'passmariamguide', 24, 36, 'left', 'Mariam', note='the guide')
    m.person('salim', 'passsalimattendant', 32, 14, 'left', 'Salim', note='with the list')
    m.person('iyad', 'passiyadnextguide', 36, 15, 'down', 'Iyad', note='the next guide')
    m.person('ruba', 'ridgerubaguide', 27, 34, 'left', 'Ruba', note='keeper of the register')
    m.dress(flowers=0, tufts=12, stones=14)
    return m.finish()


# ------------------------------------------------------------------ rooms
def rooms():
    shelf = IK.goods_shelf()
    return [
        shop_room('rest-house', 'The rest house', 'بَيْتُ الرَّاحَةِ', 'mountain-arrival', FRONT['rest-house'], shell='kitchen', w=11,
                  wall=[('hearth', IK.hearth(0), 16, 57, [(1, 3), (2, 3), (3, 3)]), ('shelf', IK.wall_shelf(), 120, 26, None)],
                  tables=[('table', 72, 96, [IK.bread_basket()[0] if isinstance(IK.bread_basket(), tuple) else IK.bread_basket()])],
                  looks=[('fire', [(1, 3), (2, 3), (3, 3)], None, 'A big fire, crackling.', False)],
                  people=[('zayna', 'ridgezaynacoordinator', 8, 4, 'down', 'Zayna', None), ('hana', 'ridgehanahost', 6, 4, 'down', 'Hana', None),
                          ('kamal-rest', 'ridgekamaltraveller', 2, 5, 'up', 'Kamal', ['Much better. The fire, and the company.'], 'step:mountainArrival:2')]),
        shop_room('clinic', 'The clinic', 'الْعِيَادَةُ', 'healer-court', FRONT['clinic'], w=11,
                  wall=[('shelf', shelf, 3, 44, None), ('water', IK.water_station(), 136, 57, [(8, 3), (9, 3)])],
                  tables=[('treatment table', 56, 96, [])],
                  looks=[('water', [(8, 3), (9, 3)], None, 'Clean water and soap.', False)],
                  people=[('siham', 'courtsihamsteward', 2, 4, 'down', 'Siham', None), ('ruqayya', 'courtruqayyavisitor', 7, 5, 'left', 'Ruqayya', None),
                          ('muna', 'courtmunaaccompanier', 9, 5, 'left', 'Muna', None), ('latifa', 'ridgelatifawatcher', 2, 6, 'right', 'Latifa', None)]),
        shop_room('hearth-kitchen', 'The hearth kitchen', 'مَطْبَخُ الْمَوْقِدِ', 'hearth-lane', FRONT['hearth-kitchen'], shell='kitchen',
                  wall=[('hearth', IK.hearth(0), 16, 57, [(1, 3), (2, 3), (3, 3)]), ('jars', IK.storage_jars(), 120, 57, [(7, 3), (8, 3)])],
                  tables=[('kitchen table', 56, 96, [K.jar(1)[0]])],
                  people=[('harun', 'hearthharuncook', 5, 4, 'down', 'Harun', None)]),
        shop_room('weather-hut', 'The weather hut', 'كُوخُ الطَّقْسِ', 'weather-station', FRONT['weather-hut'], w=9, door=4,
                  wall=[('records', shelf, 3, 44, None), ('records', shelf, 98, 44, None)],
                  tables=[('record table', 40, 96, [M.bill()[0]])],
                  people=[('widad', 'weatherwidadarchivist', 6, 5, 'left', 'Widad', None)]),
        shop_room('shelter-workshop', 'The workshop', 'الْوَرْشَةُ', 'shelter-yard', FRONT['shelter-workshop'],
                  wall=[('timber', M.timber(), 8, 57, [(0, 3), (1, 3)]), ('tool rack', M.tool_rack(), 120, 57, [(7, 3), (8, 3)])],
                  tables=[('workbench', 56, 96, [])],
                  people=[('imad', 'shelterimadcarpenter', 7, 5, 'left', 'Imad', None), ('lamia', 'weatherlamiatools', 2, 5, 'right', 'Lamia', None)]),
        shop_room('scholar-house', "The scholar's house", 'بَيْتُ الْعَالِمَةِ', 'pass-gate', FRONT['scholar-house'],
                  wall=[('books', shelf, 3, 44, None), ('books', shelf, 35, 44, None), ('books', shelf, 112, 44, None)],
                  tables=[('folio table', 56, 96, [])],
                  looks=[('folio table', [(3, 5), (4, 5), (5, 5)], None, 'Five manuscript pages wait beside a sixth, still blank.', False)],
                  people=[('adila', 'mountainadilascholar', 7, 5, 'left', 'Adila', None)]),
    ]


# Laptop-size stills of each centrepiece, besides the whole map and the three screens at the way in.
MOMENTS = {
    'mountain-arrival': [('bend', 'the switchback and the last bend', (36, 18), ('amal', 41, 21, 'down')),
                         ('rest-house', 'the rest house yard', (29, 10), ('amal', 28, 13, 'up'))],
    'healer-court': [('court', 'the clinic, its court and the herb terraces', (27, 14), ('amal', 33, 14, 'left'))],
    'hearth-lane': [('table', 'the long table under the old oak', (32, 18), ('amal', 32, 22, 'up'))],
    'weather-station': [('station', 'the upper station under the cliff', (33, 15), ('amal', 33, 20, 'up'))],
    'shelter-yard': [('yard', 'the yard round the fire', (29, 19), ('amal', 28, 18, 'right'))],
    'pass-gate': [('gate', 'the crossing and the gate', (21, 32), ('amal', 23, 26, 'down'))],
}
BUILDERS = {'mountain-arrival': mountain_arrival, 'healer-court': healer_court, 'hearth-lane': hearth_lane,
            'weather-station': weather_station, 'shelter-yard': shelter_yard, 'pass-gate': pass_gate}


if __name__ == '__main__':
    want = sys.argv[1:] or list(BUILDERS)
    for pid, b in BUILDERS.items():
        if pid in want:
            b().export(moments=MOMENTS.get(pid, ()))
            print('built', pid)
    if not sys.argv[1:]:
        for r in rooms():
            r.export()
            print('built', r.id)
