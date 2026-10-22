"""Pieces for the Palm Groves: channels running north and south, a wooden water gate, straw stacks,
seedling beds, a planting table, a ladder against a palm, and a counting bench with baskets.
Same rules as exterior_kit: native 16 px, light from the top left, ink outline, no faces.
"""
from exterior_kit import (canvas, outline, pad, meta, hnoise, _dim, _lit, _mix, INK, BEAM, BEAM_L, BEAM_D,
                          WATER, WATER_DEEP, WATER_LIGHT, WATER_SHADE)

STRAW = (226, 190, 104)
STRAW_L = (246, 218, 138)
STRAW_D = (184, 146, 72)
STRAW_DD = (148, 112, 54)
SOIL = (132, 92, 62)
SOIL_L = (156, 112, 78)
SOIL_D = (104, 70, 48)
LEAF = (92, 160, 74)
LEAF_L = (140, 198, 96)
LEAF_D = (58, 116, 60)


def channel_v(n=4, frame=0, seed=3):
    """An irrigation channel running south, n squares long, 16 px wide: lit stone on the west bank,
    a darker face on the east bank, water with ripples that drift south with `frame` (0 to 3)."""
    W, H = 16, n * 16
    im, d = canvas(W, H)
    for y in range(H):
        for x in range(1, 4):                                         # west bank, lit
            c = (226, 194, 156) if x == 1 else (204, 170, 134)
            if hnoise(x, y // 3, seed) < 0.3:
                c = _dim(c, 14)
            d.point([(x, y)], fill=c)
        d.point([(0, y)], fill=INK)
        for x in range(4, 12):                                        # water, shaded under the west bank
            t = (x - 4) / 8.0
            c = _mix(WATER, WATER_DEEP, 0.3 + t * 0.4)
            if x in (4, 5):
                c = WATER_SHADE
            d.point([(x, y)], fill=c)
        for x in range(12, 14):                                       # east bank face
            d.point([(x, y)], fill=(176, 140, 108) if x == 12 else (146, 112, 86))
        d.point([(14, y)], fill=(212, 178, 142)); d.point([(15, y)], fill=INK)
    for i in range(0, H, 7):
        y = (i + frame * 2) % H
        d.line([(8, y), (8, y + 2)], fill=WATER_LIGHT)
        d.point([(10, (y + 4) % H)], fill=(220, 244, 246))
    return im, meta('channel-v-%d' % n, im, anchor=H, water=[(0, y) for y in range(n)], notes='Channel running south, 4 frames.')


def sluice(open_=True):
    """A wooden water gate across a channel, 1x1 square plus posts (20x24): two posts, a crossbeam and a
    plank shutter. Open: the shutter is raised and water runs under it. Closed: the shutter is down."""
    im, d = canvas(20, 24)
    for x0 in (1, 15):
        d.rectangle([x0, 2, x0 + 3, 23], fill=INK)
        d.rectangle([x0 + 1, 3, x0 + 2, 22], fill=BEAM); d.line([(x0 + 1, 3), (x0 + 1, 22)], fill=BEAM_L)
    d.rectangle([0, 1, 19, 4], fill=INK); d.rectangle([1, 2, 18, 3], fill=BEAM_L)
    top = 5 if open_ else 12
    d.rectangle([4, top, 15, top + 8], fill=INK)
    d.rectangle([5, top + 1, 14, top + 7], fill=(170, 112, 70))
    for x in (8, 11):
        d.line([(x, top + 1), (x, top + 7)], fill=BEAM_D)
    d.line([(5, top + 1), (14, top + 1)], fill=(212, 156, 100))
    d.line([(10, 4), (10, top)], fill=(120, 110, 100))                # the lifting rope
    d.ellipse([8, 0, 12, 3], fill=(150, 120, 90))
    return im, meta('sluice-open' if open_ else 'sluice-closed', im, solid=[], anchor=23,
                    notes='Wooden water gate; open lets water through.')


def straw_stack(seed=1):
    """A stack of straw 2x2 (34x30): a rounded heap with a lit top and strands sticking out, tied with
    a rope near the top. Solid over its base."""
    im, d = canvas(34, 30)
    d.ellipse([1, 6, 32, 29], fill=STRAW_D)
    d.ellipse([3, 4, 30, 25], fill=STRAW)
    d.ellipse([6, 3, 22, 14], fill=STRAW_L)
    d.chord([1, 14, 32, 29], 0, 180, fill=STRAW_D)
    for i in range(46):
        x = 3 + int(hnoise(i, 1, seed) * 28)
        y = 5 + int(hnoise(i, 2, seed) * 20)
        c = STRAW_L if y < 13 else (STRAW_DD if x > 22 else STRAW_D)
        d.line([(x, y), (x + (1 if i % 2 else -1), y + 2)], fill=c)
    d.line([(4, 12), (29, 12)], fill=(150, 108, 62)); d.line([(5, 13), (28, 13)], fill=(120, 84, 48))
    for x, y in ((0, 18), (33, 20), (2, 25), (31, 12)):
        d.point([(x, y)], fill=STRAW_D)
    im = outline(pad(im, 1, 1, 1, 1), INK)
    return im, meta('straw-stack', im, solid=[(0, 1), (1, 1)], anchor=im.height - 2, notes='Straw stack 2x2. Solid base.')


def seedling_bed(w_sq=4, h_sq=2, grown=1.0, seed=2):
    """A raised bed of dark soil with rows of seedlings, w_sq by h_sq squares. grown 0..1 sets how many
    have come up (the bed fills after the channel is repaired). Painted flat; its edge squares are solid."""
    W, H = w_sq * 16, h_sq * 16
    im, d = canvas(W, H)
    d.rectangle([0, 0, W - 1, H - 1], fill=INK)
    d.rectangle([1, 1, W - 2, H - 2], fill=SOIL)
    d.rectangle([1, 1, W - 2, 2], fill=(176, 130, 92))                # lit board edge
    d.rectangle([1, H - 3, W - 2, H - 2], fill=SOIL_D)
    for y in range(5, H - 4, 6):
        d.line([(3, y), (W - 4, y)], fill=SOIL_D); d.line([(3, y + 1), (W - 4, y + 1)], fill=SOIL_L)
        for x in range(5, W - 5, 6):
            if hnoise(x, y, seed) < grown:
                d.point([(x, y - 2), (x + 1, y - 2)], fill=LEAF_L)
                d.point([(x - 1, y - 1), (x + 2, y - 1)], fill=LEAF)
                d.point([(x, y - 1), (x + 1, y - 1)], fill=LEAF_D)
    return im, meta('seedling-bed', im, anchor=H, notes='Seedling bed with rows of young plants.')


def planting_table():
    """A low table 2x1 (32x22) with clay pots of seedlings on top and a trowel. Solid."""
    im, d = canvas(32, 22)
    d.rectangle([0, 9, 31, 16], fill=INK)
    d.rectangle([1, 10, 30, 12], fill=(214, 156, 98)); d.line([(1, 10), (30, 10)], fill=(242, 192, 130))
    d.rectangle([1, 13, 30, 15], fill=(150, 96, 60))
    for x0 in (3, 26):
        d.rectangle([x0, 16, x0 + 2, 21], fill=INK); d.point([(x0 + 1, 16)], fill=BEAM_L)
    for i, x in enumerate((3, 11, 19)):
        d.rectangle([x, 5, x + 6, 10], fill=INK)
        d.rectangle([x + 1, 6, x + 5, 9], fill=(198, 112, 70)); d.line([(x + 1, 6), (x + 5, 6)], fill=(226, 146, 96))
        d.point([(x + 3, 4), (x + 2, 3), (x + 4, 3)], fill=LEAF)
        d.point([(x + 2, 2), (x + 4, 2)] if i != 1 else [(x + 3, 1), (x + 3, 2)], fill=LEAF_L)
    d.line([(26, 8), (30, 6)], fill=(150, 150, 160)); d.line([(25, 9), (26, 8)], fill=BEAM)
    return im, meta('planting-table', im, solid=[(0, 0), (1, 0)], anchor=21, notes='Planting table with seedling pots.')


def ladder_lean():
    """A wooden ladder leaning against a palm trunk, 12x40, for the harvesters. Not solid."""
    im, d = canvas(12, 40)
    for x0, x1 in ((1, 6), (5, 10)):
        d.line([(x0, 39), (x1, 0)], fill=INK)
    for x0, x1 in ((2, 7), (6, 11)):
        d.line([(x0, 39), (x1, 0)], fill=BEAM_L if x0 == 2 else BEAM)
    for y in range(4, 38, 6):
        t = y / 39
        xa = int(6 - 5 * (1 - t)) + 1
        d.line([(xa, y), (xa + 4, y)], fill=BEAM_D)
    return im, meta('ladder', im, anchor=40, notes='Ladder against a palm.')


def date_bunch():
    """A heavy bunch of ripe dates hanging under a palm crown, 10x12."""
    im, d = canvas(10, 12)
    d.line([(5, 0), (5, 4)], fill=(196, 160, 72))
    for i, (x, y) in enumerate(((2, 4), (5, 4), (7, 5), (3, 7), (6, 7), (4, 9), (2, 6), (8, 7))):
        d.rectangle([x, y, x + 1, y + 2], fill=(150, 66, 36) if i % 3 else (190, 96, 46))
        d.point([(x, y)], fill=(214, 128, 64))
    return im, meta('date-bunch', im, anchor=12, notes='Ripe dates.')


def ring_glint():
    """Jaddah's silver ring lying on a cloth, 7x5, with a glint."""
    im, d = canvas(7, 5)
    d.ellipse([1, 1, 5, 4], outline=(210, 214, 222))
    d.point([(2, 1)], fill=(255, 255, 255)); d.point([(4, 4)], fill=(150, 156, 170))
    d.point([(3, 0)], fill=(126, 196, 210))                           # the small stone
    return im, meta('ring', im, anchor=5, notes="Jaddah's ring.")
