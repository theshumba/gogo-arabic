"""The Royal Palace, the eighth world: six district maps and their rooms (from Codex's Palace).

In story order along the palace road from the coast, each district is a walled court entered through a
gate in its north wall and left through a gate in its south wall:
- the Petition court (Shakir): the great gatehouse in the outer wall, the forecourt behind it with the
  petition register on the west, the library and garden offices on the east and a fountain plaza;
- the Chancery court (Maha): a cloister, arcades with the three offices along its north side, colonnades
  down both sides, scribes' desks round a fountain and the despatch yard with the runner's horse;
- the Reading gallery (Husayn): a long reflecting pool between myrtle hedges in front of the reading
  arcade, reading stands under shades on its terrace;
- the Palace gardens (Naima): a four-part garden, the east channel running and the west one shut,
  meeting at a quiet central fountain, the pavilion, the young beds and cypress avenues;
- the Consultation court (Nizar): the domed council hall at the head of a round court of benches;
- the Royal court (Rafid): the domed audience hall at the end of a long pool, the palace scholar's hall
  where Rashida waits and the manuscript hall where Sakina puts the eight pages together.
Run: python3 scripts/revamp/places/palace_world.py
"""
import sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE))
from common import Outdoor, shop_room, rect_squares, SQ   # noqa: E402
import exterior_kit as K                                   # noqa: E402
import scholars_kit as Q                                   # noqa: E402
import market_kit as M                                     # noqa: E402
import road_kit as R                                       # noqa: E402
import caravan_kit as V                                    # noqa: E402
import farm_kit as F                                       # noqa: E402
import grove_kit as G                                      # noqa: E402
import interior_kit as IK                                  # noqa: E402
import palace_kit as P                                     # noqa: E402

IVORY = (240, 236, 226)
# Each district's size in squares. Every district is bigger than any screen (Look Bible, skill).
GEOM = {'palace-gate': (64, 48), 'chancery-court': (62, 44), 'gallery-court': (64, 44),
        'palace-gardens': (64, 48), 'consultation-court': (62, 44), 'audience-court': (64, 52)}
# The square in front of each room's door, filled while the districts are built: the way back out.
ROOM_AT = {}
FLOWERS = [(226, 82, 92), (250, 214, 96), (248, 240, 230), (196, 120, 210)]


