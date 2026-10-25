"""The Coastal Port, the seventh world: six district maps and their rooms (from Codex's Coast).

In story order down the coast from the mountain pass, each district built round one idea you read at
a glance, with the sea a big, moving part of every picture:
  the Arrival quay (Amin): the old harbour gate in its wall, and a stone quay curving round a harbour
    basin full of moored boats, the record room with its flag at the head of the quay, a lighthouse
    out on the breakwater and a fishing beach below the town;
  the Boatyard (Marwan): the hull up on its stocks at the top of a plank slipway into a cove, timber,
    a sail drying, a tar pot smoking and a new boat's ribs;
  the Travel office lane (Bashir): a lane of whitewashed houses crossing the coast road at the
    junction by the travel office, bending south along the sea wall to the first stop;
  the Islets (Qasim): small islands joined by plank walkways and stepping stones, the ferry tied up at
    its pier, the low hill and the pole, and the rock with a hole through it on the far islet;
  the Delivery quay (Hani): the great treadwheel crane over a ship being unloaded, warehouses, cargo
    stacked where the work is, the lane blocked by a hand cart and the little bridge round the side;
  the Departure quay (Captain Safiya): her big ship alongside the quay with its gangway pulled up, the
    scholar's domed room, and the gateway of standing stones where the land road to the palace begins.
Every story person, thing to look at, door and fact keeps its id from the first build; only the
staging changed. Run: python3 scripts/revamp/places/coast_world.py [district ...]
"""
import math
import random
import sys
from pathlib import Path

import numpy as np
from PIL import Image

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE))
from common import Outdoor, shop_room, rect_squares, SQ   # noqa: E402
import exterior_kit as K                                   # noqa: E402
import coast_kit as C                                      # noqa: E402
import souk_kit as U                                       # noqa: E402
import scholars_kit as Q                                   # noqa: E402
import library_kit as B                                    # noqa: E402
import market_kit as M                                     # noqa: E402
import road_kit as R                                       # noqa: E402
import caravan_kit as V                                    # noqa: E402
import farm_kit as F                                       # noqa: E402
import camp_kit as A                                       # noqa: E402
import interior_kit as IK                                  # noqa: E402

# Things that may stand in the sea; anything else on a sea square is a mistake.
SEA_KINDS = {'boat', 'ship', 'rock', 'buoy', 'post', 'light', 'water', 'deck', 'bridge'}


def disc_path(points, width):
    """Squares along a bending line through `points` (square centres), `width` squares wide; the width
    may be one number or one per point, so a lane can narrow and widen as it goes."""
    widths = width if isinstance(width, (list, tuple)) else [width] * len(points)
    out = set()
    for (x0, y0), (x1, y1), w0, w1 in zip(points, points[1:], widths, widths[1:]):
        n = max(1, int(max(abs(x1 - x0), abs(y1 - y0)) * 2))
        for i in range(n + 1):
            t = i / n
            cx, cy, r = x0 + (x1 - x0) * t, y0 + (y1 - y0) * t, (w0 + (w1 - w0) * t) / 2.0
            for x in range(int(cx - r - 1), int(cx + r + 2)):
                for y in range(int(cy - r - 1), int(cy + r + 2)):
                    if (x + 0.5 - cx - 0.5) ** 2 + (y + 0.5 - cy - 0.5) ** 2 <= r * r + 0.25:
                        out.add((x, y))
    return out


