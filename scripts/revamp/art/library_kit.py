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


def book_press():
    """A big wooden screw press for flattening books, 2x2 squares (32x34): two posts, a cross beam with
    a turning screw and handle, a press board and a stack of books under it. Solid."""
    im, d = canvas(32, 34)
    for x in (3, 26):
        d.rectangle([x, 4, x + 3, 33], fill=INK); d.rectangle([x + 1, 5, x + 2, 32], fill=BEAM); d.line([(x + 1, 5), (x + 1, 32)], fill=BEAM_L)
    d.rectangle([2, 2, 29, 7], fill=INK); d.rectangle([3, 3, 28, 6], fill=BEAM_L)
    d.rectangle([14, 0, 17, 18], fill=(90, 90, 100)); d.line([(15, 1), (15, 17)], fill=(150, 150, 164))
    d.rectangle([8, 0, 23, 2], fill=INK); d.rectangle([9, 1, 22, 1], fill=(150, 150, 164))
    d.rectangle([6, 18, 25, 21], fill=INK); d.rectangle([7, 19, 24, 20], fill=BEAM_L)
    for i, col in enumerate(((150, 54, 46), (52, 98, 150), (120, 90, 60))):
        d.rectangle([7, 22 + i * 3, 24, 24 + i * 3], fill=INK); d.rectangle([8, 23 + i * 3, 23, 23 + i * 3], fill=col)
    d.rectangle([2, 31, 29, 33], fill=INK)
    return im, meta('press', im, solid=[(0, 1), (1, 1)], anchor=33, notes='Book press.')


def drying_rack(frame=0):
    """A rack of sheets drying on lines, 3x2 squares (48x30): two poles, two lines, cream sheets that
    stir in the breeze with frame."""
    im, d = canvas(48, 30)
    for x in (1, 44):
        d.rectangle([x, 2, x + 2, 29], fill=INK); d.line([(x + 1, 3), (x + 1, 28)], fill=BEAM_L)
    for y in (5, 15):
        d.line([(3, y), (44, y)], fill=(150, 130, 110))
        for k in range(5):
            x = 6 + k * 8
            sway = (frame + k) % 2
            d.rectangle([x + sway, y, x + 6 + sway, y + 8], fill=INK)
            d.rectangle([x + 1 + sway, y + 1, x + 5 + sway, y + 7], fill=(244, 236, 214) if (k + y) % 3 else (236, 220, 190))
    return im, meta('drying-rack', im, solid=[(0, 1), (2, 1)], anchor=29, notes='Sheets drying, 2 frames.')


def flag_pole(frame=0):
    """A pole with a green flag that ripples with frame, 18x40. Solid at its foot."""
    im, d = canvas(18, 40)
    d.rectangle([1, 2, 3, 39], fill=INK); d.line([(2, 3), (2, 38)], fill=(200, 200, 210))
    pts = [(4, 3), (16, 4 + frame), (15, 9 + frame), (16, 14), (4, 13)]
    d.polygon(pts, fill=INK)
    d.polygon([(4, 4), (14, 5 + frame), (13, 9 + frame), (14, 12), (4, 12)], fill=(70, 140, 80))
    d.line([(4, 4), (13, 5 + frame)], fill=(110, 180, 110))
    return im, meta('flag', im, solid=[(0, 0)], anchor=40, notes='Flag on a pole, 2 frames.')


def leather_stack():
    """Rolled and folded hides for covers, 16x12."""
    im, d = canvas(16, 12)
    for i, col in enumerate(((150, 96, 60), (120, 74, 46), (170, 116, 76))):
        d.rectangle([1, 8 - i * 3, 14, 11 - i * 3], fill=INK); d.rectangle([2, 9 - i * 3, 13, 10 - i * 3], fill=col)
    d.ellipse([10, 0, 15, 4], fill=INK); d.ellipse([11, 1, 14, 3], fill=(150, 96, 60))
    return im, meta('leather', im, anchor=12, notes='Leather.')


def glue_pot():
    """A pot of glue with a brush standing in it, 10x13."""
    im, d = canvas(10, 13)
    d.rectangle([1, 5, 8, 12], fill=INK); d.rectangle([2, 6, 7, 11], fill=(196, 160, 110)); d.rectangle([2, 6, 7, 7], fill=(236, 226, 200))
    d.line([(6, 0), (5, 6)], fill=BEAM); d.rectangle([5, 0, 7, 2], fill=(70, 60, 60))
    return im, meta('glue', im, anchor=13, notes='Glue pot and brush.')


