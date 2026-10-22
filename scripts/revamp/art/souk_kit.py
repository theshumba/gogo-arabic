"""Pieces for the Souk: shop fronts with striped awnings and hanging signs, a two-storey travellers'
inn, the round tiered fountain at the centre of the square, and the goods on the stalls (honey,
soap, cloth, thread, keys, an anvil). Built with the same helpers as exterior_kit's houses, so the
Souk sits in the same village. Native 16 px, light from the top left, ink outline, no faces.
"""
import math
from exterior_kit import (canvas, outline, pad, meta, hnoise, _dim, _lit, _mix, _rect, _wall_face, _parapet_roof,
                          _beam_ends, _door, _window, _footing, _awning, INK, BEAM, BEAM_L, BEAM_D, WALL, WALL_DK, WALL_SH,
                          WATER, WATER_DEEP, WATER_LIGHT, WATER_SHADE)

STONE_WALL = (226, 206, 172)          # the Souk's paler limestone fronts (Sonnet's Souk)
AWNINGS = {'red': ((206, 74, 56), (246, 232, 204)), 'green': ((64, 140, 84), (246, 232, 204)),
           'teal': ((58, 142, 150), (246, 232, 204)), 'gold': ((214, 160, 58), (246, 232, 204)),
           'plum': ((140, 70, 110), (246, 232, 204))}


def _sign(d, sx, sy, kind):
    """A board hung on two chains with a picture of what is sold (no writing)."""
    d.rectangle([sx, sy, sx + 19, sy + 13], fill=INK)
    d.rectangle([sx + 1, sy + 1, sx + 18, sy + 12], fill=BEAM); d.line([(sx + 1, sy + 1), (sx + 18, sy + 1)], fill=BEAM_L)
    d.rectangle([sx + 3, sy + 3, sx + 16, sy + 10], fill=(238, 214, 164))
    c = sx + 9
    if kind == 'honey':
        d.rectangle([c - 3, sy + 4, c + 3, sy + 9], fill=(214, 150, 40)); d.rectangle([c - 2, sy + 3, c + 2, sy + 4], fill=(150, 100, 60))
    elif kind == 'cloth':
        for i, col in enumerate(((196, 58, 50), (52, 102, 186), (70, 150, 70))):
            d.rectangle([c - 5 + i * 4, sy + 4, c - 3 + i * 4, sy + 9], fill=col)
    elif kind == 'anvil':
        d.rectangle([c - 4, sy + 5, c + 4, sy + 6], fill=(80, 80, 90)); d.rectangle([c - 2, sy + 7, c + 2, sy + 9], fill=(70, 70, 80))
        d.polygon([(c + 4, sy + 5), (c + 6, sy + 5), (c + 4, sy + 6)], fill=(80, 80, 90))
    elif kind == 'bed':
        d.rectangle([c - 5, sy + 6, c + 5, sy + 9], fill=(52, 102, 186)); d.rectangle([c - 5, sy + 5, c - 2, sy + 6], fill=(240, 236, 226))
    elif kind == 'spice':
        for i, col in enumerate(((214, 110, 40), (196, 58, 50), (232, 190, 60))):
            d.ellipse([c - 6 + i * 4, sy + 5, c - 3 + i * 4, sy + 9], fill=col)
    elif kind == 'book':
        d.rectangle([c - 5, sy + 4, c + 5, sy + 9], fill=(150, 54, 46)); d.line([(c, sy + 4), (c, sy + 9)], fill=(240, 230, 200))
    elif kind == 'tea':
        d.rectangle([c - 2, sy + 4, c + 2, sy + 9], fill=(196, 96, 50)); d.line([(c - 3, sy + 9), (c + 3, sy + 9)], fill=(150, 120, 60))
    elif kind == 'letter':
        d.rectangle([c - 5, sy + 4, c + 5, sy + 9], fill=(244, 236, 214)); d.line([(c - 5, sy + 4), (c, sy + 7), (c + 5, sy + 4)], fill=(150, 120, 100))
        d.point([(c, sy + 8)], fill=(196, 58, 50))
    d.line([(sx + 4, sy - 6), (sx + 4, sy)], fill=INK); d.line([(sx + 15, sy - 6), (sx + 15, sy)], fill=INK)


