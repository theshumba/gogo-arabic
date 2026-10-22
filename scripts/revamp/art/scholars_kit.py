"""Pieces for the Scholars' Quarter (from the approved Opus still): a whitewashed mosque with a great
dome, a tall minaret, the kuttab (the letter school) and Ibrahim's library with arched windows, a
stone fountain for washing, reading stands and a garden bed. Native 16 px, light from the top left,
ink outline, no faces, no writing on buildings.
"""
from exterior_kit import (canvas, outline, pad, meta, hnoise, _dim, _lit, _mix, _rect, _wall_face, _parapet_roof,
                          _footing, _awning, INK, BEAM, BEAM_L, BEAM_D, WATER, WATER_DEEP, WATER_LIGHT)

WHITE = (240, 236, 226)
WHITE_L = (252, 250, 244)
WHITE_S = (214, 208, 196)
WHITE_D = (178, 170, 158)
STONE = (226, 206, 172)


def _arch(d, x, base_y, w, h, fill=(44, 34, 40), frame=WHITE_S):
    """An arched opening: a rounded top, a dark inside, a lit frame."""
    d.rectangle([x - 1, base_y - h + w // 2, x + w, base_y], fill=INK)
    d.ellipse([x - 1, base_y - h - 1, x + w, base_y - h + w], fill=INK)
    d.rectangle([x, base_y - h + w // 2, x + w - 1, base_y - 1], fill=fill)
    d.ellipse([x, base_y - h, x + w - 1, base_y - h + w - 1], fill=fill)
    d.line([(x - 1, base_y), (x + w, base_y)], fill=frame)


def mosque():
    """The mosque, 7x7 squares (112x112): a great white dome on a drum with a row of small windows,
    a whitewashed hall with a deep arched doorway in the middle and two arched windows, a lit cornice.
    Door square (3, 6)."""
    W, H = 112, 112
    im, d = canvas(W, H)
    # the dome, cut flat where it meets the drum
    d.ellipse([20, 2, 91, 72], fill=INK)
    d.ellipse([21, 3, 90, 71], fill=WHITE_S)
    d.ellipse([22, 3, 78, 66], fill=WHITE)
    d.ellipse([28, 7, 56, 36], fill=WHITE_L)
    d.rectangle([0, 41, W - 1, H - 1], fill=(0, 0, 0, 0))
    d.rectangle([54, 0, 57, 4], fill=(214, 170, 60)); d.point([(55, 0)], fill=(250, 220, 120))
    # the drum with its row of small windows
    d.rectangle([24, 40, 87, 57], fill=INK); d.rectangle([25, 41, 86, 56], fill=WHITE_S)
    d.rectangle([25, 41, 30, 56], fill=WHITE)
    for x in range(33, 82, 8):
        _arch(d, x, 54, 4, 9)
    # the hall
    hx0, hy0, hx1, hy1 = 4, 56, W - 5, H - 3
    d.rectangle([hx0 - 1, hy0 - 1, hx1 + 1, hy1 + 1], fill=INK)
    d.rectangle([hx0, hy0, hx1, hy1], fill=WHITE)
    d.rectangle([hx0, hy0, hx0 + 2, hy1], fill=WHITE_L)
    d.rectangle([hx1 - 3, hy0, hx1, hy1], fill=WHITE_S)
    d.rectangle([hx0, hy0, hx1, hy0 + 3], fill=WHITE_L); d.line([(hx0, hy0 + 4), (hx1, hy0 + 4)], fill=WHITE_D)
    for x in range(hx0 + 3, hx1 - 2, 4):
        if not 24 <= x <= 87:
            d.rectangle([x, hy0 - 4, x + 1, hy0 - 1], fill=INK); d.point([(x, hy0 - 3)], fill=WHITE_L)
    _arch(d, 48, hy1, 16, 30)
    d.rectangle([46, hy1 - 32, 65, hy1 - 31], fill=WHITE_D)
    for wx in (16, 84):
        _arch(d, wx, hy1 - 10, 10, 18)
    d.line([(hx0, hy1), (hx1, hy1)], fill=WHITE_D)
    solid = [(x, y) for x in range(7) for y in range(3, 7) if (x, y) != (3, 6)]
    return im, meta('mosque', im, solid=solid, anchor=H - 2, door=(3, 6), notes='Mosque with dome, door (3, 6).')


def minaret():
    """A tall minaret, 2x8 squares (32x128): a square shaft in three stages, each with a balcony and an
    arched window, a lantern top and a gold finial. Solid at its base square row."""
    W, H = 32, 128
    im, d = canvas(W, H)
    stages = [(6, 26, 70, 124), (8, 24, 36, 70), (10, 22, 12, 36)]
    for x0, x1, y0, y1 in stages:
        d.rectangle([x0 - 1, y0 - 1, x1 + 1, y1], fill=INK)
        d.rectangle([x0, y0, x1, y1 - 1], fill=WHITE)
        d.rectangle([x0, y0, x0 + 2, y1 - 1], fill=WHITE_L)
        d.rectangle([x1 - 2, y0, x1, y1 - 1], fill=WHITE_S)
        d.rectangle([x0 - 3, y0 - 3, x1 + 3, y0], fill=INK)
        d.rectangle([x0 - 2, y0 - 2, x1 + 2, y0 - 1], fill=WHITE_L)
        for x in range(x0 - 1, x1 + 2, 3):
            d.point([(x, y0 + 1)], fill=WHITE_D)
        _arch(d, (x0 + x1) // 2 - 3, y0 + 20 if y1 - y0 > 30 else y0 + 14, 6, 11)
    d.ellipse([10, 2, 22, 14], fill=INK); d.ellipse([11, 3, 21, 13], fill=WHITE); d.ellipse([12, 3, 17, 8], fill=WHITE_L)
    d.rectangle([15, 0, 16, 3], fill=(214, 170, 60))
    return im, meta('minaret', im, solid=[(0, 7), (1, 7)], anchor=H - 2, notes='Minaret, 2x8.')


def school(w_sq=6, door_col=2, seed=7):
    """The kuttab: a long low limestone school, w_sq x 5, an orange awning over the door, a row of
    small arched windows high on the wall. Door (door_col, 4)."""
    W, H = w_sq * 16, 80
    im, d = canvas(W, H)
    wx0, wx1, wy0, wy1 = 2, W - 3, 39, 76
    _parapet_roof(im, d, 0, 20, W - 1, 38, seed + 70)
    _rect(d, wx0 - 1, wy0, wx0 - 1, wy1 + 1, fill=INK); _rect(d, wx1 + 1, wy0, wx1 + 1, wy1 + 1, fill=INK)
    _wall_face(im, d, wx0, wy0, wx1, wy1, seed + 80, base=STONE)
    _rect(d, wx0, wy0, wx1, wy0 + 2, fill=_dim(STONE, 60))
    for x in range(6, W - 8, 10):
        _arch(d, x, 52, 5, 8)
    dx = door_col * 16
    d.rectangle([dx - 1, 52, dx + 16, 76], fill=INK)
    d.rectangle([dx, 53, dx + 15, 75], fill=(150, 96, 60))
    for xx in (dx + 4, dx + 11):
        d.line([(xx, 54), (xx, 74)], fill=BEAM_D)
    d.point([(dx + 12, 64)], fill=(220, 190, 110))
    _awning(d, dx - 6, 44, dx + 22, 54, (226, 112, 70), (246, 232, 204), 5)
    for wx in (dx + 24, dx + 40):
        if wx + 10 < W - 4:
            _arch(d, wx, 72, 9, 14)
    _footing(d, wx0, wx1, wy1 + 1)
    solid = [(x, y) for x in range(w_sq) for y in range(5) if (x, y) != (door_col, 4)]
    return im, meta('school', im, solid=solid, anchor=H - 2, door=(door_col, 4), notes='The kuttab, door (%d, 4).' % door_col)


def library(w_sq=7, door_col=3, seed=9):
    """Ibrahim's library: a big two-storey limestone house, w_sq x 7, a deep arched doorway, tall arched
    windows on both floors and a raised attic on the roof. Door (door_col, 6)."""
    W, H = w_sq * 16, 112
    im, d = canvas(W, H)
    wx0, wx1 = 2, W - 3
    _parapet_roof(im, d, 0, 4, W - 1, 22, seed + 70)
    d.rectangle([W // 2 - 20, 0, W // 2 + 20, 12], fill=INK); d.rectangle([W // 2 - 19, 1, W // 2 + 19, 11], fill=STONE)
    d.rectangle([W // 2 - 19, 1, W // 2 + 19, 3], fill=_lit(STONE, 20))
    _rect(d, wx0 - 1, 23, wx0 - 1, H - 3, fill=INK); _rect(d, wx1 + 1, 23, wx1 + 1, H - 3, fill=INK)
    _wall_face(im, d, wx0, 23, wx1, H - 4, seed + 80, base=STONE)
    _rect(d, wx0, 23, wx1, 25, fill=_dim(STONE, 60))
    _rect(d, wx0, 62, wx1, 64, fill=_dim(STONE, 40))
    for i in range(w_sq):
        if i != door_col:
            _arch(d, i * 16 + 4, 56, 8, 22)
            _arch(d, i * 16 + 4, H - 8, 8, 22)
    dx = door_col * 16
    _arch(d, dx, H - 5, 16, 34, fill=(60, 40, 40))
    d.rectangle([dx + 2, H - 22, dx + 13, H - 6], fill=(150, 96, 60))
    d.line([(dx + 7, H - 22), (dx + 7, H - 6)], fill=BEAM_D)
    _footing(d, wx0, wx1, H - 3)
    solid = [(x, y) for x in range(w_sq) for y in range(7) if (x, y) != (door_col, 6)]
    return im, meta('library', im, solid=solid, anchor=H - 2, door=(door_col, 6), notes="Ibrahim's library, door (%d, 6)." % door_col)


def wash_fountain(frame=0):
    """A small stone fountain for washing before prayer, 3x2 squares (48x34): a dark stone octagon
    basin, a blue spout column and water that moves with frame."""
    im, d = canvas(48, 34)
    d.ellipse([2, 8, 45, 33], fill=INK)
    d.ellipse([3, 9, 44, 32], fill=(120, 124, 140)); d.ellipse([3, 9, 44, 27], fill=(156, 160, 176))
    d.ellipse([7, 12, 40, 26], fill=WATER_DEEP); d.ellipse([9, 13, 38, 25], fill=WATER)
    for i in range(4):
        x = 12 + ((i * 7 + frame * 3) % 22)
        d.line([(x, 19 + i % 2), (x + 3, 19 + i % 2)], fill=WATER_LIGHT)
    d.rectangle([21, 2, 26, 20], fill=INK); d.rectangle([22, 3, 25, 20], fill=(58, 120, 190)); d.line([(22, 3), (22, 20)], fill=(110, 170, 230))
    d.ellipse([19, 0, 28, 5], fill=(58, 120, 190))
    return im, meta('wash-fountain', im, solid=[(0, 1), (1, 1), (2, 1)], anchor=33, notes='Washing fountain, 3 frames.')


def reading_stand():
    """A folding wooden reading stand (a rahl) with an open book, 14x14."""
    im, d = canvas(14, 14)
    d.line([(2, 13), (11, 4)], fill=INK); d.line([(11, 13), (2, 4)], fill=INK)
    d.line([(3, 13), (11, 5)], fill=BEAM_L); d.line([(10, 13), (2, 5)], fill=BEAM)
    d.polygon([(1, 5), (7, 3), (13, 5), (7, 7)], fill=INK)
    d.polygon([(2, 5), (7, 4), (7, 6)], fill=(244, 236, 214)); d.polygon([(7, 4), (12, 5), (7, 6)], fill=(230, 220, 196))
    return im, meta('reading-stand', im, anchor=14, notes='Reading stand with a book.')


def hedge(w_sq=3):
    """A trimmed garden bed with a low hedge in a stone box, w_sq x 1 (w_sq*16 x 22)."""
    W = w_sq * 16
    im, d = canvas(W, 22)
    d.rectangle([0, 10, W - 1, 21], fill=INK); d.rectangle([1, 11, W - 2, 20], fill=(206, 196, 180))
    d.rectangle([1, 11, W - 2, 13], fill=(232, 224, 208))
    d.rounded_rectangle([1, 1, W - 2, 13], radius=4, fill=(58, 116, 60))
    d.rounded_rectangle([2, 1, W - 3, 9], radius=4, fill=(92, 160, 74))
    for x in range(4, W - 4, 5):
        d.point([(x, 3), (x + 2, 6)], fill=(140, 198, 96))
    return im, meta('hedge', im, solid=[(x, 0) for x in range(w_sq)], anchor=21, notes='Garden bed.')


def gazelle(frame=0):
    """A gazelle standing, 22x20, facing left: slim tan body with a pale belly, long legs, curved horns.
    No face drawn. frame 1 lowers the head to graze."""
    im, d = canvas(22, 20)
    body, light, belly, dark = (206, 156, 100), (228, 186, 128), (246, 236, 214), (150, 104, 64)
    d.ellipse([6, 6, 19, 13], fill=INK); d.ellipse([7, 7, 18, 12], fill=body)
    d.line([(8, 7), (16, 7)], fill=light); d.line([(8, 11), (17, 11)], fill=belly)
    for x in (8, 10, 15, 17):
        d.line([(x, 12), (x, 19)], fill=INK); d.point([(x, 13)], fill=dark)
    hy = 6 if frame else 1
    d.line([(7, 8), (5, hy + 4)], fill=INK); d.line([(8, 8), (6, hy + 4)], fill=body)
    d.ellipse([2, hy + 2, 7, hy + 6], fill=INK); d.ellipse([3, hy + 3, 6, hy + 5], fill=body)
    d.point([(1, hy + 5)], fill=INK)
    d.line([(5, hy + 2), (6, hy - 1), (8, hy - 2)], fill=INK)
    d.line([(19, 8), (21, 7)], fill=dark)
    return im, meta('gazelle', im, anchor=20, notes='Gazelle, 2 frames, no face.')