def observatory_tower():
    """The observatory: a round sandstone tower, 6x8 squares (96x128), a ribbed dome with an open slit
    for the telescope, a ring of small windows, and a door at the foot. Door (2, 7)."""
    W, H = 96, 128
    im, d = canvas(W, H)
    # the dome first, cut flat where it sits on the tower
    d.ellipse([6, 6, 89, 88], fill=INK)
    d.ellipse([7, 7, 88, 87], fill=(206, 196, 180)); d.ellipse([9, 8, 70, 76], fill=(232, 226, 212)); d.ellipse([16, 12, 46, 40], fill=(248, 244, 236))
    d.rectangle([0, 47, W - 1, H - 1], fill=(0, 0, 0, 0))
    for k in range(1, 5):
        x = 6 + k * 17
        d.line([(x, 14 if k in (2, 3) else 22), (x, 46)], fill=(190, 180, 166))
    d.polygon([(44, 8), (52, 8), (54, 46), (42, 46)], fill=(30, 30, 50))
    d.line([(48, 10), (60, 2)], fill=INK); d.line([(48, 11), (60, 3)], fill=(160, 140, 90))
    # the tower
    d.rectangle([10, 46, 85, H - 3], fill=INK)
    d.rectangle([11, 47, 84, H - 4], fill=SANDSTONE)
    d.rectangle([11, 47, 22, H - 4], fill=SANDSTONE_L); d.rectangle([72, 47, 84, H - 4], fill=SANDSTONE_D)
    for y in range(60, H - 6, 12):
        d.line([(11, y), (84, y)], fill=_dim(SANDSTONE, 18))
    for x in range(18, 80, 14):
        _arch(d, x, 62, 6, 10, frame=SANDSTONE_L)
    d.rectangle([8, 45, 87, 48], fill=INK); d.rectangle([9, 46, 86, 47], fill=SANDSTONE_L)
    _arch(d, 32, H - 4, 16, 26, fill=(48, 34, 30), frame=SANDSTONE_L)
    solid = [(x, y) for x in range(1, 5) for y in range(3, 8) if (x, y) != (2, 7)]
    return im, meta('observatory', im, solid=solid, anchor=H - 2, door=(2, 7), notes='Observatory tower, door (2, 7).')


def armillary():
    """An armillary sphere on a stand, 18x24: brass rings round a small globe."""
    im, d = canvas(18, 24)
    d.rectangle([7, 16, 10, 23], fill=INK); d.rectangle([4, 21, 13, 23], fill=INK); d.rectangle([5, 22, 12, 22], fill=BEAM_L)
    for box in ([1, 1, 16, 16], [3, 3, 14, 14]):
        d.ellipse(box, outline=GOLD)
    d.arc([1, 5, 16, 12], 0, 360, fill=(190, 150, 60))
    d.ellipse([7, 7, 10, 10], fill=(70, 130, 180))
    return im, meta('armillary', im, solid=[(0, 0)], anchor=24, notes='Armillary sphere.')


def weather_vane():
    """A weather vane on a tall post, 14x34: an arrow that turns with frame."""
    im, d = canvas(14, 34)
    d.rectangle([6, 8, 7, 33], fill=INK)
    d.line([(1, 6), (12, 6)], fill=(90, 90, 100)); d.polygon([(12, 4), (13, 6), (12, 8)], fill=(196, 58, 50)); d.polygon([(1, 4), (3, 6), (1, 8)], fill=(90, 90, 100))
    return im, meta('vane', im, solid=[(0, 0)], anchor=34, notes='Weather vane.')


def sky_drawing(kind):
    """A small framed drawing of the sky at one time of day, 16x14."""
    im, d = canvas(16, 14)
    sky = {'morning': (244, 200, 150), 'day': (130, 190, 230), 'evening': (230, 130, 90), 'night': (30, 34, 70)}[kind]
    d.rectangle([0, 0, 15, 13], fill=INK); d.rectangle([1, 1, 14, 12], fill=sky)
    d.rectangle([1, 10, 14, 12], fill=(214, 184, 140))
    if kind in ('morning', 'evening'):
        d.ellipse([4 if kind == 'morning' else 9, 7, 8 if kind == 'morning' else 13, 11], fill=(250, 220, 120))
    elif kind == 'day':
        d.ellipse([9, 2, 13, 6], fill=(252, 240, 160))
    else:
        d.ellipse([9, 2, 12, 5], fill=(240, 236, 210)); d.point([(3, 3), (6, 5), (5, 2)], fill=(255, 255, 255))
    return im, meta('sky-' + kind, im, anchor=14, notes='Sky at ' + kind)