def shop(w_sq=5, awning='red', sign='honey', door_col=1, seed=1, hatch=True):
    """A one-storey shop w_sq squares wide and 5 tall, in the Souk's pale stone: terrace roof, a front
    wall with beam ends and a window, a deep doorway at door_col, a serving hatch under a striped
    awning, and a hanging picture sign. Door square (door_col, 4)."""
    W, H = w_sq * 16, 80
    im, d = canvas(W, H)
    wx0, wx1, wy0, wy1 = 2, W - 3, 39, 76
    _parapet_roof(im, d, 0, 20, W - 1, 38, seed + 70)
    _rect(d, wx0 - 1, wy0, wx0 - 1, wy1 + 1, fill=INK)
    _rect(d, wx1 + 1, wy0, wx1 + 1, wy1 + 1, fill=INK)
    _wall_face(im, d, wx0, wy0, wx1, wy1, seed + 80, base=STONE_WALL)
    _rect(d, wx0, wy0, wx1, wy0 + 2, fill=_dim(STONE_WALL, 60))
    dx = door_col * 16
    _beam_ends(d, wx0 + 3, wx1 - 4, wy0 + 5, skip=[(dx, dx + 16)], step=9)
    _door(d, dx, 75, 16, 24, glow=True)
    sign_x = W - 25
    if hatch and dx + 44 <= sign_x:
        hx0 = dx + 22
        d.rectangle([hx0 - 1, 56, hx0 + 18, 71], fill=INK)
        d.rectangle([hx0, 57, hx0 + 17, 70], fill=(60, 36, 30))
        d.rectangle([hx0 - 3, 69, hx0 + 20, 71], fill=BEAM); d.line([(hx0 - 3, 69), (hx0 + 20, 69)], fill=BEAM_L)
        c1, c2 = AWNINGS[awning]
        _awning(d, hx0 - 5, 46, hx0 + 22, 58, c1, c2, 5)
    elif dx + 30 <= sign_x:
        _window(d, dx + 20, 52, 9, 11)
    if door_col > 0:
        _window(d, 5, 52, 8, 11)
    _sign(d, sign_x, 50, sign)
    _footing(d, wx0, wx1, wy1 + 1)
    solid = [(x, y) for x in range(w_sq) for y in range(5) if (x, y) != (door_col, 4)]
    return im, meta('shop', im, solid=solid, anchor=H - 2, door=(door_col, 4), notes='Souk shop, door square (%d, 4).' % door_col)


def inn(w_sq=7, door_col=3, seed=5):
    """The travellers' inn: a big two-storey limestone house, 7x7 squares, a row of shuttered windows
    upstairs, an arched doorway in the middle under a red awning, lanterns either side. Door (door_col, 6)."""
    W, H = w_sq * 16, 112
    im, d = canvas(W, H)
    wx0, wx1 = 2, W - 3
    _parapet_roof(im, d, 0, 4, W - 1, 22, seed + 70)
    _rect(d, wx0 - 1, 23, wx0 - 1, H - 3, fill=INK); _rect(d, wx1 + 1, 23, wx1 + 1, H - 3, fill=INK)
    _wall_face(im, d, wx0, 23, wx1, H - 4, seed + 80, base=STONE_WALL)
    _rect(d, wx0, 23, wx1, 25, fill=_dim(STONE_WALL, 60))
    _rect(d, wx0, 62, wx1, 64, fill=_dim(STONE_WALL, 40)); d.line([(wx0, 62), (wx1, 62)], fill=_lit(STONE_WALL, 10))
    for i in range(w_sq):
        _window(d, i * 16 + 4, 34, 8, 12)
    dx = door_col * 16
    _door(d, dx, H - 5, 16, 26, glow=True)
    c1, c2 = AWNINGS['red']
    _awning(d, dx - 10, 72, dx + 26, 84, c1, c2, 5)
    for lx in (dx - 12, dx + 26):
        d.rectangle([lx, 88, lx + 4, 96], fill=INK); d.rectangle([lx + 1, 89, lx + 3, 95], fill=(255, 214, 120))
    for wx in (6, W - 22):
        _window(d, wx, 80, 9, 11)
    _footing(d, wx0, wx1, H - 3)
    solid = [(x, y) for x in range(w_sq) for y in range(7) if (x, y) != (door_col, 6)]
    return im, meta('inn', im, solid=solid, anchor=H - 2, door=(door_col, 6), notes="The travellers' inn, door (%d, 6)." % door_col)


