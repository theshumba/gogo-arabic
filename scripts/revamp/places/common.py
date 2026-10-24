"""Shared helpers for building outdoor places and rooms quickly while placing every piece by hand.

Outdoor: Outdoor(id, label, label_ar, w, h, seed) gives .patch(), .stand(), .building(), .palms(),
.bushes(), .person() and .finish() (people's shadows onto the ground, then the place is ready).
Rooms: shop_room(...) builds a small room from a spec of wall pieces, tables with goods, looks and people.
"""
import sys
from pathlib import Path
from PIL import Image

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[2]
sys.path.insert(0, str(HERE))
sys.path.insert(0, str(HERE.parent))
sys.path.insert(0, str(ROOT / 'scripts/revamp/art'))
sys.path.insert(0, str(ROOT / 'docs/stills'))
sys.path.insert(0, str(ROOT / 'docs/stills-look-bible'))
import exterior_kit as K              # noqa: E402
from placekit import Place, SQ, cast_frame   # noqa: E402


def rect_squares(x0, y0, x1, y1):
    return [(x, y) for x in range(x0, x1 + 1) for y in range(y0, y1 + 1)]


def blit(dst, img, x, y):
    sx, sy = max(0, -x), max(0, -y)
    ex, ey = min(img.width, dst.width - x), min(img.height, dst.height - y)
    if ex <= sx or ey <= sy:
        return
    dst.alpha_composite(img.crop((sx, sy, ex, ey)), (x + sx, y + sy))


class Outdoor:
    def __init__(self, pid, label, label_ar, w, h, seed=1):
        self.p = Place(pid, label, w, h, label_ar=label_ar)
        self.w, self.h = w, h
        self.g = K.base_sand(w, h, seed=seed)
        self.p.ground = self.g
        self.shadows = []

    def ellipse(self, cx, cy, rx, ry):
        return [(x, y) for x in range(self.w) for y in range(self.h) if ((x + 0.5 - cx) / rx) ** 2 + ((y + 0.5 - cy) / ry) ** 2 <= 1.0]

    def patch(self, squares, kind, seed, **kw):
        K.paint_patch(self.g, squares, kind, seed, **kw)

    def pave(self, x0, y0, x1, y1, seed=7):
        K.paving(self.g, rect_squares(x0, y0, x1, y1), seed=seed)

    def stand(self, name, kind, piece, x, y, solid=None, shadow=True, look=None, frames=None, fps=6, depth=None, when=None, **skw):
        img, m = piece
        if shadow and not when:
            if kind == 'building':
                skw = dict(dict(reach=0.5, drop=0.2, alpha=108), **skw)
            sh, _ = K.cast_shadow(img, m['anchor'], foot=m.get('foot'), **skw)
            self.shadows.append((sh, x, y))
        sq = 'base' if solid is None else solid
        return self.p.obj(name, kind, img, x, y, solid=sq, look=look, note=m.get('notes', ''), frames=frames, fps=fps, depth=depth, when=when)

    def building(self, name, piece, col, row, to=None, at=None, look=None, when=None):
        img, m = piece
        self.stand(name, 'building', piece, col * SQ, row * SQ, solid=[(col + a, row + b) for a, b in m['solid']], look=look)
        if to:
            dx, dy = m['door']
            self.p.door((col + dx, row + dy), to, at, 'up', when=when)

    def palms(self, spots):
        for c, r in spots:
            pc = K.palm_date() if (c + r) % 3 else K.palm_young()
            self.stand('date palm', 'tree', pc, (c - 1) * SQ, (r + 1) * SQ - pc[0].height, solid=[(c, r)])

    def bushes(self, spots):
        for c, r, v in spots:
            self.stand('bush', 'plant', K.bush(v), c * SQ, r * SQ, solid=[(c, r)])

    def small(self, name, kind, piece, c, r, look=None, solid=True):
        img, m = piece
        self.stand(name, kind, piece, c * SQ + (16 - img.width) // 2, (r + 1) * SQ - img.height, solid=[(c, r)] if solid else [], look=look)

    def wall(self, x0, n, row=0, seed=3):
        self.stand('wall', 'wall', K.low_wall_run(n, seed, specials={}), x0 * SQ, row * SQ, solid=[(x0 + i, row) for i in range(n)], shadow=False)

    def person(self, pid, cast, x, y, facing, name, **kw):
        self.p.person(pid, cast, x, y, facing, name, **kw)

    def finish(self, outdoor=True):
        self.p.background(outdoor=outdoor)
        for pe in self.p.people:
            fr = cast_frame(pe['cast'], pe['dir'])
            sh, _ = K.cast_shadow(fr, 24, reach=0.30, drop=0.12, alpha=74, foot=(2, 14), contact=84)
            self.shadows.append((sh, pe['x'] * SQ, pe['y'] * SQ - 8))
        for sh, x, y in self.shadows:
            blit(self.p.ground, sh, x, y)
        return self.p


def shop_room(pid, label, label_ar, back_to, at, shell='bakery', w=10, h=8, door=5, wall=(), tables=(), looks=(), people=()):
    """A small room. wall: [(name, piece, left_px, floor_px, solid_squares)]; tables: [(name, x_px, y_px, goods_images)];
    looks: [(name, squares, word, text, walkable)]; people: [(id, cast, x, y, facing, name, talk, when?)]."""
    import interior_kit as IK
    from downstairs import put, glow
    from souk_rooms import room, kit
    p = room(pid, label, label_ar, w, h, door, back_to, at, shell=shell)
    glow(p, w * 8, 44, 28, 46)
    for name, piece, left, floor, solid in wall:
        made = piece if isinstance(piece, tuple) and isinstance(piece[1], dict) and 'bbox' in piece[1] else kit(piece) if isinstance(piece, tuple) else piece
        put(p, name, 'wall piece', made, left, floor, solid=solid)
    for name, x, y, goods in tables:
        tx, ty, timg, _ = put(p, name, 'table', IK.low_table(), x, y, solid=[(x // 16 + i, (y - 1) // 16) for i in range(3)])
        for k, gimg in enumerate(goods):
            p.obj(name + ' goods', 'goods', gimg, tx + 4 + k * 12, ty + 1 - max(0, gimg.height - 8), solid=None, depth=ty + timg.height + 1)
    for name, squares, word, text, walk in looks:
        p.look(name, squares, word=word, text=text, walkable=walk)
    for pid_, cast, x, y, facing, name, talk, *when in people:
        p.person(pid_, cast, x, y, facing, name, talk=talk or [], when=when[0] if when else None)
    return p
