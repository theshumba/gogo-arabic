"""Pieces for the Mountain Village: pines (with or without snow), stone houses with slate roofs and a
cap of snow, drystone walls, snow and meadow painted on the ground, a woodpile, a rain vessel and a
stone hut for the weather station. Native 16 px, light from the top left, ink outline, no faces.
"""
from exterior_kit import canvas, meta, hnoise, _dim, _lit, _mix, INK, BEAM, BEAM_L, BEAM_D

PINE = (48, 104, 72)
PINE_L = (80, 140, 92)
PINE_D = (32, 74, 56)
SNOW = (240, 244, 250)
SNOW_S = (196, 210, 228)
STONE = (150, 146, 140)
STONE_L = (186, 182, 174)
STONE_D = (112, 108, 104)
SLATE = (70, 78, 96)
SLATE_L = (100, 110, 130)
WOOD = (140, 96, 60)


def pine(snow=False, seed=1):
    """A conifer, 2x3 squares (32x48): three tiers of dark needles, a short trunk; snow on the tiers if asked."""
    im, d = canvas(32, 48)
    d.rectangle([14, 38, 17, 47], fill=INK); d.rectangle([15, 39, 16, 46], fill=WOOD)
    for i, (top, half, base) in enumerate(((2, 6, 16), (10, 10, 28), (20, 14, 40))):
        d.polygon([(16, top), (16 - half - 1, base + 1), (16 + half + 1, base + 1)], fill=INK)
        d.polygon([(16, top + 1), (16 - half, base), (16 + half, base)], fill=PINE)
        d.polygon([(16, top + 1), (16 - half, base), (16 - half // 3, base)], fill=PINE_L)
        d.polygon([(16, top + 3), (16 + half // 2, base), (16 + half, base)], fill=PINE_D)
        if snow:
            d.polygon([(16, top + 1), (16 - half // 2, top + (base - top) // 2), (16 + half // 3, top + (base - top) // 2 - 1)], fill=SNOW)
            for x in range(16 - half + 1, 16 + half, 3):
                if hnoise(x, i, seed) < 0.6:
                    d.point([(x, base - 1), (x + 1, base - 1)], fill=SNOW)
    return im, meta('pine', im, solid=[(0, 2), (1, 2)], anchor=47, notes='Pine' + (' with snow' if snow else ''))


def stone_house(w_sq=5, door_col=1, snow=True, chimney=True, seed=1):
    """A stone house, w_sq x 4 squares (w_sq*16 x 64): a slate pitched roof (snow on the ridge),
    rough grey stone walls, a wooden door at door_col and a small lit window. Door (door_col, 3)."""
    W, H = w_sq * 16, 64
    im, d = canvas(W, H)
    wy0, wy1 = 28, 61
    # walls: coursed rubble
    d.rectangle([2, wy0, W - 3, wy1 + 1], fill=INK)
    for y in range(wy0 + 1, wy1 + 1):
        for x in range(3, W - 3):
            row = (y - wy0) // 5
            jx = (x + row * 4 + int(hnoise(row, 1, seed) * 6)) % 9
            c = STONE if jx else STONE_D
            if (y - wy0) % 5 == 0:
                c = STONE_D
            elif hnoise(x // 3, y // 3, seed) < 0.2:
                c = STONE_L
            d.point([(x, y)], fill=c)
    d.rectangle([3, wy0 + 1, 5, wy1], fill=STONE_L)
    # roof
    d.polygon([(0, wy0 + 1), (6, 4), (W - 7, 4), (W - 1, wy0 + 1)], fill=INK)
    d.polygon([(2, wy0), (7, 6), (W - 8, 6), (W - 3, wy0)], fill=SLATE)
    for y in range(9, wy0, 4):
        d.line([(3 + (wy0 - y) // 5, y), (W - 4 - (wy0 - y) // 5, y)], fill=SLATE_L)
    d.polygon([(W // 2, 6), (W - 8, 6), (W - 3, wy0), (W // 2 + 6, wy0)], fill=_dim(SLATE, 14))
    if snow:
        d.polygon([(6, 5), (W - 7, 5), (W - 6, 11), (5, 11)], fill=SNOW)
        for x in range(6, W - 6, 4):
            d.line([(x, 11), (x, 11 + int(hnoise(x, 2, seed) * 4))], fill=SNOW)
        d.line([(6, 11), (W - 7, 11)], fill=SNOW_S)
    if chimney:
        cx = W - 20
        d.rectangle([cx, 0, cx + 7, 10], fill=INK); d.rectangle([cx + 1, 1, cx + 6, 9], fill=STONE_D)
        if snow:
            d.rectangle([cx + 1, 1, cx + 6, 2], fill=SNOW)
    # door and window
    dx = door_col * 16
    d.rectangle([dx + 3, wy1 - 21, dx + 12, wy1 + 1], fill=INK)
    d.rectangle([dx + 4, wy1 - 20, dx + 11, wy1], fill=WOOD)
    d.line([(dx + 4, wy1 - 20), (dx + 4, wy1)], fill=_lit(WOOD, 30))
    d.point([(dx + 10, wy1 - 9)], fill=(230, 200, 120))
    wxs = [x * 16 + 4 for x in range(w_sq) if abs(x - door_col) > 0 and x not in (0,)][:2]
    for wx in wxs:
        d.rectangle([wx, wy0 + 9, wx + 8, wy0 + 17], fill=INK)
        d.rectangle([wx + 1, wy0 + 10, wx + 7, wy0 + 16], fill=(240, 200, 120))
        d.line([(wx + 4, wy0 + 10), (wx + 4, wy0 + 16)], fill=BEAM_D)
    solid = [(x, y) for x in range(w_sq) for y in range(4) if (x, y) != (door_col, 3)]
    return im, meta('stone-house', im, solid=solid, anchor=62, door=(door_col, 3), notes=f'Stone house, door ({door_col}, 3).')


def stone_wall(n=1, seed=1):
    """A low drystone wall, n squares wide (16n x 16), solid."""
    W = n * 16
    im, d = canvas(W, 16)
    d.rectangle([0, 4, W - 1, 15], fill=INK)
    for k in range(0, W, 5):
        for r, y in enumerate((5, 10)):
            x0 = k + (2 if r else 0)
            if x0 + 2 > W - 2:
                continue
            c = STONE if hnoise(k, r, seed) < 0.6 else STONE_D
            d.rounded_rectangle([x0, y, min(W - 2, x0 + 4), y + 4], 1, fill=c)
            d.point([(x0 + 1, y)], fill=STONE_L)
    return im, meta('stone-wall', im, solid=[(x, 0) for x in range(n)], anchor=15, notes='Drystone wall.')


def paint_snow(ground, squares, seed=1):
    """Snow over the given squares, with a soft blue edge where it meets the ground."""
    px = ground.load()
    sq = set(squares)
    for (cx, cy) in sq:
        for y in range(cy * 16, cy * 16 + 16):
            for x in range(cx * 16, cx * 16 + 16):
                if not (0 <= x < ground.width and 0 <= y < ground.height):
                    continue
                edge = any(((x + dx) // 16, (y + dy) // 16) not in sq for dx, dy in ((5, 0), (-5, 0), (0, 5), (0, -5)))
                if edge and hnoise(x // 2, y // 2, seed) < 0.45:
                    continue
                c = SNOW if hnoise(x // 8, y // 6, seed + 1) < 0.85 else _mix(SNOW_S, SNOW, 0.5)
                if edge:
                    c = _mix(SNOW_S, SNOW, 0.4)
                px[x, y] = (*c, 255)


def paint_meadow(ground, seed=1):
    """Turn the whole ground into mountain meadow: two greens in soft blotches with lit specks."""
    px = ground.load()
    for y in range(ground.height):
        for x in range(ground.width):
            n = hnoise(x // 6, y // 6, seed)
            c = (112, 156, 84) if n < 0.55 else (100, 144, 78)
            if hnoise(x, y, seed + 3) < 0.04:
                c = (150, 190, 110)
            px[x, y] = (*c, 255)


def woodpile():
    """Split firewood stacked against two posts, 2x1 squares (32x20), solid."""
    im, d = canvas(32, 20)
    for x in (1, 28):
        d.rectangle([x, 2, x + 2, 19], fill=INK); d.line([(x + 1, 3), (x + 1, 18)], fill=BEAM_L)
    for r, y in enumerate((15, 11, 7)):
        for k in range(5 - r % 2):
            x = 4 + k * 5 + (2 if r % 2 else 0)
            d.ellipse([x, y, x + 4, y + 4], fill=INK); d.ellipse([x + 1, y + 1, x + 3, y + 3], fill=(206, 160, 110))
            d.point([(x + 2, y + 2)], fill=(150, 104, 64))
    return im, meta('woodpile', im, solid=[(0, 0), (1, 0)], anchor=19, notes='Woodpile.')


def rain_vessel(full=False):
    """A clay vessel on a stand for catching rain, 12x18, solid 1x1. full shows water at the brim."""
    im, d = canvas(12, 18)
    d.rectangle([2, 12, 3, 17], fill=INK); d.rectangle([8, 12, 9, 17], fill=INK)
    d.ellipse([0, 3, 11, 13], fill=INK); d.ellipse([1, 4, 10, 12], fill=(190, 110, 70)); d.ellipse([2, 5, 5, 8], fill=(220, 150, 100))
    d.ellipse([2, 2, 9, 5], fill=INK); d.ellipse([3, 3, 8, 4], fill=(90, 140, 190) if full else (60, 40, 40))
    return im, meta('rain-vessel', im, solid=[(0, 0)], anchor=17, notes='Rain vessel' + (' full' if full else ''))


def stone_steps(w_sq=2, n=3):
    """Flat stone steps laid in the ground, w_sq x n squares, a decal."""
    im, d = canvas(w_sq * 16, n * 16)
    for i in range(n * 2):
        y = i * 8
        d.rectangle([1, y + 1, w_sq * 16 - 2, y + 7], fill=STONE_D)
        d.rectangle([2, y + 1, w_sq * 16 - 3, y + 5], fill=STONE)
        d.line([(2, y + 1), (w_sq * 16 - 3, y + 1)], fill=STONE_L)
    return im, meta('steps', im, anchor=n * 16, notes='Stone steps.')