class Coast:
    """One coastal district: an Outdoor place plus the sea, quays and piers, with the checks the look
    rules ask for (nothing standing in the sea that should not, nobody in a doorway or on the only
    way through)."""

    def __init__(self, pid, label, label_ar, w, h, seed):
        self.o = Outdoor(pid, label, label_ar, w, h, seed=seed)
        self.p, self.g, self.W, self.H, self.seed = self.o.p, self.o.g, w, h, seed
        self.wet = set()           # squares of sea
        self.over = set()          # squares over the sea that can be walked on (quays, piers, stones)
        self.decks = []            # (squares, kind, across, name)
        self.taken = set()         # squares something stands on (kept clear of grass and pebbles)
        self.placed = []           # (name, kind, squares) for the sea check
        self.rnd = random.Random(seed)

    # ------------------------------------------------------------------ ground
    def inside(self, sqs):
        return [(x, y) for x, y in sqs if 0 <= x < self.W and 0 <= y < self.H]

    def patch(self, squares, kind, seed, **kw):
        self.o.patch(self.inside(squares), kind, seed, **kw)

    def pave(self, squares, seed=7):
        K.paving(self.g, self.inside(squares), seed=seed)

    def sea(self, squares):
        self.wet |= set(self.inside(squares))

    def quay(self, squares, kind='stone', name='quay', across='h', look=None):
        sq = set(self.inside(squares))
        self.decks.append((sq, kind, across, name))
        self.over |= sq & self.wet
        self.taken |= sq
        if look:
            self.p.look(name, [look[0]], word=look[1], text=look[2], walkable=True)
        return sq

    def stepping(self, squares, kinds=('round', 'flat', 'low')):
        """Stepping stones across the sea: Kenmi rocks with ripples, walked on (flat on the water)."""
        for i, (c, r) in enumerate(squares):
            fr = [C.stepping_stone((f + i) % 4, i)[0] for f in range(4)]
            self.p.obj('stepping stone', 'rock', fr[0], c * SQ, r * SQ, solid=None, flat=True, frames=fr[1:], fps=3)
            self.over.add((c, r))

    def paint_sea(self):
        """Paint the sea and the quays into the ground, add the moving water layer, block the sea."""
        w, h = self.W * SQ, self.H * SQ
        sea_mask = K.organic_mask(sorted(self.wet), w, h, seed=self.seed, wobble=2.6, soften=4) if self.wet else np.zeros((h, w), bool)
        walls = np.zeros((h, w), bool)
        cover = np.zeros((h, w), bool)
        decks = []
        for sq, kind, across, name in self.decks:
            img, (x0, y0) = C.surface(sorted(sq), kind, seed=self.seed + len(decks), across=across, wet=self.wet)
            a = np.array(img)[..., 3] > 0
            ys, xs = np.nonzero(a)
            ys, xs = ys + y0 * SQ, xs + x0 * SQ
            keep = (ys < h) & (xs < w)
            cover[ys[keep], xs[keep]] = True
            if kind == 'stone':
                walls[ys[keep], xs[keep]] = True
            decks.append((img, x0, y0, name))
        dist = C.paint_sea(self.g, sea_mask, walls, seed=self.seed) if self.wet else None
        for img, x0, y0, name in decks:
            self.g.alpha_composite(img, (x0 * SQ, y0 * SQ))
            self.p._thing(name, 'deck', x0 * SQ, y0 * SQ, img.width, img.height, 'quay')
        if self.wet:
            m = sea_mask & ~cover
            ys, xs = np.nonzero(m)
            bx0, by0, bx1, by1 = xs.min(), ys.min(), xs.max() + 1, ys.max() + 1
            frames = [C.sea_motion(sea_mask & ~cover, walls, f, seed=self.seed, dist=dist).crop((bx0, by0, bx1, by1)) for f in range(4)]
            self.p.obj('sea', 'water', frames[0], bx0, by0, solid=None, depth=-200000, frames=frames[1:], fps=3)
            blocked = sorted(self.wet - self.over)
            self.p.block(*blocked)
            self.p.flowing(*blocked)

    # ------------------------------------------------------------------ placing things
    def put(self, name, kind, piece, x, y, solid=None, look=None, frames=None, fps=6, shadow=True, depth=None, when=None, **skw):
        sq = self.o.stand(name, kind, piece, x, y, solid=solid, look=look, frames=frames, fps=fps, shadow=shadow, depth=depth, when=when, **skw)
        sq = sq if sq is not None else []
        self.taken |= set(sq)
        self.placed.append((name, kind, list(sq)))
        return sq

    def small(self, name, kind, piece, c, r, look=None, solid=True, dx=0, dy=0):
        img, m = piece
        sq = [(c, r)] if solid else []
        self.put(name, kind, piece, c * SQ + (16 - img.width) // 2 + dx, (r + 1) * SQ - img.height + dy, solid=sq, look=look)
        self.taken.add((c, r))

    def building(self, name, piece, col, row, to=None, at=None, look=None):
        img, m = piece
        self.put(name, 'building', piece, col * SQ, row * SQ, solid=[(col + a, row + b) for a, b in m['solid']], look=look)
        if to:
            dx, dy = m['door']
            self.p.door((col + dx, row + dy), to, at, 'up')
            self.taken.add((col + dx, row + dy + 1))
        return (col + m['door'][0], row + m['door'][1]) if 'door' in m else None

    def palms(self, spots):
        for c, r in spots:
            pc = K.palm_date() if (c + r) % 3 else K.palm_young()
            self.put('date palm', 'tree', pc, (c - 1) * SQ, (r + 1) * SQ - pc[0].height, solid=[(c, r)])

    def bushes(self, spots):
        for c, r, v in spots:
            self.put('bush', 'plant', K.bush(v), c * SQ, r * SQ, solid=[(c, r)])

    def rocks(self, spots):
        for i, (c, r) in enumerate(spots):
            self.small('rock', 'rock', K.rock_small(i % 2), c, r)

    def big_rock(self, c, r):
        self.put('rock', 'rock', K.rock_large(), c * SQ - 1, (r + 1) * SQ - 29, solid=[(c, r), (c + 1, r)])

    def sea_rocks(self, spots, kinds=('big', 'pair', 'big', 'low')):
        for i, (c, r) in enumerate(spots):
            kind = kinds[i % len(kinds)]
            fr = [C.water_rock(kind, f)[0] for f in range(8)]
            self.put('sea rock', 'rock', (fr[0], {'anchor': 16}), c * SQ, r * SQ, solid=[], frames=fr[1:], fps=4, shadow=False)

    def rowboat(self, c, r, look=None):
        """Kenmi's rowing boat on the water, its hull across squares (c..c+2, r)."""
        fr = [C.rowboat(f)[0] for f in range(4)]
        self.put('rowing boat', 'boat', (fr[0], {'anchor': 40}), c * SQ, r * SQ - 22, solid=[], frames=fr[1:], fps=2, shadow=False, look=look)

    def dhow(self, c, r, sail='furled', band=(60, 120, 160), hull=(150, 96, 58), name='dhow'):
        """A dhow whose waterline sits along the bottom of row r, from column c (6 squares long)."""
        fr = [C.dhow(f, hull=hull, band=band, sail=sail)[0] for f in range(2)]
        self.put(name, 'boat', (fr[0], {'anchor': 58}), c * SQ, (r + 1) * SQ - 58, solid=[], frames=fr[1:], fps=1, shadow=False)

    def beached(self, c, r, colour=(176, 96, 70)):
        """A small boat pulled up on the sand (no water under it, so it does not rock)."""
        img, m = C.small_boat(0, colour)
        self.put('boat on the sand', 'boat', (img, {'anchor': 26}), c * SQ, r * SQ - 6, solid=[(c, r), (c + 1, r), (c + 2, r)])

    def gulls(self, spots):
        for c, r in spots:
            fr = [C.gull(f)[0] for f in range(2)]
            self.put('gull', 'animal', (fr[0], {'anchor': fr[0].height}), c * SQ + 2, (r + 1) * SQ - fr[0].height - 2, solid=[(c, r)], frames=fr[1:], fps=2)

    def flying(self, spots):
        """Gulls in flight over the water: drawn above everything, solid nothing."""
        for i, (x, y) in enumerate(spots):
            fr = [C.gull_flying((f + i) % 3)[0] for f in range(3)]
            self.p.obj('gull in flight', 'animal', fr[0], int(x * SQ), int(y * SQ), solid=None, depth=900000, frames=fr[1:] + [fr[1]], fps=4)

    def cats(self, spots):
        for i, (c, r, coat) in enumerate(spots):
            fr = [C.cat(f, coat)[0] for f in range(2)]
            self.put('cat', 'animal', (fr[0], {'anchor': 11}), c * SQ + 2, (r + 1) * SQ - 13, solid=[(c, r)], frames=fr[1:], fps=1)

    def posts(self, spots):
        for c, r in spots:
            self.small('mooring post', 'post', C.mooring_post(), c, r)

    def barrels(self, spots):
        for i, (c, r, v) in enumerate(spots):
            img, m = C.barrel(v)
            self.put('barrel', 'barrel', (img, m), c * SQ, (r + 1) * SQ - 23, solid=[(c, r)], shadow=False)

    def pots(self, spots):
        for i, (c, r) in enumerate(spots):
            img, m = C.flower_pot(i + c)
            self.put('flower pot', 'plant', (img, m), c * SQ, (r + 1) * SQ - 29, solid=[(c, r)], shadow=False)

    def camels(self, spots, pose='sleep', look=None):
        for i, (c, r) in enumerate(spots):
            n = 8 if pose == 'sleep' else 6
            fr = [C.camel((f + i * 3) % n, pose)[0] for f in range(n)]
            self.put('camel', 'animal', (fr[0], {'anchor': 30}), c * SQ - 8, (r + 1) * SQ - 30, solid=[(c, r), (c + 1, r)], frames=fr[1:], fps=4, shadow=False,
                     look=look if i == 0 else None)

    def crates(self, spots, look=None):
        for i, (c, r) in enumerate(spots):
            self.small('crate', 'crate', K.crate(i % 2), c, r, look=look if i == 0 else None)

    def sacks(self, spots):
        for i, (c, r) in enumerate(spots):
            self.small('sack', 'sack', K.sack(i % 3 if i % 3 != 2 else 0), c, r)

    def baskets(self, spots):
        for i, (c, r) in enumerate(spots):
            self.small('fish basket', 'basket', C.fish_basket(i % 2), c, r)

    def lanterns(self, spots):
        for c, r in spots:
            self.put('lantern', 'light', K.lantern_post(), c * SQ, (r + 1) * SQ - 32, solid=[(c, r)])

    def bench(self, c, r):
        self.put('bench', 'seat', K.bench(), c * SQ, r * SQ - 2, solid=[(c, r), (c + 1, r)])

    def nets(self, c, r):
        self.put('nets', 'nets', C.nets(), c * SQ, (r + 2) * SQ - 30, solid=[(c, r + 1), (c + 2, r + 1)])

    def fish_rack(self, c, r):
        fr = [C.fish_rack(f)[0] for f in range(2)]
        self.put('fish drying', 'rack', (fr[0], {'anchor': 29}), c * SQ, (r + 2) * SQ - 30, solid=[(c, r + 1), (c + 2, r + 1)], frames=fr[1:], fps=1)

    def laundry(self, c, r):
        fr = [K.laundry_line(f)[0] for f in range(2)]
        self.put('laundry', 'cloth', (fr[0], {'anchor': 31}), c * SQ, (r + 1) * SQ - 32, solid=[(c, r), (c + 2, r)], frames=fr[1:], fps=1)

    def bunting(self, c, r):
        fr = [C.bunting(f)[0] for f in range(8)]
        self.put('bunting', 'cloth', (fr[0], {'anchor': 31}), c * SQ, (r + 1) * SQ - 32, solid=[(c, r), (c + 1, r)], frames=fr[1:], fps=6)

    def fire(self, c, r, look=None):
        self.p.ground.alpha_composite(A.fire_glow(40, 60), (c * SQ + 8 - 40, r * SQ + 8 - 40))
        fr = [A.campfire(f)[0] for f in range(4)]
        self.put('fire', 'fire', (fr[0], {'anchor': 22}), c * SQ - 4, (r + 1) * SQ - 22, solid=[(c, r)], frames=fr[1:], fps=6, look=look)
        self.p.sound('fire', (c, r), radius=6, volume=0.6)

    def smoke(self, x, y):
        fr, _ = K.chimney_smoke()
        self.p.obj('smoke', 'smoke', fr[0], x, y, solid=None, depth=900000, frames=fr[1:], fps=3)

    def decal(self, name, piece, x, y):
        img, _ = piece
        self.p.obj(name, 'decal', img, x, y, solid=None, flat=True)

    def person(self, pid, cast, x, y, facing, name, **kw):
        self.o.person(pid, cast, x, y, facing, name, **kw)
        self.taken.add((x, y))

    def sound_sea(self, spots, radius=12):
        for s in spots:
            self.p.sound('water', s, radius=radius, volume=0.7)

    def edge(self, side, span, to, at, facing, when=None):
        """Doors along one map edge: side 'top' or 'bottom' with columns, 'left' or 'right' with rows;
        at(n) gives the arrival square on the other side for column or row n."""
        for n in span:
            sq = {'top': (n, 0), 'bottom': (n, self.H - 1), 'left': (0, n), 'right': (self.W - 1, n)}[side]
            self.p.door(sq, to, at(n), facing, kind='path', when=when)

    # ------------------------------------------------------------------ dressing and checks
    def dress(self, n=60, avoid=(), flowers=0.2):
        """Grass tufts, flowers and pebbles on open sand, away from paths, water, quays and anything placed."""
        rnd = self.rnd
        bad = self.wet | self.taken | set(avoid) | set(self.p.solid) | {(d['x'], d['y']) for d in self.p.doors}
        bad |= {(pe['x'], pe['y']) for pe in self.p.people}
        open_ = [(x, y) for x in range(1, self.W - 1) for y in range(1, self.H - 1) if (x, y) not in bad]
        for _ in range(n):
            if not open_:
                break
            c, r = rnd.choice(open_)
            piece = K.grass_tuft(rnd.randrange(3)) if rnd.random() > flowers else K.flowers(rnd.choice(('gold', 'white', 'violet')))
            img, _ = piece
            self.p.obj('grass', 'plant', img, c * SQ + rnd.randrange(0, 5), (r + 1) * SQ - img.height - rnd.randrange(0, 4), solid=[])
        K.pebbles(self.g, open_, seed=self.seed, n=len(open_) // 14)

    def check(self):
        """The look rules the placekit does not check itself."""
        problems = []
        sea_only = self.wet - self.over
        for name, kind, sq in self.placed:
            if kind not in SEA_KINDS and any(s in sea_only for s in sq):
                problems.append(f'{name} stands in the sea at {[s for s in sq if s in sea_only][:2]}')
        for facts in self.p.states():
            solid = self.p.solid_in(facts)
            people = [pe for pe in self.p.people if self.p.active(pe, facts)]
            doors = [d for d in self.p.doors if self.p.active(d, facts)]
            door_sq = {(d['x'], d['y']) for d in doors}
            near_door = {(x + dx, y + dy) for x, y in door_sq for dx, dy in ((1, 0), (-1, 0), (0, 1), (0, -1))} - door_sq
            for pe in people:
                if (pe['x'], pe['y']) in near_door:
                    problems.append(f"{pe['id']} stands in front of a door")
            start = (self.p.start_at['x'], self.p.start_at['y'])

            def reach(block):
                seen, todo = {start}, [start]
                while todo:
                    cx, cy = todo.pop()
                    for nx, ny in ((cx + 1, cy), (cx - 1, cy), (cx, cy + 1), (cx, cy - 1)):
                        if 0 <= nx < self.W and 0 <= ny < self.H and (nx, ny) not in block and (nx, ny) not in seen:
                            seen.add((nx, ny)); todo.append((nx, ny))
                return seen
            ppl = {(pe['x'], pe['y']) for pe in people}
            free = reach(solid)
            with_people = reach(solid | ppl)
            cut = free - with_people - ppl
            if cut:
                problems.append(f'someone stands on the only way through (cut off {sorted(cut)[:3]})')
            stranded = {q for q in self.over if q not in solid} - free
            if stranded:
                problems.append(f'a walkway over the water leads nowhere {sorted(stranded)[:3]}')
        if problems:
            raise SystemExit(f'{self.p.id}: ' + '; '.join(sorted(set(problems))))

    def finish(self):
        self.check()
        return self.o.finish()


# ------------------------------------------------------------------ shared pieces
def ww(piece):
    return C.whitewash(piece)


def house(c, name, col, row, big=False, white=True, to=None, at=None, look=None):
    piece = K.home_big() if big else K.home_small()
    return c.building(name, ww(piece) if white else piece, col, row, to, at, look=look)


def crane(c, col, row, look=None):
    fr = [C.crane(f)[0] for f in range(2)]
    c.put('crane', 'crane', (fr[0], {'anchor': 79}), col * SQ, (row + 1) * SQ - 80, solid=[(col, row)], frames=fr[1:], fps=1, look=look)


def lighthouse(c, col, row, look=None):
    fr = [C.lighthouse(f)[0] for f in range(2)]
    c.put('lighthouse', 'light', (fr[0], {'anchor': 79}), col * SQ, (row + 1) * SQ - 80, solid=[(col, row), (col + 1, row)], frames=fr[1:], fps=1, look=look)


def stall(c, name, awning, goods, col, row, look=None):
    img, m = U.stall(awning, goods, seed=col + row)
    c.put(name, 'stall', (img, m), col * SQ, row * SQ, solid=[(col + a, row + b) for a, b in m['solid']], look=look)


def wall_run(c, x0, n, row, seed=1):
    c.put('harbour wall', 'wall', C.harbour_wall(n, seed), x0 * SQ, (row + 1) * SQ - 36, solid=[(x0 + i, row) for i in range(n)], shadow=False)


def flag(c, col, row):
    fr = [B.flag_pole(f)[0] for f in range(2)]
    c.put('flag', 'flag', (fr[0], {'anchor': 40}), col * SQ, (row + 1) * SQ - 40, solid=[(col, row)], frames=fr[1:], fps=2)


# ------------------------------------------------------------------ 1. the Arrival quay
def harbour_quay():
    W, H = 64, 46
    c = Coast('harbour-quay', 'The Arrival quay', 'رَصِيفُ الْوُصُولِ', W, H, seed=401)
    p = c.p
    # the sea: a rocky cove outside the wall, the harbour basin inside it, open sea east and south
    shore_out = {0: 27, 1: 27, 2: 26, 3: 27, 4: 27, 5: 28, 6: 30, 7: 30}
    c.sea([(x, y) for y, x0 in shore_out.items() for x in range(x0, W)])
    c.sea([(x, y) for y in range(8, 37) for x in range(32, W)])
    c.sea([(x, y) for y in range(37, H) for x in range(51, W)])
    beach = {40: 17, 41: 15, 42: 13, 43: 11, 44: 9, 45: 8}
    c.sea([(x, y) for y, x0 in beach.items() for x in range(x0, W)])
    islet = set(c.o.ellipse(56.5, 4.5, 4.6, 2.8))          # the island far out, with its two palms
    c.wet -= islet
    town_path = [(19.5, 15), (18, 17), (18, 21), (15, 26), (11, 30), (7, 35), (4.5, 40), (3.5, 45)]
    # ground: the pass road outside, the hillside, sand in town, the beach
    c.patch(disc_path([(19.5, 0), (19.5, 4), (19.5, 8)], [4, 4.5, 4]), 'path', 1, wobble=1.6, soften=3)
    c.patch(rect_squares(0, 0, 15, 7), 'sand_dark', 2, wobble=2.4)
    c.patch(rect_squares(22, 0, 27, 7), 'sand_light', 3)
    c.patch(rect_squares(0, 31, 22, 45), 'sand_light', 4, wobble=2.6)
    c.patch(rect_squares(18, 25, 27, 36), 'sand_dark', 7, wobble=2.0)
    c.patch(islet, 'sand_light', 8, wobble=2.0)
    c.patch(disc_path(town_path, [4, 4, 3, 3, 3, 3, 3, 4]), 'path', 5, wobble=1.6, soften=3)
    c.pave(rect_squares(6, 17, 17, 24), seed=41)
    # quays: the apron inside the gate, the west quay and the south quay round the basin, the breakwater;
    # two plank piers into the basin with boats moored along them
    apron = rect_squares(17, 9, 31, 14) + rect_squares(28, 15, 31, 36) + rect_squares(16, 37, 50, 39)
    c.quay(apron, 'stone', 'the quay', look=((24, 12), 'rasif', 'The quay: wide planks, wet with spray.'))
    c.quay(rect_squares(51, 38, 57, 39), 'stone', 'the breakwater')
    c.quay(rect_squares(32, 21, 42, 22) + rect_squares(43, 19, 44, 24), 'planks', 'the long pier', across='v')
    c.quay(rect_squares(32, 30, 37, 31), 'planks', 'the short pier', across='v')
    c.paint_sea()
    # the harbour wall and its gate, a tower where the wall meets the sea, the mole of rocks
    c.put('the harbour gate', 'gate', C.harbour_gate(), 17 * SQ, 4 * SQ, solid=[(17, 8), (22, 8)], shadow=False)
    p.look('harbour gate', [(17, 8), (22, 8)], word='bawwaba', text='The harbour gate: an old stone arch over the road.')
    wall_run(c, 0, 17, 8, seed=2)
    wall_run(c, 23, 4, 8, seed=3)
    c.put('sea tower', 'wall', C.sea_tower(), 27 * SQ, 5 * SQ, solid=[(27, 7), (28, 7), (29, 7), (27, 8), (28, 8), (29, 8)])
    wall_run(c, 30, 2, 8, seed=5)
    c.sea_rocks([(32, 8), (34, 9), (36, 8), (38, 9), (40, 8), (42, 9), (44, 8), (33, 7), (39, 7), (31, 6), (46, 9)])
    # outside the wall: the hillside west of the road, dunes and rocks down to the cove east of it
    c.put('low hill', 'rock', C.low_hill(5), 1 * SQ, 3 * SQ - 48, solid=[(x, y) for x in range(1, 6) for y in (1, 2)])
    c.put('low hill', 'rock', C.low_hill(9), 8 * SQ, 5 * SQ - 48, solid=[(x, y) for x in range(8, 13) for y in (3, 4)])
    c.palms([(7, 2), (14, 1), (3, 5), (16, 6), (24, 2)])
    c.bushes([(0, 6, 1), (12, 6, 2), (6, 6, 0)])
    c.rocks([(23, 5), (25, 1), (26, 6), (15, 4)])
    c.big_rock(24, 3)
    c.small('marker stone', 'stone', R.milestone(), 17, 3)
    c.gulls([(25, 5), (26, 3), (58, 5)])
    c.palms([(55, 4), (58, 3)])
    c.rocks([(53, 5), (60, 5)])
    c.bushes([(56, 6, 2)])
    # inside the gate: the record room with its flag at the head of the quay, houses, the storehouse
    c.building('the record room', ww(Q.school(6, 2, seed=12)), 9, 9, 'record-room', (4, 6),
               look={'word': None, 'text': 'The record room. Fadil writes everything down.'})
    flag(c, 15, 13)
    house(c, 'a house', 3, 9)
    house(c, 'the storehouse', 22, 16, big=True, white=False, to='quay-store', at=(5, 6),
          look={'word': 'makhzan', 'text': 'The harbour storehouse, its doors wide open.'})
    c.sacks([(21, 19), (21, 20), (20, 20)])
    c.crates([(27, 19), (27, 20)])
    c.barrels([(27, 17, 0), (27, 18, 1)])
    c.lanterns([(17, 9), (22, 9)])
    c.bunting(25, 10)
    c.put('cart', 'cart', K.cart(True), 18 * SQ, 12 * SQ, solid=[(x, y) for x in range(18, 21) for y in (12, 13)])
    c.small('rope', 'rope', V.rope_coil(), 30, 10, solid=True)
    c.posts([(31, 11), (31, 17), (31, 25), (31, 33), (36, 39), (44, 39)])
    c.bench(26, 13)
    # the travellers' court
    fr = [U.fountain(f)[0] for f in range(4)]
    c.put('fountain', 'fountain', (fr[0], {'anchor': 46}), 10 * SQ, 18 * SQ, solid=[(x, y) for x in range(10, 14) for y in (19, 20)], frames=fr[1:], fps=4)
    p.sound('water', (12, 20), radius=7, volume=0.5)
    p.look("the travellers' court", [(7, 18)], word=None, text="The travellers' court, where people off the boats sit and wait.", walkable=True)
    c.bench(7, 23); c.bench(14, 23)
    c.small('travel bag', 'bag', R.travel_bag(), 9, 23)
    c.small('travel bag', 'bag', R.travel_bag(), 16, 23)
    c.small('travel bag', 'bag', R.travel_bag(), 16, 22)
    c.lanterns([(6, 17), (17, 17), (6, 24), (17, 24)])
    stall(c, 'thread stall', 'teal', 'thread', 19, 22, look={'word': None, 'text': 'A stall selling thread and twine for mending nets.'})
    c.small('basket', 'basket', K.basket(0), 22, 24, solid=True)
    house(c, 'a house', 0, 16, big=True)
    house(c, 'a house', 0, 26)
    c.laundry(0, 23)
    c.palms([(5, 15), (5, 29), (16, 28), (2, 33), (8, 26)])
    c.small('jar', 'jar', K.jar(0), 4, 25)
    c.small('jar', 'jar', K.jar(2), 4, 21)
    # the fish market along the west quay: tables of the catch, baskets, traps, a cat waiting
    for col, row in ((22, 26), (23, 31)):
        c.put('fish table', 'stall', C.fish_table(col), col * SQ, row * SQ, solid=[(col, row + 1), (col + 1, row + 1), (col + 2, row + 1)])
    c.baskets([(26, 27), (26, 28), (21, 32), (27, 33)])
    c.cats([(25, 29, 'ginger'), (20, 27, 'cream')])
    c.small('fish trap', 'trap', C.fish_trap(), 19, 30)
    c.small('fish trap', 'trap', C.fish_trap(), 20, 34)
    c.barrels([(27, 31, 4), (19, 26, 1)])
    c.gulls([(29, 23), (30, 30), (26, 35)])
    # the basin: the ship that came in last night alongside the south quay, boats at the piers
    c.dhow(38, 36, name='ship')
    p.look('the ship', [(39, 36), (40, 36)], word='safina', text='The ship that came in last night, tied up and quiet.')
    for col, row in ((33, 19), (37, 19), (34, 24), (39, 24), (45, 22), (32, 12), (33, 28), (34, 33)):
        c.rowboat(col, row)
    c.dhow(47, 16, band=(70, 140, 90), hull=(160, 104, 62))
    c.dhow(48, 30, sail='set', band=(190, 64, 52), hull=(140, 90, 56))
    c.dhow(52, 24, band=(214, 170, 70), hull=(120, 80, 52))
    for b in ((47, 27), (55, 12), (41, 33), (58, 33)):
        fr = [C.buoy(f)[0] for f in range(2)]
        c.put('buoy', 'buoy', (fr[0], {'anchor': 11}), b[0] * SQ + 3, b[1] * SQ + 2, solid=[], frames=fr[1:], fps=2, shadow=False)
    c.posts([(42, 21), (44, 19), (44, 24), (37, 30)])
    c.barrels([(44, 22, 1), (33, 31, 0)])
    c.small('rope', 'rope', V.rope_coil(), 40, 22, solid=True)
    p.look('the harbour', [(32, 26), (32, 27)], word='mina', text='The harbour, full of masts.')
    c.flying([(40, 12), (50, 27), (56, 35), (36, 4), (58, 9), (46, 39)])
    # the south quay: the crane, the cargo off the ship, the anchor, the lighthouse on the breakwater
    crane(c, 45, 37, look={'word': 'rafia', 'text': 'The harbour crane, its net of sacks swinging.'})
    c.crates([(41, 38), (42, 38)], look={'word': 'sunduq', 'text': 'Two crates, just off the ship, each with a label.'})
    c.small('bags', 'sack', K.sack(1), 48, 38)
    c.sacks([(47, 39), (48, 39)])
    c.barrels([(49, 38, 0), (35, 38, 2)])
    c.small('anchor', 'anchor', C.anchor(), 33, 38, look={'word': 'mirsat', 'text': 'A big iron anchor, leaning against a post.'})
    c.nets(24, 37)
    lighthouse(c, 56, 38, look={'word': 'manara', 'text': 'The lighthouse at the end of the quay.'})
    c.sea_rocks([(52, 40), (54, 40), (56, 40), (58, 39), (58, 37), (51, 37), (53, 37)], kinds=('big', 'pair', 'low'))
    # the fishing beach below the town
    c.beached(9, 37, (176, 96, 70))
    c.beached(3, 39, (70, 120, 150))
    c.fish_rack(12, 33)
    c.fish_rack(0, 35)
    c.decal('net spread', C.net_spread(), 8 * SQ + 4, 40 * SQ + 2)
    c.fire(15, 35)
    c.smoke(15 * SQ + 1, 35 * SQ - 22)
    c.small('oars', 'oars', C.oars(), 12, 38)
    c.barrels([(16, 36, 1)])
    c.baskets([(14, 37)])
    c.cats([(7, 42, 'grey')])
    c.gulls([(7, 44), (13, 40)])
    c.rocks([(0, 41), (1, 43), (8, 43)])
    c.sea_rocks([(19, 43), (22, 41), (26, 44)], kinds=('pair', 'big', 'low'))
    # the way in, the way on
    c.edge('top', range(18, 22), 'pass-gate', lambda n: (n, 26), 'up')
    c.edge('bottom', range(2, 6), 'boatyard', lambda n: (n + 28, 1), 'down', when='coastalArrivalPassed')
    p.start(19, 1, 'down')
    # people
    c.person('amin', 'coastamin', 23, 11, 'left', 'Amin', note='the harbour mentor; gives the trial')
    c.person('adil', 'coastadil', 37, 37, 'up', 'Adil', note='the sailor on the quay')
    c.person('huda', 'coasthuda', 16, 10, 'right', 'Huda', note='at the harbour gate')
    c.person('salwa', 'coastsalwa', 8, 22, 'up', 'Salwa', note="in the travellers' court")
    c.person('jamil', 'coastjamil', 43, 38, 'left', 'Jamil', note='a porter by the crates')
    c.person('rima', 'coastrima', 12, 41, 'right', 'Rima', note='a girl watching the sea')
    c.sound_sea([(30, 3), (40, 20), (55, 30), (20, 42), (60, 40)])
    c.dress(70, avoid=disc_path(town_path, 3) | set(rect_squares(6, 17, 17, 24)) | set(rect_squares(17, 0, 22, 8)))
    return c.finish()


# ------------------------------------------------------------------ 2. the Boatyard
def boatyard():
    W, H = 60, 40
    c = Coast('boatyard', 'The Boatyard', 'حَوْضُ السُّفُنِ', W, H, seed=411)
    p = c.p
    # the sea: a rocky shore to the north-east, the cove the slipway runs into, the sea to the south-east
    def shore(y):
        if y < 12:
            return 41 + int(round(math.sin(y / 2.3)))
        if y < 29:
            return {12: 40, 13: 40, 14: 39, 15: 39, 26: 39, 27: 41, 28: 43}.get(y, 38)
        return 45 + int(round(math.sin(y / 2.2))) if y < 34 else 44 - (y - 34)
    c.sea([(x, y) for y in range(H) for x in range(shore(y), W)])
    walk = [(31.5, 0), (30, 4), (26, 8), (22, 13)]
    south = [(19, 24), (16, 28), (14, 32), (13.5, 36), (13.5, 39)]
    c.patch(rect_squares(9, 8, 37, 28), 'earth', 2, wobble=2.4, soften=6)
    c.patch(disc_path(walk, [4, 3.5, 3, 3]), 'path', 1, wobble=1.6, soften=3)
    c.patch(disc_path(south, [3, 3, 3, 3.5, 4]), 'path', 3, wobble=1.6, soften=3)
    c.patch(rect_squares(0, 29, 43, 39), 'sand_light', 4, wobble=2.6)
    for i, (x, y) in enumerate(((16, 19), (11, 21), (29, 11), (23, 25), (19, 11))):
        c.patch(rect_squares(x, y, x + 2, y + 1), 'sand_light', 20 + i, wobble=1.4, soften=3)
    c.patch(rect_squares(0, 0, 6, 28), 'sand_dark', 5, wobble=2.4)
    # the slipway: planks from the yard down into the cove, launching ways, the hull on its stocks
    c.quay(rect_squares(22, 18, 41, 22), 'planks', 'the slipway', across='v')
    c.paint_sea()
    rails, _ = C.slip_rails(19)
    c.g.alpha_composite(rails, (23 * SQ, 18 * SQ))
    c.put('the hull', 'hull', C.big_hull(False), 24 * SQ, 21 * SQ - 75, solid=[(x, 20) for x in range(24, 33)], when='!step:coastalBoatyard:2')
    c.put('the hull', 'hull', C.big_hull(True), 24 * SQ, 21 * SQ - 75, solid=[(x, 20) for x in range(24, 33)], when='step:coastalBoatyard:2')
    p.look('the hull', [(x, 20) for x in range(25, 32)], word='lawh', text='A boat up on its stocks. One plank in its side is new.')
    c.small('tar pot', 'fire', C.tar_cauldron(0), 22, 23, look={'word': 'qitran', 'text': 'A pot of black tar, warm and sticky.'})
    p.objects[-1]['frames'] = [C.tar_cauldron(f)[0].convert('RGBA') for f in range(3)]
    p.objects[-1]['fps'] = 3
    p.sound('fire', (22, 23), radius=5, volume=0.5)
    c.barrels([(23, 23, 2), (20, 22, 0)])
    c.small('rope', 'rope', V.rope_coil(), 37, 17, look={'word': 'habl', 'text': 'Rope, coiled ready for the launch.'})
    c.small('rope', 'rope', V.rope_coil(), 35, 23, solid=True)
    crane(c, 36, 16)
    c.posts([(41, 18), (41, 22)])
    c.lanterns([(21, 17), (34, 23)])
    # the yard: the open shed and its bench, the work account, timber everywhere, a new boat's ribs
    c.building('the timber shop', K.home_big(), 2, 6, 'timber-shop', (5, 6),
               look={'word': 'khashab', 'text': 'The timber shop. Planks are stacked against the wall.'})
    for col, row in ((7, 9), (7, 10), (17, 15), (13, 16), (28, 10), (31, 11), (25, 26), (34, 13)):
        c.put('timber', 'timber', M.timber(), col * SQ, (row + 1) * SQ - 18, solid=[(col, row), (col + 1, row)])
    c.put('work shed', 'shed', C.work_shed(), 10 * SQ, 9 * SQ, solid=[(x, 12) for x in range(10, 15)])
    c.put('work board', 'board', B.join_board(), 16 * SQ, 13 * SQ - 24, solid=[(16, 12), (17, 12)],
          look={'word': None, 'text': 'The work account, pinned up for everyone to see.'})
    c.put('sawhorse', 'tool', C.sawhorse(), 16 * SQ, 21 * SQ - 20, solid=[(16, 20), (17, 20)])
    c.put('sawhorse', 'tool', C.sawhorse(), 11 * SQ, 20 * SQ - 20, solid=[(11, 19), (12, 19)])
    c.put('boat ribs', 'boat', C.boat_ribs(), 12 * SQ, 26 * SQ - 34, solid=[(x, 25) for x in range(12, 17)])
    c.put('tool rack', 'tool', M.tool_rack(), 20 * SQ, 10 * SQ - M.tool_rack()[0].height, solid=[(20, 9)])
    c.beached(28, 24, (90, 140, 80))
    c.small('paint pot', 'jar', K.jar(1), 31, 25)
    c.small('bucket', 'bucket', K.bucket(), 27, 25, solid=True)
    c.barrels([(32, 26, 0), (33, 26, 1), (9, 13, 2), (24, 9, 0)])
    c.crates([(8, 14), (9, 14), (26, 12)])
    c.sacks([(30, 15), (31, 15)])
    c.small('oars', 'oars', C.oars(), 21, 12)
    c.small('oars', 'oars', C.oars(), 36, 20, solid=True)
    # the sail loft with a sail drying in front of it, a boatwright's house
    c.building('the sail loft', ww(Q.school(6, 2, seed=8)), 3, 27, 'sail-loft', (5, 6),
               look={'word': 'shiraa', 'text': 'The sail loft. A sail hangs from the upper window.'})
    fr = [C.sail_rack(f)[0] for f in range(2)]
    c.put('sail drying', 'cloth', (fr[0], {'anchor': 47}), 9 * SQ, (29 + 1) * SQ - 48, solid=[(9, 29), (12, 29)], frames=fr[1:], fps=1)
    house(c, 'a house', 1, 16)
    c.laundry(1, 21)
    c.nets(0, 34)
    c.pots([(4, 32), (8, 32)])
    # the beach: boats pulled up, oars, nets, a boy with a compass
    c.beached(31, 32, (176, 96, 70))
    c.beached(37, 30, (60, 120, 160))
    c.small('oars', 'oars', C.oars(), 30, 34)
    c.baskets([(28, 32)])
    c.cats([(27, 30, 'black')])
    c.decal('net spread', C.net_spread(), 21 * SQ, 33 * SQ)
    c.fish_rack(17, 30)
    # the cove and the sea beyond
    c.dhow(43, 26, band=(214, 170, 70), hull=(140, 92, 56))
    c.rowboat(40, 13)
    c.rowboat(45, 19)
    c.rowboat(47, 33)
    for b in ((50, 16), (44, 30), (54, 8)):
        fr = [C.buoy(f)[0] for f in range(2)]
        c.put('buoy', 'buoy', (fr[0], {'anchor': 11}), b[0] * SQ + 3, b[1] * SQ + 2, solid=[], frames=fr[1:], fps=2, shadow=False)
    c.sea_rocks([(43, 3), (45, 8), (42, 11), (48, 2), (45, 36), (42, 38)], kinds=('big', 'pair', 'low'))
    c.flying([(42, 9), (52, 22), (48, 35), (56, 13)])
    # edges: a ledge and palms along the north, the west and the beach
    c.put('low hill', 'rock', C.low_hill(4), 0 * SQ, 3 * SQ - 48, solid=[(x, y) for x in range(0, 5) for y in (1, 2)])
    c.palms([(3, 4), (12, 2), (15, 5), (35, 2), (37, 8), (21, 3), (2, 13), (7, 25), (19, 33), (2, 38), (25, 37), (41, 35), (26, 2)])
    c.rocks([(38, 1), (37, 5), (38, 10), (23, 2), (34, 6), (5, 15), (39, 32), (16, 37), (9, 3)])
    c.big_rock(35, 4)
    c.big_rock(8, 6)
    c.bushes([(17, 2, 1), (26, 6, 0), (6, 22, 2), (34, 36, 1)])
    c.gulls([(38, 3), (39, 9), (35, 33), (39, 27)])
    c.edge('top', range(30, 34), 'harbour-quay', lambda n: (n - 28, 44), 'up')
    c.edge('bottom', range(12, 16), 'travel-lane', lambda n: (n + 10, 1), 'down', when='coastalBoatyardPassed')
    p.start(31, 1, 'down')
    c.person('marwan', 'coastmarwan', 27, 4, 'right', 'Marwan', note='the boatyard master; gives the trial')
    c.person('ruqayya', 'coastruqayya', 34, 20, 'left', 'Ruqayya', note='checking the hull')
    c.person('yasir', 'coastyasir', 18, 13, 'left', 'Yasir', note='at the work account')
    c.person('nasir', 'coastnasir', 21, 23, 'right', 'Nasir', note='tarring')
    c.person('yunus', 'coastyunus', 34, 32, 'left', 'Yunus', note='a boy with a compass')
    c.sound_sea([(42, 20), (46, 6), (44, 33)])
    c.dress(55, avoid=disc_path(walk, 3) | disc_path(south, 3))
    return c.finish()


# ------------------------------------------------------------------ 3. the Travel office lane
def travel_lane():
    W, H = 60, 40
    c = Coast('travel-lane', 'The Travel office lane', 'دَرْبُ مَكْتَبِ السَّفَرِ', W, H, seed=421)
    p = c.p
    # the sea beyond the sea wall to the east, a small beach to the north-east, a bay to the south-east
    def shore(y):
        return (32 + int(round(math.sin(y / 1.8)))) if y < 8 else (47 + int(round(math.sin(y / 2.0)))) if y < 14 else 51
    c.sea([(x, y) for y in range(H) for x in range(shore(y), W)])
    c.sea([(x, y) for y in range(33, H) for x in range(30 + max(0, 37 - y) * 2, W)])
    road = [(23.5, 0), (22, 4), (17, 6.5), (14.5, 9), (13.5, 16), (12.5, 26), (13.5, 39)]
    lane = [(0, 17), (12, 17), (30, 17.5), (43, 17), (46, 20), (48.5, 26)]
    back = [(0, 25.5), (20, 25.5), (44, 25.5)]
    c.patch(disc_path(road, [4, 3.5, 3.5, 3.5, 4, 3.5, 4]), 'path', 1, wobble=1.6, soften=3)
    c.patch(disc_path(lane, [3, 3, 3, 3, 3.5, 3.5]), 'path', 2, wobble=1.6, soften=3)
    c.patch(disc_path(back, 2), 'path', 6, wobble=1.4, soften=3)
    c.patch(rect_squares(26, 0, 33, 9), 'sand_light', 3, wobble=2.6)
    c.patch(rect_squares(15, 31, 32, 39), 'sand_light', 4, wobble=2.6)
    c.patch(rect_squares(0, 27, 11, 39), 'sand_dark', 5, wobble=2.4)
    c.pave(rect_squares(9, 14, 18, 21), seed=43)
    c.quay(rect_squares(47, 14, 50, 32), 'stone', 'the sea wall')
    c.paint_sea()
    p.look('the junction', [(13, 17), (14, 17)], word='muftaraq', text='The junction, where the coast road crosses the lane.', walkable=True)
    p.look('the bend', [(46, 20), (46, 21)], word='munataf', text='The lane bends south here.', walkable=True)
    c.small('first stop', 'stone', R.milestone(), 49, 30)
    p.look('the first stop', [(49, 30)], word=None, text='A marker for the first stop, past the bend.')
    # the travel office at the junction, its queue of travellers' things, the boards
    c.building('the travel office', ww(U.inn(7, 3, seed=12)), 16, 8, 'travel-office', (5, 6),
               look={'word': None, 'text': 'The travel office. A queue of travellers waits outside.'})
    c.bench(21, 15)
    c.small('travel bag', 'bag', R.travel_bag(), 17, 15)
    c.small('travel bag', 'bag', R.travel_bag(), 16, 15)
    c.put('route board', 'board', V.route_board(), 23 * SQ, 16 * SQ - 26, solid=[(23, 15), (24, 15)],
          look={'word': 'kharita', 'text': 'A map of the coast road, painted on a board.'})
    c.put('banner', 'banner', K.banner(), 15 * SQ, 15 * SQ - 36, solid=[(15, 14)])
    c.put('announcement board', 'board', B.join_board(), 9 * SQ, 21 * SQ - 24, solid=[(9, 20), (10, 20)],
          look={'word': 'ilan', 'text': 'The announcement board: the meeting is now in the evening.'})
    c.put('well', 'well', K.well(), 16 * SQ, 21 * SQ - 40, solid=[(16, 20), (17, 20)])
    stall(c, 'soap stall', 'plum', 'soap', 9, 11, look={'word': None, 'text': 'Soap for the road, wrapped in paper.'})
    # the lane: whitewashed houses shoulder to shoulder, blue doors, planters, laundry, bunting
    house(c, 'a house', 0, 11)
    house(c, "Hind's house", 4, 10, big=True, to='hind-home', at=(4, 6),
          look={'word': None, 'text': "Hind's house. She kept the travel book for thirty years."})
    house(c, 'the logbook room', 24, 11, to='logbook-room', at=(4, 6),
          look={'word': None, 'text': 'The logbook room. Every date on the coast is written in here.'})
    c.building('a shop', ww(U.shop(5, 'teal', 'cloth', 1, seed=21)), 28, 10,
               look={'word': None, 'text': 'A shop selling travel bags and rope sandals.'})
    house(c, 'a house', 33, 10, big=True)
    house(c, 'a house', 38, 11)
    house(c, 'a house', 42, 11)
    for col, row, big in ((0, 20, True), (5, 21, False), (17, 21, False), (21, 20, True), (30, 21, False), (34, 20, True), (39, 21, False)):
        house(c, 'a house', col, row, big=big)
    house(c, 'a house', 26, 28, big=False)
    house(c, 'a house', 3, 29, big=True)
    house(c, 'a house', 36, 28)
    c.pots([(3, 15), (9, 15), (27, 15), (33, 15), (37, 15), (41, 15), (4, 26), (9, 26), (20, 26), (29, 26), (34, 26), (43, 26), (25, 32)])
    c.laundry(33, 8)
    c.laundry(30, 30)
    c.laundry(9, 30)
    c.bunting(29, 15)
    c.bunting(37, 19)
    c.lanterns([(9, 14), (18, 14), (44, 15), (46, 24), (26, 19), (11, 25)])
    c.cats([(26, 16, 'grey'), (23, 26, 'ginger'), (40, 27, 'cream')])
    c.bench(31, 26)
    c.palms([(16, 26), (21, 31), (33, 31), (41, 30), (8, 33)])
    house(c, 'a house', 3, 3)
    house(c, 'a house', 25, 6)
    c.pots([(2, 7), (7, 7)])
    c.small('water jar', 'jar', K.jar(0), 7, 26)
    c.small('water jar', 'jar', K.jar(2), 6, 26)
    # the sea wall walk: bollards, benches facing the water, boats beyond
    c.posts([(50, 16), (50, 22), (50, 27), (50, 32)])
    c.bench(48, 18)
    c.bench(48, 25)
    c.lanterns([(47, 31)])
    c.dhow(53, 19, sail='set', band=(70, 140, 90))
    c.rowboat(51, 28)
    c.rowboat(48, 10)
    c.dhow(38, 36, band=(214, 170, 70))
    c.flying([(54, 13), (56, 29), (40, 34), (25, 37)])
    c.sea_rocks([(46, 34), (44, 37), (55, 3), (33, 38), (57, 36)], kinds=('big', 'pair'))
    # the beach to the north-east, the dunes and palms that frame the rest
    c.beached(27, 3, (176, 96, 70))
    c.baskets([(30, 5)])
    c.small('oars', 'oars', C.oars(), 30, 4)
    c.dhow(36, 4, band=(190, 64, 52))
    c.gulls([(29, 7), (29, 1), (49, 32), (28, 35)])
    c.palms([(1, 3), (8, 2), (18, 2), (29, 9), (39, 8), (10, 7), (1, 9), (44, 8), (17, 37), (6, 37), (28, 39)])
    c.rocks([(8, 5), (27, 1), (36, 9), (2, 34), (22, 35), (11, 38), (31, 36)])
    c.bushes([(26, 8, 1), (8, 35, 0), (20, 33, 2), (12, 4, 1)])
    c.edge('top', range(22, 26), 'boatyard', lambda n: (n - 10, 38), 'up')
    c.edge('bottom', range(12, 16), 'islets', lambda n: (n, 1), 'down', when='coastalTravelPassed')
    p.start(23, 1, 'down')
    c.person('bashir', 'coastbashir', 20, 3, 'right', 'Bashir', note='the travel mentor; gives the trial')
    c.person('samir', 'coastsamir', 11, 18, 'right', 'Samir', note='at the junction')
    c.person('ghada', 'coastghada', 22, 16, 'up', 'Ghada', note='a traveller with her papers')
    c.sound_sea([(52, 12), (52, 30), (36, 38)])
    c.dress(45, avoid=disc_path(road, 3) | disc_path(lane, 3) | disc_path(back, 2))
    return c.finish()


# ------------------------------------------------------------------ 4. the Islets
def islets():
    W, H = 64, 46
    c = Coast('islets', 'The Islets', 'الْجُزُرُ', W, H, seed=431)
    p = c.p
    land = {(x, y) for x in range(W) for y in range(0, 8 + int(round(0.9 * math.sin(x / 4.0) + 0.5 * math.sin(x / 1.7))))}
    land |= {(x, y) for x in range(0, 7) for y in range(7, 11 - (x // 3))}
    west = set(c.o.ellipse(15, 24, 8.5, 6.5))
    east = set(c.o.ellipse(44, 27, 11, 8.2))
    rocky = set(c.o.ellipse(34, 16, 2.4, 1.6)) | set(c.o.ellipse(56, 11, 2.2, 1.5))
    south = {(x, y) for x in range(28, W) for y in range(41 - int(round(1.1 * math.sin(x / 3.5) + 0.5)), H)}
    land |= west | east | rocky | south
    c.sea([(x, y) for x in range(W) for y in range(H) if (x, y) not in land])
    c.patch(west | east, 'sand_light', 5, wobble=2.0, soften=5)
    c.patch(rect_squares(0, 0, W - 1, 6), 'sand_mid', 6, wobble=2.0)
    path_e = [(33, 25), (37, 25), (41, 26), (47, 27), (51, 28)]
    c.patch(disc_path(path_e, 2.5), 'path', 7, wobble=1.4, soften=3)
    c.patch(disc_path([(13.5, 0), (13.5, 5)], 3.5), 'path', 8, wobble=1.4, soften=3)
    c.patch(disc_path([(12, 18), (14, 22), (20, 24), (24, 24)], 2.5), 'path', 9, wobble=1.4, soften=3)
    # the ways between: the ferry pier, the walkway to the west islet, the stepping stones over the strait,
    # the stone causeway from the east islet to the far shore
    c.quay(rect_squares(22, 7, 23, 11) + rect_squares(22, 12, 30, 13), 'planks', 'the ferry pier')
    c.quay(rect_squares(13, 7, 14, 17), 'planks', 'the walkway')
    c.quay(rect_squares(41, 35, 42, 40), 'stone', 'the causeway')
    stones = [(x, 24) for x in range(18, 28)] + [(x, 25) for x in range(27, 36)]
    c.stepping([s for s in stones if s in c.wet])
    c.paint_sea()
    c.dhow(24, 11, band=(60, 120, 160), name='the ferry boat')
    p.look('the ferry', [(25, 11), (26, 11)], word='abbara', text='The ferry, tied up for the day.')
    c.put('ferry post', 'post', C.marker_pole(), 20 * SQ, 7 * SQ - 40, solid=[(20, 6)])
    p.look('the ferry stop', [(20, 6)], word=None, text='The ferry stop: a post with the times painted on it.')
    c.posts([(30, 12), (24, 13)])
    c.barrels([(21, 4, 0), (24, 5, 1)])
    c.crates([(25, 4)])
    # the east islet: the low hill, the pole in line with it, the slope down to the landmark
    c.put('the low hill', 'rock', C.low_hill(), 42 * SQ, 24 * SQ - 48, solid=[(x, y) for x in range(42, 47) for y in (22, 23)])
    p.look('the low hill', [(43, 23), (44, 23), (45, 23)], word='hadba', text='A low hill of sand and rock.')
    c.put('the pole', 'post', C.marker_pole(), 38 * SQ, 23 * SQ - 40, solid=[(38, 22)])
    p.look('the pole', [(38, 22)], word='amud', text='A tall sighting pole with a red rag at the top.')
    c.put('the landmark', 'rock', C.arch_rock(), 52 * SQ, 29 * SQ - 48, solid=[(52, 28), (53, 28)])
    p.look('the landmark', [(52, 28), (53, 28)], word='maalam', text='The landmark: a tall rock with a hole worn through it.')
    for i, (col, row) in enumerate(((51, 29), (54, 29), (50, 28))):
        c.small('pebbles', 'rock', K.rock_small(i % 2), col, row)
    c.palms([(36, 21), (48, 22), (40, 32), (49, 33), (35, 29)])
    c.bushes([(44, 31, 1), (47, 24, 0), (39, 29, 2)])
    c.gulls([(50, 31), (45, 33), (37, 20)])
    # the west islet: the fisher's house, the watch shelter looking out over the strait
    house(c, "the fisher's house", 10, 19, to='fisher-house', at=(4, 6),
          look={'word': None, 'text': "Layla's house. Fish dry on a line by the door."})
    c.fish_rack(14, 19)
    c.put('watch shelter', 'shade', K.shade_cloth(3), 19 * SQ, 28 * SQ - 30, solid=[(19, 27), (21, 27)],
          look={'word': None, 'text': 'The watch shelter, open to the sea on every side.'})
    c.nets(8, 25)
    c.beached(15, 28, (190, 150, 60))
    c.palms([(8, 21), (18, 20), (11, 28), (21, 22)])
    c.baskets([(13, 25)])
    c.cats([(12, 23, 'cream')])
    # the mainland shore: rocks, palms, boats on the sand
    c.palms([(2, 3), (9, 2), (18, 1), (30, 3), (38, 2), (47, 1), (55, 3), (61, 2), (3, 8)])
    c.rocks([(6, 5), (27, 5), (35, 5), (44, 5), (51, 4), (59, 5), (1, 9)])
    c.beached(32, 4, (176, 96, 70))
    c.beached(40, 4, (70, 120, 150))
    c.nets(48, 3)
    c.palms([(34, 16)])
    c.gulls([(56, 11), (33, 16)])
    # the far shore and the sea
    c.palms([(34, 43), (47, 43), (56, 42), (61, 44)])
    c.rocks([(30, 42), (52, 43), (60, 42)])
    c.sea_rocks([(6, 14), (4, 17), (26, 31), (28, 18), (58, 20), (60, 30), (22, 38), (8, 36), (36, 38), (55, 37)],
                kinds=('big', 'pair', 'low'))
    c.rowboat(5, 32)
    c.rowboat(56, 16)
    c.dhow(4, 41, sail='set', band=(190, 64, 52))
    c.dhow(54, 34, band=(214, 170, 70))
    c.flying([(28, 20), (8, 30), (58, 24), (36, 10), (46, 38)])
    c.edge('top', range(12, 16), 'travel-lane', lambda n: (n, 38), 'up')
    c.edge('bottom', range(40, 44), 'delivery-quay', lambda n: (n, 1), 'down', when='coastalIsletsPassed')
    p.start(13, 1, 'down')
    c.person('qasim', 'coastqasim', 16, 4, 'left', 'Qasim', note='the ferry master; gives the trial')
    c.person('mays', 'coastmays', 19, 6, 'right', 'Mays', note='at the ferry stop')
    c.person('rafiq', 'coastrafiq', 36, 26, 'right', 'Rafiq', note='on the islet path')
    c.person('nadia', 'coastnadia', 20, 28, 'right', 'Nadia', note='in the watch shelter')
    c.person('usama', 'coastusama', 13, 29, 'down', 'Usama', talk=['I count the boats out in the morning and back in the evening. Same number, every day, God willing.'])
    c.sound_sea([(10, 12), (28, 20), (50, 15), (30, 36), (58, 32)])
    c.dress(50, avoid=disc_path(path_e, 2) | set(rect_squares(12, 0, 15, 6)))
    return c.finish()


# ------------------------------------------------------------------ 5. the Delivery quay
def delivery_quay():
    W, H = 60, 40
    c = Coast('delivery-quay', 'The Delivery quay', 'رَصِيفُ التَّوْصِيلِ', W, H, seed=441)
    p = c.p
    c.sea([(x, y) for y in range(H) for x in range((50 if y < 13 else 54) + int(round(math.sin(y / 2.6))), W)])
    c.sea([(x, y) for y in range(34, H) for x in range(10 - max(0, y - 37), W)])
    c.sea([(x, y) for y in (20, 21) for x in range(28, W)])
    lane_in = [(41.5, 0), (41, 5), (38, 10), (36, 15)]
    west_way = [(28, 19), (24, 21), (20, 22), (12, 23), (8, 27), (5.5, 33), (5.5, 39)]
    c.patch(disc_path(lane_in, [4, 3.5, 3, 3]), 'path', 1, wobble=1.6, soften=3)
    c.patch(disc_path(west_way, [3, 3, 3, 3, 3, 3.5, 4]), 'path', 2, wobble=1.6, soften=3)
    c.patch(rect_squares(0, 29, 9, 39), 'sand_light', 3, wobble=2.6)
    c.patch(rect_squares(28, 22, 53, 28), 'earth', 4, wobble=2.0)
    c.patch(rect_squares(0, 0, 26, 10), 'sand_dark', 5, wobble=2.4)
    c.patch(rect_squares(26, 10, 35, 16), 'earth', 6, wobble=2.0)
    # the big quay along the south, the warehouse lane of wet boards along the canal, the little bridge
    c.quay(rect_squares(9, 29, 53, 33), 'stone', 'the delivery quay')
    c.quay(rect_squares(13, 18, 53, 19), 'planks', 'the warehouse lane', across='v')
    c.quay([(35, 20), (35, 21)], 'planks', 'plank bridge', across='h')
    c.paint_sea()
    p.look('the little bridge', [(35, 20)], word=None, text='A little plank bridge round the side.', walkable=True)
    for x0 in (29, 41, 47):
        c.put('railing', 'fence', F.rail_fence(3), x0 * SQ, 20 * SQ - 22, solid=[(x0, 19), (x0 + 1, 19), (x0 + 2, 19)],
              look={'word': 'hajiz', 'text': 'A railing along the wet boards.'} if x0 == 29 else None)
    c.put('hand cart', 'cart', C.hand_cart(), 37 * SQ - 2, 20 * SQ - 30, solid=[(37, 18), (38, 18), (37, 19), (38, 19)])
    p.look('the cart', [(37, 18)], word=None, text='A hand cart, stacked with crates, blocking the lane.')
    # the warehouses along the lane, the repair shed and the dispatch office on the south bank
    c.building('the cargo store', C.warehouse(6, 2, seed=7), 14, 13, 'cargo-store', (5, 6),
               look={'word': None, 'text': 'The cargo store. Mazen packs everything that leaves the coast.'})
    c.building('a warehouse', C.warehouse(5, 1, seed=9, white=True), 20, 13)
    house(c, "Hani's house", 44, 14, to='hani-home', at=(4, 6),
          look={'word': None, 'text': "Hani's house, right by the quay."})
    house(c, 'a house', 48, 14)
    house(c, 'the repair shed', 38, 23, white=False, to='repair-shed', at=(4, 6),
          look={'word': None, 'text': 'The repair shed, for anything that arrives broken or wet.'})
    c.building('the dispatch office', ww(Q.school(6, 2, seed=14)), 13, 23, 'dispatch-office', (5, 6),
               look={'word': None, 'text': 'The dispatch office: every packet is written up here.'})
    house(c, 'a house', 45, 22, big=True)
    c.building('a warehouse', C.warehouse(5, 2, seed=11), 21, 22)
    # the cooper's yard by the canal head: barrels stacked, staves, a fire for bending them
    c.barrels([(27, 12, 0), (28, 12, 0), (29, 12, 0), (27, 13, 2), (28, 13, 0), (33, 12, 1), (34, 12, 0), (34, 13, 4), (26, 16, 0), (27, 16, 1)])
    c.put('timber', 'timber', M.timber(), 30 * SQ, 15 * SQ - 18, solid=[(30, 14), (31, 14)])
    c.fire(32, 15)
    c.smoke(32 * SQ + 1, 15 * SQ - 22)
    c.barrels([(43, 17, 0), (24, 27, 2), (25, 27, 0)])
    c.crates([(31, 22), (32, 22), (31, 23), (50, 27)])
    c.sacks([(33, 23), (34, 22), (20, 28)])
    c.small('rope', 'rope', V.rope_coil(), 36, 24, solid=True)
    c.lanterns([(28, 17), (40, 17), (36, 22), (12, 28), (43, 28)])
    # the great crane over the ship being unloaded, cargo stacked where it lands
    fr = [C.treadwheel_crane(f)[0] for f in range(2)]
    c.put('crane', 'crane', (fr[0], {'anchor': 95}), 40 * SQ, 34 * SQ - 96, solid=[(40, 33), (41, 33), (42, 33)], frames=fr[1:], fps=1)
    c.dhow(37, 36, band=(190, 64, 52), name='ship')
    c.dhow(46, 37, band=(70, 140, 90), hull=(130, 86, 54))
    for col, row in ((44, 29), (47, 30), (26, 29), (13, 30), (50, 29), (17, 30)):
        c.put('cargo', 'crate', C.cargo_stack(col), col * SQ, (row + 2) * SQ - 32, solid=[(col, row + 1), (col + 1, row + 1)])
    c.barrels([(29, 31, 0), (30, 31, 0), (29, 32, 2), (21, 31, 1), (52, 31, 4), (35, 30, 0)])
    c.sacks([(33, 31), (34, 31), (33, 32), (22, 32)])
    for col, row in ((24, 31), (25, 31), (24, 32)):
        c.small('amphora', 'jar', K.jar(2), col, row)
    c.posts([(11, 33), (19, 33), (32, 33), (48, 33), (53, 31)])
    crane(c, 52, 27)
    c.rowboat(43, 20)
    c.rowboat(49, 20)
    c.rowboat(16, 36)
    c.rowboat(26, 37)
    c.gulls([(27, 33), (45, 32), (53, 22), (31, 28)])
    c.cats([(28, 30, 'ginger'), (23, 17, 'grey')])
    c.flying([(38, 38), (56, 12), (22, 38), (57, 30)])
    # the north: the lane in from the islets, houses, palms framing the edges, a beach west
    house(c, 'a house', 28, 3)
    house(c, 'a house', 44, 4, big=True)
    house(c, 'a house', 8, 7, big=True)
    house(c, 'a house', 1, 11)
    house(c, 'a house', 18, 4)
    c.put('well', 'well', K.well(), 34 * SQ, 8 * SQ - 40, solid=[(34, 7), (35, 7)])
    c.laundry(13, 11)
    c.pots([(9, 12), (30, 8), (48, 9), (49, 18)])
    c.palms([(2, 2), (12, 2), (24, 3), (37, 2), (47, 2), (3, 16), (16, 8), (25, 9), (43, 12), (2, 22), (8, 20), (1, 36), (11, 26)])
    c.rocks([(44, 2), (21, 9), (1, 28), (3, 33)])
    c.bushes([(6, 4, 1), (22, 7, 2), (10, 17, 0), (40, 9, 1)])
    c.beached(1, 31, (176, 96, 70))
    c.nets(5, 29)
    c.put('cart', 'cart', K.cart(True), 3 * SQ, 18 * SQ, solid=[(x, y) for x in range(3, 6) for y in (18, 19)])
    c.camels([(6, 25)], pose='lie')
    for i, (col, row) in enumerate(((10, 14), (12, 15), (6, 13))):
        fr = [K.hen(f, i % 3)[0] for f in range(2)]
        c.put('hen', 'animal', (fr[0], {'anchor': 9}), col * SQ + 3, (row + 1) * SQ - 11, solid=[(col, row)], frames=fr[1:], fps=2)
    c.put('shade cloth', 'shade', K.shade_cloth(3), 1 * SQ, 7 * SQ - 30, solid=[(1, 6), (3, 6)])
    c.bench(1, 7)
    c.sea_rocks([(55, 6), (56, 16), (57, 26), (9, 37), (13, 38)], kinds=('big', 'pair', 'low'))
    c.edge('top', range(40, 44), 'islets', lambda n: (n, 44), 'up')
    c.edge('bottom', range(4, 8), 'departure-quay', lambda n: (n + 16, 1), 'down', when='coastalDeliveriesPassed')
    p.start(41, 1, 'down')
    c.person('hani', 'coasthani', 44, 3, 'left', 'Hani', note='the delivery mentor; gives the trial')
    c.person('alya', 'coastalya', 36, 31, 'down', 'Alya', note='with the packet')
    c.person('taha', 'coasttaha', 33, 18, 'right', 'Taha', note='in the warehouse lane')
    c.sound_sea([(56, 10), (38, 38), (18, 38), (45, 20)])
    c.dress(45, avoid=disc_path(lane_in, 3) | disc_path(west_way, 3))
    return c.finish()


# ------------------------------------------------------------------ 6. the Departure quay
def departure_quay():
    W, H = 62, 42
    c = Coast('departure-quay', 'The Departure quay', 'رَصِيفُ الْمُغَادَرَةِ', W, H, seed=451)
    p = c.p
    def shore(y):
        return 30 - min(4, max(0, 22 - y) // 4) + int(round(math.sin(y / 2.4)))
    c.sea([(x, y) for y in range(0, 23) for x in range(shore(y), W)])
    c.sea([(x, y) for y in range(23, H) for x in range(56 + int(round(math.sin(y / 2.7))), W)])
    road_in = [(21.5, 0), (21, 6), (19.5, 12), (19.5, 19), (21, 24)]
    land_road = [(20, 27), (19.5, 32), (19.5, 37), (19.5, 41)]
    c.patch(disc_path(road_in, [4, 3.5, 3, 3, 3.5]), 'path', 1, wobble=1.6, soften=3)
    c.patch(disc_path(land_road, [4, 4.5, 4.5, 4]), 'path', 2, wobble=1.4, soften=3)
    c.patch(rect_squares(23, 28, 55, 41), 'sand_light', 3, wobble=2.6)
    c.patch(rect_squares(0, 25, 16, 41), 'sand_dark', 4, wobble=2.4)
    c.pave(rect_squares(3, 33, 11, 36), seed=45)
    # the departure quay along the water, a stub for the small boats, the boarding walk beside the ship
    c.quay(rect_squares(20, 23, 55, 27) + rect_squares(26, 19, 28, 22), 'stone', 'the departure quay')
    c.quay(rect_squares(45, 15, 46, 22), 'planks', 'the boarding walk')
    c.paint_sea()
    fr = [C.big_ship(f)[0] for f in range(2)]
    c.put('ship', 'ship', (fr[0], {'anchor': 100}), 33 * SQ, 23 * SQ - 100, solid=[], frames=fr[1:], fps=1, shadow=False)
    p.look('the ship', [(37, 22), (38, 22)], word='marsa', text="Captain Safiya's ship, at anchor for the week.")
    c.decal('gangway', C.gangway(), 37 * SQ + 4, 24 * SQ + 1)
    p.look('gangway', [(38, 24)], word=None, text='The gangway, pulled up: nobody boards this week.', walkable=True)
    c.posts([(32, 23), (43, 23), (47, 23), (55, 25), (46, 15), (28, 19)])
    c.small('anchor', 'anchor', C.anchor(), 23, 24)
    lighthouse(c, 53, 24)
    c.crates([(24, 24), (25, 24), (24, 25)])
    c.barrels([(42, 25, 0), (43, 25, 1), (50, 24, 2), (51, 24, 0)])
    for col, row in ((29, 25), (30, 25)):
        c.small('bags', 'bag', R.travel_bag(), col, row)
    c.small('rope', 'rope', V.rope_coil(), 34, 24, solid=True)
    c.put('cargo', 'crate', C.cargo_stack(3), 47 * SQ, 26 * SQ - 32, solid=[(47, 25), (48, 25)])
    c.bunting(21, 22)
    c.lanterns([(20, 27), (40, 27), (49, 27)])
    c.rowboat(29, 17)
    c.rowboat(29, 21)
    c.rowboat(48, 19)
    c.dhow(36, 8, sail='set', band=(70, 140, 90))
    c.dhow(50, 11, band=(214, 170, 70))
    for b in ((43, 12), (57, 19), (33, 3)):
        fr = [C.buoy(f)[0] for f in range(2)]
        c.put('buoy', 'buoy', (fr[0], {'anchor': 11}), b[0] * SQ + 3, b[1] * SQ + 2, solid=[], frames=fr[1:], fps=2, shadow=False)
    c.flying([(40, 5), (50, 18), (58, 28), (32, 12), (59, 7)])
    c.sea_rocks([(57, 24), (58, 28), (57, 32), (58, 37), (30, 2), (59, 40)], kinds=('big', 'pair', 'low'))
    c.gulls([(27, 20), (54, 27), (45, 25)])
    # the land side: the departure office, the scholar's domed room on its little court
    house(c, 'the departure office', 9, 14, big=True, to='departure-office', at=(5, 6),
          look={'word': None, 'text': 'The departure office. Tickets, permits and stamps.'})
    c.building("the scholar's room", C.domed_hall(), 4, 26, 'coastal-scholar-room', (5, 6),
               look={'word': None, "text": "The scholar's room, a quiet domed hall by the sea."})
    p.objects[-1]['y'] -= 24
    p.objects[-1]['depth'] = 33 * SQ
    house(c, 'a house', 2, 7)
    house(c, 'a house', 14, 7)
    house(c, 'a house', 0, 15, big=True)
    house(c, 'a house', 13, 28)
    c.pots([(8, 19), (13, 19), (3, 33), (11, 33), (4, 20)])
    c.lanterns([(3, 36), (11, 36)])
    c.bench(5, 36)
    c.cats([(14, 20, 'grey')])
    c.put('well', 'well', K.well(), 24 * SQ, 14 * SQ - 40, solid=[(24, 13), (25, 13)])
    c.laundry(5, 22)
    c.beached(24, 7, (176, 96, 70))
    c.nets(23, 10)
    c.small('oars', 'oars', C.oars(), 25, 5)
    c.baskets([(23, 5)])
    # the land road to the palace: a gateway of standing stones, the marker stone, a caravan waiting
    for col in (17, 22):
        c.put('standing stone', 'stone', R.standing_stone(46, 0, seed=col), col * SQ - 2, 37 * SQ - 45, solid=[(col, 36)])
    c.put('lintel', 'stone', C.long_lintel(98), 17 * SQ - 3, 37 * SQ - 52, solid=[], depth=36 * SQ + 17, shadow=False)
    c.small('marker stone', 'stone', R.milestone(), 23, 38)
    p.look('the palace road marker', [(23, 38)], word=None, text='A marker stone where the land road to the palace begins.')
    c.camels([(25, 35), (28, 38)], pose='sleep')
    c.camels([(26, 32)], pose='sit')
    c.put('hitching rail', 'fence', M.hitching_rail(3), 23 * SQ, 31 * SQ - 14, solid=[(23, 30), (24, 30), (25, 30)])
    c.put('horse', 'animal', V.horse(0), 23 * SQ, 32 * SQ - 26, solid=[(23, 31), (24, 31)], frames=[V.horse(1)[0]], fps=1)
    c.put('trough', 'trough', K.trough(), 29 * SQ, 34 * SQ, solid=[(29, 34), (30, 34)])
    c.put('shade cloth', 'shade', K.shade_cloth(4), 13 * SQ, 35 * SQ - 30, solid=[(13, 34), (16, 34)])
    c.bench(14, 34)
    for col, row in ((16, 37), (16, 38), (15, 38)):
        c.small('bags', 'bag', R.travel_bag(), col, row)
    c.small('water jar', 'jar', K.jar(0), 23, 33)
    c.small('water jar', 'jar', K.jar(2), 24, 33)
    c.sacks([(27, 30), (28, 30)])
    # framing: palms along the land road and the coast road, dunes, rocks, the sea to the east
    c.palms([(2, 2), (10, 3), (19, 2), (17, 4), (1, 12), (22, 16), (23, 20), (2, 24), (14, 40), (25, 41), (32, 36),
             (38, 32), (45, 34), (52, 31), (40, 39), (50, 40), (3, 40), (35, 31)])
    c.rocks([(17, 7), (8, 39), (34, 39), (46, 37), (54, 37), (1, 30)])
    c.bushes([(31, 31, 1), (37, 35, 0), (48, 37, 2), (10, 24, 1), (43, 30, 0)])
    c.edge('top', range(20, 24), 'delivery-quay', lambda n: (n - 16, 38), 'up')
    c.edge('bottom', range(18, 22), 'palace-gate', lambda n: (n, 1), 'down', when='coastalMasterPassed')
    p.start(21, 1, 'down')
    c.person('safiya', 'coastsafiya', 35, 25, 'up', 'Safiya', note='the captain; gives the trial')
    c.person('zaki', 'coastzaki', 31, 26, 'left', 'Zaki', note='a passenger with nowhere to go')
    c.person('bassam', 'coastbassam', 45, 18, 'down', 'Bassam', note='on the boarding walk')
    c.sound_sea([(40, 12), (56, 20), (58, 34)])
    c.dress(45, avoid=disc_path(road_in, 3) | disc_path(land_road, 4))
    return c.finish()


# ------------------------------------------------------------------ rooms
def rooms():
    shelf = IK.goods_shelf()
    jars = IK.storage_jars()
    return [
        shop_room('quay-store', 'The storehouse', 'الْمَخْزَنُ', 'harbour-quay', (23, 21), shell='kitchen', w=11,
                  wall=[('sacks', IK.sacks_pile(), 6, 57, [(0, 3), (1, 3)]), ('shelf', shelf, 64, 44, None), ('jars', jars, 136, 57, [(8, 3), (9, 3)])],
                  tables=[('manifest table', 56, 96, [M.bill()[0]])],
                  looks=[('manifest table', [(3, 5), (4, 5), (5, 5)], 'sijill', 'The register, open at last night\'s ship.', False)],
                  people=[('basma', 'coastbasma', 7, 5, 'left', 'Basma', None)]),
        shop_room('record-room', 'The record room', 'غُرْفَةُ السِّجِلَّاتِ', 'harbour-quay', (11, 14), w=9, door=4,
                  wall=[('records', shelf, 3, 44, None), ('records', shelf, 98, 44, None)],
                  tables=[('record table', 40, 96, [M.bill()[0]])],
                  looks=[('record table', [(2, 5), (3, 5), (4, 5)], 'tasheeh', 'A register with a correction written neatly beside the old line.', False)],
                  people=[('fadil', 'coastfadil', 6, 5, 'left', 'Fadil', None)]),
        shop_room('timber-shop', 'The timber shop', 'مَتْجَرُ الْخَشَبِ', 'boatyard', (3, 11), shell='kitchen',
                  wall=[('timber', M.timber(), 8, 57, [(0, 3), (1, 3)]), ('tool rack', M.tool_rack(), 120, 57, [(7, 3), (8, 3)])],
                  tables=[('workbench', 56, 96, [])],
                  looks=[('tool rack', [(7, 3), (8, 3)], 'mishbak', 'Clamps and planes on the rack.', False)],
                  people=[('bilal', 'coastbilal', 7, 5, 'left', 'Bilal', None)]),
        shop_room('sail-loft', 'The sail loft', 'مَشْغَلُ الْأَشْرِعَةِ', 'boatyard', (5, 32), w=11,
                  wall=[('cloth', shelf, 3, 44, None), ('thread', jars, 136, 57, [(8, 3), (9, 3)])],
                  tables=[('cutting table', 56, 96, [])],
                  looks=[('cutting table', [(3, 5), (4, 5), (5, 5)], 'qumash', 'The sail spread out, a measuring cord across the tear.', False)],
                  people=[('dana', 'coastdana', 7, 5, 'left', 'Dana', None)]),
        shop_room('travel-office', 'The travel office', 'مَكْتَبُ السَّفَرِ', 'travel-lane', (19, 15), w=11,
                  wall=[('records', shelf, 3, 44, None), ('water', IK.water_station(), 136, 57, [(8, 3), (9, 3)])],
                  tables=[('ticket counter', 56, 96, [M.bill()[0]])],
                  looks=[('ticket counter', [(3, 5), (4, 5), (5, 5)], 'taqwim', 'The calendar, with every sailing marked.', False)],
                  people=[('nawal', 'coastnawal', 7, 5, 'left', 'Nawal', None)]),
        shop_room('logbook-room', 'The logbook room', 'غُرْفَةُ الدَّفْتَرِ', 'travel-lane', (25, 15), w=9, door=4,
                  wall=[('logbooks', shelf, 3, 44, None), ('logbooks', shelf, 98, 44, None)],
                  tables=[('logbook table', 40, 96, [M.bill()[0]])],
                  looks=[('logbook table', [(2, 5), (3, 5), (4, 5)], 'tasjil', 'The dated logbook, open at this week.', False)],
                  people=[('luay', 'coastluay', 6, 5, 'left', 'Luay', None)]),
        shop_room('hind-home', "Hind's house", 'بَيْتُ هِنْد', 'travel-lane', (5, 15), shell='kitchen', w=9, door=4,
                  wall=[('hearth', IK.hearth(0), 16, 57, [(1, 3), (2, 3), (3, 3)]), ('shelf', IK.wall_shelf(), 100, 26, None)],
                  tables=[('table', 56, 96, [IK.dallah()])],
                  people=[('hind', 'coasthind', 6, 5, 'left', 'Hind', None)]),
        shop_room('fisher-house', "The fisher's house", 'بَيْتُ الصَّيَّادَةِ', 'islets', (11, 23), shell='kitchen', w=9, door=4,
                  wall=[('hearth', IK.hearth(0), 16, 57, [(1, 3), (2, 3), (3, 3)]), ('jars', jars, 100, 57, [(6, 3), (7, 3)])],
                  tables=[('table', 56, 96, [])],
                  people=[('layla', 'coastlayla', 6, 5, 'left', 'Layla', ['The tide comes in twice a day. I have never once seen it forget.'])]),
        shop_room('cargo-store', 'The cargo store', 'مَخْزَنُ الْبَضَائِعِ', 'delivery-quay', (16, 18), shell='kitchen', w=11,
                  wall=[('sacks', IK.sacks_pile(), 6, 57, [(0, 3), (1, 3)]), ('jars', jars, 136, 57, [(8, 3), (9, 3)])],
                  tables=[('packing table', 56, 96, [])],
                  people=[('mazen', 'coastmazen', 7, 5, 'left', 'Mazen', ['Wrap it twice, tie it once, write it down three times.'])]),
        shop_room('repair-shed', 'The repair shed', 'سَقِيفَةُ الْإِصْلَاحِ', 'delivery-quay', (39, 27), shell='kitchen', w=9, door=4,
                  wall=[('tool rack', M.tool_rack(), 8, 57, [(0, 3), (1, 3)]), ('shelf', IK.wall_shelf(), 100, 26, None)],
                  tables=[('repair bench', 40, 96, [])],
                  looks=[('repair bench', [(2, 5), (3, 5), (4, 5)], None, 'A damp packet on the repair bench.', False)],
                  people=[('suhaila', 'coastsuhaila', 6, 5, 'left', 'Suhaila', None)]),
        shop_room('dispatch-office', 'The dispatch office', 'مَكْتَبُ الْإِرْسَالِ', 'delivery-quay', (15, 28), w=11,
                  wall=[('records', shelf, 3, 44, None), ('records', shelf, 136, 44, None)],
                  tables=[('dispatch desk', 56, 96, [M.bill()[0]])],
                  people=[('nisrin', 'coastnisrin', 7, 5, 'left', 'Nisrin', None)]),
        shop_room('hani-home', "Hani's house", 'بَيْتُ هَانِي', 'delivery-quay', (45, 18), shell='kitchen', w=9, door=4,
                  wall=[('hearth', IK.hearth(0), 16, 57, [(1, 3), (2, 3), (3, 3)]), ('shelf', IK.wall_shelf(), 100, 26, None)],
                  tables=[('table', 56, 96, [IK.dallah()])],
                  people=[('lubaba', 'coastlubaba', 6, 5, 'left', 'Lubaba', ['My son Hani has carried packets on this quay since he was twelve. Not one has ever been lost.'])]),
        shop_room('departure-office', 'The departure office', 'مَكْتَبُ الْمُغَادَرَةِ', 'departure-quay', (10, 19), w=11,
                  wall=[('records', shelf, 3, 44, None), ('water', IK.water_station(), 136, 57, [(8, 3), (9, 3)])],
                  tables=[('permit desk', 56, 96, [M.bill()[0]])],
                  looks=[('permit desk', [(3, 5), (4, 5), (5, 5)], 'rukhsa', 'Permits, stamped and waiting.', False)],
                  people=[('amira', 'coastamira', 7, 5, 'left', 'Amira', None)]),
        shop_room('coastal-scholar-room', "The scholar's room", 'غُرْفَةُ الْعَالِمَةِ', 'departure-quay', (7, 33),
                  wall=[('books', shelf, 3, 44, None), ('books', shelf, 35, 44, None), ('books', shelf, 112, 44, None)],
                  tables=[('folio table', 56, 96, [])],
                  looks=[('folio table', [(3, 5), (4, 5), (5, 5)], None, 'Six manuscript pages beside a seventh, still blank.', False)],
                  people=[('maryam', 'coastmaryam', 7, 5, 'left', 'Maryam', None)]),
    ]


DISTRICTS = (harbour_quay, boatyard, travel_lane, islets, delivery_quay, departure_quay)
MOMENTS = {
    'harbour-quay': [('basin', 'the quay round the basin', (38, 30), ('amal', 37, 39, 'up')),
                     ('beach', 'the fishing beach', (12, 36), ('amal', 10, 34, 'down'))],
    'boatyard': [('slipway', 'the hull on its slipway', (29, 19), ('amal', 33, 21, 'left'))],
    'travel-lane': [('junction', 'the junction by the travel office', (18, 16), ('amal', 14, 19, 'up'))],
    'islets': [('strait', 'the stepping stones over the strait', (30, 25), ('amal', 26, 24, 'right'))],
    'delivery-quay': [('crane', 'the crane over the ship', (40, 29), ('amal', 38, 31, 'down')),
                      ('lane', 'the warehouse lane and the little bridge', (36, 19), ('amal', 34, 19, 'right'))],
    'departure-quay': [('ship', "Captain Safiya's ship", (39, 22), ('amal', 39, 25, 'up')),
                       ('road', 'where the palace road begins', (20, 34), ('amal', 20, 35, 'down'))],
}


def check_links(places):
    """Every door in the Coast lands on an open square of its target (read from the target as built),
    and every room's way out lands on the square in front of the building's door."""
    import json
    from placekit import PUBLIC
    built = {pl.id: pl for pl in places}
    def load(pid):
        if pid in built:
            pl = built[pid]
            return {'width': pl.w, 'height': pl.h, 'solid': set(pl.solid), 'doors': pl.doors,
                    'when_solid': {q for o in pl.objects if o['when'] for q in o['solid']}, 'people': {(pe['x'], pe['y']) for pe in pl.people}}
        f = PUBLIC / pid / 'place.json'
        if not f.exists():
            return None
        d = json.loads(f.read_text())
        return {'width': d['width'], 'height': d['height'], 'solid': {tuple(q) for q in d['solid']}, 'doors': d['doors'],
                'when_solid': {tuple(q) for o in d['objects'] if o.get('when') for q in o.get('solid', [])}, 'people': {(pe['x'], pe['y']) for pe in d['people']}}
    problems = []
    for pl in places:
        for d in pl.doors:
            t = load(d['to'])
            if t is None:
                continue
            at = (d['at']['x'], d['at']['y'])
            doors = {(e['x'], e['y']) for e in t['doors']}
            if not (0 <= at[0] < t['width'] and 0 <= at[1] < t['height']) or at in t['solid'] | t['when_solid'] | doors | t['people']:
                problems.append(f"{pl.id} -> {d['to']} lands on {at}, which is not open")
    for r in [pl for pl in places if pl.id in ROOM_IDS]:
        out = r.doors[0]
        t = built.get(out['to'])
        if t:
            front = (out['at']['x'], out['at']['y'] - 1)
            if not any((e['x'], e['y']) == front and e['to'] == r.id for e in t.doors):
                problems.append(f"{r.id}: its way out lands at {(out['at']['x'], out['at']['y'])}, not in front of its door in {out['to']}")
    if problems:
        raise SystemExit('links: ' + '; '.join(problems))


ROOM_IDS = ['quay-store', 'record-room', 'timber-shop', 'sail-loft', 'travel-office', 'logbook-room', 'hind-home', 'fisher-house',
            'cargo-store', 'repair-shed', 'dispatch-office', 'hani-home', 'departure-office', 'coastal-scholar-room']


if __name__ == '__main__':
    want = set(sys.argv[1:])
    places = [b() for b in DISTRICTS] + rooms()
    check_links(places)
    for pl in places:
        name = pl.id.replace('-', '_')
        if want and pl.id not in want and name not in want and not ('rooms' in want and pl.id in ROOM_IDS):
            continue
        pl.export('amal', moments=MOMENTS.get(pl.id, ()))
        print('built', pl.id, f'{pl.w}x{pl.h}')