def axis(pid):
    """The four squares of a district's processional way, centred on the map."""
    w = GEOM[pid][0]
    return [w // 2 - 2 + i for i in range(4)]


def whiten(piece):
    """The palace is white: warm sandstone goes to ivory plaster, keeping its shading; ink, blue tiles
    and gold stay as they are."""
    img, m = piece
    out = img.copy()
    px = out.load()
    for y in range(out.height):
        for x in range(out.width):
            r, g, b, a = px[x, y]
            if not a or r + g + b < 150 or b > r or (r > 190 and g > 140 and b < 80):
                continue
            light = (r * 3 + g * 6 + b) / 10 / 200
            px[x, y] = (min(255, int(IVORY[0] * light)), min(255, int(IVORY[1] * light)), min(255, int(IVORY[2] * light)), a)
    return out, m


class Court:
    """One district: an Outdoor place plus the palace's own ways of placing walls, gates and things."""

    def __init__(self, pid, label, label_ar, seed):
        self.pid = pid
        self.W, self.H = GEOM[pid]
        self.o = Outdoor(pid, label, label_ar, self.W, self.H, seed=seed)
        self.p, self.g = self.o.p, self.o.g
        self.seed = seed

    def mx(self, c, w=1):
        """The column mirrored across the processional way, for something w squares wide."""
        return self.W - c - w

    # ---------------------------------------------------------------- ground
    def marble(self, squares, seed=0, checker=False):
        P.marble(self.g, squares, seed=self.seed + seed, checker=checker)

    def tiles(self, squares, scheme=0):
        P.tiles(self.g, squares, seed=self.seed, scheme=scheme)

    def parterre(self, x0, y0, x1, y1, flowers=None, solid=True):
        sq = rect_squares(x0, y0, x1, y1)
        P.parterre(self.g, sq, seed=self.seed + x0 * 7 + y0, flowers=flowers)
        if solid:
            self.p.block(*sq)
        return sq

    def medallion(self, cx, cy, r):
        P.medallion(self.g, int(cx), int(cy), int(r))

    def border(self, x0, y0, x1, y1, scheme=0, skip=()):
        """A band of tiles round the edge of a rectangle of squares (squares in skip are left out)."""
        sq = [(x, y) for x, y in rect_squares(x0, y0, x1, y1) if x in (x0, x1) or y in (y0, y1)]
        self.tiles([s for s in sq if s not in set(skip)], scheme)

    # ---------------------------------------------------------------- things
    def piece(self, name, kind, piece, c, r0, look=None, to=None, solid=None, shadow=True, extra_solid=(), **skw):
        """A piece a whole number of squares tall with its top left on square (c, r0). Solid squares and
        doors come from the piece; doors lead into the room `to`, and the square in front of the first
        door is remembered as the way back out of that room."""
        img, m = piece
        sq = [(c + a, r0 + b) for a, b in (m['solid'] if solid is None else solid)] + list(extra_solid)
        self.o.stand(name, kind, piece, c * SQ, r0 * SQ, solid=sq, look=look, shadow=shadow, **skw)
        doors = [(c + a, r0 + b) for a, b in m.get('doors', [m['door']] if 'door' in m else [])]
        if to:
            for dx, dy in doors:
                self.p.door((dx, dy), to, (5, 6), 'up')
            ROOM_AT[to] = (doors[0][0], doors[0][1] + 1)
        return doors

    def prop(self, name, kind, piece, c, r, w=1, solid=True, look=None, frames=None, fps=4, dy=0, dx=None, depth=None,
             shadow=True, **skw):
        """A standing prop on square (c, r): its picture stands on the bottom of that row, centred over w
        squares (or dx pixels in). solid=True blocks the w squares, a list blocks those, [] nothing."""
        img, m = piece
        x = c * SQ + (w * SQ - img.width) // 2 if dx is None else c * SQ + dx
        y = (r + 1) * SQ - img.height + dy
        sq = [(c + i, r) for i in range(w)] if solid is True else list(solid or [])
        return self.o.stand(name, kind, piece, x, y, solid=sq, look=look, frames=frames, fps=fps, depth=depth,
                            shadow=shadow, **skw)

    def wall(self, a, b, row, seed=0):
        """A white crenellated wall along `row` from column a to b."""
        if b < a:
            return
        pc = P.palace_wall(b - a + 1, seed + a)
        self.o.stand('palace wall', 'wall', pc, a * SQ, (row + 1) * SQ - 41, solid=[(a + i, row) for i in range(b - a + 1)],
                     reach=0.28, drop=0.12, alpha=64)

    def tower(self, c, row):
        """A corner tower on squares (c, c + 1) x (row - 1, row)."""
        pc = P.wall_tower(c + row)
        self.o.stand('tower', 'wall', pc, c * SQ, (row + 1) * SQ - 74,
                     solid=[(c, row - 1), (c + 1, row - 1), (c, row), (c + 1, row)], reach=0.28, drop=0.12, alpha=64)

    def side(self, c, r0, r1):
        """A wall running north to south along column c."""
        n = r1 - r0 + 1
        self.o.stand('palace wall', 'wall', P.wall_side(n, c), c * SQ, r0 * SQ - 25, solid=[(c, r) for r in range(r0, r1 + 1)], shadow=False)
        if c == 0:
            P.shade_patch(self.g, SQ, r0 * SQ, SQ + 4, (r1 + 1) * SQ, alpha=50)

    def gate(self, cols, row, look=None):
        """An inner gate in the wall on `row`, its open passage over the squares `cols`."""
        c0 = cols[0] - 1
        self.o.stand('the gate', 'gate', P.arch_gate(len(cols), seed=row + c0), c0 * SQ, (row + 1) * SQ - 80,
                     solid=[(c0, row), (cols[-1] + 1, row)], look=look, reach=0.28, drop=0.12, alpha=64)
        P.shade_patch(self.g, cols[0] * SQ, row * SQ - 6, (cols[-1] + 1) * SQ, (row + 1) * SQ, alpha=58)

    def doors(self, cols, row, to, at_cols, at_row, facing, when=None):
        for c, ac in zip(cols, at_cols):
            self.p.door((c, row), to, (ac, at_row), facing, kind='path', when=when)

    def frame(self, entry, exit_):
        """The walls round a court: the north wall on row 4 with the entry gate over `entry`, the south
        wall on the last row with the exit gate over `exit_`, side walls, corner towers, tree tops showing
        over the north wall and a line of cypresses inside the south wall."""
        W, H = self.W, self.H
        self.o.patch(rect_squares(0, 0, W - 1, 3), 'grass', 11, wobble=1.5, soften=3)
        P.marble(self.g, rect_squares(entry[0], 0, entry[-1], 3), seed=self.seed, checker=True)
        for c in (0, W - 2):
            self.tower(c, 4)
            self.tower(c, H - 1)
        self.wall(2, entry[0] - 2, 4); self.wall(entry[-1] + 2, W - 3, 4)
        self.gate(entry, 4)
        self.wall(2, exit_[0] - 2, H - 1); self.wall(exit_[-1] + 2, W - 3, H - 1)
        self.gate(exit_, H - 1)
        self.side(0, 5, H - 3); self.side(W - 1, 5, H - 3)
        self.p.block_rect(0, 0, W - 1, 3)
        for c in range(1, W - 1):
            if c not in exit_:
                self.p.block((c, H - 2), (c, H - 3))
        near_gate = set(range(entry[0] - 2, entry[-1] + 3))
        for c in range(3, W - 3, 3):
            if c in near_gate:
                continue
            if c % 9 == 3:
                pc = K.palm_date() if c % 2 else K.palm_young()
                self.o.stand('palm', 'tree', pc, (c - 1) * SQ, 4 * SQ - pc[0].height, solid=[], shadow=False)
            else:
                self.prop('cypress', 'tree', P.cypress(c), c, 3, solid=[], shadow=False)
        near_exit = set(range(exit_[0] - 3, exit_[-1] + 4))
        for c in range(3, W - 3, 3):
            if c not in near_exit:
                self.prop('cypress', 'tree', P.cypress(c + 50), c, H - 3, solid=True)

    # ---------------------------------------------------------------- life
    def cypress(self, spots, look=None):
        for i, (c, r) in enumerate(spots):
            self.prop('cypress', 'tree', P.cypress(c * 3 + r), c, r, look=look if i == 0 else None)

    def lamps(self, spots, look=None):
        for i, (c, r) in enumerate(spots):
            self.prop('lamp', 'light', P.lamp_post(), c, r, look=look if i == 0 else None)

    def banners(self, spots, look=None):
        for i, (c, r) in enumerate(spots):
            colour = P.GREEN if i % 2 == 0 else P.BLUE
            fr = [P.tall_banner(f, colour)[0] for f in range(4)]
            self.prop('banner', 'banner', (fr[0], P.tall_banner(0, colour)[1]), c, r, frames=fr[1:], fps=2 + i % 2,
                      look=look if i == 0 else None)

    def urns(self, spots, plant='shrub'):
        for i, (c, r) in enumerate(spots):
            self.prop('urn', 'plant', P.urn(i, plant if i % 2 == 0 else 'flowers'), c, r)

    def benches(self, spots):
        for c, r in spots:
            self.prop('bench', 'seat', P.marble_bench(), c, r, w=2)

    def trees(self, spots, kind='orange', look=None):
        for i, (c, r) in enumerate(spots):
            self.o.stand('%s tree' % kind, 'tree', F.fruit_tree(kind, seed=c + r), c * SQ, (r + 1) * SQ - 44,
                         solid=[(c, r), (c + 1, r)], look=look if i == 0 else None)

    def doves(self, spots, depth=None):
        """Doves pecking, at pixel spots; each keeps its own pace."""
        for i, (x, y) in enumerate(spots):
            a, b = P.dove(0, i % 2)[0], P.dove(1, i % 2)[0]
            fr = [a, a, b] if i % 3 else [a, b, b, a]
            self.p.obj('dove', 'animal', fr[0], x, y, solid=None, frames=fr[1:], fps=2 + i % 3, depth=depth)

    def cat(self, c, r, text):
        a, b = P.cat(0), P.cat(1)
        self.prop('cat', 'animal', a, c, r, frames=[a[0], b[0]], fps=1, look={'word': None, 'text': text})

    def desk(self, c, r, cushion=False, look=None, colour=P.CLOTH_RED):
        self.prop('scribe desk', 'desk', P.scribe_desk(c + r), c, r, w=2, look=look)
        if cushion:
            self.prop('cushion', 'seat', P.cushion(colour), c, r - 1, w=2, solid=[(c, r - 1), (c + 1, r - 1)], shadow=False, dy=-3)

    def finish(self):
        return self.o.finish()


# ------------------------------------------------------------------ 1. the Petition court
def petition_court():
    c = Court('palace-gate', 'The Petition court', 'سَاحَةُ الْعَرَائِضِ', seed=501)
    o, p, W, H = c.o, c.p, c.W, c.H
    AX = axis('palace-gate')                                     # 30..33
    # ---- outside the walls: sand, the coast road coming in at the top left, a stone esplanade
    o.patch(o.ellipse(9, 4, 12, 5), 'sand_light', 2)
    o.patch(o.ellipse(54, 4, 12, 5), 'sand_light', 3)
    o.patch(o.ellipse(32, 8, 26, 2.5), 'sand_dark', 4)
    o.patch(rect_squares(18, 0, 21, 1) + rect_squares(19, 2, 23, 2) + rect_squares(20, 3, 25, 3) + rect_squares(22, 4, 26, 4), 'path', 5, wobble=1.8, soften=4)
    c.marble(rect_squares(25, 1, 38, 4), 7, checker=True)
    c.border(25, 1, 38, 4, scheme=1, skip=[(x, y) for x in AX for y in (1, 4)])
    K.footprints(c.g, 19 * SQ + 6, 4 * SQ, steps=7, direction='up', seed=3)
    for sx, sy, w in ((3, 9, 30), (44, 9, 34), (56, 3, 22)):
        K.sand_drift(c.g, sx * SQ, sy * SQ + 6, w, seed=sx)
    K.pebbles(c.g, rect_squares(1, 0, 16, 8) + rect_squares(42, 0, 62, 8), seed=8, n=26)
    # ---- inside: marble, the processional way in a quiet checker, a tiled line along the terrace
    c.marble([(x, y) for x in range(1, W - 1) for y in range(12, H - 1)], 1)
    o.patch([(x, y) for x in range(1, W - 1) for y in range(35, 45) if not AX[0] - 1 <= x <= AX[-1] + 1], 'sand_light', 6, wobble=1.2, soften=3)
    c.marble(rect_squares(AX[0], 5, AX[-1], H - 1), 2, checker=True)
    c.tiles([(x, 20) for x in range(2, W - 2) if x not in AX])
    c.tiles([(x, y) for x in (AX[0] - 1, AX[-1] + 1) for y in range(34, 45)])
    c.border(23, 22, 40, 33, scheme=1, skip=[(x, y) for x in AX for y in (22, 33)])
    c.medallion(32 * SQ, 27 * SQ + 10, 56)
    c.parterre(3, 22, 11, 32, FLOWERS); c.parterre(c.mx(11), 22, c.mx(3), 32, FLOWERS)
    for x0 in (4, 15):
        c.parterre(x0, 36, x0 + 7, 42, FLOWERS)
        c.parterre(c.mx(x0 + 7), 36, c.mx(x0), 42, FLOWERS)
    P.shade_patch(c.g, AX[0] * SQ, 5 * SQ + 28, (AX[-1] + 1) * SQ, 12 * SQ, alpha=70)

    # ---- the outer wall and the great gatehouse
    c.piece('the palace gate', 'gate', P.gatehouse(), 27, 5,
            look={'word': 'palaceArrivalJustice', 'text': 'The outer gate. A single word is carved over the arch: justice.'},
            reach=0.3, drop=0.12, alpha=80)
    for t in (0, 13, 49, W - 2):
        c.tower(t, 11)
    c.wall(2, 12, 11); c.wall(15, 26, 11); c.wall(37, 48, 11); c.wall(51, 61, 11)
    for x in range(W):
        if not 27 <= x <= 36:
            p.block((x, 9), (x, 10))
    c.banners([(28, 4), (35, 4)], look={'word': 'alam', 'text': 'The palace banners, green and blue, lifting in the sea wind.'})
    # ---- outside: palms along the road, the milestone, travellers' camels resting, a shade for petitioners
    o.palms([(2, 2), (6, 1), (10, 3), (14, 1), (3, 7), (8, 6), (13, 7), (16, 5),
             (44, 2), (48, 1), (52, 3), (57, 1), (61, 3), (45, 7), (55, 7), (60, 6)])
    c.prop('milestone', 'stone', R.milestone(), 22, 6, look={'word': 'tariq', 'text': 'A milestone where the coast road ends. From here the way is paved.'})
    for i, (cx, cy) in enumerate(((47, 4), (51, 5))):
        o.stand('camel', 'animal', R.camel_lying(i), cx * SQ - 2, (cy + 1) * SQ - 24, solid=[(cx, cy), (cx + 1, cy)],
                frames=[R.camel_lying(1 - i)[0]], fps=1,
                look={'word': 'jamal', 'text': 'Camels that carried petitioners up the coast road, resting before the gate.'} if i == 0 else None)
    c.prop('trough', 'trough', K.trough(), 54, 6, w=2)
    c.prop('bags', 'bag', R.travel_bag(), 50, 3)
    c.prop('bags', 'bag', R.travel_bag(), 46, 6)
    o.stand('shade', 'shade', K.shade_cloth(4), 8 * SQ, 5 * SQ - 32, solid=[(8, 4), (11, 4)])
    c.benches([(9, 4)])
    c.prop('water jar', 'jar', K.jar(1), 12, 4)
    o.bushes([(1, 5, 0), (17, 7, 1), (42, 5, 2), (62, 1, 1)])

    # ---- along the outer wall inside: the petition register west, the two offices east
    c.piece('the petition register', 'building', P.hall(12, door_col=5, rows=6, seed=3, dome=True, door_w=2, upper=True), 10, 12,
            to='petition-register', look={'word': None, 'text': 'The petition register, where every request is written in first.'})
    c.piece('the library office', 'building', P.hall(6, door_col=2, rows=5, seed=7, canopy=P.BLUE), 41, 13,
            to='library-office', look={'word': 'maktaba', 'text': 'The library office. Requests for books come here.'})
    c.piece('the garden office', 'building', P.hall(6, door_col=3, rows=5, seed=9, windows='screen', canopy=P.GREEN), 48, 13,
            to='garden-office', look={'word': 'hadiqa', 'text': 'The garden office, with a lemon tree by its door.'})
    c.trees([(54, 16)], 'orange')
    c.trees([(2, 15), (6, 16)], 'orange')
    c.trees([(58, 15)], 'pomegranate')
    c.cypress([(23, 14), (25, 14), (38, 14), (40, 15)])
    c.urns([(14, 18), (17, 18), (42, 18), (44, 18), (50, 18), (52, 18)])
    c.lamps([(28, 19), (35, 19), (28, 37), (35, 37), (28, 42), (35, 42)],
            look={'word': 'misbah', 'text': 'A brass lamp on a marble post. At dusk a guard lights them all down the way.'})
    c.cat(8, 18, 'A palace cat asleep on the warm marble, one ear turning at every footstep.')

    # ---- the fountain plaza
    fr = [P.octa_fountain(4, f)[0] for f in range(4)]
    c.piece('fountain', 'fountain', (fr[0], P.octa_fountain(4)[1]), 30, 26, frames=fr[1:], fps=4,
            look={'word': None, 'text': 'A fountain in the forecourt, cool in the heat.'})
    p.sound('water', (31, 27), radius=9, volume=0.7)
    c.banners([(24, 23), (39, 23)])
    c.urns([(24, 32), (39, 32)], plant='flowers')
    c.benches([(25, 30), (37, 30)])
    c.doves([(28 * SQ + 4, 25 * SQ + 6), (35 * SQ + 2, 28 * SQ + 4), (29 * SQ + 2, 30 * SQ + 2), (33 * SQ + 6, 24 * SQ + 9), (27 * SQ + 9, 28 * SQ + 6)])
    c.doves([(30 * SQ + 10, 26 * SQ + 9), (32 * SQ + 18, 26 * SQ + 8)], depth=29 * SQ + 4)
    c.trees([(5, 25), (5, 29)], 'orange')
    c.trees([(c.mx(5, 2), 25), (c.mx(5, 2), 29)], 'orange')
    c.cypress([(2, 22), (2, 32), (12, 22), (12, 32), (c.mx(2), 22), (c.mx(2), 32), (c.mx(12), 22), (c.mx(12), 32)])

    # ---- west: petitioners waiting in the shade, water for them, a clerk copying for those who cannot write
    c.prop('petition board', 'board', P.notice_board(5), 14, 22, w=3,
           look={'word': 'palaceArrivalPetition', 'text': 'A board of petitions waiting to be heard.'})
    for sx in (13, 18):
        o.stand('shade', 'shade', K.shade_cloth(4), sx * SQ, 27 * SQ - 32, solid=[(sx, 26), (sx + 3, 26)])
        c.benches([(sx + 1, 26)])
    c.prop('scroll basket', 'basket', P.scroll_basket(1), 17, 26, look={'word': None, 'text': 'A basket of petitions, rolled and tied, waiting their turn.'})
    c.prop('scroll basket', 'basket', P.scroll_basket(2), 22, 25)
    c.prop('water table', 'table', P.water_table(), 19, 30, w=2,
           look={'word': 'maa', 'text': 'A jug of water and three cups. Nobody waits at the palace thirsty.'})
    c.desk(14, 31, look={'word': 'qalam', 'text': 'A reed pen beside a half-copied petition. Anyone who cannot write may ask a clerk.'})
    c.prop('scroll basket', 'basket', P.scroll_basket(3), 16, 31)
    # ---- east: Shakir's table, where every petition is weighed
    p.obj('carpet', 'rug', P.carpet(9, 3, field=(40, 76, 120))[0], 41 * SQ, 27 * SQ, solid=None, flat=True)
    for sx in (43, 45, 48):
        c.prop('scroll rack', 'shelf', P.scroll_rack(sx), sx, 25, w=2, solid=[(sx, 25), (sx + 1, 25)])
    c.desk(43, 28, cushion=False, look={'word': 'hibr', 'text': "Shakir's inkpot, still wet from the morning's petitions."})
    c.desk(45, 28, cushion=False)
    c.prop('scroll basket', 'basket', P.scroll_basket(4), 42, 28)
    c.prop('scroll basket', 'basket', P.scroll_basket(6), 48, 28)
    c.benches([(43, 31), (46, 31)])

    # ---- south: four flower parterres with orange trees, benches along the way
    c.trees([(7, 38), (18, 38), (c.mx(7, 2), 38), (c.mx(18, 2), 38)], 'orange')
    c.cypress([(3, 35), (12, 35), (3, 43), (12, 43), (14, 35), (23, 35), (14, 43), (23, 43),
               (c.mx(3), 35), (c.mx(12), 35), (c.mx(3), 43), (c.mx(12), 43), (c.mx(14), 35), (c.mx(23), 35), (c.mx(14), 43), (c.mx(23), 43)])
    c.benches([(25, 38), (37, 38), (25, 42), (37, 42)])
    c.urns([(13, 39), (c.mx(13), 39)], plant='flowers')
    c.doves([(24 * SQ + 6, 36 * SQ + 4), (40 * SQ + 3, 40 * SQ + 6)])

    # ---- the frame: side walls, the south wall with the gate to the chancery
    c.side(0, 12, H - 3); c.side(W - 1, 12, H - 3)
    for t in (0, W - 2):
        c.tower(t, H - 1)
    c.wall(2, AX[0] - 2, H - 1); c.wall(AX[-1] + 2, W - 3, H - 1)
    c.gate(AX, H - 1)
    for x in range(1, W - 1):
        if x not in AX:
            p.block((x, H - 2), (x, H - 3))
    for x in range(3, W - 3, 3):
        if not AX[0] - 3 <= x <= AX[-1] + 3:
            c.prop('cypress', 'tree', P.cypress(x + 50), x, H - 3)

    # ---- the ways in and out
    for col in (18, 19, 20, 21):
        p.door((col, 0), 'departure-quay', (col, 26), 'up', kind='path')
    c.doors(AX, H - 1, 'chancery-court', axis('chancery-court'), 5, 'down', when='palaceArrivalPassed')
    p.start(19, 1, 'down')
    p.background(outdoor=True)
    o.person('shakir', 'palaceshakir', 47, 28, 'left', 'Shakir', note='the petition assessor at his table; gives the trial')
    o.person('mundhir', 'palacemundhir', 29, 12, 'right', 'Mundhir', note='the gatekeeper, just inside the gate')
    o.person('lina', 'palacelina', 17, 28, 'right', 'Lina', note='with two petitions, by the waiting benches', wander=[16, 28, 18, 28])
    o.person('faris', 'palacefaris', 37, 3, 'left', 'Faris', note='a guard on the esplanade before the gate')
    return c.finish()


# ------------------------------------------------------------------ 2. the Chancery court
def chancery_court():
    c = Court('chancery-court', 'The Chancery court', 'سَاحَةُ الدِّيوَانِ', seed=511)
    o, p, W, H = c.o, c.p, c.W, c.H
    AX = axis('chancery-court')                                  # 29..32
    c.marble([(x, y) for x in range(1, W - 1) for y in range(4, H)], 1)
    # the despatch yard: packed earth and straw where the horse stands
    o.patch(rect_squares(5, 33, 56, 40), 'sand_light', 9, wobble=1.4, soften=3)
    o.patch(rect_squares(42, 35, 49, 38), 'straw', 10, wobble=2.0, soften=3)
    c.marble(rect_squares(AX[0], 4, AX[-1], H - 1), 2, checker=True)
    c.border(5, 9, 56, 31, scheme=0, skip=[(x, y) for x in AX for y in (9, 31)])
    c.medallion(31 * SQ, 19 * SQ + 12, 58)
    for x0 in (7, 18):
        c.parterre(x0, 23, x0 + 7, 29, FLOWERS)
        c.parterre(c.mx(x0 + 7), 23, c.mx(x0), 29, FLOWERS)
    c.frame(AX, AX)

    # ---- the north range: two arcades with the three offices in them
    west = ['open', 'shelves', 'door', 'screen', 'open', 'door', 'shelves', 'open']
    east = ['open', 'shelves', 'door', 'screen', 'open', 'screen', 'shelves', 'open']
    c.piece('the west arcade', 'building', P.arcade(west, seed=4), 4, 5)
    c.piece('the east arcade', 'building', P.arcade(east, seed=5), 34, 5)
    rooms = [('address-desk', 'the address desk', (11, 8), None, 'The address desk. Raif writes every envelope.'),
             ('writing-room', 'the writing room', (20, 8), 'risala', 'The writing room. You can hear pens scratching inside.'),
             ('collation-room', 'the collation room', (41, 8), None, 'The collation room, where every letter is checked before it leaves.')]
    for room, name, (dx, dy), word, text in rooms:
        p.door((dx, dy), room, (5, 6), 'up')
        ROOM_AT[room] = (dx, dy + 1)
        p.look(name, [(dx - 1, dy), (dx + 1, dy)], word=word, text=text)
    c.lamps([(28, 6), (33, 6)])
    c.banners([(28, 10), (33, 10)], look={'word': 'alam', 'text': 'The chancery banner. When it flies, letters are being sent.'})
    c.urns([(9, 9), (13, 9), (18, 9), (22, 9), (39, 9), (43, 9)])

    # ---- colonnades down both sides of the garth, scroll racks along the side galleries
    for r in range(10, 31, 2):
        c.prop('column', 'column', P.column(), 4, r)
        c.prop('column', 'column', P.column(), W - 5, r)
    for i, r in enumerate((12, 16, 20, 24, 28)):
        c.prop('scroll rack', 'shelf', P.scroll_rack(r), 1, r, w=2,
               look={'word': None, 'text': 'Racks of rolled letters, each one tied and labelled by date.'} if i == 0 else None)
        c.prop('scroll rack', 'shelf', P.scroll_rack(r + 1), W - 3, r, w=2)
    c.cat(3, 31, 'A grey-eared cat asleep between the scroll racks. The scribes step round her.')

    # ---- the scriptorium: rows of desks on two great carpets either side of the fountain
    for x0, field in ((8, (150, 52, 46)), (c.mx(22), (40, 76, 120))):
        p.obj('carpet', 'rug', P.carpet(15, 7, field=field)[0], x0 * SQ, 12 * SQ, solid=None, flat=True)
    words = {(9, 13): ('qalam', "A reed pen, cut fresh this morning, on a scribe's desk."),
             (c.mx(9, 2), 13): ('hibr', 'Black ink in a stone pot. A good scribe never lets it dry out.')}
    for r in (13, 17):
        for x in (9, 14, 19):
            for xx in (x, c.mx(x, 2)):
                wd = words.get((xx, r))
                c.desk(xx, r, look={'word': wd[0], 'text': wd[1]} if wd else None,
                       colour=P.CLOTH_RED if (xx + r) % 2 else P.CLOTH_TEAL)
    for x, r in ((12, 13), (17, 17), (24, 13), (24, 17), (c.mx(12), 13), (c.mx(17), 17), (c.mx(24), 13), (c.mx(24), 17)):
        c.prop('scroll basket', 'basket', P.scroll_basket(x + r), x, r)
    for x in (7, c.mx(7)):
        c.prop('reading stand', 'stand', Q.reading_stand(), x, 11)
    fr = [P.octa_fountain(4, f)[0] for f in range(4)]
    c.piece('fountain', 'fountain', (fr[0], P.octa_fountain(4)[1]), 29, 18, frames=fr[1:], fps=4,
            look={'word': None, 'text': 'The chancery fountain. Scribes rinse their pens here and the water runs blue.'})
    p.sound('water', (30, 19), radius=8, volume=0.6)
    c.doves([(27 * SQ + 4, 21 * SQ + 6), (34 * SQ + 2, 17 * SQ + 9), (28 * SQ + 9, 22 * SQ + 2)])
    c.urns([(27, 18), (34, 18), (27, 22), (34, 22)])
    c.benches([(25, 20), (35, 20)])
    c.trees([(10, 25), (21, 25)], 'orange')
    c.trees([(c.mx(10, 2), 25), (c.mx(21, 2), 25)], 'orange')
    c.cypress([(6, 23), (15, 23), (16, 29), (26, 23), (c.mx(6), 23), (c.mx(15), 23), (c.mx(16), 29), (c.mx(26), 23)])
    c.lamps([(28, 24), (33, 24), (28, 30), (33, 30), (28, 37), (33, 37)])

    # ---- the despatch yard: the runner's horse east, the letter racks west
    c.prop('rail', 'rail', M.hitching_rail(3), 44, 34, w=3, solid=[(44, 34), (46, 34)])
    hf = [V.horse(f)[0] for f in range(2)]
    o.stand("the runner's horse", 'animal', (hf[0], {'anchor': hf[0].height}), 44 * SQ + 2, 37 * SQ - hf[0].height, solid=[(44, 36), (45, 36)],
            frames=hf[1:], fps=1, look={'word': 'palaceChanceryMail', 'text': "The mail runner's horse, saddled and waiting."})
    c.prop('trough', 'trough', K.trough(), 47, 36, w=2)
    for x, y in ((41, 36), (42, 36), (41, 37)):
        c.prop('mail bag', 'bag', R.travel_bag(), x, y)
    o.stand('letter cart', 'cart', K.cart(True), 51 * SQ, 35 * SQ, solid=rect_squares(51, 35, 53, 36))
    for i, (x, y) in enumerate(((54, 34), (55, 34), (54, 38))):
        c.prop('crate of letters', 'crate', K.crate(i % 2), x, y)
    for x in (12, 15):
        c.prop('scroll rack', 'shelf', P.scroll_rack(x + 9), x, 34, w=2)
    c.desk(13, 38, look={'word': None, 'text': 'The despatch ledger: every letter that leaves is written down with the hour.'})
    c.prop('scroll basket', 'basket', P.scroll_basket(7), 17, 37)
    c.prop('scroll basket', 'basket', P.scroll_basket(8), 10, 38)
    c.prop('water table', 'table', P.water_table(), 7, 35, w=2)
    c.benches([(22, 35), (38, 35)])
    c.doves([(20 * SQ + 4, 39 * SQ + 2), (48 * SQ + 6, 39 * SQ + 4)])

    c.doors(AX, 4, 'palace-gate', axis('palace-gate'), GEOM['palace-gate'][1] - 2, 'up')
    c.doors(AX, H - 1, 'gallery-court', axis('gallery-court'), 5, 'down', when='palaceChanceryPassed')
    p.start(AX[1], 5, 'down')
    p.background(outdoor=True)
    o.person('maha', 'palacemaha', 27, 10, 'right', 'Maha', note='the chancery coordinator, at the head of the garth; gives the trial')
    o.person('marwa', 'palacemarwa', 43, 37, 'right', 'Marwa', note="sends the letters, by the runner's horse")
    o.person('wafiq', 'palacewafiq', 12, 18, 'up', 'Wafiq', note='a scribe among the desks')
    return c.finish()


# ------------------------------------------------------------------ 3. the Reading gallery
def gallery_court():
    c = Court('gallery-court', 'The Reading gallery', 'رِوَاقُ الْقِرَاءَةِ', seed=521)
    o, p, W, H = c.o, c.p, c.W, c.H
    AX = axis('gallery-court')                                   # 30..33
    c.marble([(x, y) for x in range(1, W - 1) for y in range(4, H)], 1)
    o.patch([(x, y) for x in range(1, W - 1) for y in range(26, 41) if not AX[0] - 1 <= x <= AX[-1] + 1], 'sand_light', 6, wobble=1.2, soften=3)
    c.marble(rect_squares(AX[0], 4, AX[-1], 16), 2, checker=True)
    c.marble(rect_squares(AX[0], 23, AX[-1], H - 1), 2, checker=True)
    c.marble(rect_squares(4, 10, W - 5, 15), 4, checker=True)
    c.border(4, 10, W - 5, 15, scheme=1, skip=[(x, 10) for x in AX])
    c.border(12, 16, 51, 23, scheme=0)
    c.tiles([(x, y) for x in (AX[0] - 1, AX[-1] + 1) for y in range(26, 41)])
    for x0, y0, x1, y1 in ((4, 28, 13, 37), (17, 30, 25, 37)):
        c.parterre(x0, y0, x1, y1, FLOWERS)
        c.parterre(c.mx(x1), y0, c.mx(x0), y1, FLOWERS)
    c.frame(AX, AX)

    # ---- the reading arcades along the north, with the three rooms
    west = ['shelves', 'door', 'open', 'screen', 'open', 'door', 'open', 'shelves']
    east = ['shelves', 'open', 'door', 'open', 'screen', 'open', 'screen', 'shelves']
    c.piece('the west gallery', 'building', P.arcade(west, seed=6, tall=True), 4, 5)
    c.piece('the east gallery', 'building', P.arcade(east, seed=7, tall=True), 36, 5)
    rooms = [('endings-room', 'the endings room', (8, 9), 'The endings room. Rasha teaches the little marks.'),
             ('comparison-room', 'the comparison room', (20, 9), 'The comparison room: two copies of everything.'),
             ('amendment-room', 'the amendment room', (43, 9), 'The amendment room, where corrections are written above the line.')]
    for room, name, (dx, dy), text in rooms:
        p.door((dx, dy), room, (5, 6), 'up')
        ROOM_AT[room] = (dx, dy + 1)
        p.look(name, [(dx - 1, dy), (dx + 1, dy)], word=None, text=text)
    c.lamps([(28, 6), (35, 6)])
    c.cypress([(28, 9), (35, 9)])

    # ---- the terrace: reading stands in the shade of striped cloths, urns between them
    for x in (9, 15, 21, c.mx(21), c.mx(15), c.mx(9)):
        o.stand('shade', 'shade', K.shade_cloth(3), (x - 1) * SQ, 14 * SQ - 32, solid=[(x - 1, 13), (x + 1, 13)])
        c.prop('reading stand', 'stand', Q.reading_stand(), x, 13)
    p.look('a passage', [(15, 13)], word='qiraa', text='A short passage on a reading stand, every letter marked.')
    p.look('another passage', [(c.mx(15), 13)], word='palaceGalleryPassage', text='Another passage, with its corrections above the line.')
    c.urns([(12, 11), (18, 11), (24, 11), (c.mx(12), 11), (c.mx(18), 11), (c.mx(24), 11)], plant='flowers')
    c.banners([(26, 11), (37, 11)])
    c.cat(5, 11, 'A cat curled at the foot of the gallery, asleep on a fallen page.')

    # ---- the long pool between myrtle hedges, jets along it, lamps at its corners
    pw, ph = 36, 4
    frames = [P.reflecting_pool(pw, ph, f, seed=3)[0] for f in range(4)]
    pool = rect_squares(14, 18, 14 + pw - 1, 18 + ph - 1)
    p.obj('the reflecting pool', 'water', frames[0], 14 * SQ, 18 * SQ, solid=pool, flat=True, frames=frames[1:], fps=2,
          look={'word': 'birka', 'text': 'The long pool. On a still morning the whole gallery stands upside down in it.'})
    p.flowing(*pool)
    for x in (20, 26, 37, 43):
        jf = [P.pool_jet((f + x) % 3)[0] for f in range(3)]
        p.obj('jet', 'fountain', jf[0], x * SQ, 20 * SQ - 14, solid=None, frames=jf[1:], fps=5)
    p.sound('water', (31, 20), radius=14, volume=0.6)
    for y in (17, 22):
        for x in range(14, 50, 4):
            c.prop('myrtle hedge', 'plant', Q.hedge(3), x, y, w=3)
    for x, y in ((12, 17), (51, 17), (12, 22), (51, 22)):
        c.prop('column', 'column', P.column(), x, y)
    c.lamps([(12, 16), (51, 16), (12, 23), (51, 23)])
    c.doves([(24 * SQ + 3, 24 * SQ + 4), (40 * SQ + 6, 24 * SQ + 6), (17 * SQ + 2, 16 * SQ + 7), (46 * SQ + 9, 16 * SQ + 5)])

    # ---- the south court: the passage board, benches facing the pool, a reading circle, a quiet garden
    c.prop('passage board', 'board', P.notice_board(11), 25, 27, w=3,
           look={'word': 'kitab', 'text': 'Pages copied out of a book and pinned up to compare.'})
    c.benches([(17, 24), (24, 24), (c.mx(24, 2), 24), (c.mx(17, 2), 24)])
    c.trees([(8, 32), (20, 33)], 'orange')
    c.trees([(c.mx(8, 2), 32), (c.mx(20, 2), 33)], 'pomegranate')
    c.cypress([(3, 27), (14, 27), (3, 38), (14, 38), (16, 30), (26, 30), (16, 38), (26, 38),
               (c.mx(3), 27), (c.mx(14), 27), (c.mx(3), 38), (c.mx(14), 38), (c.mx(16), 30), (c.mx(26), 30), (c.mx(16), 38), (c.mx(26), 38)])
    c.lamps([(28, 27), (35, 27), (28, 33), (35, 33), (28, 39), (35, 39)])
    c.urns([(10, 39), (21, 39), (c.mx(10), 39), (c.mx(21), 39)])
    c.desk(41, 27, look={'word': 'qalam', 'text': "A copyist's desk set out in the sun, a pen laid across the page."})
    c.prop('scroll basket', 'basket', P.scroll_basket(9), 43, 27)
    c.prop('reading stand', 'stand', Q.reading_stand(), 5, 25)
    for x, y in ((4, 25), (6, 25), (5, 26)):
        c.prop('cushion', 'seat', P.cushion(P.CLOTH_GOLD if x == 5 else P.CLOTH_TEAL), x, y, shadow=False)

    c.doors(AX, 4, 'chancery-court', axis('chancery-court'), GEOM['chancery-court'][1] - 2, 'up')
    c.doors(AX, H - 1, 'palace-gardens', axis('palace-gardens'), 5, 'down', when='palaceGalleryPassed')
    p.start(AX[1], 5, 'down')
    p.background(outdoor=True)
    o.person('husayn', 'palacehusayn', 35, 13, 'left', 'Husayn', note='keeper of the gallery, on the terrace; gives the trial')
    o.person('rawan', 'palacerawan', 28, 28, 'left', 'Rawan', note='with the third passage, by the passage board')
    o.person('kinda', 'palacekinda', 50, 14, 'left', 'Kinda', note='reading at the stands')
    return c.finish()


# ------------------------------------------------------------------ 4. the Palace gardens
def palace_gardens():
    c = Court('palace-gardens', 'The Palace gardens', 'حَدَائِقُ الْقَصْرِ', seed=531)
    o, p, W, H = c.o, c.p, c.W, c.H
    AX = axis('palace-gardens')                                  # 30..33
    o.patch([(x, y) for x in range(1, W - 1) for y in range(4, H - 1)], 'sand_light', 3, wobble=1.0, soften=2)
    c.marble(rect_squares(AX[0], 4, AX[-1], H - 1), 2, checker=True)
    c.marble(rect_squares(20, 21, 43, 27), 4)
    c.border(20, 21, 43, 27, scheme=1, skip=[(x, y) for x in AX for y in (21, 27)] + [(20, 24), (43, 24)])
    c.marble(rect_squares(3, 5, 12, 10), 5)
    c.marble(rect_squares(c.mx(12), 5, c.mx(3), 10), 5)
    # the four quarters: beds of grass and flowers on either side of each quarter's cross path
    # (north-east inner: the nursery of young beds; south-east inner: the pavilion lawn)
    for x0, x1 in ((3, 13), (16, 27)):
        for y0, y1 in ((12, 16), (18, 22)):
            c.parterre(x0, y0, x1, y1, FLOWERS if (x0 + y0) % 2 else None)
            if x0 == 3:
                c.parterre(c.mx(x1), y0, c.mx(x0), y1, FLOWERS if (x0 + y0) % 2 == 0 else None)
        for y0, y1 in ((27, 33), (36, 43)):
            c.parterre(x0, y0, x1, y1, FLOWERS)
            if not (x0 == 16 and y0 == 27):
                c.parterre(c.mx(x1), y0, c.mx(x0), y1, FLOWERS if y0 == 36 else None)
    o.patch(rect_squares(36, 12, 47, 21), 'earth', 7, wobble=1.2, soften=3)
    o.patch(rect_squares(36, 27, 47, 33), 'grass', 8, wobble=1.6, soften=4)
    c.marble(rect_squares(45, 29, 49, 34), 6)
    c.parterre(37, 28, 42, 31, FLOWERS)
    c.frame(AX, AX)

    # ---- the keeper's room and the seed room in the two north corners, their work beside them
    c.piece("the keeper's room", 'building', P.hall(6, door_col=2, rows=5, seed=21, canopy=P.GREEN), 4, 5,
            to='keeper-room', look={'word': 'palaceGardensGardener', 'text': "Hazim's room, with tools hung by the door."})
    c.prop('tool rack', 'tools', M.tool_rack(), 10, 9, w=2, solid=[(10, 9), (11, 9)])
    c.prop('wheelbarrow', 'tools', P.wheelbarrow(), 12, 9, w=2, look={'word': None, 'text': "Hazim's barrow, still full of last night's compost."})
    c.prop('straw', 'straw', G.straw_stack(2), 11, 6, w=2)
    c.piece('the seed room', 'building', P.hall(6, door_col=3, rows=5, seed=23, windows='screen', canopy=P.GREEN), 54, 5,
            to='seed-room', look={'word': None, 'text': 'The seed room. Trays of seedlings stand in the window.'})
    c.prop('planting table', 'table', G.planting_table(), 50, 9, w=2)
    c.prop('watering can', 'tools', P.watering_can(), 52, 9, solid=[])
    tray, _ = G.seedling_bed(2, 1, 0.3, seed=71)
    p.obj('seed trays', 'garden', tray, 50 * SQ, 6 * SQ, solid=[(50, 6), (51, 6)], flat=True)
    for x in (16, 22, c.mx(24), c.mx(18)):
        c.prop('pergola', 'plant', F.vine_trellis(3), x, 10, w=3, solid=[(x + i, 10) for i in range(3)])
    c.urns([(15, 5), (21, 5), (27, 5), (c.mx(15), 5), (c.mx(21), 5), (c.mx(27), 5)], plant='flowers')

    # ---- the fountain where the channels meet: quiet today
    fr = [P.octa_fountain(6, f, running=False)[0] for f in range(2)]
    c.piece('fountain', 'fountain', (fr[0], P.octa_fountain(6, running=False)[1]), 29, 22, frames=fr[1:], fps=1,
            look={'word': 'palaceGardensFountain', 'text': 'The garden fountain, quiet today to save water.'})
    c.doves([(31 * SQ + 2, 23 * SQ + 2), (33 * SQ + 10, 23 * SQ + 4)], depth=26 * SQ + 4)
    c.doves([(27 * SQ + 6, 26 * SQ + 5), (36 * SQ + 4, 22 * SQ + 6), (35 * SQ + 9, 26 * SQ + 6)])
    # the west channel, shut for repair, and the east channel, running clear
    dry = P.rill(23, dry=True, caps=(True, False))[0]
    west = [(5 + i, 24) for i in range(23)]
    p.obj('west channel', 'water', dry, 5 * SQ, 24 * SQ, solid=west, flat=True)
    c.prop('sluice', 'gate', G.sluice(False), 28, 24)
    c.prop('notice', 'sign', P.notice_post(), 27, 23)
    ef = [P.rill(24, frame=f, caps=(False, True))[0] for f in range(4)]
    east = [(35 + i, 24) for i in range(24)]
    p.obj('east channel', 'water', ef[0], 35 * SQ, 24 * SQ, solid=east, flat=True, frames=ef[1:], fps=4)
    p.flowing(*east)
    p.sound('water', (46, 24), radius=10, volume=0.5)
    p.look('the water channels', [(28, 24), (35, 24)], word=None, text='Two water channels run through the garden, east and west.')
    p.look('the east channel', [(46, 25)], word='sharq', text='The east channel, running clear.', walkable=True)
    p.look('the west channel', [(16, 25)], word='gharb', text='The west channel, shut with a notice on its gate.', walkable=True)
    c.urns([(4, 23), (4, 25), (c.mx(4), 23), (c.mx(4), 25)], plant='flowers')

    # ---- cypress avenues along the walk, fruit trees in the quarters
    c.cypress([(29, y) for y in (12, 15, 18)] + [(34, y) for y in (12, 15, 18)] +
              [(29, y) for y in (30, 33, 36, 39, 42)] + [(34, y) for y in (30, 33, 36, 39, 42)],
              look={'word': 'shajara', 'text': 'Cypresses in a line down the walk, each one as straight as a pen.'})
    c.trees([(5, 13), (10, 13), (19, 13), (24, 13)], 'orange')
    c.trees([(6, 18), (11, 18), (19, 18), (24, 18)], 'pomegranate', look={'word': 'zahra', 'text': 'Pomegranate trees in flower, red against the white walls.'})
    c.trees([(5, 29), (10, 29), (21, 30)], 'orange')
    c.trees([(c.mx(5, 2), 29), (c.mx(10, 2), 29)], 'pomegranate')
    c.trees([(6, 38), (11, 38), (19, 38), (24, 38), (c.mx(6, 2), 38), (c.mx(11, 2), 38), (c.mx(19, 2), 38), (c.mx(24, 2), 38)], 'orange')
    # the young beds east, the gardener's tools beside them
    beds = []
    for i, (bx, by) in enumerate(((37, 12), (42, 12), (37, 15), (42, 15), (37, 18), (42, 18))):
        bed, _ = G.seedling_bed(4, 2, 0.45 + 0.25 * (i % 2), seed=60 + i)
        p.obj('seedling bed', 'garden', bed, bx * SQ, by * SQ, solid=None, flat=True)
        sq = rect_squares(bx, by, bx + 3, by + 1)
        p.block(*sq)
        beds.append(sq)
    p.look('the young beds', [beds[0][0], beds[1][0]], word='palaceGardensSeedling', text='Two beds of seedlings, planted last week.', walkable=True)
    for x, y in ((41, 14), (46, 20), (36, 17)):
        c.prop('watering can', 'tools', P.watering_can(), x, y, solid=[])
    c.prop('wheelbarrow', 'tools', P.wheelbarrow(), 46, 13, w=2)
    c.trees([(c.mx(5, 2), 13), (c.mx(10, 2), 13), (c.mx(6, 2), 18), (c.mx(11, 2), 18)], 'orange')

    # ---- the pavilion in the south-east quarter, a pergola walk with benches in the south-west
    c.piece('the pavilion', 'shade', P.pavilion(seed=4), 46, 30,
            look={'word': 'zill', 'text': 'The pavilion: shade, cushions and a view of the fountain.'})
    c.urns([(45, 33), (49, 33)], plant='flowers')
    c.benches([(42, 35), (51, 35)])
    c.prop('pergola', 'plant', F.vine_trellis(3), 16, 35, w=3, solid=[(16, 35), (17, 35), (18, 35)])
    c.prop('pergola', 'plant', F.vine_trellis(3), 22, 35, w=3, solid=[(22, 35), (23, 35), (24, 35)])
    c.benches([(19, 34), (13, 34)])
    c.cat(44, 28, 'A garden cat in the shade of the pomegranates, pretending not to watch the doves.')
    c.lamps([(28, 21), (35, 21), (28, 27), (35, 27)])
    c.doves([(20 * SQ + 4, 34 * SQ + 6), (40 * SQ + 6, 33 * SQ + 4), (43 * SQ + 3, 32 * SQ + 9)])

    c.doors(AX, 4, 'gallery-court', axis('gallery-court'), GEOM['gallery-court'][1] - 2, 'up')
    c.doors(AX, H - 1, 'consultation-court', [6, 7, 8, 9], 5, 'down', when='palaceGardensPassed')
    p.start(AX[1], 5, 'down')
    p.background(outdoor=True)
    o.person('naima', 'palacenaima', 36, 22, 'left', 'Naima', note='custodian of the gardens, by the fountain; gives the trial')
    o.person('zuhair', 'palacezuhair', 47, 34, 'up', 'Zuhair', note='a visitor at the pavilion')
    o.person('wajdi', 'palacewajdi', 46, 17, 'left', 'Wajdi', note='custodian of the east beds')
    o.person('yasmin', 'palaceyasmin', 15, 17, 'left', 'Yasmin', note='among the blossoms')
    return c.finish()


# ------------------------------------------------------------------ 5. the Consultation court
def council_court():
    c = Court('consultation-court', 'The Consultation court', 'سَاحَةُ الشُّورَى', seed=541)
    o, p, W, H = c.o, c.p, c.W, c.H
    AX = axis('consultation-court')                              # 29..32
    ENTRY = [6, 7, 8, 9]
    c.marble([(x, y) for x in range(1, W - 1) for y in range(4, H)], 1)
    o.patch([(x, y) for x in range(1, W - 1) for y in range(32, 42) if not AX[0] - 1 <= x <= AX[-1] + 1], 'sand_light', 6, wobble=1.2, soften=3)
    o.patch(rect_squares(2, 15, 17, 31) + rect_squares(44, 15, 59, 31), 'sand_light', 5, wobble=1.4, soften=3)
    c.marble(rect_squares(ENTRY[0], 4, ENTRY[-1], 14), 2, checker=True)
    c.marble(rect_squares(10, 13, W - 11, 14), 2, checker=True)
    c.marble(rect_squares(AX[0], 28, AX[-1], H - 1), 2, checker=True)
    c.medallion(31 * SQ, 22 * SQ, 92)
    c.border(19, 15, 42, 29, scheme=0, skip=[(x, y) for x in AX for y in (15, 29)])
    c.parterre(3, 16, 15, 25, FLOWERS); c.parterre(c.mx(15), 16, c.mx(3), 25, FLOWERS)
    for x0, x1 in ((4, 12), (16, 25)):
        c.parterre(x0, 34, x1, 40, FLOWERS)
        c.parterre(c.mx(x1), 34, c.mx(x0), 40, FLOWERS)
    c.frame(ENTRY, AX)

    # ---- the council hall at the head, the two council rooms either side
    hall = P.hall(14, door_col=6, rows=7, seed=31, dome=True, door_w=2, upper=True)
    c.piece('the council hall', 'building', hall, 24, 6, extra_solid=[(30, 12), (31, 12)],
            look={'word': 'palaceCouncilSession', 'text': 'The council hall. Its doors open only for a session.'})
    c.piece('the small council room', 'building', P.hall(8, door_col=3, rows=6, seed=33, canopy=P.BLUE), 12, 7,
            to='small-council', look={'word': None, 'text': 'The small council room, for proposals.'})
    c.piece('the waiting room', 'building', P.hall(8, door_col=4, rows=6, seed=35, canopy=P.BLUE), 42, 7,
            to='waiting-room', look={'word': None, 'text': 'The waiting room, where decisions are written down.'})
    c.prop('the session notice', 'board', P.notice_board(21), 26, 14, w=3,
           look={'word': None, 'text': 'The session notice, pinned to the board.'})
    c.cypress([(21, 7), (22, 10), (c.mx(21), 7), (c.mx(22), 10), (3, 6), (3, 9), (3, 12), (c.mx(3), 6), (c.mx(3), 9), (c.mx(3), 12)])
    c.urns([(14, 13), (16, 13), (45, 13), (47, 13)])
    c.banners([(23, 13), (38, 13)], look={'word': 'alam', 'text': 'The council banners. Both are raised when a session begins.'})
    c.trees([(c.mx(9, 2), 8), (c.mx(9, 2), 11)], 'orange')
    c.lamps([(11, 8), (11, 11), (c.mx(11), 8), (c.mx(11), 11)])

    # ---- the round court of consultation: benches in a ring round a running fountain, columns either side
    for bx, by in ((30, 16), (26, 17), (34, 17), (23, 20), (37, 20), (23, 24), (37, 24), (26, 27), (34, 27)):
        c.prop('bench', 'seat', P.marble_bench(), bx, by, w=2)
    fr = [P.octa_fountain(4, f)[0] for f in range(4)]
    c.piece('fountain', 'fountain', (fr[0], P.octa_fountain(4)[1]), 29, 20, frames=fr[1:], fps=4,
            look={'word': None, 'text': 'The council fountain. Its sound covers a whisper, but never an argument.'})
    p.sound('water', (30, 21), radius=8, volume=0.6)
    c.doves([(28 * SQ + 2, 19 * SQ + 6), (33 * SQ + 6, 25 * SQ + 9)])
    for r in range(16, 29, 2):
        c.prop('column', 'column', P.column(), 18, r)
        c.prop('column', 'column', P.column(), c.mx(18), r)
    c.lamps([(20, 16), (41, 16), (20, 28), (41, 28)])
    c.trees([(5, 18), (11, 18), (5, 22), (11, 22)], 'orange')
    c.trees([(c.mx(5, 2), 18), (c.mx(11, 2), 18), (c.mx(5, 2), 22), (c.mx(11, 2), 22)], 'orange')

    # ---- the discussion circle: cushions in a ring under a shade, a coffee brazier in the middle
    p.obj('rug', 'rug', P.round_rug(80, 64)[0], 6 * SQ + 8, 29 * SQ, solid=None, flat=True)
    o.stand('shade', 'shade', K.shade_cloth(5), 7 * SQ, 30 * SQ - 32, solid=[(7, 29), (11, 29)])
    for x, y in ((8, 29), (9, 29), (10, 29), (7, 30), (7, 31), (8, 32), (9, 32), (10, 32)):
        c.prop('cushion', 'seat', P.cushion([P.CLOTH_RED, P.CLOTH_TEAL, P.CLOTH_GOLD][(x + y) % 3]), x, y, shadow=False)
    c.prop('coffee brazier', 'brazier', K.coffee_brazier(), 9, 31)
    p.look('the discussion circle', [(10, 30), (10, 31)], word='palaceCouncilCircle',
           text='Cushions in a ring under the shade: a place to talk things through.', walkable=True)
    c.prop('water table', 'table', P.water_table(), 13, 30, w=2)
    # the listeners' corner east: benches under the orange trees, the cat
    c.trees([(49, 28), (54, 28)], 'orange')
    c.benches([(50, 30), (46, 30)])
    c.cat(53, 30, 'A white cat asleep on the warm step. Nobody has ever heard her disagree.')
    c.trees([(7, 37), (19, 37), (c.mx(7, 2), 37), (c.mx(19, 2), 37)], 'orange')
    c.cypress([(3, 33), (13, 33), (3, 41), (13, 41), (15, 33), (26, 33), (15, 41), (26, 41),
               (c.mx(3), 33), (c.mx(13), 33), (c.mx(3), 41), (c.mx(13), 41), (c.mx(15), 33), (c.mx(26), 33), (c.mx(15), 41), (c.mx(26), 41)])
    c.lamps([(28, 34), (33, 34), (28, 39), (33, 39)])
    c.doves([(22 * SQ + 4, 31 * SQ + 6), (40 * SQ + 6, 32 * SQ + 2)])

    c.doors(ENTRY, 4, 'palace-gardens', axis('palace-gardens'), GEOM['palace-gardens'][1] - 2, 'up')
    c.doors(AX, H - 1, 'audience-court', axis('audience-court'), GEOM['audience-court'][1] - 2, 'up', when='palaceCouncilPassed')
    p.start(ENTRY[1], 5, 'down')
    p.background(outdoor=True)
    o.person('nizar', 'palacenizar', 33, 23, 'left', 'Nizar', note='head of the council, in the round court; gives the trial')
    o.person('afaf', 'palaceafaf', 27, 23, 'right', 'Afaf', note='with her objection, facing Nizar across the fountain')
    o.person('lama', 'palacelama', 34, 14, 'left', 'Lama', note='keeper of the sessions, by the hall door')
    o.person('ghaydaa', 'palaceghaydaa', 8, 31, 'right', 'Ghaydaa', note='in the discussion circle')
    return c.finish()


# ------------------------------------------------------------------ 6. the Royal court
def audience_court():
    c = Court('audience-court', 'The Royal court', 'سَاحَةُ الْمَجْلِسِ الْمَلَكِيِّ', seed=551)
    o, p, W, H = c.o, c.p, c.W, c.H
    AX = axis('audience-court')                                  # 30..33
    o.patch(rect_squares(0, 0, W - 1, 5), 'grass', 12, wobble=1.5, soften=3)
    c.marble([(x, y) for x in range(1, W - 1) for y in range(5, H)], 1)
    o.patch([(x, y) for x in range(1, W - 1) for y in range(19, 41) if not 25 <= x <= 38], 'sand_light', 6, wobble=1.2, soften=3)
    o.patch([(x, y) for x in range(1, W - 1) for y in range(42, 49) if not 21 <= x <= 42], 'sand_light', 7, wobble=1.2, soften=3)
    c.marble(rect_squares(4, 13, W - 5, 17), 2, checker=True)
    c.border(4, 13, W - 5, 17, scheme=1, skip=[(31, 13), (32, 13)])
    c.marble(rect_squares(26, 18, 37, 41), 3, checker=True)
    c.tiles([(x, y) for x in (25, 38) for y in range(18, 42)], scheme=0)
    c.marble(rect_squares(AX[0], 42, AX[-1], H - 1), 3, checker=True)
    c.medallion(32 * SQ, 45 * SQ, 70)
    c.border(22, 42, 41, 48, scheme=1, skip=[(x, y) for x in AX for y in (42, 48)])
    for x0, y0, x1, y1 in ((13, 20, 23, 26), (4, 29, 13, 38), (16, 29, 23, 38), (4, 42, 19, 47)):
        c.parterre(x0, y0, x1, y1, FLOWERS)
        c.parterre(c.mx(x1), y0, c.mx(x0), y1, FLOWERS)

    # ---- the palace front at the head of the court, a back wall, minarets and the two great halls
    c.p.block_rect(0, 0, W - 1, 4)
    for t in (0, W - 2):
        c.tower(t, 5)
    c.wall(2, 23, 5); c.wall(40, W - 3, 5)
    for x in range(3, W - 3, 4):
        if not 22 <= x <= 41:
            c.prop('cypress', 'tree', P.cypress(x + 70), x, 4, solid=[], shadow=False)
    for x in (23, 26, 37, 40):
        c.prop('cypress', 'tree', P.cypress(x + 80), x, 3, solid=[], shadow=False)
    for x in (29, 34):
        pc = K.palm_date()
        o.stand('palm', 'tree', pc, (x - 1) * SQ, 4 * SQ - pc[0].height, solid=[], shadow=False)
    c.piece('the palace', 'building', P.audience_front(seed=41), 24, 4, to='audience-hall',
            look={'word': 'palaceArrivalPalace', 'text': 'The palace: white walls, blue tiles and a gold finial over the door.'},
            reach=0.25, drop=0.1, alpha=90)
    for mc in (20, c.mx(20, 2)):
        o.stand('minaret', 'tower', whiten(Q.minaret()), mc * SQ, 14 * SQ - 128, solid=rect_squares(mc, 6, mc + 1, 13), reach=0.25, drop=0.1)
    c.piece("the palace scholar's hall", 'building', P.hall(10, door_col=4, rows=7, seed=45, dome=True, door_w=2, upper=True), 6, 6,
            to='palace-scholar-room', look={'word': None, 'text': "The palace scholar's hall, under its white dome."})
    c.piece('the manuscript hall', 'building', P.hall(10, door_col=4, rows=7, seed=47, dome=True, door_w=2, windows='screen', upper=True), 48, 6,
            to='manuscript-hall', look={'word': None, 'text': 'The manuscript hall, where the eight pages are put together.'})
    c.cypress([(17, 8), (17, 11), (23, 10), (c.mx(17), 8), (c.mx(17), 11), (c.mx(23), 10), (3, 8), (3, 11), (c.mx(3), 8), (c.mx(3), 11)])
    c.banners([(22, 14), (41, 14), (8, 14), (55, 14)], look={'word': 'alam', 'text': 'The royal banners, raised the day a traveller brings the eighth page.'})
    c.urns([(9, 13), (12, 13), (51, 13), (54, 13)])
    c.lamps([(29, 14), (34, 14), (16, 15), (c.mx(16), 15)])

    # ---- the long pool on the axis with jets, cypress lines and the walks either side
    pw, ph = 4, 22
    frames = [P.reflecting_pool(pw, ph, f, seed=5)[0] for f in range(4)]
    pool = rect_squares(AX[0], 19, AX[-1], 19 + ph - 1)
    p.obj('the long pool', 'water', frames[0], AX[0] * SQ, 19 * SQ, solid=pool, flat=True, frames=frames[1:], fps=2,
          look={'word': 'birka', 'text': 'The long pool. Walk beside it and the palace walks with you, upside down.'})
    p.flowing(*pool)
    for y in (22, 27, 32, 37):
        jf = [P.pool_jet((f + y) % 3)[0] for f in range(3)]
        p.obj('jet', 'fountain', jf[0], 31 * SQ + 8, (y + 1) * SQ - 22, solid=None, frames=jf[1:], fps=5)
    p.sound('water', (31, 30), radius=14, volume=0.6)
    c.cypress([(25, y) for y in range(19, 41, 3)] + [(38, y) for y in range(19, 41, 3)])
    c.benches([(26, 18), (36, 18)])
    c.doves([(27 * SQ + 4, 24 * SQ + 6), (36 * SQ + 6, 34 * SQ + 4), (28 * SQ + 3, 38 * SQ + 9)])

    # ---- the manuscript room and the teachers' room in the side gardens
    c.piece('the manuscript room', 'building', P.hall(6, door_col=2, rows=5, seed=51, canopy=P.BLUE), 6, 20,
            to='manuscript-room', look={'word': None, 'text': "The manuscript room. Ghassan keeps the travellers' accounts."})
    c.piece("the teachers' room", 'building', P.hall(6, door_col=3, rows=5, seed=53, canopy=P.GREEN, windows='screen'), 52, 20,
            to='teachers-room', look={'word': None, 'text': "The teachers' room, full of corrected pages."})
    c.trees([(15, 22), (19, 22), (c.mx(15, 2), 22), (c.mx(19, 2), 22)], 'orange')
    c.trees([(6, 33), (10, 31), (18, 33), (c.mx(6, 2), 33), (c.mx(10, 2), 31), (c.mx(18, 2), 33)], 'pomegranate')
    c.trees([(8, 44), (14, 44), (c.mx(8, 2), 44), (c.mx(14, 2), 44)], 'orange')
    c.cypress([(3, 28), (3, 39), (14, 28), (14, 39), (24, 28), (c.mx(3), 28), (c.mx(3), 39), (c.mx(14), 28), (c.mx(14), 39), (c.mx(24), 28),
               (2, 42), (20, 42), (2, 47), (20, 47), (c.mx(2), 42), (c.mx(20), 42), (c.mx(2), 47), (c.mx(20), 47)])
    c.benches([(8, 27), (c.mx(8, 2), 27), (18, 40), (c.mx(18, 2), 40)])
    c.desk(13, 27, look={'word': 'daftar', 'text': "A teacher's notebook left open on a desk, every line corrected in red."})
    c.cat(58, 27, "A sleek cat asleep by the teachers' door, as if waiting to be marked.")
    c.urns([(6, 25), (11, 25), (c.mx(11), 25), (c.mx(6), 25)])

    # ---- the great fountain before the south gate
    fr = [P.octa_fountain(6, f)[0] for f in range(4)]
    c.piece('fountain', 'fountain', (fr[0], P.octa_fountain(6)[1]), 29, 43, frames=fr[1:], fps=4,
            look={'word': None, 'text': 'The great fountain of the royal court.'})
    p.sound('water', (31, 45), radius=10, volume=0.8)
    c.doves([(27 * SQ + 4, 44 * SQ + 6), (36 * SQ + 2, 46 * SQ + 4), (28 * SQ + 8, 47 * SQ + 2), (35 * SQ + 5, 42 * SQ + 8)])
    c.doves([(31 * SQ + 2, 43 * SQ + 12), (33 * SQ + 9, 43 * SQ + 12)], depth=47 * SQ)
    c.lamps([(26, 42), (37, 42), (26, 48), (37, 48)])
    c.banners([(23, 43), (40, 43)])
    c.benches([(23, 46), (39, 46)])

    # ---- the frame: side walls and the south wall with the gate from the council court
    c.side(0, 6, H - 3); c.side(W - 1, 6, H - 3)
    for t in (0, W - 2):
        c.tower(t, H - 1)
    c.wall(2, AX[0] - 2, H - 1); c.wall(AX[-1] + 2, W - 3, H - 1)
    c.gate(AX, H - 1)
    for x in range(1, W - 1):
        if x not in AX:
            p.block((x, H - 2), (x, H - 3))
    for x in range(3, W - 3, 3):
        if not AX[0] - 3 <= x <= AX[-1] + 3:
            c.prop('cypress', 'tree', P.cypress(x + 90), x, H - 3)

    c.doors(AX, H - 1, 'consultation-court', axis('consultation-court'), GEOM['consultation-court'][1] - 2, 'up')
    p.start(AX[1], H - 2, 'up')
    p.background(outdoor=True)
    o.person('rafid', 'palacerafid', 35, 16, 'left', 'Rafid', note='receives the journey, on the terrace before the palace; gives the trial')
    o.person('hilal', 'palacehilal', 37, 45, 'left', 'Hilal', note='in the royal court, by the great fountain')
    o.person('hamid', 'palacehamid', 27, 31, 'right', 'Hamid', note='an elder of the court, walking by the long pool')
    o.person('sumayya', 'palacesumayya', 52, 27, 'up', 'Sumayya', note="a teacher with a booklet, outside the teachers' room")
    return c.finish()


# ------------------------------------------------------------------ rooms
def office(pid, label, label_ar, back_to, people, looks=(), tables=None, wall=None, shell='bakery'):
    shelf = IK.goods_shelf()
    return shop_room(pid, label, label_ar, back_to, ROOM_AT[pid], shell=shell,
                     wall=wall or [('books', shelf, 3, 44, None), ('books', shelf, 112, 44, None)],
                     tables=tables if tables is not None else [('desk', 56, 96, [M.bill()[0]])],
                     looks=looks, people=people)


def rooms():
    shelf = IK.goods_shelf()
    desk = [(3, 5), (4, 5), (5, 5)]
    return [
        office('petition-register', 'The petition register', 'سِجِلُّ الْعَرَائِضِ', 'palace-gate',
               [('ruwayda', 'palaceruwayda', 7, 5, 'left', 'Ruwayda', None), ('nuri', 'palacenuri', 2, 5, 'right', 'Nuri', None)],
               looks=[('desk', desk, 'palaceArrivalRegister', 'The petition register, a correction in the margin.', False)]),
        office('library-office', 'The library office', 'مَكْتَبُ الْمَكْتَبَةِ', 'palace-gate',
               [('saleh', 'palacesaleh', 7, 5, 'left', 'Saleh', None)]),
        office('garden-office', 'The garden office', 'مَكْتَبُ الْحَدِيقَةِ', 'palace-gate',
               [('hiba', 'palacehiba', 7, 5, 'left', 'Hiba', None)], wall=[('plants', IK.herb_pot(), 20, 57, [(1, 3)]), ('books', shelf, 112, 44, None)]),
        office('address-desk', 'The address desk', 'مَكْتَبُ الْعَنَاوِينِ', 'chancery-court',
               [('raif', 'palaceraif', 7, 5, 'left', 'Raif', None)],
               looks=[('desk', desk, 'palaceChanceryEnvelope', 'Envelopes in two neat piles.', False)]),
        office('writing-room', 'The writing room', 'غُرْفَةُ الْكِتَابَةِ', 'chancery-court',
               [('jumana', 'palacejumana', 7, 5, 'left', 'Jumana', None), ('badia', 'palacebadia', 2, 5, 'right', 'Badia', None)],
               looks=[('desk', desk, 'palaceChanceryDraft', 'A draft letter, with crossings-out.', False)]),
        office('collation-room', 'The collation room', 'غُرْفَةُ الْمُقَابَلَةِ', 'chancery-court',
               [('talal', 'palacetalal', 7, 5, 'left', 'Talal', None)],
               looks=[('desk', desk, 'palaceArrivalAttachment', 'Two letters with their attachments laid out beside them.', False)]),
        office('endings-room', 'The endings room', 'غُرْفَةُ الْحَرَكَاتِ', 'gallery-court',
               [('rasha', 'palacerasha', 7, 5, 'left', 'Rasha', None)]),
        office('comparison-room', 'The comparison room', 'غُرْفَةُ الْمُقَارَنَةِ', 'gallery-court',
               [('anas', 'palaceanas', 7, 5, 'left', 'Anas', None), ('muadh', 'palacemuadh', 2, 5, 'right', 'Muadh', None)]),
        office('amendment-room', 'The amendment room', 'غُرْفَةُ التَّصْحِيحِ', 'gallery-court',
               [('thurayya', 'palacethurayya', 7, 5, 'left', 'Thurayya', None)]),
        office('keeper-room', "The keeper's room", 'غُرْفَةُ الْبُسْتَانِيِّ', 'palace-gardens',
               [('hazim', 'palacehazim', 7, 5, 'left', 'Hazim', None)], shell='kitchen',
               wall=[('tool rack', M.tool_rack(), 8, 57, [(0, 3), (1, 3)]), ('jars', IK.storage_jars(), 120, 57, [(7, 3), (8, 3)])], tables=[('table', 56, 96, [])]),
        office('seed-room', 'The seed room', 'غُرْفَةُ الْبُذُورِ', 'palace-gardens',
               [('nashwa', 'palacenashwa', 7, 5, 'left', 'Nashwa', None)], shell='kitchen',
               wall=[('herbs', IK.herb_pot(), 20, 57, [(1, 3)]), ('shelf', shelf, 112, 44, None)], tables=[('seed table', 56, 96, [])]),
        office('small-council', 'The small council room', 'غُرْفَةُ الْمَجْلِسِ الصَّغِيرِ', 'consultation-court',
               [('sadiqa', 'palacesadiqa', 7, 5, 'left', 'Sadiqa', None)], tables=[('folio table', 56, 96, [])]),
        office('waiting-room', 'The waiting room', 'غُرْفَةُ الِانْتِظَارِ', 'consultation-court',
               [('abeer', 'palaceabeer', 7, 5, 'left', 'Abeer', None)]),
        office('audience-hall', 'The audience hall', 'قَاعَةُ الْمَجْلِسِ', 'audience-court',
               [('zakiyya', 'palacezakiyya', 7, 5, 'left', 'Zakiyya', None)], tables=[('the frame', 56, 96, [])],
               looks=[('the frame', desk, None, 'A frame with eight places for eight pages.', False)]),
        office('manuscript-room', 'The manuscript room', 'غُرْفَةُ الْمَخْطُوطَاتِ', 'audience-court',
               [('ghassan', 'palaceghassan', 7, 5, 'left', 'Ghassan', None)]),
        office('teachers-room', "The teachers' room", 'غُرْفَةُ الْمُعَلِّمِينَ', 'audience-court',
               [('afnan', 'palaceafnan', 7, 5, 'left', 'Afnan', None)]),
        office('palace-scholar-room', "The palace scholar's hall", 'قَاعَةُ الْعَالِمَةِ', 'audience-court',
               [('rashida', 'palacerashida', 7, 5, 'left', 'Rashida', None)], tables=[('folio table', 56, 96, [])],
               looks=[('folio table', desk, None, 'Seven manuscript pages beside an eighth, still blank.', False)]),
        office('manuscript-hall', 'The manuscript hall', 'قَاعَةُ الْمَخْطُوطِ', 'audience-court',
               [('sakina', 'palacesakina', 7, 5, 'left', 'Sakina', None)], tables=[('the manuscript', 56, 96, [])],
               looks=[('the manuscript', desk, None, 'The manuscript, its pages bound together in order.', False)]),
    ]


MOMENTS = {
    'palace-gate': [('gate', 'the great gatehouse', (31, 8), ('amal', 31, 3, 'down')),
                    ('forecourt', 'the forecourt and its fountain', (31, 25), ('amal', 31, 22, 'down'))],
    'chancery-court': [('garth', 'the scribes round the fountain', (30, 15), ('amal', 30, 12, 'down'))],
    'gallery-court': [('pool', 'the reading gallery and its pool', (31, 15), ('amal', 31, 15, 'down'))],
    'palace-gardens': [('fountain', 'where the channels meet', (31, 22), ('amal', 32, 20, 'down'))],
    'consultation-court': [('circle', 'the round court before the council hall', (30, 18), ('amal', 30, 15, 'down'))],
    'audience-court': [('palace', 'the audience hall at the end of the pool', (31, 13), ('amal', 28, 16, 'up'))],
}


if __name__ == '__main__':
    for b in (petition_court, chancery_court, gallery_court, palace_gardens, council_court, audience_court):
        place = b()
        place.export(moments=MOMENTS.get(place.id, ()))
        print('built', b.__name__, place.w, 'x', place.h)
    for r in rooms():
        r.export()
        print('built', r.id)
