"""Pieces for the Royal Palace, the eighth world: white crenellated walls and towers, the great
gatehouse, arcades with doors set in them, white halls and the domed audience front, marble paving with
tile borders and star medallions, a long reflecting pool, marble rills, an octagonal fountain,
cypresses, marble benches, urns, lamp posts, tall banners, scribes' desks and cushions, scroll racks,
gardeners' tools, a garden pavilion, doves and a cat.

Native 16 px, light from the top left, ink outline, no faces, no real writing (the carved word over
the gate is shapes only). Nothing here is ever resized: sizes come from drawing at that size.
Run python3 scripts/revamp/art/palace_kit.py to draw a sheet of every piece into
docs/stills-revamp-kit-palace/png/palace-kit.png.
"""
import math
import random
from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw

from exterior_kit import (canvas, meta, hnoise, _dim, _lit, _mix, squares_mask, INK, BEAM, BEAM_L, BEAM_D,
                          WATER, WATER_DEEP, WATER_LIGHT, WATER_SHADE, SQ, CLOTH_RED, CLOTH_TEAL, CLOTH_GOLD,
                          CLOTH_CREAM)

WHITE = (240, 236, 226)
WHITE_L = (252, 250, 244)
WHITE_S = (218, 211, 198)
WHITE_D = (184, 174, 160)
WHITE_K = (150, 140, 128)
BLUE = (52, 98, 150)
BLUE_D = (34, 62, 104)
BLUE_L = (112, 162, 210)
TEAL = (52, 138, 146)
GOLD = (214, 170, 60)
GOLD_L = (250, 222, 124)
GOLD_D = (156, 114, 40)
RECESS = (52, 44, 54)
RECESS_L = (82, 70, 78)
GREEN = (60, 120, 76)
GREEN_D = (34, 78, 54)
MARBLE = [(238, 233, 222), (233, 228, 216), (243, 239, 230), (229, 223, 210)]
JOINT = (198, 188, 172)
CYP = [(24, 58, 44), (36, 84, 56), (56, 116, 70), (92, 154, 86)]


# ----------------------------------------------------------------------------- drawing helpers
class Pen:
    """A small RGBA canvas drawn with clipped rectangles, points and masks."""
    def __init__(self, w, h):
        self.w, self.h = w, h
        self.a = np.zeros((h, w, 4), dtype=np.uint8)

    def r(self, x0, y0, x1, y1, c):
        x0, y0, x1, y1 = max(0, int(x0)), max(0, int(y0)), min(self.w - 1, int(x1)), min(self.h - 1, int(y1))
        if x1 >= x0 and y1 >= y0:
            self.a[y0:y1 + 1, x0:x1 + 1] = (*c[:3], c[3] if len(c) > 3 else 255)

    def p(self, x, y, c):
        if 0 <= x < self.w and 0 <= y < self.h:
            self.a[int(y), int(x)] = (*c[:3], c[3] if len(c) > 3 else 255)

    def h_line(self, x0, x1, y, c):
        self.r(x0, y, x1, y, c)

    def v_line(self, x, y0, y1, c):
        self.r(x, y0, x, y1, c)

    def mask(self, m, x, y, c):
        """Paint colour c wherever the boolean mask m is set, its top left at (x, y)."""
        h, w = m.shape
        for yy in range(h):
            ty = y + yy
            if not 0 <= ty < self.h:
                continue
            for xx in range(w):
                tx = x + xx
                if m[yy, xx] and 0 <= tx < self.w:
                    self.a[ty, tx] = (*c[:3], 255)

    def clear(self, m, x, y):
        h, w = m.shape
        for yy in range(h):
            for xx in range(w):
                if m[yy, xx] and 0 <= y + yy < self.h and 0 <= x + xx < self.w:
                    self.a[y + yy, x + xx] = (0, 0, 0, 0)

    def speckle(self, x0, y0, x1, y1, colours, density, seed):
        for y in range(max(0, y0), min(self.h, y1 + 1)):
            for x in range(max(0, x0), min(self.w, x1 + 1)):
                if self.a[y, x, 3] and hnoise(x, y, seed) < density:
                    self.a[y, x, :3] = colours[int(hnoise(y, x, seed + 5) * len(colours)) % len(colours)]

    def img(self):
        return Image.fromarray(self.a)


def ring(m):
    """The one pixel ring just outside a mask, as a mask one pixel bigger on every side."""
    p = np.pad(m, 1)
    grown = p.copy()
    grown[1:, :] |= p[:-1, :]
    grown[:-1, :] |= p[1:, :]
    grown[:, 1:] |= p[:, :-1]
    grown[:, :-1] |= p[:, 1:]
    return grown & ~p


def arch_mask(w, h, k=0.72):
    """A pointed (two-centred) arch opening w px wide and h px tall, apex on row 0."""
    R = max(w * k, w / 2.0 + 0.6)
    half = w / 2.0
    head = math.sqrt(max(0.0, R * R - (R - half) ** 2))
    spring = min(h - 1, int(round(head)))
    m = np.zeros((h, w), dtype=bool)
    for y in range(h):
        if y >= spring:
            m[y, :] = True
            continue
        dy = spring - y + 0.5
        if dy >= R:
            continue
        xl = R - math.sqrt(R * R - dy * dy)
        x0 = int(math.floor(xl + 0.35))
        x1 = w - 1 - x0
        if x0 <= x1:
            m[y, x0:x1 + 1] = True
    return m


def octagon_mask(w, h, cut=None):
    """An octagon w x h with its corners cut by `cut` px."""
    cut = cut if cut is not None else int(min(w, h) * 0.29)
    m = np.zeros((h, w), dtype=bool)
    for y in range(h):
        for x in range(w):
            if x + y < cut or (w - 1 - x) + y < cut or x + (h - 1 - y) < cut or (w - 1 - x) + (h - 1 - y) < cut:
                continue
            m[y, x] = True
    return m


def ellipse_mask(w, h):
    m = np.zeros((h, w), dtype=bool)
    cx, cy = (w - 1) / 2.0, (h - 1) / 2.0
    for y in range(h):
        for x in range(w):
            if ((x - cx) / (w / 2.0)) ** 2 + ((y - cy) / (h / 2.0)) ** 2 <= 1.0:
                m[y, x] = True
    return m


def _merlons(pen, x0, x1, y_top, y_base, step=8, width=5, seed=0):
    """A row of stepped white merlons from x0 to x1: lit left faces, shaded right faces, ink outline."""
    x = x0
    while x + width - 1 <= x1:
        pen.r(x - 1, y_top - 1, x + width, y_base, INK)
        pen.r(x, y_top + 1, x + width - 1, y_base, WHITE)
        pen.r(x + 1, y_top, x + width - 2, y_top, WHITE)           # stepped top
        pen.p(x, y_top, INK); pen.p(x + width - 1, y_top, INK)
        pen.v_line(x, y_top + 1, y_base, WHITE_L)
        pen.v_line(x + width - 1, y_top + 1, y_base, WHITE_S)
        x += step


def _tile_strip(pen, x0, x1, y0, y1, seed=0, gold=True):
    """A band of blue tiles with a small white and gold star every 6 px, dark lines above and below."""
    pen.r(x0, y0, x1, y1, BLUE)
    pen.h_line(x0, x1, y0, BLUE_D); pen.h_line(x0, x1, y1, BLUE_D)
    mid = (y0 + y1) // 2
    for x in range(x0 + 2, x1 - 1, 6):
        pen.p(x, mid, WHITE_L)
        if y1 - y0 >= 4:
            pen.p(x, mid - 1, BLUE_L); pen.p(x, mid + 1, BLUE_L); pen.p(x - 1, mid, BLUE_L); pen.p(x + 1, mid, BLUE_L)
        if gold:
            pen.p(x + 3, mid, GOLD)