def fountain(frame=0):
    """The round fountain, 4x3 squares (64x48): a wide stone basin with a lit rim, a raised middle tier
    and a spout whose water falls back into the basin; ripples move with frame (0 to 3)."""
    W, H = 64, 48
    im, d = canvas(W, H)
    d.ellipse([1, 10, 62, 46], fill=INK)
    d.ellipse([2, 11, 61, 45], fill=(206, 196, 180))                  # basin wall
    d.ellipse([2, 11, 61, 39], fill=(232, 224, 208))                  # rim top
    d.ellipse([6, 14, 57, 37], fill=WATER_DEEP)
    d.ellipse([8, 15, 55, 35], fill=WATER)
    for i in range(6):
        a = (i / 6) * 2 * math.pi + frame * 0.5
        rx, ry = 18 + (frame + i) % 3 * 2, 8 + (frame + i) % 3
        d.arc([31 - rx, 25 - ry, 31 + rx, 25 + ry], math.degrees(a), math.degrees(a) + 30, fill=WATER_LIGHT)
    d.ellipse([20, 18, 43, 31], fill=INK)
    d.ellipse([21, 18, 42, 30], fill=(214, 204, 188))                 # middle tier
    d.ellipse([23, 19, 40, 27], fill=WATER_LIGHT)
    d.rectangle([29, 4, 34, 22], fill=INK); d.rectangle([30, 5, 33, 22], fill=(226, 216, 200))
    for k, dxx in enumerate((-1, 1)):
        for t in range(10):
            x = 31 + dxx * (2 + t * 1.2)
            y = 5 + t * t * 0.18 + (frame % 2)
            d.point([(int(x), int(y))], fill=(220, 244, 246))
    d.ellipse([28, 2, 35, 7], fill=(220, 244, 246))
    return im, meta('fountain', im, solid=[(x, y) for x in range(4) for y in (1, 2)], anchor=46, notes='Round fountain, 4 frames.')


def goods(kind):
    """Small goods for stalls and counters (on a surface, never the floor)."""
    if kind == 'honey':
        im, d = canvas(8, 10)
        d.rectangle([1, 3, 6, 9], fill=INK); d.rectangle([2, 4, 5, 8], fill=(214, 150, 40)); d.line([(2, 4), (2, 8)], fill=(240, 196, 90))
        d.rectangle([2, 1, 5, 3], fill=(150, 100, 60))
    elif kind == 'soap':
        im, d = canvas(9, 6)
        d.rectangle([0, 1, 8, 5], fill=INK); d.rectangle([1, 2, 7, 4], fill=(232, 222, 190)); d.line([(1, 2), (7, 2)], fill=(250, 244, 222))
    elif kind == 'cloth':
        im, d = canvas(14, 8)
        for i, col in enumerate(((196, 58, 50), (52, 102, 186), (232, 190, 60))):
            d.rectangle([0, 5 - i * 2, 13, 7 - i * 2], fill=INK); d.rectangle([1, 6 - i * 2, 12, 6 - i * 2], fill=col)
    elif kind == 'thread':
        im, d = canvas(7, 7)
        d.ellipse([0, 0, 6, 6], fill=INK); d.ellipse([1, 1, 5, 5], fill=(140, 70, 110)); d.line([(1, 3), (5, 3)], fill=(190, 120, 160))
    elif kind == 'key':
        im, d = canvas(10, 5)
        d.ellipse([0, 0, 4, 4], outline=(150, 140, 120)); d.line([(4, 2), (9, 2)], fill=(150, 140, 120)); d.point([(8, 3), (6, 3)], fill=(150, 140, 120))
    elif kind == 'coin':
        im, d = canvas(6, 6)
        d.ellipse([0, 0, 5, 5], fill=INK); d.ellipse([1, 1, 4, 4], fill=(214, 184, 90)); d.point([(2, 2)], fill=(250, 230, 150))
    else:
        raise ValueError(kind)
    return im, meta('goods-' + kind, im, anchor=im.height, notes=kind)


