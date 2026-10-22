"""The cave behind the waterfall (12x9), from the approved Opus cave still.

A dark rock room: a pool with a stone rim on the left, a crescent moon carved on the back wall long
ago, two lanterns, and on the right the outlet with the blue cloth, choked by fallen stones until the
player clears it (fact springFlowing). The falls are seen from behind as a moving curtain of water
across the bottom, where the player came in.
Run: python3 scripts/revamp/places/spring_cave.py
"""
import sys
from pathlib import Path
from PIL import Image, ImageDraw

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE.parent))
sys.path.insert(0, str(HERE.parent / 'art'))
import exterior_kit as K                             # noqa: E402
import spring_kit as S                               # noqa: E402
from placekit import Place, SQ                       # noqa: E402

W, H = 12, 9
DOOR = (6, 8)


def curtain(frame):
    """The back of the falls: water falling straight down, light streaks sliding down each frame."""
    im = Image.new('RGBA', (W * SQ, SQ), (0, 0, 0, 0))
    d = ImageDraw.Draw(im)
    for x in range(W * SQ):
        col = K._mix(K.WATER_DEEP, K.WATER, 0.35 + 0.4 * K.hnoise(x // 2, 1, 3))
        for y in range(SQ):
            d.point([(x, y)], fill=(*col, 255))
        if K.hnoise(x, 7, 4) < 0.35:                                 # a bright streak in this column
            off = int(K.hnoise(x, 9, 4) * 16)
            for y in range(SQ):
                if (y - frame * 5 - off) % 11 < 4:
                    d.point([(x, y)], fill=(*K.WATER_LIGHT, 255))
    d.line([(0, 0), (W * SQ - 1, 0)], fill=(220, 244, 246, 255))
    for x in range(0, W * SQ, 5):
        d.point([(x + frame % 3, 1)], fill=(255, 255, 255, 255))
    return im


def build():
    p = Place('spring-cave', 'Behind the waterfall', W, H, label_ar='خَلْفَ الشَّلَّالِ')
    floor = Image.new('RGBA', (W * SQ, H * SQ), (0, 0, 0, 255))
    px = floor.load()
    for y in range(H * SQ):
        for x in range(W * SQ):
            n = K.hnoise(x // 3, y // 3, 5)
            base = (118, 72, 58) if n < 0.5 else (110, 66, 54)
            if K.hnoise(x, y, 9) < 0.04:
                base = (138, 88, 70)
            px[x, y] = (*base, 255)
    p.ground = floor
    wall = S.cliff_face(W, 3, seed=21)[0]
    dark = Image.new('RGBA', wall.size, (30, 16, 20, 90))
    wall.alpha_composite(dark)
    p.paint(wall, 0, 0)
    p.block_rect(0, 0, W - 1, 2)
    for y in range(3, H - 1):
        p.block((0, y)); p.block((W - 1, y))
    # damp patches and puddles on the floor
    for i, (x, y) in enumerate(((60, 70), (120, 100), (150, 66))):
        d = ImageDraw.Draw(p.ground)
        d.ellipse([x, y, x + 10, y + 5], fill=(84, 52, 46, 255))

    # rock spikes rising from the floor and loose stones
    def spike(hgt, seed):
        im = Image.new('RGBA', (14, hgt), (0, 0, 0, 0))
        d = ImageDraw.Draw(im)
        for k, (cx, top, w) in enumerate(((7, 0, 5), (3, hgt // 3, 3), (11, hgt // 2, 3))):
            d.polygon([(cx, top), (cx - w, hgt - 1), (cx + w, hgt - 1)], fill=(44, 24, 21))
            d.polygon([(cx, top + 2), (cx - w + 1, hgt - 2), (cx + w - 1, hgt - 2)], fill=(150, 96, 76))
            d.polygon([(cx, top + 2), (cx - w + 1, hgt - 2), (cx, hgt - 2)], fill=(184, 124, 96))
        return im
    for i, (sx, sy, hgt) in enumerate(((5, 4, 20), (7, 6, 16), (10, 6, 22), (2, 3, 14))):
        p.obj('rock spike', 'rock', spike(hgt, i), sx * SQ + 1, (sy + 1) * SQ - hgt, solid=[(sx, sy)])
    p.obj('loose stones', 'rock', K.rock_small(1)[0], 3 * SQ + 4, 7 * SQ + 2, solid=None, flat=True)

    # the pool with a stone rim
    pools = [K.pond(4, 3, f, seed=17) for f in range(4)]
    p.obj('cave pool', 'water', pools[0][0], 1 * SQ, 4 * SQ, solid=None, flat=True, frames=[q[0] for q in pools[1:]], fps=3)
    p.block(*[(1 + a, 4 + b) for a in range(4) for b in range(3)])
    p.look('cave pool', [(x, 7) for x in range(1, 5)] + [(5, 5)], word='birka', text='A still pool in the dark. Drops fall into it from the roof, one by one.')

    # the moon carved into the back wall
    moon = S.moon_carving()[0]
    p.obj('moon carving', 'carving', moon, 5 * SQ + 1, 1 * SQ + 4, solid=None, flat=True)
    p.look('moon carving', [(5, 2), (6, 2)], word='qamar', text='A crescent moon, carved into the rock by someone who sheltered here long ago.')

    # lanterns on the wall
    for lx in (3, 9):
        ln = Image.new('RGBA', (9, 14), (0, 0, 0, 0))
        dd = ImageDraw.Draw(ln)
        dd.rectangle([2, 3, 6, 11], fill=(44, 24, 21)); dd.rectangle([3, 4, 5, 10], fill=(255, 214, 120))
        dd.rectangle([1, 1, 7, 3], fill=(60, 50, 50)); dd.line([(4, 0), (4, 1)], fill=(60, 50, 50))
        p.obj('lantern', 'light', ln, lx * SQ + 4, 1 * SQ + 10, solid=None, depth=3 * SQ)

    # the blue outlet, choked by fallen stones until the player clears it
    blue_dry = S.outlet_stake('blue')
    blue_wet = S.outlet_stake('blue', wet=True)
    p.obj('blue outlet', 'outlet', blue_dry[0], 9 * SQ, 4 * SQ - 10, solid=[(9, 4)], when='!springFlowing',
          look={'word': 'khalf', 'squares': [(9, 4)], 'text': ''})
    for dx, dy, v in ((-4, 12, 0), (6, 13, 1), (1, 16, 1)):
        p.obj('fallen stones', 'rock', K.rock_small(v)[0], 9 * SQ + dx, 4 * SQ + dy - 10, solid=None, depth=5 * SQ, when='!springFlowing')
    p.obj('blue outlet', 'outlet', blue_wet[0], 9 * SQ, 4 * SQ - 10, solid=[(9, 4)], when='springFlowing',
          look={'word': 'khalf', 'squares': [(9, 4)], 'text': 'The outlet behind the falls, running free. This water feeds Khadija\'s plant.'})
    p.sound('water', (6, 8), radius=10)

    # the falls from behind, and the way out through them
    frames = [curtain(f) for f in range(3)]
    p.obj('the falls from behind', 'water', frames[0], 0, (H - 1) * SQ, solid=None, depth=H * SQ + 10, frames=frames[1:], fps=8)
    for x in range(W):
        if x != DOOR[0]:
            p.block((x, H - 1))
    p.door(DOOR, 'spring', (27, 6), 'down', kind='cave')
    p.start(DOOR[0], H - 2, 'up')
    p.look('the falls from behind', [(5, 8), (7, 8)], word='khalf', text='You are behind the waterfall. The whole Spring is on the other side of that roaring water.')
    p.background(outdoor=False)
    return p


if __name__ == '__main__':
    for f in build().export('amal', moments=[('outlet', 'the blocked outlet behind the falls', (8, 5), ('amal', 9, 5, 'up'))]):
        print(f)