def _plaster(pen, x0, y0, x1, y1, seed, base=WHITE):
    """White lime plaster: soft dabs, faint seams, a lit left edge and a shaded right edge."""
    pen.r(x0, y0, x1, y1, base)
    pen.speckle(x0, y0, x1, y1, [_lit(base, 6), _dim(base, 6), _dim(base, 11)], 0.10, seed)
    rng = random.Random(seed)
    for _ in range(max(1, (x1 - x0) // 14)):
        sx, sy = rng.randint(x0 + 2, max(x0 + 3, x1 - 8)), rng.randint(y0 + 3, max(y0 + 4, y1 - 4))
        pen.h_line(sx, sx + rng.randint(3, 6), sy, _dim(base, 12))
    pen.r(x0, y0, x0 + 1, y1, WHITE_L)
    pen.r(x1 - 1, y0, x1, y1, WHITE_S)


def _opening(pen, x, base_y, w, h, kind='dark', frame=WHITE_S, seed=0, voussoir=False):
    """A pointed arch opening in a wall: ink rim, a lit frame, and inside it a dark recess, a lattice
    screen, a door, or nothing at all (kind='clear' leaves it see-through). base_y is the lowest row."""
    m = arch_mask(w, h)
    y = base_y - h + 1
    pen.mask(ring(m), x - 1, y - 1, INK)
    if voussoir:
        # alternating blue and white voussoirs round the arched head only, plain jambs below it
        t = 4 if w >= 24 else 3
        spring = int(np.argmax(m.all(axis=1)))
        outer = arch_mask(w + 2 * t, h + t)
        ox, oy = x - t, y - t
        cxx, cyy = (w + 2 * t) / 2.0, spring + t
        for yy in range(outer.shape[0]):
            for xx in range(outer.shape[1]):
                iy, ix = yy - t, xx - t
                inside = 0 <= iy < h and 0 <= ix < w and m[iy, ix]
                if not outer[yy, xx] or inside or iy > spring + 1:
                    continue
                a = math.atan2(cyy - yy, xx - cxx + 0.5)
                band = int(a / (math.pi / (7 if w < 40 else 11)))
                pen.p(ox + xx, oy + yy, BLUE if band % 2 else WHITE_L)
        rim = ring(outer)
        rim[spring + t + 3:, :] = False
        pen.mask(rim, ox - 1, oy - 1, INK)
        pen.mask(ring(m), x - 1, y - 1, INK)
    if kind == 'clear':
        pen.clear(m, x, y)
        return m
    if kind in ('dark', 'door', 'lantern', 'shelves'):
        for yy in range(h):
            t = yy / max(1, h - 1)
            row = m[yy]
            c = _mix(RECESS, RECESS_L, t * 0.8)
            for xx in range(w):
                if row[xx]:
                    pen.p(x + xx, y + yy, c)
        pen.v_line(x, y + h // 3, base_y, _mix(RECESS, (20, 16, 22), 0.5))          # shade on the left reveal
        pen.h_line(x, x + w - 1, base_y, _mix(RECESS_L, WHITE_D, 0.45))             # lit floor at the foot
    if kind == 'screen':
        for yy in range(h):
            for xx in range(w):
                if m[yy, xx]:
                    lattice = (xx + yy) % 4 == 0 or (xx - yy) % 4 == 0
                    pen.p(x + xx, y + yy, BEAM_L if lattice else (64, 40, 34))
        pen.v_line(x, y + 2, base_y, BEAM_D)
    if kind == 'lantern':
        cx = x + w // 2
        top = y + max(2, h // 5)
        pen.v_line(cx, y + 1, top, GOLD_D)
        pen.r(cx - 2, top + 1, cx + 2, top + 6, INK)
        pen.r(cx - 1, top + 2, cx + 1, top + 5, GOLD_L)
        pen.p(cx, top + 3, (255, 250, 210))
    if kind == 'shelves':
        for sy in range(y + h // 3, base_y - 2, 6):
            pen.h_line(x + 2, x + w - 3, sy, BEAM)
            pen.h_line(x + 2, x + w - 3, sy + 1, BEAM_D)
            for sx in range(x + 3, x + w - 4, 4):
                if hnoise(sx, sy, seed) < 0.8:
                    pen.r(sx, sy - 3, sx + 2, sy - 1, (236, 224, 196))
                    pen.p(sx + 1, sy - 2, (196, 58, 50) if hnoise(sy, sx, seed) < 0.3 else (150, 120, 90))
    if kind == 'door':
        dw = min(16 if w < 30 else 26, w - 4)
        dx = x + (w - dw) // 2
        dh = min(h - 4, 26)
        dm = arch_mask(dw, dh, 0.6)
        pen.mask(ring(dm), dx - 1, base_y - dh, INK)
        for yy in range(dh):
            for xx in range(dw):
                if dm[yy, xx]:
                    c = (150, 96, 60) if (xx // 4) % 2 == 0 else (138, 86, 54)
                    if xx in (0, dw // 2):
                        c = BEAM_D
                    pen.p(dx + xx, base_y - dh + 1 + yy, c)
        for sy in range(base_y - dh + 8, base_y - 1, 5):
            for sx in (dx + 2, dx + dw - 3):
                pen.p(sx, sy, GOLD)
        pen.p(dx + dw // 2 + 2, base_y - dh // 2, GOLD_L)
    return m


def _hood(pen, m, x, y, rows, rays=13):
    """A fluted half-dome in the head of an arch opening (mask m drawn at (x, y)): rays fanning out from
    the middle of row `rows`, lit flutes on the left, shaded on the right, a dark scalloped lower edge."""
    h, w = m.shape
    cx = w / 2.0
    for yy in range(min(rows, h)):
        for xx in range(w):
            if not m[yy, xx]:
                continue
            a = math.atan2(rows - yy, xx + 0.5 - cx)
            band = int(a / (math.pi / rays))
            frac = (a / (math.pi / rays)) % 1.0
            lit = 1.0 - a / math.pi
            base = WHITE_S if band % 2 == 0 else WHITE_D
            c = _mix(base, RECESS_L, 0.15 + 0.5 * (yy / float(rows)) * (0.6 + 0.4 * lit))
            if frac < 0.12:
                c = _dim(c, 22)
            pen.p(x + xx, y + yy, c)
    for xx in range(w):
        if m[min(rows, h - 1), xx]:
            dip = int(1.5 + 1.5 * math.cos((xx + 0.5 - cx) / (w / float(rays)) * math.pi))
            for k in range(dip):
                pen.p(x + xx, y + rows + k, RECESS)
            pen.p(x + xx, y + rows + dip, INK)


def _plinth(pen, x0, x1, y):
    """A marble plinth along the foot of a wall: two lit rows, a dark joint, the ink base line."""
    pen.r(x0, y - 3, x1, y - 1, WHITE_S)
    pen.h_line(x0, x1, y - 3, WHITE_L)
    for x in range(x0 + 6, x1 - 1, 11):
        pen.v_line(x, y - 2, y - 1, WHITE_D)
    pen.h_line(x0, x1, y, INK)


def _dome(pen, cx, base_y, w, h, seed=0, ribs=True, finial=True, drum=0):
    """A white dome: lit on the upper left, shaded on the right, faint ribs, a gold finial on top and an
    optional drum of small arched windows under it."""
    if drum:
        dx0, dx1 = cx - w // 2 + 3, cx + w // 2 - 3
        pen.r(dx0 - 1, base_y - drum - 1, dx1 + 1, base_y, INK)
        _plaster(pen, dx0, base_y - drum, dx1, base_y - 1, seed + 3)
        for x in range(dx0 + 4, dx1 - 5, 8):
            _opening(pen, x, base_y - 3, 4, max(5, drum - 6), 'dark')
        base_y -= drum
    m = ellipse_mask(w, h * 2)[:h]
    x0, y0 = cx - w // 2, base_y - h
    pen.mask(ring(m), x0 - 1, y0 - 1, INK)
    for yy in range(h):
        for xx in range(w):
            if not m[yy, xx]:
                continue
            nx, ny = (xx - w / 2.0) / (w / 2.0), (h - yy) / float(h)
            light = -nx * 0.55 + ny * 0.35
            c = WHITE if light > -0.1 else WHITE_S
            if light > 0.32:
                c = WHITE_L
            if light < -0.42:
                c = WHITE_D
            pen.p(x0 + xx, y0 + yy, c)
    if ribs:
        for k in (-2, -1, 1, 2):
            for yy in range(h):
                t = yy / float(h)
                xx = int(round(w / 2.0 + k * (w / 6.0) * math.sin(t * math.pi / 2) ** 0.8))
                if 0 <= xx < w and m[yy, xx] and yy > 2:
                    pen.p(x0 + xx, y0 + yy, _dim(tuple(pen.a[y0 + yy, x0 + xx, :3]) if 0 <= y0 + yy < pen.h and 0 <= x0 + xx < pen.w else WHITE, 12))
    pen.h_line(x0, x0 + w - 1, base_y, INK)
    if finial:
        pen.r(cx - 1, y0 - 6, cx + 1, y0, INK)
        pen.v_line(cx, y0 - 5, y0, GOLD)
        pen.r(cx - 2, y0 - 3, cx + 2, y0 - 2, INK); pen.h_line(cx - 1, cx + 1, y0 - 3, GOLD_L); pen.h_line(cx - 1, cx + 1, y0 - 2, GOLD)
        pen.p(cx, y0 - 7, GOLD_L)


# ----------------------------------------------------------------------------- walls and gates
def palace_wall(n=4, seed=0, posts=4):
    """A white crenellated palace wall n squares long, 44 px tall: stepped merlons, a cornice, a plastered
    face with a blue tile band, a pilaster with a gold ball every `posts` squares and a marble plinth.
    Solid along its bottom row; nobody is meant to stand in the two rows behind it."""
    W, H = n * 16, 44
    pen = Pen(W, H)
    _merlons(pen, 2, W - 3, 2, 10, step=8, width=5)
    pen.r(0, 10, W - 1, 13, INK)
    pen.r(0, 11, W - 1, 11, WHITE_L); pen.r(0, 12, W - 1, 12, WHITE_S)
    _plaster(pen, 1, 14, W - 2, 39, seed)
    _tile_strip(pen, 1, W - 2, 17, 21, seed)
    pen.h_line(1, W - 2, 22, WHITE_D)
    _plinth(pen, 1, W - 2, 40)
    pen.v_line(0, 10, 40, INK); pen.v_line(W - 1, 10, 40, INK)
    if posts:
        for i in range(0, n, posts):
            if i == 0 and n > posts:
                continue
            x = i * 16 + 5
            pen.r(x - 1, 4, x + 6, 40, INK)
            pen.r(x, 6, x + 5, 39, WHITE)
            pen.v_line(x, 6, 39, WHITE_L); pen.v_line(x + 5, 6, 39, WHITE_S)
            pen.r(x - 1, 4, x + 6, 6, INK); pen.h_line(x, x + 5, 5, WHITE_L)
            pen.r(x + 1, 0, x + 4, 3, INK); pen.r(x + 2, 1, x + 3, 2, GOLD); pen.p(x + 2, 1, GOLD_L)
            _tile_strip(pen, x, x + 5, 17, 21, seed + i, gold=False)
    for x in range(W):
        pen.p(x, 41, (40, 20, 16, 100))
    return pen.img(), meta('palace-wall-%d' % n, pen.img(), solid=[(i, 0) for i in range(n)], anchor=40,
                           notes='White crenellated wall, solid along its foot.')


def wall_side(n=4, seed=0):
    """A white wall running north to south, n squares: its walkway seen from above with merlon tops on
    both edges, and at its south end the plastered face. Image 16 x (n*16 + 28); place its top at the
    first row minus 28 px. Solid on all n squares."""
    W, H = 16, n * 16 + 28
    pen = Pen(W, H)
    top = n * 16
    pen.r(1, 0, 14, top + 1, INK)
    pen.r(2, 0, 13, top, WHITE_S)
    pen.speckle(2, 0, 13, top, [_dim(WHITE_S, 8), _lit(WHITE_S, 6)], 0.12, seed)
    for y in range(1, top, 8):
        for x0 in (2, 11):
            pen.r(x0, y, x0 + 2, y + 4, WHITE_L if x0 == 2 else WHITE)
            pen.h_line(x0, x0 + 2, y + 5, WHITE_D)
    _plaster(pen, 2, top + 2, 13, H - 5, seed)
    _tile_strip(pen, 2, 13, top + 6, top + 9, seed, gold=False)
    _plinth(pen, 2, 13, H - 4)
    pen.v_line(1, top, H - 4, INK); pen.v_line(14, top, H - 4, INK)
    for y in range(4, H - 4):
        pen.p(15, y, (40, 20, 16, 70))
    return pen.img(), meta('wall-side-%d' % n, pen.img(), solid=[(0, i) for i in range(n)], anchor=H - 4,
                           notes='North-south white wall; top at first row minus 28 px.')


def wall_tower(seed=0):
    """A corner tower, 2 squares wide and 76 px tall: a plastered shaft with a slit window, a tile band,
    merlons and a small ribbed dome with a gold finial on top. Solid on its 2x2 foot."""
    W, H = 32, 76
    pen = Pen(W, H)
    pen.r(1, 30, 30, 73, INK)
    _plaster(pen, 2, 31, 29, 72, seed)
    _tile_strip(pen, 2, 29, 36, 40, seed)
    _opening(pen, 13, 58, 6, 12, 'dark')
    _tile_strip(pen, 2, 29, 62, 64, seed + 1, gold=False)
    _plinth(pen, 2, 29, 73)
    _merlons(pen, 2, 29, 22, 30, step=7, width=5)
    pen.r(0, 28, 31, 31, INK); pen.h_line(1, 30, 29, WHITE_L); pen.h_line(1, 30, 30, WHITE_S)
    _dome(pen, 16, 22, 18, 12, seed, ribs=True)
    for x in range(W):
        pen.p(x, 74, (40, 20, 16, 100))
    return pen.img(), meta('wall-tower', pen.img(), solid=[(0, 0), (1, 0), (0, 1), (1, 1)], anchor=73,
                           notes='Corner tower, solid 2x2 at its foot.')


def gatehouse(seed=0):
    """The great gatehouse, 10 squares wide and 112 px tall: two towers with domed kiosks and arched
    windows either side of a tall pointed archway with blue and white voussoirs, a carved panel over it
    (shapes, not letters) and merlons along the top. The archway is see-through below its head, so the
    player walking through shows in it. Towers solid (3 squares each, 7 rows), the middle 4 squares open."""
    W, H = 160, 112
    pen = Pen(W, H)
    base = 109
    # the middle block over the passage
    pen.r(47, 26, 112, base + 1, INK)
    _plaster(pen, 48, 27, 111, base, seed + 1)
    _merlons(pen, 50, 109, 18, 26, step=8, width=5)
    pen.r(47, 25, 112, 28, INK); pen.h_line(48, 111, 26, WHITE_L); pen.h_line(48, 111, 27, WHITE_S)
    # the carved panel: a gold frame round a blue field with flowing strokes (no real letters)
    pen.r(57, 31, 102, 45, INK)
    pen.r(58, 32, 101, 44, GOLD_D); pen.r(59, 33, 100, 43, BLUE_D)
    for k, x in enumerate(range(62, 98, 7)):
        pen.h_line(x, x + 5, 40, GOLD_L)
        pen.v_line(x + (k % 3), 35, 40, GOLD_L)
        pen.p(x + 4, 37 - (k % 2), GOLD)
    pen.h_line(60, 99, 42, GOLD)
    # the archway: voussoirs, a dark head, open below
    m = _opening(pen, 52, base, 56, 62, 'dark', voussoir=True)
    head = 26
    _hood(pen, m, 52, base - 62 + 1, head - 4)
    clear = m.copy()
    clear[:head] = False
    pen.clear(clear, 52, base - 62 + 1)
    pen.h_line(52, 107, base - 62 + head, _mix(RECESS, WHITE_D, 0.3))
    # the towers
    for tx in (0, 112):
        pen.r(tx + 1, 34, tx + 46, base + 1, INK)
        _plaster(pen, tx + 2, 35, tx + 45, base, seed + tx)
        pen.v_line(tx + 2 + (43 if tx else 0), 35, base, WHITE_S if not tx else WHITE_L)
        _tile_strip(pen, tx + 2, tx + 45, 44, 49, seed + tx)
        _opening(pen, tx + 17, 82, 12, 24, 'screen')
        _tile_strip(pen, tx + 2, tx + 45, 90, 92, seed + tx + 1, gold=False)
        _plinth(pen, tx + 2, tx + 45, base + 1)
        _merlons(pen, tx + 3, tx + 44, 26, 34, step=7, width=5)
        pen.r(tx + 1, 32, tx + 46, 35, INK); pen.h_line(tx + 2, tx + 45, 33, WHITE_L); pen.h_line(tx + 2, tx + 45, 34, WHITE_S)
        # a small domed kiosk on the tower roof
        kx = tx + 12
        pen.r(kx - 1, 12, kx + 24, 27, INK)
        _plaster(pen, kx, 13, kx + 23, 26, seed + kx)
        for ox in (kx + 3, kx + 13):
            _opening(pen, ox, 25, 7, 10, 'dark')
        pen.r(kx - 2, 10, kx + 25, 12, INK); pen.h_line(kx - 1, kx + 24, 11, WHITE_L)
        _dome(pen, kx + 12, 10, 22, 9, seed)
    for x in range(W):
        if not 52 <= x < 108:
            pen.p(x, base + 2, (40, 20, 16, 110))
    img = pen.img()
    solid = [(x, y) for y in range(7) for x in list(range(0, 3)) + list(range(7, 10))]
    return img, meta('gatehouse', img, solid=solid, anchor=base + 1, passage=[3, 4, 5, 6],
                     notes='Great gatehouse; towers solid, the middle four squares are the open passage.')


def arch_gate(w_sq=4, seed=0):
    """An inner gate between two courts: two white piers and a tall pointed arch with blue and white
    voussoirs over a passage w_sq squares wide, a fluted hood in its head and see-through below it (so
    whoever walks through shows in the arch), merlons and a tile band. Image (w_sq + 2) squares wide and
    80 px tall; the piers are solid on the bottom row."""
    W, H = (w_sq + 2) * 16, 80
    pen = Pen(W, H)
    base = 77
    ow = w_sq * 16 - 8
    ox = 20
    oh = 60
    pen.r(1, 8, W - 2, base + 1, INK)
    _plaster(pen, 2, 9, W - 3, base, seed)
    _merlons(pen, 4, W - 5, 1, 9, step=8, width=5)
    pen.r(1, 8, W - 2, 11, INK); pen.h_line(2, W - 3, 9, WHITE_L); pen.h_line(2, W - 3, 10, WHITE_S)
    _tile_strip(pen, 2, W - 3, 12, 15, seed, gold=False)
    for px in (2, W - 17):
        _tile_strip(pen, px, px + 14, 40, 43, seed + px)
    m = _opening(pen, ox, base, ow, oh, 'dark', voussoir=True)
    head = 15
    _hood(pen, m, ox, base - oh + 1, head - 4, rays=9)
    clear = m.copy()
    clear[:head] = False
    pen.clear(clear, ox, base - oh + 1)
    _plinth(pen, 2, 17, base + 1)
    _plinth(pen, W - 18, W - 3, base + 1)
    for x in list(range(0, 19)) + list(range(W - 19, W)):
        pen.p(x, base + 2, (40, 20, 16, 100))
    img = pen.img()
    return img, meta('arch-gate', img, solid=[(0, 4), (w_sq + 1, 4)], anchor=base + 1,
                     notes='Inner gate; piers solid, the passage between them open.')


# ----------------------------------------------------------------------------- arcades and halls
def arcade(bays=('open', 'door', 'open'), seed=0, tall=False):
    """A white arcade (a portico), each bay 3 squares wide: a parapet with merlons, a tile frieze and
    pointed arches on slim columns with gold capitals. A bay is 'open' (a shaded walk with a hanging
    lantern), 'door' (a carved door in the middle square), 'screen' (a wooden lattice) or 'shelves'
    (pigeonholes of scrolls). Solid on every square it covers except each door square (the middle
    column of a door bay, bottom row). 64 px tall, or 80 with tall=True."""
    n = len(bays)
    W, H = n * 48, 80 if tall else 64
    pen = Pen(W, H)
    base = H - 3
    top = H - 64
    pen.r(0, top + 8, W - 1, base + 1, INK)
    _merlons(pen, 3, W - 4, top + 1, top + 9, step=8, width=5)
    pen.r(0, top + 8, W - 1, top + 11, INK)
    pen.h_line(1, W - 2, top + 9, WHITE_L); pen.h_line(1, W - 2, top + 10, WHITE_S)
    _plaster(pen, 1, top + 12, W - 2, base, seed)
    _tile_strip(pen, 1, W - 2, top + 14, top + 19, seed)
    pen.h_line(1, W - 2, top + 20, WHITE_D)
    doors = []
    for i, kind in enumerate(bays):
        bx = i * 48
        _opening(pen, bx + 7, base - 3, 34, H - 31 - top if not tall else 46, 'lantern' if kind == 'open' else kind, seed=seed + i)
        if kind == 'door':
            doors.append((i * 3 + 1, H // 16 - 1))
    for i in range(n + 1):                                    # columns between the bays
        x = min(W - 5, max(0, i * 48 - 2))
        pen.r(x, top + 24, x + 4, base - 2, INK)
        pen.r(x + 1, top + 26, x + 3, base - 3, WHITE)
        pen.v_line(x + 1, top + 26, base - 3, WHITE_L)
        pen.v_line(x + 3, top + 26, base - 3, WHITE_S)
        pen.r(x, top + 23, x + 4, top + 25, GOLD); pen.h_line(x, x + 4, top + 23, GOLD_L)
        pen.r(x, base - 3, x + 4, base - 2, WHITE_D)
    _plinth(pen, 1, W - 2, base)
    for x in range(W):
        pen.p(x, base + 1, (40, 20, 16, 100))
    img = pen.img()
    rows = H // 16
    solid = [(x, y) for x in range(n * 3) for y in range(rows) if (x, y) not in doors]
    return img, meta('arcade', img, solid=solid, anchor=base, doors=doors, notes='Arcade; doors at %s.' % doors)


def column(seed=0):
    """A freestanding white marble column, 16x44: a square base, a lit shaft, a gold ring under a carved
    capital and a small abacus. Solid on its square."""
    pen = Pen(16, 44)
    pen.r(3, 2, 12, 5, INK); pen.r(4, 3, 11, 4, WHITE_L)
    pen.r(4, 6, 11, 9, INK); pen.r(5, 6, 10, 8, WHITE); pen.h_line(5, 10, 6, WHITE_L)
    pen.r(5, 10, 10, 11, INK); pen.h_line(6, 9, 10, GOLD_L); pen.h_line(6, 9, 11, GOLD)
    pen.r(5, 12, 10, 37, INK)
    pen.r(6, 12, 9, 37, WHITE); pen.v_line(6, 12, 37, WHITE_L); pen.v_line(9, 12, 37, WHITE_S)
    pen.r(3, 37, 12, 41, INK); pen.r(4, 38, 11, 40, WHITE_S); pen.h_line(4, 11, 38, WHITE_L)
    for x in range(2, 15):
        pen.p(x, 42, (40, 20, 16, 90))
    return pen.img(), meta('column', pen.img(), solid=[(0, 0)], anchor=41, foot=(3, 13), notes='Marble column.')


def hall(w_sq=6, door_col=2, rows=5, seed=0, dome=False, portal=True, windows='dark', canopy=None, upper=False, door_w=1):
    """A white palace hall w_sq squares wide and `rows` squares deep: a flat roof with merlons, a plastered
    face with a tile frieze, pointed windows ('dark' or 'screen'), a raised portal round the door (door_w
    squares wide from door_col), an optional dome on the roof, an optional cloth canopy over the door (a
    colour) and an optional upper row of small windows. Solid on every square except the door squares."""
    W, H = w_sq * 16, rows * 16
    pen = Pen(W, H)
    base = H - 3
    face = H - 48 if not upper else H - 64
    roof_top = 10
    pen.r(0, roof_top, W - 1, face, INK)
    deck = (230, 224, 212)
    pen.r(2, roof_top + 2, W - 3, face - 2, deck)
    for y in range(roof_top + 2, face - 1):
        for x in range(2, W - 2):
            if (y - roof_top) % 8 == 0 or (x + ((y - roof_top) // 8) * 4) % 12 == 0:
                pen.p(x, y, _dim(deck, 9))
    pen.speckle(2, roof_top + 2, W - 3, face - 2, [_dim(deck, 6), _lit(deck, 6)], 0.06, seed)
    pen.r(2, roof_top + 2, W - 3, roof_top + 3, WHITE_L)
    pen.r(2, roof_top + 2, 3, face - 2, WHITE_L)
    pen.r(2, roof_top + 4, W - 3, roof_top + 5, _dim(deck, 14))
    dcx = door_col * 16 + door_w * 8
    depth = face - roof_top
    if dome:
        drum = 10 if depth > 40 else 0
        dh = min(face - 4 - 9 - drum, 34 if depth > 32 else 24)
        _dome(pen, dcx, face - 4, min(W - 24, 40 + door_w * 14), dh, seed, drum=drum)
    elif depth > 32 and W >= 96:                                # a raised clerestory set back on the roof
        cx0, cx1 = 12, W - 13
        cy0, cy1 = roof_top + 6, face - 12
        pen.r(cx0 - 1, cy0 - 1, cx1 + 1, cy1 + 1, INK)
        pen.r(cx0, cy0, cx1, cy0 + 5, WHITE_S); pen.h_line(cx0, cx1, cy0, WHITE_L)
        _merlons(pen, cx0 + 2, cx1 - 2, cy0 + 2, cy0 + 8, step=7, width=4)
        _plaster(pen, cx0, cy0 + 8, cx1, cy1, seed + 11)
        for x in range(cx0 + 5, cx1 - 6, 9):
            _opening(pen, x, cy1 - 2, 4, 7, 'dark')
        pen.h_line(cx0, cx1, cy1 + 2, _dim(deck, 20))
    if not dome and W >= 64 and 20 <= depth <= 40:                  # a small stair kiosk and pots on the roof
        kx = 6 if door_col * 16 > W // 2 else W - 18
        pen.r(kx - 1, roof_top + 4, kx + 11, roof_top + 17, INK)
        _plaster(pen, kx, roof_top + 8, kx + 10, roof_top + 16, seed + 13)
        _opening(pen, kx + 3, roof_top + 16, 5, 7, 'dark')
        _dome(pen, kx + 5, roof_top + 8, 10, 5, seed, ribs=False)
    if W >= 64 and depth >= 16:
        for px in ((W - 26, W - 18) if door_col * 16 <= W // 2 else (9, 17)):
            pen.r(px, face - 12, px + 4, face - 7, INK)
            pen.r(px + 1, face - 11, px + 3, face - 8, (198, 112, 70)); pen.v_line(px + 1, face - 11, face - 8, (232, 152, 100))
            pen.r(px, face - 15, px + 4, face - 12, (70, 130, 70)); pen.p(px + 1, face - 15, (130, 186, 96))
    _merlons(pen, 3, W - 4, face - 8, face, step=8, width=5)
    pen.r(0, face, W - 1, face + 3, INK); pen.h_line(1, W - 2, face + 1, WHITE_L); pen.h_line(1, W - 2, face + 2, WHITE_S)
    _plaster(pen, 1, face + 4, W - 2, base, seed + 1)
    pen.v_line(0, face, base + 1, INK); pen.v_line(W - 1, face, base + 1, INK)
    _tile_strip(pen, 1, W - 2, face + 6, face + 10, seed)
    half = 17 + (door_w - 1) * 6 if portal else 8 * door_w
    px0, px1 = dcx - half, dcx + half - 1
    if upper:
        for i in range(w_sq):
            if not (px0 - 4 <= i * 16 + 8 <= px1 + 4):
                _opening(pen, i * 16 + 5, face + 26, 6, 10, 'dark')
    for i in range(w_sq):
        if i * 16 + 14 < px0 - 1 or i * 16 + 2 > px1 + 1:
            _opening(pen, i * 16 + 3, base - 6, 10, 20, windows, seed=seed + i)
            pen.r(i * 16 + 2, base - 5, i * 16 + 13, base - 4, WHITE_D)
    ow = 24 + (door_w - 1) * 10
    if portal:
        ptop = face - 6
        pen.r(px0 - 1, ptop - 1, px1 + 1, base + 1, INK)
        _plaster(pen, px0, ptop, px1, base, seed + 7)
        pen.r(px0 + 2, ptop + 2, px1 - 2, ptop + 5, GOLD_D); pen.h_line(px0 + 3, px1 - 3, ptop + 3, GOLD_L)
        _merlons(pen, px0 + 2, px1 - 2, ptop - 6, ptop, step=7, width=4)
        _opening(pen, dcx - ow // 2, base, ow, base - ptop - 9, 'door', voussoir=True)
    else:
        _opening(pen, dcx - 8 * door_w, base, 16 * door_w, 26, 'door')
    if canopy:
        cx0, cx1, cy = dcx - 12, dcx + 11, base - 30
        for x in range(cx0, cx1 + 1):
            c = canopy if ((x - cx0) // 4) % 2 == 0 else CLOTH_CREAM
            pen.v_line(x, cy, cy + 3, _lit(c, 8))
            pen.p(x, cy + 4, _dim(c, 30) if x % 4 else INK)
        pen.h_line(cx0 - 1, cx1 + 1, cy - 1, INK)
        pen.h_line(cx0, cx1, cy + 5, INK)
    _plinth(pen, 1, W - 2, base + 1)
    for x in range(W):
        pen.p(x, base + 2, (40, 20, 16, 100))
    img = pen.img()
    doors = [(door_col + k, rows - 1) for k in range(door_w)]
    solid = [(x, y) for x in range(w_sq) for y in range(rows) if (x, y) not in doors]
    return img, meta('hall', img, solid=solid, anchor=base + 1, door=doors[0], doors=doors,
                     notes='White hall, doors %s.' % doors)


def audience_front(seed=0):
    """The audience hall, 16 squares wide and 10 deep (short enough to be seen whole from its door on a
    laptop screen): a ribbed dome on a drum of windows behind a tall portal (an iwan with a deep pointed
    arch and a fluted hood, blue tile frame, gold band and two slim turrets), two arcaded wings with
    lattice windows above and shaded arches below, small domes on the wings and slim corner towers.
    Great double doors on squares (7, 9) and (8, 9); solid elsewhere."""
    W, H = 256, 160
    pen = Pen(W, H)
    base = H - 3
    _dome(pen, 128, 46, 104, 32, seed, ribs=True, drum=10)
    wings = ((10, 92, (16, 31, 46, 61, 76), (15, 35, 55)), (163, 245, (171, 186, 201, 216, 231), (185, 205, 225)))
    for wx0, wx1, windows, arches in wings:
        pen.r(wx0 - 1, 50, wx1 + 1, base + 1, INK)
        pen.r(wx0, 52, wx1, 60, WHITE_S)
        _merlons(pen, wx0 + 2, wx1 - 2, 54, 62, step=8, width=5)
        pen.r(wx0 - 1, 62, wx1 + 1, 65, INK); pen.h_line(wx0, wx1, 63, WHITE_L); pen.h_line(wx0, wx1, 64, WHITE_S)
        _plaster(pen, wx0, 66, wx1, base, seed + wx0)
        _tile_strip(pen, wx0, wx1, 68, 72, seed + wx0)
        for x in windows:
            _opening(pen, x, 96, 9, 18, 'screen')
        _tile_strip(pen, wx0, wx1, 101, 104, seed + wx0 + 1, gold=False)
        for x in arches:
            _opening(pen, x, base - 3, 16, 40, 'lantern')
        _plinth(pen, wx0, wx1, base + 1)
        _dome(pen, (wx0 + wx1 + 1) // 2, 52, 30, 16, seed + wx0, ribs=True)
    for tx in (0, 244):
        pen.r(tx, 30, tx + 11, base + 1, INK)
        _plaster(pen, tx + 1, 31, tx + 10, base, seed + tx)
        _tile_strip(pen, tx + 1, tx + 10, 68, 72, seed)
        _opening(pen, tx + 4, 60, 4, 10, 'dark')
        _opening(pen, tx + 4, 120, 4, 12, 'dark')
        pen.r(tx - 1, 28, tx + 12, 31, INK); pen.h_line(tx, tx + 11, 29, WHITE_L)
        _dome(pen, tx + 6, 28, 12, 10, seed + tx, ribs=False)
        _plinth(pen, tx + 1, tx + 10, base + 1)
    px0, px1 = 88, 167
    pen.r(px0 - 1, 36, px1 + 1, base + 1, INK)
    _plaster(pen, px0, 37, px1, base, seed + 5)
    _merlons(pen, px0 + 3, px1 - 3, 28, 36, step=8, width=5)
    pen.r(px0 - 1, 36, px1 + 1, 39, INK); pen.h_line(px0, px1, 37, WHITE_L); pen.h_line(px0, px1, 38, WHITE_S)
    pen.r(px0 + 4, 42, px1 - 4, 54, INK); pen.r(px0 + 5, 43, px1 - 5, 53, GOLD_D); pen.r(px0 + 6, 44, px1 - 6, 52, BLUE_D)
    for k, x in enumerate(range(px0 + 9, px1 - 9, 8)):
        pen.h_line(x, x + 6, 50, GOLD_L); pen.v_line(x + (k % 3) * 2, 45, 50, GOLD_L); pen.p(x + 5, 47, GOLD)
    pen.r(px0 + 7, 58, px1 - 7, base - 2, INK)
    pen.r(px0 + 8, 59, px1 - 8, base - 2, BLUE)
    for y in range(60, base - 2, 4):
        for x in range(px0 + 9, px1 - 8, 4):
            pen.p(x + (y // 4) % 2 * 2, y, BLUE_L)
    aw = px1 - px0 - 27
    ah = 90
    m = _opening(pen, px0 + 14, base - 2, aw, ah, 'dark', voussoir=False)
    _hood(pen, m, px0 + 14, base - 2 - ah + 1, 30, rays=15)
    dw, dh = 30, 42
    dx = 128 - dw // 2
    dm = arch_mask(dw, dh, 0.6)
    pen.mask(ring(dm), dx - 1, base - 2 - dh, INK)
    for yy in range(dh):
        for xx in range(dw):
            if dm[yy, xx]:
                c = (150, 96, 60) if (xx // 3) % 2 == 0 else (136, 84, 52)
                if xx in (dw // 2 - 1, dw // 2):
                    c = BEAM_D
                pen.p(dx + xx, base - 2 - dh + 1 + yy, c)
    for sy in range(base - dh + 6, base - 4, 5):
        for sx in (dx + 3, dx + dw // 2 - 4, dx + dw // 2 + 3, dx + dw - 4):
            pen.p(sx, sy, GOLD)
    for tx in (px0 - 4, px1 - 3):
        pen.r(tx, 25, tx + 7, base + 1, INK)
        pen.r(tx + 1, 26, tx + 6, base, WHITE); pen.v_line(tx + 1, 26, base, WHITE_L); pen.v_line(tx + 6, 26, base, WHITE_S)
        for y in (46, 86, 126):
            pen.r(tx, y, tx + 7, y + 2, GOLD); pen.h_line(tx, tx + 7, y, GOLD_L)
        _dome(pen, tx + 4, 25, 10, 7, seed + tx, ribs=False)
    _plinth(pen, px0, px1, base + 1)
    for x in range(W):
        pen.p(x, base + 2, (40, 20, 16, 110))
    img = pen.img()
    doors = [(7, 9), (8, 9)]
    solid = [(x, y) for x in range(16) for y in range(10) if (x, y) not in doors]
    return img, meta('audience-front', img, solid=solid, anchor=base + 1, door=doors[0], doors=doors,
                     notes='Audience hall, doors (7, 9) and (8, 9).')


def pavilion(seed=0):
    """A white garden pavilion, 3 squares wide and 4 deep: a ribbed dome with a gold finial on four slim
    columns, a raised step, cushions inside and a lattice screen at the back. Solid on all squares."""
    W, H = 48, 64
    pen = Pen(W, H)
    base = 61
    pen.r(2, 28, 45, 31, INK); pen.r(3, 29, 44, 30, WHITE_L)
    _tile_strip(pen, 3, 44, 31, 34, seed)
    pen.h_line(2, 45, 35, INK)
    _dome(pen, 24, 28, 34, 20, seed, ribs=True)
    _opening(pen, 8, 52, 32, 16, 'screen')
    pen.r(6, 50, 41, 55, INK)
    pen.r(7, 51, 40, 54, CLOTH_RED); pen.h_line(7, 40, 51, _lit(CLOTH_RED, 22))
    for x in range(9, 40, 8):
        pen.r(x, 48, x + 5, 51, INK); pen.r(x + 1, 49, x + 4, 50, CLOTH_TEAL if x % 16 else CLOTH_GOLD)
    for x in (3, 41):
        pen.r(x, 36, x + 3, base - 3, INK)
        pen.r(x + 1, 36, x + 2, base - 3, WHITE); pen.v_line(x + 1, 36, base - 3, WHITE_L)
        pen.r(x, 36, x + 3, 37, GOLD)
    pen.r(1, base - 4, 46, base + 1, INK)
    pen.r(2, base - 3, 45, base - 2, WHITE_L); pen.r(2, base - 1, 45, base, WHITE_S)
    for x in range(W):
        pen.p(x, base + 2, (40, 20, 16, 100))
    img = pen.img()
    return img, meta('pavilion', img, solid=[(x, y) for x in range(3) for y in range(4)], anchor=base + 1, notes='Garden pavilion.')


# ----------------------------------------------------------------------------- water
def reflecting_pool(w_sq=12, h_sq=3, frame=0, seed=1):
    """A long pool with a white marble kerb, deep blue water with a sky-light band near the far kerb,
    soft streaks of the white walls reflected in it and ripples that drift with frame (0 to 3).
    Flat (drawn on the ground); solid on every square."""
    W, H = w_sq * 16, h_sq * 16
    pen = Pen(W, H)
    pen.r(0, 0, W - 1, H - 1, INK)
    pen.r(1, 1, W - 2, H - 2, WHITE)
    pen.r(1, 1, W - 2, 2, WHITE_L); pen.r(1, 1, 2, H - 2, WHITE_L)
    pen.r(1, H - 4, W - 2, H - 2, WHITE_S); pen.h_line(1, W - 2, H - 2, WHITE_D)
    for x in range(8, W - 4, 16):
        pen.v_line(x, 1, 3, WHITE_D); pen.v_line(x, H - 4, H - 2, WHITE_D)
    x0, y0, x1, y1 = 4, 4, W - 5, H - 5
    pen.r(x0 - 1, y0 - 1, x1 + 1, y1 + 1, INK)
    for y in range(y0, y1 + 1):
        t = (y - y0) / max(1, (y1 - y0))
        c = _mix(WATER_SHADE, WATER_DEEP, min(1.0, t * 2.2)) if t < 0.45 else _mix(WATER_DEEP, (44, 120, 156), (t - 0.45) * 1.6)
        pen.h_line(x0, x1, y, c)
    pen.h_line(x0, x1, y0, _dim(WATER_SHADE, 10)); pen.h_line(x0, x1, y0 + 1, WATER_SHADE)
    pen.r(x0, y0 + 2, x1, y0 + 3, (70, 150, 176))                          # sky light along the far kerb
    rng = random.Random(seed)
    for x in range(x0 + 11, x1 - 6, 37 + (seed % 3) * 6):                    # a few soft reflections
        top = y0 + 5 + rng.randint(0, 2)
        for k in range(min(10, max(3, (y1 - top) - 2))):
            if (k + frame) % 4 not in (0,):
                pen.p(x, top + k, _mix(_mix(WATER_DEEP, WATER, 0.4), WHITE, 0.14))
    for i in range(0, (x1 - x0) * (y1 - y0) // 240 + 3):                  # a few slow ripples
        rx = x0 + 3 + int(hnoise(i, 1, seed) * (x1 - x0 - 8))
        ry = y0 + 6 + int(hnoise(i, 2, seed) * max(1, (y1 - y0 - 8)))
        rx = x0 + 3 + (rx - x0 + frame) % max(4, (x1 - x0 - 8))
        pen.h_line(rx, rx + 2, ry, WATER_LIGHT if (i + frame) % 3 else (96, 182, 204))
    img = pen.img()
    return img, meta('pool', img, anchor=H, water=[(x, y) for x in range(w_sq) for y in range(h_sq)], notes='Reflecting pool, 4 frames, flat.')


def rill(n=6, vertical=False, frame=0, dry=False, seed=2, caps=(False, False)):
    """A narrow marble water channel n squares long (16 px across): white kerbs lit on the top and left,
    water whose ripples move with frame along the channel, or, dry, a bare stone bed with silt, cracks
    and a fallen leaf. caps=(start, end) closes either end with a marble cap. Flat; solid."""
    L = n * 16
    pen = Pen(L, 16)
    for x in range(L):
        pen.p(x, 0, INK)
        pen.p(x, 1, WHITE_L); pen.p(x, 2, WHITE); pen.p(x, 3, WHITE_D)
        pen.p(x, 12, WHITE_S); pen.p(x, 13, WHITE_D); pen.p(x, 14, WHITE); pen.p(x, 15, INK)
        if x % 16 == 0:
            pen.p(x, 1, WHITE_D); pen.p(x, 14, WHITE_D)
        for y in range(4, 12):
            if dry:
                c = (206, 180, 140) if (y + x // 3) % 5 else (192, 164, 124)
                if hnoise(x, y, seed) < 0.05:
                    c = (172, 144, 108)
                if y == 4:
                    c = (176, 150, 112)
            else:
                c = _mix(WATER, WATER_DEEP, 0.25 + (y - 4) / 8.0 * 0.5)
                if y in (4, 5):
                    c = WATER_SHADE
            pen.p(x, y, c)
    if dry:
        rng = random.Random(seed)
        for _ in range(n * 2):
            x = rng.randint(2, L - 4)
            y = rng.randint(6, 10)
            pen.p(x, y, (156, 128, 96)); pen.p(x + 1, y + 1, (156, 128, 96))
        for x in range(10, L - 6, 37):
            pen.r(x, 7, x + 2, 8, (196, 120, 60)); pen.p(x + 3, 8, (150, 96, 52))
    else:
        for i in range(0, L, 7):
            x = (i + frame * 2) % L
            pen.h_line(x, min(L - 1, x + 2), 8, WATER_LIGHT)
            pen.p((x + 4) % L, 10, (220, 244, 246))
    if caps[0]:
        pen.r(0, 0, 2, 15, WHITE_S); pen.v_line(0, 0, 15, INK); pen.v_line(2, 1, 14, WHITE_L); pen.v_line(3, 1, 14, INK)
    if caps[1]:
        pen.r(L - 3, 0, L - 1, 15, WHITE_S); pen.v_line(L - 1, 0, 15, INK); pen.v_line(L - 4, 1, 14, INK)
    img = pen.img()
    if vertical:
        img = img.transpose(Image.Transpose.TRANSPOSE)
    return img, meta('rill', img, anchor=img.height, notes='Marble rill, %d frames.' % (1 if dry else 4))


def octa_fountain(w_sq=4, frame=0, running=True, seed=0):
    """An octagonal white marble fountain w_sq squares wide (48 px tall for 4, 64 for 5): a basin with a
    blue tile band round its face, water that ripples with frame, a central bowl on a column and a jet
    that rises and falls back while it runs. Still water and an empty bowl when it is not running.
    Solid on its bottom two rows (three for 5)."""
    W = w_sq * 16
    H = 48 if w_sq <= 4 else 64
    pen = Pen(W, H)
    bh = H - 14                                            # basin height in the picture
    by = H - bh - 2
    outer = octagon_mask(W - 2, bh)
    pen.mask(ring(outer), 0, by - 1, INK)
    pen.mask(outer, 1, by, WHITE_S)
    rim = octagon_mask(W - 2, bh - 8)
    pen.mask(rim, 1, by, WHITE)
    top_edge = rim & ~np.roll(rim, 2, axis=0)
    left_edge = rim & ~np.roll(rim, 2, axis=1)
    pen.mask(top_edge | left_edge, 1, by, WHITE_L)
    water = octagon_mask(W - 10, bh - 14)
    pen.mask(ring(water), 4, by + 2, WHITE_D)
    for yy in range(water.shape[0]):
        for xx in range(water.shape[1]):
            if water[yy, xx]:
                c = _mix(WATER_DEEP, WATER, yy / float(water.shape[0]) * 0.8)
                if yy < 2:
                    c = WATER_SHADE
                pen.p(5 + xx, by + 3 + yy, c)
    for y in range(bh - 6, bh - 2):                          # the tile band on the basin's front face
        for x in range(W - 2):
            if outer[y, x] and not (y < rim.shape[0] and rim[y, x]):
                pen.p(x + 1, by + y, BLUE if (x // 3 + y) % 4 else BLUE_L)
    cx = W // 2
    wy = by + 3 + water.shape[0] // 2
    if running:
        for i in range(6):
            a = (i / 6.0) * 2 * math.pi + frame * 0.6
            rx, ry = int(W * 0.26) + (frame + i) % 3 * 2, int(water.shape[0] * 0.3) + (frame + i) % 2
            for k in range(5):
                t = a + k * 0.07
                px, py = cx + int(rx * math.cos(t)), wy + int(ry * math.sin(t))
                pen.p(px, py, WATER_LIGHT)
    else:
        for i in range(3):
            pen.h_line(cx - 10 + i * 8 + frame, cx - 8 + i * 8 + frame, wy + 2 + (i % 2) * 2, (96, 182, 204))
    # the central column and bowl
    pen.r(cx - 3, wy - 12, cx + 2, wy + 2, INK)
    pen.r(cx - 2, wy - 12, cx + 1, wy + 1, WHITE); pen.v_line(cx - 2, wy - 12, wy + 1, WHITE_L)
    bowl = ellipse_mask(18, 6)
    pen.mask(ring(bowl), cx - 10, wy - 17, INK)
    pen.mask(bowl, cx - 9, wy - 16, WHITE_S)
    pen.r(cx - 7, wy - 16, cx + 6, wy - 14, (110, 186, 206) if running else (84, 160, 184))
    pen.h_line(cx - 8, cx + 7, wy - 13, WHITE_D)
    if running:
        top = 1
        pen.r(cx - 1, top + 2, cx, wy - 15, (220, 244, 246))
        pen.r(cx - 2, top, cx + 1, top + 2, (236, 250, 252))
        for side in (-1, 1):
            for t in range(9):
                x = cx + side * (1 + t * 1.1)
                y = top + 2 + t * t * 0.16 + (frame % 2)
                pen.p(int(x), int(y), (220, 244, 246))
        for k in range(3):
            pen.p(cx - 6 + k * 6, wy - 17 - ((frame + k) % 2), (236, 250, 252))
    img = pen.img()
    rows = H // 16
    solid = [(x, y) for x in range(w_sq) for y in range(rows - 2 if w_sq <= 4 else rows - 3, rows)]
    return img, meta('octa-fountain', img, solid=solid, anchor=H - 1, notes='Octagonal fountain.')


def pool_jet(frame=0):
    """A thin fountain jet standing in a pool, 16x26: a narrow column of water with a small crown of
    spray, drops falling close beside it and a ring of ripples at its foot, changing with frame (0 to
    2). No collision of its own."""
    pen = Pen(16, 26)
    top = 4 + (frame % 3)
    pen.r(7, top, 8, 21, (222, 244, 248))
    pen.v_line(7, top + 1, 21, (246, 252, 252))
    pen.r(6, top - 1, 9, top + 1, (236, 250, 252))
    pen.p(7, top - 2, (250, 254, 254))
    for k, (dx, dy) in enumerate(((-2, 4), (2, 6), (-3, 9), (3, 11), (-2, 14), (2, 16))):
        if (k + frame) % 3:
            pen.p(7 + dx + (1 if dx > 0 else 0), top + dy, (206, 236, 244))
    pen.h_line(4, 11, 22, (150, 214, 226))
    pen.p(3, 23, (150, 214, 226)); pen.p(12, 23, (150, 214, 226))
    pen.h_line(5 - frame % 2, 10 + frame % 2, 23 + frame % 2, (196, 234, 242))
    return pen.img(), meta('pool-jet', pen.img(), anchor=24, notes='Pool jet, 3 frames.')


# ----------------------------------------------------------------------------- plants
def cypress(seed=0, h=48):
    """A tall narrow cypress, 16 x h: a flame of dark needles lit on its left, a few bright flecks, a
    shaded right side and a short trunk. Solid on its square."""
    pen = Pen(16, h)
    rng = random.Random(seed)
    top, foot = 1, h - 6
    widths = []
    for y in range(top, foot + 1):
        t = (y - top) / float(foot - top)
        wdt = 1.2 + 5.4 * math.sin(min(1.0, t * 1.05) * math.pi * 0.62) ** 0.9
        if t > 0.86:
            wdt *= 1 - (t - 0.86) * 1.8
        widths.append((y, wdt + (rng.random() - 0.5) * 0.7))
    body = np.zeros((h, 16), dtype=bool)
    for y, wdt in widths:
        x0, x1 = int(round(7.5 - wdt)), int(round(7.5 + wdt))
        body[y, max(0, x0):min(16, x1 + 1)] = True
    pen.mask(ring(body)[1:-1, 1:-1], 0, 0, INK)
    for y, wdt in widths:
        for x in range(16):
            if not body[y, x]:
                continue
            rel = (x - 7.5) / max(1.0, wdt)
            c = CYP[1]
            if rel < -0.35:
                c = CYP[2]
            if rel > 0.45:
                c = CYP[0]
            n = hnoise(x, y, seed)
            if n < 0.12 and rel < 0.3:
                c = CYP[3]
            elif n > 0.9:
                c = CYP[0]
            if (y + x // 2) % 5 == 0 and rel > -0.2:
                c = _dim(c, 10)
            pen.p(x, y, c)
    pen.r(7, foot, 8, h - 2, INK)
    pen.p(7, foot + 1, (150, 102, 68)); pen.p(7, foot + 2, (150, 102, 68))
    for x in range(4, 13):
        pen.p(x, h - 1, (40, 20, 16, 90))
    return pen.img(), meta('cypress', pen.img(), solid=[(0, 0)], anchor=h - 2, foot=(5, 11), notes='Cypress.')


def parterre(ground, squares, seed=3, flowers=None):
    """A formal garden bed over the given squares: close-cut grass, a clipped box hedge just inside a
    crisp white kerb (its lit top on the north and west), and, if `flowers` is a colour list, a band of
    blossoms inside the hedge all the way round."""
    w, h = ground.size
    mask = squares_mask(squares, w, h)
    arr = np.array(ground)
    sq = set(squares)
    xs = [s[0] for s in squares]; ys = [s[1] for s in squares]
    x0, x1, y0, y1 = min(xs) * SQ, (max(xs) + 1) * SQ - 1, min(ys) * SQ, (max(ys) + 1) * SQ - 1
    cross = (x1 - x0) >= 6 * SQ and (y1 - y0) >= 5 * SQ
    cx, cy = (x0 + x1) // 2, (y0 + y1) // 2
    for y in range(y0, y1 + 1):
        for x in range(x0, x1 + 1):
            if not mask[y, x]:
                continue
            n = hnoise(x // 2, y // 2, seed)
            c = (116, 156, 74)
            if n < 0.22:
                c = (126, 166, 80)
            elif n > 0.8:
                c = (106, 146, 68)
            if hnoise(x, y, seed + 1) < 0.05:
                c = (146, 184, 92)
            if (y - y0) % 8 < 4 and hnoise(x // 8, y // 8, seed + 2) < 0.5:
                c = _lit(c, 4)
            d = min(x - x0, x1 - x, y - y0, y1 - y)
            if d <= 1:                                                  # white kerb
                c = WHITE_L if (x - x0 <= 1 or y - y0 <= 1) else WHITE_D
                if d == 0 and (x1 - x == 0 or y1 - y == 0):
                    c = WHITE_K
            elif d <= 5:                                                # clipped box hedge
                c = (54, 104, 58)
                if d == 2 or (y - y0 == d and d <= 3) or (x - x0 == d and d <= 3):
                    c = (84, 138, 70)
                if hnoise(x, y, seed + 4) < 0.12:
                    c = (98, 154, 78)
                if d == 5:
                    c = (40, 82, 48)
            elif cross and (abs(x - cx) <= 3 or abs(y - cy) <= 3):     # the gravel cross path
                c = (232, 212, 172) if hnoise(x, y, seed + 6) > 0.12 else (214, 190, 150)
                if abs(x - cx) == 3 and abs(y - cy) > 3 or abs(y - cy) == 3 and abs(x - cx) > 3:
                    c = (84, 138, 70)
                if abs(x - cx) <= 1 and abs(y - cy) <= 1:
                    c = (226, 82, 92) if (x + y) % 2 else (250, 214, 96)
            elif flowers and d <= 8:                                    # a band of flowers inside the hedge
                c = (96, 136, 62)
                if (x + y * 3) % 5 == 0 or (x * 2 + y) % 7 == 0:
                    c = flowers[(x // 3 + y // 3 + seed) % len(flowers)]
            arr[y, x, :3] = c
            arr[y, x, 3] = 255
    ground.paste(Image.fromarray(arr))
    return mask


def urn(seed=0, plant='shrub'):
    """A white marble urn on a small plinth with a clipped shrub (or 'flowers'), 16x22. Solid."""
    pen = Pen(16, 22)
    pen.r(3, 16, 12, 20, INK); pen.r(4, 17, 11, 19, WHITE_S); pen.h_line(4, 11, 17, WHITE_L)
    pen.r(4, 10, 11, 16, INK)
    pen.r(5, 10, 10, 15, WHITE); pen.v_line(5, 10, 15, WHITE_L); pen.v_line(10, 11, 15, WHITE_S)
    pen.r(3, 9, 12, 10, INK); pen.h_line(4, 11, 9, WHITE_L)
    pen.h_line(5, 10, 13, BLUE)
    if plant == 'flowers':
        pen.r(3, 3, 12, 9, INK); pen.r(4, 4, 11, 8, (70, 130, 70))
        for x, y, c in ((5, 4, (226, 82, 92)), (8, 3, (250, 214, 96)), (10, 5, (226, 82, 92)), (6, 7, (248, 240, 230))):
            pen.p(x, y, c); pen.p(x + 1, y, _dim(c, 30))
    else:
        bush = ellipse_mask(12, 10)
        pen.mask(ring(bush), 1, -1, INK)
        pen.mask(bush, 2, 0, (64, 132, 70))
        pen.r(3, 1, 7, 4, (98, 168, 84)); pen.p(4, 1, (150, 204, 98)); pen.r(10, 5, 12, 8, (40, 96, 60))
    for x in range(3, 14):
        pen.p(x, 21, (40, 20, 16, 90))
    return pen.img(), meta('urn', pen.img(), solid=[(0, 0)], anchor=20, notes='Marble urn.')


# ----------------------------------------------------------------------------- furniture and props
def marble_bench():
    """A white marble bench, 32x16: a lit seat slab, a carved front panel with a blue inlay and two block
    legs. Solid on both squares."""
    pen = Pen(32, 16)
    pen.r(0, 3, 31, 9, INK)
    pen.r(1, 4, 30, 6, WHITE_L); pen.r(1, 7, 30, 8, WHITE_S)
    pen.r(3, 9, 28, 13, INK)
    pen.r(4, 9, 27, 12, WHITE_D); pen.h_line(8, 23, 11, BLUE)
    for x0 in (2, 25):
        pen.r(x0, 9, x0 + 4, 14, INK); pen.r(x0 + 1, 9, x0 + 3, 13, WHITE); pen.v_line(x0 + 1, 9, 13, WHITE_L)
    for x in range(1, 31):
        pen.p(x, 15, (40, 20, 16, 90))
    return pen.img(), meta('marble-bench', pen.img(), solid=[(0, 0), (1, 0)], anchor=14, foot=(1, 31), notes='Marble bench.')


def lamp_post():
    """A white marble lamp post, 16x36, with a brass lantern of six glowing panes and a gold cap.
    Solid on its square; it glows at night."""
    pen = Pen(16, 36)
    pen.r(6, 14, 9, 32, INK); pen.r(7, 14, 8, 32, WHITE); pen.v_line(7, 14, 32, WHITE_L)
    pen.r(4, 31, 11, 34, INK); pen.r(5, 32, 10, 33, WHITE_S); pen.h_line(5, 10, 32, WHITE_L)
    pen.r(5, 12, 10, 14, INK); pen.h_line(6, 9, 13, GOLD)
    pen.r(3, 3, 12, 12, INK)
    pen.r(4, 4, 11, 11, (252, 214, 110))
    pen.r(5, 5, 10, 10, (255, 240, 176))
    pen.v_line(7, 4, 11, GOLD_D); pen.v_line(8, 4, 11, GOLD_D)
    pen.v_line(4, 4, 11, (244, 170, 70)); pen.v_line(11, 4, 11, (226, 140, 56))
    pen.r(2, 1, 13, 3, INK); pen.h_line(3, 12, 2, GOLD)
    pen.r(6, 0, 9, 1, INK); pen.p(7, 0, GOLD_L)
    for x in range(4, 13):
        pen.p(x, 35, (40, 20, 16, 90))
    return pen.img(), meta('lamp-post', pen.img(), solid=[(0, 0)], anchor=34, foot=(4, 12), notes='Marble lamp post.')


def tall_banner(frame=0, colour=GREEN):
    """A tall banner, 16x48: a white pole with a gold finial, a crossbar and a long cloth (green or blue)
    with a gold border and a gold star, cut in a swallowtail; its lower half sways with frame (0 to 2)."""
    pen = Pen(16, 48)
    pen.r(2, 2, 3, 46, INK); pen.v_line(2, 3, 45, WHITE_L); pen.v_line(3, 3, 45, WHITE_D)
    pen.r(1, 0, 4, 2, INK); pen.r(2, 0, 3, 1, GOLD_L)
    pen.r(1, 45, 5, 47, INK); pen.h_line(2, 4, 46, WHITE_S)
    pen.r(3, 4, 14, 5, INK); pen.h_line(4, 13, 4, GOLD)
    sway = [0, 1, 0, -1][frame % 4] if frame < 4 else 0
    for y in range(6, 34):
        t = (y - 6) / 28.0
        off = int(round(sway * t * 1.6))
        x0, x1 = 5 + off, 13 + off
        if y > 29:
            notch = y - 29
            for x in range(x0, x1 + 1):
                if abs(x - (x0 + x1) / 2.0) < notch * 0.9:
                    continue
                pen.p(x, y, colour if 5 + off < x < 13 + off else GOLD)
            pen.p(x0 - 1, y, INK); pen.p(x1 + 1, y, INK)
            continue
        pen.p(x0 - 1, y, INK); pen.p(x1 + 1, y, INK)
        for x in range(x0, x1 + 1):
            c = colour
            if x in (x0, x1):
                c = GOLD
            elif x == x0 + 1:
                c = _lit(colour, 20)
            elif x == x1 - 1:
                c = _dim(colour, 24)
            pen.p(x, y, c)
        if y in (9, 26):
            pen.h_line(x0, x1, y, GOLD)
    cx = 9 + int(round(sway * 0.7))
    for dx, dy in ((0, -3), (0, 3), (-3, 0), (3, 0), (-2, -2), (2, -2), (-2, 2), (2, 2), (0, 0), (0, -1), (0, 1), (-1, 0), (1, 0)):
        pen.p(cx + dx, 17 + dy, GOLD_L if abs(dx) + abs(dy) < 2 else GOLD)
    pen.h_line(5 + sway, 13 + sway, 34, INK)
    for x in range(1, 7):
        pen.p(x, 47, (40, 20, 16, 90))
    return pen.img(), meta('tall-banner', pen.img(), solid=[(0, 0)], anchor=46, foot=(1, 6), notes='Tall banner, 4 frames.')


def scribe_desk(seed=0):
    """A low writing desk for a scribe who kneels behind it, 32x22: a lit top with a sheet of writing
    (lines, not letters), an inkpot, a reed pen and a small stack of sheets, a carved front and short
    legs. Solid on both squares."""
    pen = Pen(32, 22)
    pen.r(1, 6, 30, 13, INK)
    pen.r(2, 7, 29, 10, (200, 146, 92)); pen.h_line(2, 29, 7, (232, 180, 120))
    pen.r(2, 11, 29, 12, (150, 96, 60))
    pen.r(4, 13, 27, 17, INK); pen.r(5, 13, 26, 16, (160, 104, 64)); pen.h_line(8, 23, 15, (196, 140, 86))
    for x0 in (3, 25):
        pen.r(x0, 13, x0 + 3, 20, INK); pen.r(x0 + 1, 13, x0 + 2, 19, BEAM)
    pen.r(9, 4, 19, 9, INK); pen.r(10, 5, 18, 8, (246, 238, 218))
    for y in (6, 7):
        pen.h_line(11, 16 + (y % 2), y, (90, 70, 70))
    pen.r(21, 4, 24, 8, INK); pen.r(22, 5, 23, 7, (40, 34, 52)); pen.p(22, 5, (120, 120, 150))
    pen.p(19, 2, INK); pen.p(20, 3, (214, 190, 140)); pen.p(21, 4, (214, 190, 140)); pen.p(18, 1, (214, 190, 140))
    pen.r(3, 5, 8, 9, INK); pen.r(4, 6, 7, 8, (236, 226, 200)); pen.h_line(4, 7, 7, (214, 202, 176))
    for x in range(1, 31):
        pen.p(x, 21, (40, 20, 16, 90))
    return pen.img(), meta('scribe-desk', pen.img(), solid=[(0, 0), (1, 0)], anchor=20, foot=(1, 31), notes='Scribe desk.')


def water_table():
    """A small wooden table, 32x22, with a clay water jug and three cups on a brass tray: water for
    anyone waiting. Solid on both squares."""
    pen = Pen(32, 22)
    pen.r(1, 10, 30, 15, INK)
    pen.r(2, 11, 29, 13, (200, 146, 92)); pen.h_line(2, 29, 11, (232, 180, 120)); pen.h_line(2, 29, 14, (150, 96, 60))
    for x0 in (3, 26):
        pen.r(x0, 15, x0 + 3, 20, INK); pen.r(x0 + 1, 15, x0 + 2, 19, BEAM)
    pen.r(6, 2, 13, 12, INK)
    pen.r(7, 4, 12, 11, (198, 112, 70)); pen.v_line(7, 4, 11, (232, 152, 100)); pen.v_line(12, 5, 11, (140, 74, 52))
    pen.r(8, 2, 11, 4, (198, 112, 70)); pen.p(8, 2, (232, 152, 100)); pen.r(13, 5, 14, 8, INK)
    pen.r(16, 9, 28, 12, INK); pen.r(17, 10, 27, 11, GOLD); pen.h_line(17, 27, 10, GOLD_L)
    for x in (18, 22, 25):
        pen.r(x, 7, x + 2, 10, INK); pen.r(x + 1, 8, x + 1, 9, (244, 236, 222))
    for x in range(1, 31):
        pen.p(x, 21, (40, 20, 16, 90))
    return pen.img(), meta('water-table', pen.img(), solid=[(0, 0), (1, 0)], anchor=20, notes='Water table.')


def round_rug(w=64, h=48, seed=0):
    """A woven round rug for a gathering, w x h, flat: a red field, a gold and blue border, a small
    star in the middle and a fringe."""
    pen = Pen(w, h)
    m = ellipse_mask(w - 2, h - 2)
    pen.mask(ring(m), 0, 0, INK)
    for yy in range(h - 2):
        for xx in range(w - 2):
            if not m[yy, xx]:
                continue
            nx, ny = (xx - (w - 3) / 2.0) / ((w - 2) / 2.0), (yy - (h - 3) / 2.0) / ((h - 2) / 2.0)
            r = math.hypot(nx, ny)
            c = CLOTH_RED if (xx + yy) % 6 else _dim(CLOTH_RED, 16)
            if r > 0.86:
                c = GOLD if (xx // 3) % 2 else BLUE
            elif r > 0.78:
                c = CLOTH_CREAM
            elif r < 0.22:
                c = GOLD_L if r < 0.1 else BLUE
            pen.p(1 + xx, 1 + yy, c)
    return pen.img(), meta('round-rug', pen.img(), anchor=h, notes='Round rug, flat.')


def carpet(w_sq=6, h_sq=4, seed=0, field=None):
    """A long woven carpet, w_sq x h_sq squares, flat on the floor: a deep red (or blue) field with a
    lozenge pattern, a cream and gold border, a blue edge and a fringe at both ends."""
    W, H = w_sq * 16, h_sq * 16
    pen = Pen(W, H)
    field = field or (150, 52, 46)
    pen.r(2, 1, W - 3, H - 2, INK)
    for y in range(2, H - 2):
        for x in range(3, W - 3):
            d = min(x - 3, W - 4 - x, y - 2, H - 3 - y)
            c = field if ((x // 4 + y // 4) % 2) else _dim(field, 14)
            if (abs((x % 12) - 6) + abs((y % 12) - 6)) == 4:
                c = GOLD
            if d <= 1:
                c = BLUE_D
            elif d <= 3:
                c = CLOTH_CREAM if (x + y) % 4 else GOLD
            elif d == 4:
                c = _dim(field, 30)
            pen.p(x, y, c)
    for y in range(3, H - 3, 2):
        pen.p(1, y, (226, 210, 176)); pen.p(W - 2, y, (226, 210, 176))
    return pen.img(), meta('carpet', pen.img(), anchor=H, notes='Carpet, flat.')


def cushion(colour=CLOTH_RED):
    """A floor cushion, 14x9: a plump square with a lit top, a seam and gold tassels. Solid on its square."""
    pen = Pen(14, 9)
    pen.r(1, 1, 12, 7, INK)
    pen.r(2, 2, 11, 6, colour); pen.h_line(2, 11, 2, _lit(colour, 26)); pen.h_line(2, 11, 6, _dim(colour, 28))
    pen.h_line(4, 9, 4, _dim(colour, 14))
    for x, y in ((0, 0), (13, 0), (0, 8), (13, 8)):
        pen.p(x, y, GOLD)
    return pen.img(), meta('cushion', pen.img(), solid=[(0, 0)], anchor=8, notes='Floor cushion.')


def scroll_rack(seed=0):
    """A wooden rack of pigeonholes, 32x36: four columns and three rows of rolled scrolls (cream ends,
    some tied in red), a lit top and short feet. Solid on its bottom two squares."""
    pen = Pen(32, 36)
    pen.r(0, 2, 31, 33, INK)
    pen.r(1, 3, 30, 32, (176, 118, 72)); pen.h_line(1, 30, 3, (220, 164, 104)); pen.v_line(1, 3, 32, (214, 156, 98))
    pen.v_line(30, 4, 32, BEAM)
    rng = random.Random(seed)
    for row in range(3):
        for col in range(4):
            x, y = 3 + col * 7, 6 + row * 9
            pen.r(x, y, x + 5, y + 6, (60, 38, 32))
            for k in range(4):
                if rng.random() < 0.18:
                    continue
                sx, sy = x + (k % 2) * 3, y + 1 + (k // 2) * 3
                pen.r(sx, sy, sx + 2, sy + 2, (244, 234, 210))
                pen.p(sx + 1, sy + 1, (190, 172, 140))
                pen.p(sx + 2, sy + 2, (214, 202, 176))
                if rng.random() < 0.25:
                    pen.v_line(sx + 2, sy, sy + 2, (196, 58, 50))
    for y in (13, 22):
        pen.h_line(1, 30, y + 1, (214, 156, 98)); pen.h_line(1, 30, y + 2, BEAM)
    pen.r(2, 33, 5, 35, INK); pen.r(26, 33, 29, 35, INK)
    for x in range(1, 31):
        pen.p(x, 35, (40, 20, 16, 80))
    return pen.img(), meta('scroll-rack', pen.img(), solid=[(0, 1), (1, 1)], anchor=34, notes='Scroll rack.')


def scroll_basket(seed=0):
    """A woven basket of rolled scrolls, 14x14. Solid on its square."""
    pen = Pen(14, 14)
    for k, x in enumerate((3, 6, 9)):
        top = 1 + k % 2
        pen.r(x - 1, top, x + 2, 8, INK); pen.r(x, top + 1, x + 1, 8, (244, 234, 210))
        pen.p(x, top + 1, (214, 202, 176))
        if k == 1:
            pen.h_line(x, x + 1, 5, (196, 58, 50))
    pen.r(1, 7, 12, 13, INK)
    pen.r(2, 8, 11, 12, (200, 160, 96))
    for y in (9, 11):
        pen.h_line(2, 11, y, (170, 128, 70))
    pen.h_line(2, 11, 8, (226, 190, 120))
    return pen.img(), meta('scroll-basket', pen.img(), solid=[(0, 0)], anchor=13, notes='Basket of scrolls.')


def wheelbarrow():
    """A gardener's wooden wheelbarrow full of earth with a spade in it, 26x18. Solid on two squares."""
    pen = Pen(26, 18)
    pen.r(4, 5, 21, 12, INK)
    pen.r(5, 6, 20, 11, (176, 118, 72)); pen.h_line(5, 20, 6, (214, 156, 98)); pen.h_line(5, 20, 11, (124, 80, 50))
    pen.r(6, 3, 19, 6, INK); pen.r(7, 4, 18, 5, (110, 78, 56)); pen.p(9, 4, (140, 100, 72))
    pen.v_line(16, 0, 5, INK); pen.v_line(17, 0, 5, (180, 180, 190)); pen.r(15, 0, 18, 1, INK)
    pen.h_line(20, 25, 9, INK); pen.h_line(20, 24, 10, BEAM)
    wheel = ellipse_mask(7, 7)
    pen.mask(ring(wheel), 0, 9, INK)
    pen.mask(wheel, 1, 10, (90, 60, 44)); pen.p(4, 13, (160, 120, 80))
    pen.v_line(18, 12, 16, INK)
    for x in range(1, 24):
        pen.p(x, 17, (40, 20, 16, 90))
    return pen.img(), meta('wheelbarrow', pen.img(), solid=[(0, 0), (1, 0)], anchor=16, notes='Wheelbarrow.')


def watering_can():
    """A copper watering can, 11x9, its spout to the left. No collision."""
    pen = Pen(11, 9)
    pen.r(4, 2, 9, 8, INK); pen.r(5, 3, 8, 7, (190, 120, 70)); pen.v_line(5, 3, 7, (226, 160, 104))
    pen.h_line(4, 9, 1, INK); pen.p(10, 3, INK); pen.p(10, 5, INK); pen.v_line(9, 2, 6, INK)
    pen.p(3, 5, INK); pen.p(2, 4, INK); pen.p(1, 3, INK); pen.p(0, 2, INK); pen.p(2, 5, (190, 120, 70))
    return pen.img(), meta('watering-can', pen.img(), anchor=9, notes='Watering can.')


def notice_board(seed=0):
    """A wooden notice board on two legs, 44x36, with sheets pinned on it (lines, not letters) and red
    wax seals, under a small lit rail. Stands over three squares; solid on all three."""
    W, H = 44, 36
    pen = Pen(W, H)
    for x in (5, 36):
        pen.r(x, 20, x + 3, 34, INK); pen.r(x + 1, 20, x + 2, 34, BEAM); pen.v_line(x + 1, 20, 34, BEAM_L)
    pen.r(0, 1, W - 1, 24, INK)
    pen.r(1, 2, W - 2, 23, (176, 118, 72)); pen.h_line(1, W - 2, 2, (222, 164, 104)); pen.v_line(1, 2, 23, (214, 156, 98))
    pen.r(3, 5, W - 4, 21, (120, 80, 54))
    rng = random.Random(seed)
    spots = [(5, 6), (14, 7), (23, 6), (32, 7), (8, 14), (18, 14), (28, 13)]
    for i, (sx, sy) in enumerate(spots):
        w, h = rng.choice(((7, 7), (8, 6), (6, 7)))
        pen.r(sx - 1, sy - 1, sx + w, sy + h, INK)
        pen.r(sx, sy, sx + w - 1, sy + h - 1, (246, 238, 218) if i % 3 else (236, 224, 196))
        for ly in range(sy + 2, sy + h - 1, 2):
            pen.h_line(sx + 1, sx + w - 2 - (ly % 3), ly, (110, 80, 70))
        pen.p(sx + w // 2, sy, (196, 58, 50))
    pen.r(0, 0, W - 1, 1, INK); pen.h_line(2, W - 3, 0, BEAM_L)
    for x in range(2, W - 1):
        pen.p(x, 35, (40, 20, 16, 80))
    return pen.img(), meta('notice-board', pen.img(), solid=[(0, 0), (1, 0), (2, 0)], anchor=34, notes='Notice board.')


def notice_post():
    """A small wooden notice on a stake, 12x20, the kind pinned to a shut sluice. Solid on its square."""
    pen = Pen(12, 20)
    pen.r(5, 8, 6, 19, INK); pen.v_line(5, 8, 18, BEAM_L)
    pen.r(0, 1, 11, 10, INK); pen.r(1, 2, 10, 9, (238, 226, 196))
    for y in (4, 6):
        pen.h_line(2, 9 - (y % 3), y, (120, 70, 60))
    pen.p(5, 2, (196, 58, 50))
    return pen.img(), meta('notice-post', pen.img(), solid=[(0, 0)], anchor=19, notes='Notice on a stake.')


# ----------------------------------------------------------------------------- animals
def dove(frame=0, variant=0):
    """A dove, 10x8: a white (or soft grey) body, a darker wing, a small tail, a pink foot; it dips its
    head to peck on frame 1. No face beyond a one pixel beak."""
    pen = Pen(10, 8)
    body = [(244, 242, 236), (196, 198, 206)][variant % 2]
    wing = _dim(body, 34)
    pen.r(2, 3, 8, 6, INK); pen.r(3, 2, 7, 6, INK)
    pen.r(3, 3, 7, 5, body); pen.h_line(4, 7, 5, _dim(body, 14))
    pen.r(5, 3, 7, 4, wing)
    pen.r(8, 2, 9, 4, INK); pen.p(8, 3, wing)
    hy = 1 if frame % 2 == 0 else 3
    hx = 1 if frame % 2 == 0 else 0
    pen.r(hx, hy - 1, hx + 3, hy + 1, INK); pen.r(hx + 1, hy, hx + 2, hy, body)
    pen.p(hx - 1 if hx else 0, hy, (226, 170, 120))
    pen.p(4, 7, (214, 120, 130)); pen.p(6, 7, (214, 120, 130))
    return pen.img(), meta('dove', pen.img(), anchor=7, notes='Dove, 2 frames.')


def cat(frame=0):
    """A sandy cat asleep curled on the warm stone, 18x11: striped back, white chest patch, two ears and
    a tail wrapped round, its tip flicking on frame 1. No face."""
    pen = Pen(18, 11)
    fur, fur_l, fur_d = (216, 150, 84), (240, 186, 116), (168, 104, 56)
    body = ellipse_mask(13, 8)
    pen.mask(ring(body), 3, 1, INK)
    pen.mask(body, 4, 2, fur)
    pen.r(6, 2, 11, 3, fur_l)
    for x in (8, 11, 14):
        pen.v_line(x, 3, 5, fur_d)
    head = ellipse_mask(6, 5)
    pen.mask(ring(head), 0, 3, INK)
    pen.mask(head, 1, 4, fur); pen.p(2, 4, fur_l)
    pen.p(1, 3, INK); pen.p(2, 2, INK); pen.p(2, 3, fur_d)
    pen.p(5, 3, INK); pen.p(5, 2, INK)
    pen.r(4, 7, 6, 8, (244, 236, 222))
    for x in range(5, 16):
        pen.p(x, 9, fur_d if x % 3 else INK)
    tip = (16, 7) if frame % 2 == 0 else (17, 5)
    pen.p(15, 8, fur_d); pen.p(16, 8, INK); pen.p(*tip, fur_l); pen.p(tip[0], tip[1] + 1, INK)
    for x in range(2, 17):
        pen.p(x, 10, (40, 20, 16, 80))
    return pen.img(), meta('cat', pen.img(), solid=[(0, 0)], anchor=10, notes='Sleeping cat, 2 frames.')


# ----------------------------------------------------------------------------- ground
def marble(ground, squares, seed=5, checker=False, origin=(0, 0)):
    """White marble over the given squares: large slabs two squares across laid in running bond with fine
    joints and soft veins, or (checker=True) square slabs in a quiet cream and white checker for the
    processional ways. A lit kerb on the top and left edges of the paved area, a darker one on the
    bottom and right."""
    arr = np.array(ground)
    ox, oy = origin
    sq = {(sx - ox, sy - oy) for sx, sy in squares}
    for sx, sy in sq:
        for y in range(sy * SQ, sy * SQ + SQ):
            row = y // 32
            off = 16 if row % 2 else 0
            for x in range(sx * SQ, sx * SQ + SQ):
                if checker:
                    tone = (241, 237, 228) if (sx + sy) % 2 == 0 else (229, 223, 210)
                    lx, ly = x % SQ, y % SQ
                    edge = lx == 15 or ly == 15
                    lit = lx == 0 or ly == 0
                else:
                    slab = ((x + off) // 32, row)
                    tone = MARBLE[int(hnoise(slab[0], slab[1], seed) * 4) % 4]
                    lx, ly = (x + off) % 32, y % 32
                    edge = lx == 31 or ly == 31
                    lit = lx == 0 or ly == 0
                c = tone
                if edge:
                    c = _dim(tone, 15)
                elif lit:
                    c = _lit(tone, 5)
                elif hnoise(x, y, seed + 3) < 0.025:
                    c = _dim(tone, 7)
                arr[y, x, :3] = c
                arr[y, x, 3] = 255
    if not checker:                                                   # soft grey veins across some slabs
        for sx, sy in sq:
            if hnoise(sx, sy, seed + 9) < 0.07:
                vx = sx * SQ + 2 + int(hnoise(sy, sx, seed) * 10)
                for k in range(13):
                    yy, xx = sy * SQ + 1 + k, vx + int(round(math.sin(k / 2.3 + sx) * 1.5))
                    if 0 <= xx < arr.shape[1]:
                        arr[yy, xx, :3] = _dim(tuple(arr[yy, xx, :3]), 10)
    for sx, sy in sq:
        x0, y0 = sx * SQ, sy * SQ
        if (sx, sy - 1) not in sq:
            arr[y0, x0:x0 + SQ, :3] = WHITE_L; arr[y0 + 1, x0:x0 + SQ, :3] = WHITE
        if (sx - 1, sy) not in sq:
            arr[y0:y0 + SQ, x0, :3] = WHITE_L
        if (sx, sy + 1) not in sq:
            arr[y0 + SQ - 2, x0:x0 + SQ, :3] = WHITE_D; arr[y0 + SQ - 1, x0:x0 + SQ, :3] = WHITE_K
        if (sx + 1, sy) not in sq:
            arr[y0:y0 + SQ, x0 + SQ - 1, :3] = WHITE_D
    ground.paste(Image.fromarray(arr))


def _star_tile(arr, x0, y0, seed=0, scheme=0):
    """One 16x16 zellige tile: a white eight point star with a gold heart on blue, teal corners."""
    field = [BLUE_D, (40, 96, 104)][scheme % 2]
    star = [(244, 240, 228), (236, 224, 190)][scheme % 2]
    for y in range(16):
        for x in range(16):
            dx, dy = abs(x - 7.5), abs(y - 7.5)
            c = field
            sq_ = max(dx, dy) <= 4.6
            dm = dx + dy <= 6.4
            if sq_ or dm:
                c = star
                if max(dx, dy) <= 2.6 and dx + dy <= 3.6:
                    c = BLUE_L if scheme % 2 == 0 else TEAL
                if dx <= 0.6 and dy <= 0.6:
                    c = GOLD
            elif dx + dy >= 12.5:
                c = TEAL if scheme % 2 == 0 else GOLD_D
            if x == 15 or y == 15:
                c = _dim(field, 18)
            arr[y0 + y, x0 + x, :3] = c
            arr[y0 + y, x0 + x, 3] = 255


def tiles(ground, squares, seed=0, scheme=0, origin=(0, 0)):
    """Zellige tiles over the given squares (borders round courts, the processional way's edges)."""
    arr = np.array(ground)
    for sx, sy in squares:
        _star_tile(arr, (sx - origin[0]) * SQ, (sy - origin[1]) * SQ, seed, scheme)
    ground.paste(Image.fromarray(arr))


def medallion(ground, cx, cy, r, seed=0):
    """A round inlaid medallion centred on pixel (cx, cy) with radius r: an eight point star of blue and
    white in a gold ring on white marble. Flat."""
    arr = np.array(ground)
    h, w = arr.shape[:2]
    for y in range(max(0, cy - r - 2), min(h, cy + r + 3)):
        for x in range(max(0, cx - r - 2), min(w, cx + r + 3)):
            dx, dy = x + 0.5 - cx, y + 0.5 - cy
            d = math.hypot(dx, dy)
            if d > r + 1:
                continue
            a = math.atan2(dy, dx)
            seg = (a % (math.pi / 4)) - math.pi / 8
            star_r = (r * 0.78) * math.cos(math.pi / 8) / max(0.2, math.cos(seg)) * (0.62 + 0.38 * abs(math.cos(4 * a)))
            if d > r - 0.5:
                c = INK
            elif d > r - 2.5:
                c = GOLD if (int(a * 12) % 2) else GOLD_L
            elif d > r - 3.5:
                c = GOLD_D
            elif d < star_r:
                inner = d < star_r - 2.5
                c = (BLUE if d > r * 0.3 else BLUE_L) if inner else WHITE_L
                if d < r * 0.12:
                    c = GOLD
            else:
                c = (232, 226, 212) if int(d) % 4 else (220, 212, 196)
            arr[y, x, :3] = c
            arr[y, x, 3] = 255
    ground.paste(Image.fromarray(arr))


def shade_patch(ground, x0, y0, x1, y1, alpha=60):
    """Cool shade over a pixel box (the floor under an archway or a deep gate)."""
    arr = np.array(ground).astype(int)
    arr[y0:y1, x0:x1, :3] = (arr[y0:y1, x0:x1, :3] * (1 - alpha / 255.0) + np.array((40, 30, 50)) * (alpha / 255.0)).astype(int)
    ground.paste(Image.fromarray(arr.astype(np.uint8)))


# ----------------------------------------------------------------------------- sheet
def sheet():
    pieces = [
        ('wall', palace_wall(6)), ('side', wall_side(4)), ('tower', wall_tower()), ('gatehouse', gatehouse()),
        ('arch gate', arch_gate(4)), ('jet', pool_jet()), ('water table', water_table()), ('board', notice_board()), ('carpet', carpet(4, 2)), ('rug', round_rug(48, 32)), ('arcade', arcade(('open', 'door', 'screen', 'shelves'))),
        ('column', column()), ('hall', hall(6, 2, 6, 3, dome=True, canopy=CLOTH_TEAL)), ('hall2', hall(10, 4, 7, 5, dome=True, door_w=2, upper=True)), ('hall plain', hall(5, 1, 5, 4, portal=False, windows='screen', upper=True)),
        ('front', audience_front()), ('pavilion', pavilion()), ('pool', reflecting_pool(8, 3)), ('rill', rill(4)), ('rill dry', rill(4, dry=True)),
        ('rill v', rill(3, vertical=True)), ('fountain', octa_fountain(4)), ('fountain 6 still', octa_fountain(6, running=False)),
        ('cypress', cypress()), ('urn', urn()), ('urn flowers', urn(plant='flowers')), ('bench', marble_bench()), ('lamp', lamp_post()),
        ('banner', tall_banner()), ('banner blue', tall_banner(1, BLUE)), ('desk', scribe_desk()), ('cushion', cushion()), ('rack', scroll_rack()),
        ('basket', scroll_basket()), ('barrow', wheelbarrow()), ('can', watering_can()), ('notice', notice_post()),
        ('dove', dove()), ('dove peck', dove(1, 1)), ('cat', cat()),
    ]
    W = 1100
    x = y = 8
    row_h = 0
    places = []
    things = []
    for name, (img, m) in pieces:
        if x + img.width + 8 > W:
            x, y, row_h = 8, y + row_h + 14, 0
        places.append((img, x, y))
        things.append({'name': name, 'kind': 'kit piece', 'x': round(x / SQ, 2), 'y': round(y / SQ, 2),
                       'w': round(img.width / SQ, 2), 'h': round(img.height / SQ, 2), 'note': m.get('notes', '')})
        x += img.width + 12
        row_h = max(row_h, img.height)
    H = y + row_h + 8
    out = Image.new('RGBA', (W, H), (214, 196, 160, 255))
    g = Image.new('RGBA', (160, 64), (0, 0, 0, 0))
    marble(g, [(a, b) for a in range(5) for b in range(4)], checker=True)
    tiles(g, [(a, 0) for a in range(5, 10)] + [(a, 3) for a in range(5, 10)])
    medallion(g, 120, 32, 15)
    out.alpha_composite(g, (W - 170, H - 72) if H > 80 else (0, 0))
    for img, px, py in places:
        out.alpha_composite(img, (px, py))
    root = Path(__file__).resolve().parents[3]
    dst = root / 'docs/stills-revamp-kit-palace/png'
    dst.mkdir(parents=True, exist_ok=True)
    out.resize((W * 3, H * 3), Image.NEAREST).save(dst / 'palace-kit.png')
    import json
    record = {'screens': {'palace-kit.png': {'label': 'Royal Palace kit, every new piece at native size', 'squarePx': SQ,
                                             'zoom': 3, 'camera': [0, 0], 'things': things}}}
    (dst.parent / 'things.json').write_text(json.dumps(record, indent=1))
    print('wrote', dst / 'palace-kit.png', (W, H))


if __name__ == '__main__':
    sheet()