def anvil():
    """A blacksmith's anvil on a stump, 20x18. Solid."""
    im, d = canvas(20, 18)
    d.rectangle([5, 9, 14, 17], fill=INK); d.rectangle([6, 10, 13, 16], fill=(150, 100, 64)); d.line([(6, 10), (6, 16)], fill=(190, 134, 88))
    d.polygon([(1, 3), (18, 3), (19, 5), (14, 6), (14, 9), (6, 9), (6, 6), (1, 5)], fill=INK)
    d.polygon([(2, 4), (17, 4), (17, 5), (13, 5), (13, 8), (7, 8), (7, 5), (2, 5)], fill=(96, 96, 108))
    d.line([(3, 4), (16, 4)], fill=(150, 150, 164))
    return im, meta('anvil', im, solid=[(0, 0)], anchor=18, notes='Anvil.')


def stall(awning='red', goods_kind='honey', seed=1):
    """A market stall 3x3 (48x48) in any awning colour, selling one kind of goods: two posts, a striped
    awning, a dark back cloth, a plank counter with a runner, and its goods set out on the counter
    top (never on the ground). Whole piece solid."""
    from exterior_kit import CLOTH_CREAM, CLOTH_TEAL
    W, H = 48, 48
    im, d = canvas(W, H)
    d.rectangle([4, 17, 43, 36], fill=INK)
    d.rectangle([5, 18, 42, 35], fill=(88, 56, 44)); d.rectangle([5, 18, 42, 22], fill=(60, 38, 34))
    d.rectangle([5, 23, 42, 35], fill=(120, 76, 54))
    for px in (1, 43):
        d.rectangle([px, 10, px + 3, 44], fill=INK); d.rectangle([px + 1, 10, px + 2, 44], fill=BEAM)
        d.line([(px + 1, 10), (px + 1, 44)], fill=BEAM_L)
    # goods hung or shelved at the back
    gw = goods(goods_kind)[0].width
    for x in range(7, 42 - gw, gw + 3):
        g, _ = goods(goods_kind)
        im.alpha_composite(g, (x, 29 - g.height))
    d.rectangle([0, 31, 47, 46], fill=INK)
    d.rectangle([1, 32, 46, 36], fill=(220, 164, 104)); d.line([(1, 32), (46, 32)], fill=(246, 196, 134))
    d.rectangle([1, 37, 46, 45], fill=(158, 100, 62))
    for y in (40, 43):
        d.line([(1, y), (46, y)], fill=(116, 72, 46))
    c1, c2 = AWNINGS[awning]
    d.rectangle([9, 37, 38, 41], fill=c2)
    for x in range(9, 39, 6):
        d.rectangle([x, 37, x + 2, 41], fill=c1)
    # goods on the counter top
    for x in range(4, 45 - gw, gw + 4):
        g, _ = goods(goods_kind)
        im.alpha_composite(g, (x, 35 - g.height))
    _awning(d, 0, 2, 47, 18, c1, c2, 5)
    return im, meta('stall-%s' % goods_kind, im, solid=[(x, y) for x in range(3) for y in range(3)], anchor=46,
                    notes='Market stall selling %s.' % goods_kind)
