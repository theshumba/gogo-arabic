"""Pieces for the Ancient Library world: the great library front with columns and a tall arched door,
goods for its stalls (books, letters, tea), a lamp post with a hanging lantern, a stone bench and a
board of joined letters. Native 16 px, light from the top left, ink outline, no faces, no real writing.
"""
from exterior_kit import (canvas, outline, pad, meta, hnoise, _dim, _lit, _mix, _rect, _wall_face, _parapet_roof,
                          _footing, INK, BEAM, BEAM_L, BEAM_D)
from scholars_kit import _arch

SANDSTONE = (214, 184, 140)
SANDSTONE_L = (236, 210, 168)
SANDSTONE_D = (176, 144, 104)
BLUE_TILE = (52, 98, 150)
GOLD = (214, 170, 60)


def great_library(w_sq=11, door_col=5, seed=11):
    """The Ancient Library's front, w_sq x 8 squares: a long sandstone hall with a row of columns, a
    band of blue tiles, a tall arched doorway under a pointed gable with a gold finial, and arched
    windows on the upper floor. Door (door_col, 7)."""
    W, H = w_sq * 16, 128
    im, d = canvas(W, H)
    _parapet_roof(im, d, 0, 18, W - 1, 34, seed + 70)
    _rect(d, 1, 35, 1, H - 3, fill=INK); _rect(d, W - 2, 35, W - 2, H - 3, fill=INK)
    _wall_face(im, d, 2, 35, W - 3, H - 4, seed + 80, base=SANDSTONE)
    d.rectangle([2, 35, W - 3, 37], fill=SANDSTONE_D)
    d.rectangle([2, 60, W - 3, 66], fill=INK); d.rectangle([2, 61, W - 3, 65], fill=BLUE_TILE)
    for x in range(4, W - 4, 6):
        d.rectangle([x, 62, x + 2, 64], fill=(214, 226, 236))
    for i in range(w_sq):
        if abs(i - door_col) > 1:
            _arch(d, i * 16 + 4, 56, 8, 16, frame=SANDSTONE_L)
    for i in range(w_sq + 1):                                           # columns along the ground floor
        x = i * 16 - 2
        if abs(i - door_col - 0.5) < 2:
            continue
        d.rectangle([x, 70, x + 4, H - 5], fill=INK); d.rectangle([x + 1, 70, x + 3, H - 5], fill=SANDSTONE_L)
        d.line([(x + 3, 70), (x + 3, H - 5)], fill=SANDSTONE_D)
        d.rectangle([x - 1, 68, x + 5, 70], fill=SANDSTONE_D)
    dx = door_col * 16
    d.polygon([(dx - 14, 72), (dx + 8, 40), (dx + 30, 72)], fill=INK)
    d.polygon([(dx - 12, 71), (dx + 8, 43), (dx + 28, 71)], fill=SANDSTONE_L)
    d.rectangle([dx + 6, 30, dx + 9, 41], fill=GOLD)
    _arch(d, dx - 4, H - 5, 24, 46, fill=(48, 34, 30), frame=SANDSTONE_L)
    d.rectangle([dx, H - 30, dx + 15, H - 6], fill=(150, 96, 60))
    d.line([(dx + 7, H - 30), (dx + 7, H - 6)], fill=BEAM_D)
    _footing(d, 2, W - 3, H - 3)
    solid = [(x, y) for x in range(w_sq) for y in range(3, 8) if (x, y) != (door_col, 7)]
    return im, meta('great-library', im, solid=solid, anchor=H - 2, door=(door_col, 7), notes='The Ancient Library, door (%d, 7).' % door_col)


def goods(kind):
    """Small goods for stalls and desks."""
    if kind == 'books':
        im, d = canvas(14, 10)
        for i, (col, h) in enumerate((((150, 54, 46), 9), ((52, 98, 150), 7), ((70, 130, 70), 8), ((150, 110, 60), 6))):
            x = i * 3 + 1
            d.rectangle([x, 9 - h, x + 2, 9], fill=INK); d.rectangle([x + 1, 10 - h, x + 1, 8], fill=col)
            d.point([(x + 1, 11 - h)], fill=GOLD)
    elif kind == 'letters':
        im, d = canvas(12, 8)
        for i in range(3):
            d.rectangle([i * 2, 4 - i, i * 2 + 8, 7 - i], fill=INK); d.rectangle([i * 2 + 1, 5 - i, i * 2 + 7, 6 - i], fill=(244, 236, 214))
        d.point([(9, 3)], fill=(196, 58, 50))
    elif kind == 'tea':
        im, d = canvas(12, 8)
        d.ellipse([0, 4, 11, 7], fill=(196, 160, 90))
        for x in (2, 6):
            d.rectangle([x, 1, x + 2, 5], fill=INK); d.rectangle([x + 1, 2, x + 1, 4], fill=(196, 96, 50))
    else:
        raise ValueError(kind)
    return im, meta('goods-' + kind, im, anchor=im.height, notes=kind)


def join_board():
    """A board of letters joining into words (shapes only, no real writing), 40x24."""
    im, d = canvas(40, 24)
    d.rectangle([0, 0, 39, 23], fill=INK); d.rectangle([1, 1, 38, 22], fill=BEAM); d.rectangle([3, 3, 36, 20], fill=(238, 226, 196))
    for row, y in enumerate((7, 14)):
        for k in range(3):
            x = 6 + k * 11
            d.line([(x, y), (x + 7, y)], fill=(60, 40, 40)); d.line([(x + 2, y - 3), (x + 2, y)], fill=(60, 40, 40))
            d.point([(x + 5, y + 2)], fill=(60, 40, 40))
    return im, meta('join-board', im, anchor=24, notes='Joined-letter board.')
