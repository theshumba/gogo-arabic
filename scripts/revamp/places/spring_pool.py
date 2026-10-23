"""The Spring: the third district of the Oasis, above the groves (from the approved Opus Spring still).

Centrepiece: the double waterfall pouring from the cliff into a wide pool. Stepping stones lead from
the east bank across the water to the cave mouth behind the falls. Khadija the healer works on the
east bank: her plant is wilting because the water no longer reaches it. Three stone outlets in the
banks are marked with cloths: red below the stepping stones, green on the ledge above the west of the
pool, and blue behind the falls in the cave. A line of six dyed cloths dries beside her table. A camel
rests on the dry west bank, ducks swim, a frog sits by the lilies and fish move under the water.
Run: python3 scripts/revamp/places/spring_pool.py
"""
import sys
from pathlib import Path
from PIL import Image

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE.parent))
sys.path.insert(0, str(HERE.parent / 'art'))
import exterior_kit as K                             # noqa: E402
import road_kit as R                                 # noqa: E402
import grove_kit as G                                # noqa: E402
import spring_kit as S                               # noqa: E402
from placekit import Place, SQ, cast_frame           # noqa: E402

W, H = 48, 34
CLIFF_H = 6
FALLS_COL = 20                       # the falls cover columns 20 to 25
POND = (12, 6, 20, 10)               # x, y, width, height in squares
STONES = [(31, 11), (30, 11), (30, 10), (29, 10), (29, 9), (28, 9), (28, 8), (28, 7), (27, 7), (27, 6)]
CAVE_DOOR = (27, 5)


def ellipse_squares(cx, cy, rx, ry):
    return [(x, y) for x in range(W) for y in range(H) if ((x + 0.5 - cx) / rx) ** 2 + ((y + 0.5 - cy) / ry) ** 2 <= 1.0]


def rect_squares(x0, y0, x1, y1):
    return [(x, y) for x in range(x0, x1 + 1) for y in range(y0, y1 + 1)]


def blit(dst, img, x, y):
    sx, sy = max(0, -x), max(0, -y)
    ex, ey = min(img.width, dst.width - x), min(img.height, dst.height - y)
    if ex <= sx or ey <= sy:
        return
    dst.alpha_composite(img.crop((sx, sy, ex, ey)), (x + sx, y + sy))


def kenmi(path, box):
    from farm_kit import faceless
    return faceless(Image.open(S.KENMI / path).convert('RGBA').crop(box))


def build():
    p = Place('spring', 'The Spring', W, H, label_ar='الْعَيْنُ')
    g = K.base_sand(W, H, seed=31)
    shadows = []
    P = lambda squares, kind, seed, **kw: K.paint_patch(g, squares, kind, seed, **kw)

    # ------------------------------------------------------------------ ground
    P(ellipse_squares(22, 11, 17, 8), 'grass', 1, wobble=4.0, soften=8)            # green round the pool
    P(ellipse_squares(38, 15, 8, 5), 'sand_light', 2)
    P(ellipse_squares(7, 18, 7, 5), 'sand_dark', 3)                                # the dry west bank
    P(ellipse_squares(24, 26, 12, 6), 'sand_light', 4)
    P(rect_squares(23, 17, 25, 33), 'path', 5, wobble=1.6, soften=3)               # the path up from the groves
    P(rect_squares(26, 15, 38, 16), 'path', 6, wobble=1.6, soften=3)               # to Khadija's bank
    P(ellipse_squares(38, 13.5, 4, 2), 'earth', 7)
    P(rect_squares(0, CLIFF_H, 47, CLIFF_H), 'wet', 8, wobble=1.2)                  # damp ground at the cliff foot
    K.footprints(g, 24 * SQ + 2, 32 * SQ, steps=8, direction='up', seed=40)
    for sx, sy, w in ((6, 26, 20), (40, 24, 18), (14, 30, 16)):
        K.sand_drift(g, sx * SQ + 2, sy * SQ + 9, w, seed=sx)
    K.pebbles(g, rect_squares(2, 20, 10, 24), seed=6, n=9)
    for i, (sx, sy) in enumerate(((10, 17), (34, 20), (18, 21), (42, 9), (5, 9), (30, 24), (16, 27))):
        t, _ = K.grass_tuft(i % 3)
        g.alpha_composite(t, (sx * SQ + 3, sy * SQ + 5))
    for i, (kind, sx, sy) in enumerate((('gold', 11, 16), ('violet', 33, 17), ('white', 35, 9), ('red', 9, 8), ('gold', 39, 18),
                                       ('white', 19, 18), ('violet', 31, 21))):
        f, _ = K.flowers(kind)
        g.alpha_composite(f, (sx * SQ + 3, sy * SQ + 4))
    p.ground = g

    def stand(name, kind, piece, x, y, solid=None, shadow=True, look=None, note='', frames=None, fps=6, depth=None, when=None, **skw):
        img, m = piece
        if shadow:
            sh, _ = K.cast_shadow(img, m['anchor'], foot=m.get('foot'), **skw)
            shadows.append((sh, x, y))
        sq = 'base' if solid is None else solid
        return p.obj(name, kind, img, x, y, solid=sq, look=look, note=note or m.get('notes', ''), frames=frames, fps=fps,
                     depth=depth, when=when)

    # ------------------------------------------------------------------ the cliff and the falls
    left = S.cliff_face(FALLS_COL, CLIFF_H, seed=4)
    right = S.cliff_face(W - FALLS_COL - 6, CLIFF_H, seed=9)
    p.obj('cliff', 'cliff', left[0], 0, 0, solid=None, flat=True)
    p.obj('cliff', 'cliff', right[0], (FALLS_COL + 6) * SQ, 0, solid=None, flat=True)
    p.block_rect(0, 0, W - 1, CLIFF_H - 1)
    fr = [S.falls(f)[0] for f in range(3)]
    p.obj('double waterfall', 'water', fr[0], FALLS_COL * SQ, SQ, solid=None, flat=True, frames=fr[1:], fps=6)
    p.obj('cliff above the falls', 'cliff', S.cliff_face(6, 1, seed=13)[0], FALLS_COL * SQ, 0, solid=None, flat=True)
    # seen from the stepping stones beside them
    p.look('the falls', [(26, 6), (26, 7), (25, 6)], word='maa',
           text='Two falls of water pour down the cliff side by side. You can feel the spray from here.')
    p.sound('water', (FALLS_COL + 3, CLIFF_H), radius=14)
    cave = S.cave_mouth()
    p.obj('cave mouth', 'cave', cave[0], CAVE_DOOR[0] * SQ - 8, (CAVE_DOOR[1] + 1) * SQ - 32, solid=None, depth=CLIFF_H * SQ + 1)
    p.solid.discard(CAVE_DOOR)
    p.door(CAVE_DOOR, 'spring-cave', (6, 7), 'up', kind='cave')

    # ------------------------------------------------------------------ the pool, stones, life in the water
    px_, py_, pw, ph = POND
    ponds = [K.pond(pw, ph, f, seed=8) for f in range(4)]
    p.obj('the spring pool', 'water', ponds[0][0], px_ * SQ, py_ * SQ, solid=None, flat=True, frames=[q[0] for q in ponds[1:]], fps=4)
    water = [(px_ + a, py_ + b) for a, b in ponds[0][1]['water']]
    p.block(*water)
    p.flowing(*water)
    rim = [(x, y) for x in range(px_, px_ + pw) for y in range(py_, py_ + ph) if (x, y) not in water]
    p.block(*rim)
    for i, sq in enumerate(STONES):
        if sq == CAVE_DOOR:
            continue
        p.solid.discard(sq)
        st = S.stepping_stone(i % 2)[0]
        p.obj('stepping stone', 'stone', st, sq[0] * SQ + 1, sq[1] * SQ + 4, solid=None, flat=True)
    p.water = [w for w in p.water if tuple(w) not in STONES]
    # foam where the falls land on the pool, drawn over the rim
    from PIL import ImageDraw
    foams = []
    for f in range(3):
        fm = Image.new('RGBA', (96, 12), (0, 0, 0, 0))
        dd = ImageDraw.Draw(fm)
        for i in range(14):
            x = (i * 7 + f * 3) % 92
            dd.ellipse([x, 2 + (i + f) % 3, x + 6, 7 + (i + f) % 3], fill=(220, 244, 246, 230))
            dd.point([(x + 2, 1 + (i % 2))], fill=(255, 255, 255, 255))
        foams.append(fm)
    p.obj('foam', 'water', foams[0], FALLS_COL * SQ, 6 * SQ - 6, solid=None, depth=-90000, frames=foams[1:], fps=6)
    p.look('stepping stones', STONES[:-1], word='sakhra', text='Flat stones across the water, worn smooth by every bare foot that has crossed them.', walkable=True)
    FISH = [(27, 8), (29, 11), (28, 10), (31, 10)]        # swimming round the stepping stones, where you can see them
    FISH = [f for f in FISH if f in water]
    for i, (fx, fy) in enumerate(FISH):
        f0, f1 = S.fish(0)[0], S.fish(1)[0]
        p.obj('fish', 'fish', f0, fx * SQ + 3, fy * SQ + 6, solid=None, flat=True, frames=[f1], fps=2 + i % 2)
    p.look('fish', FISH, word='samaka', text='Little fish, holding still in the cool water, then darting away.')
    for i, (lx, ly) in enumerate(((14, 8), (15, 13), (23, 14), (19, 7), (26, 13))):
        p.obj('lily pad', 'plant', S.lily(i % 2)[0], lx * SQ + 4, ly * SQ + 5, solid=None, flat=True)
    duck = kenmi('base/animals/duck/duck-01.png', (0, 0, 32, 32))
    duck2 = kenmi('base/animals/duck/duck-01.png', (32, 0, 64, 32))
    p.obj('duck', 'animal', duck, 22 * SQ - 8, 10 * SQ - 18, solid=None, depth=11 * SQ, frames=[duck2], fps=2)
    frog = kenmi('base/animals/frog/frog-01.png', (0, 0, 32, 32))
    frog2 = kenmi('base/animals/frog/frog-01.png', (32, 0, 64, 32))
    p.obj('frog', 'animal', frog, 11 * SQ - 8, 14 * SQ - 16, solid=None, depth=15 * SQ, frames=[frog2], fps=2)
    for i, (rx, ry) in enumerate(((12, 6), (13, 15), (31, 7), (30, 15), (11, 10), (32, 14))):
        stand('reeds', 'plant', K.reeds(i % 2), rx * SQ + 2, ry * SQ - 2, solid=[], shadow=False)
    south_rim = [(x, y) for x, y in rim if (x, y + 1) not in rim and (x, y + 1) not in water and y > py_ + 2]
    p.look('the pool', south_rim, word='birka', text='The spring pool, so clear you can count the pebbles on the bottom.')

    # ------------------------------------------------------------------ the three outlets
    red = S.outlet_stake('red')
    stand('red outlet', 'outlet', red, 31 * SQ, 13 * SQ - 10, solid=[(31, 13)],
          look={'word': 'taht', 'text': 'A stone outlet below the stepping stones, marked with a red cloth. It is dry.'})
    lg = K.ledge_big(4, 1)
    stand('ledge above the pool', 'ledge', lg, 8 * SQ, 9 * SQ - lg[0].height, solid=[(x, y) for x in range(8, 12) for y in (7, 8)])
    green = S.outlet_stake('green')
    stand('green outlet', 'outlet', green, 10 * SQ, 7 * SQ - 14, solid=[], depth=9 * SQ,
          look={'word': 'fawq', 'squares': [(10, 8), (11, 8)], 'text': 'High on the ledge above the pool, an outlet with a green cloth. Nothing runs from it.'})

    # ------------------------------------------------------------------ Khadija's bank
    stand("Khadija's table", 'table', G.planting_table(), 36 * SQ, 13 * SQ - 6, solid=[(36, 13), (37, 13)],
          look={'word': 'tawila', 'text': "Khadija's worktable: pots of herbs and a plant she is trying to keep alive."})
    stand('wilting plant', 'plant', K.bush(2), 39 * SQ, 12 * SQ + 2, solid=[(39, 12)], when='!springFlowing',
          look={'word': 'nabta', 'text': 'A healing plant, drooping. The water that fed it has stopped.'})
    stand('healing plant', 'plant', K.bush(0), 39 * SQ, 12 * SQ + 2, solid=[(39, 12)], when='springFlowing',
          look={'word': 'nabta', 'text': 'The healing plant, standing up again now the water reaches it.'})
    p.obj('little channel', 'water', G.channel_v(1, 0)[0], 39 * SQ, 13 * SQ, solid=None, flat=True, when='springFlowing')
    stand('water jar', 'jar', K.jar(0), 34 * SQ + 2, 12 * SQ + 1, solid=[(34, 12)], look={'word': 'jarra', 'text': 'Khadija fills her jars at the falls, one at a time.'})
    stand('dyed cloths', 'cloth', S.dye_line(), 40 * SQ, 10 * SQ - 14, solid=[(40, 10), (42, 10)],
          look={'word': 'lawn', 'squares': [(41, 10), (41, 11)], 'text': 'Six cloths drying in the sun, one of every colour Khadija uses to mark the water.'})

    # ------------------------------------------------------------------ the stream down to the reed marsh
    n = 6
    sfr = [G.channel_v(n, f)[0] for f in range(4)]
    p.obj('stream', 'water', sfr[0], 13 * SQ, 16 * SQ, solid=None, flat=True, frames=sfr[1:], fps=4)
    p.block(*[(13, 16 + i) for i in range(n)]); p.flowing(*[(13, 16 + i) for i in range(n)])
    p.solid.discard((13, 15)); p.block((13, 15))
    cfr = [K.channel(4, f, end_cap=False)[0] for f in range(4)]
    p.obj('stream', 'water', cfr[0].transpose(Image.Transpose.FLIP_LEFT_RIGHT), 9 * SQ, 22 * SQ, solid=None, flat=True,
          frames=[c.transpose(Image.Transpose.FLIP_LEFT_RIGHT) for c in cfr[1:]], fps=4)
    p.block(*[(9 + i, 22) for i in range(4)]); p.flowing(*[(9 + i, 22) for i in range(4)])
    marsh = [K.pond(8, 5, f, seed=12) for f in range(4)]
    p.obj('reed marsh', 'water', marsh[0][0], 1 * SQ, 22 * SQ, solid=None, flat=True, frames=[q[0] for q in marsh[1:]], fps=4)
    mw = [(1 + a, 22 + b) for a, b in marsh[0][1]['water']]
    p.block(*rect_squares(1, 22, 8, 26)); p.flowing(*mw)
    for i, (rx, ry) in enumerate(((1, 21), (3, 21), (6, 21), (8, 23), (8, 26), (2, 27), (5, 27), (0, 24), (7, 21), (12, 21), (14, 19))):
        stand('reeds', 'plant', K.reeds(i % 2), rx * SQ + 2, ry * SQ - 2, solid=[], shadow=False)
    for i, (lx, ly) in enumerate(((3, 23), (5, 24), (4, 25))):
        p.obj('lily pad', 'plant', S.lily(i % 2)[0], lx * SQ + 4, ly * SQ + 5, solid=None, flat=True)
    p.look('the reed marsh', [(x, 27) for x in range(1, 8)] + [(9, y) for y in range(23, 26)], word='maa',
           text='The spring water ends here, in a marsh of reeds full of frogs and dragonflies.')
    p.sound('water', (4, 24), radius=6, volume=0.5)
    P(ellipse_squares(5, 24, 7, 4.5), 'grass', 9, wobble=4.0)

    # ------------------------------------------------------------------ Khadija's herb beds
    for i, (bx, by) in enumerate(((33, 21), (37, 21), (33, 24), (37, 24))):
        bed, _ = G.seedling_bed(3, 2, 0.95, seed=10 + i)
        p.obj('herb bed', 'garden', bed, bx * SQ, by * SQ, solid=None, flat=True)
        p.block(*rect_squares(bx, by, bx + 2, by + 1))
    p.look('herb beds', rect_squares(33, 21, 39, 22) + rect_squares(33, 24, 39, 25), word='nabta',
           text="Khadija's herb beds: mint, thyme and others you do not know the names of yet.")
    for c in range(32, 41, 1):
        if c in (35, 36):
            continue
        stand('fence', 'fence', K.frond_fence(c % 3), c * SQ, 27 * SQ - 6, solid=[(c, 27)])
    stand('basket', 'basket', K.basket(3), 36 * SQ + 2, 23 * SQ + 3, solid=[(36, 23)])

    # ------------------------------------------------------------------ the dry west bank, palms, edges
    cm = R.camel_lying(0)
    stand('camel', 'animal', cm, 4 * SQ, 16 * SQ - 6, solid=[(5, 17), (6, 17)], frames=[R.camel_lying(1)[0]], fps=1,
          look={'word': 'jamal', 'text': 'A camel rests on the dry bank, its eyes half closed.'})
    palms = [(2, 9), (4, 12), (1, 15), (2, 30), (5, 31), (9, 30), (13, 31), (17, 32), (20, 30), (29, 31), (32, 29), (36, 30),
             (42, 30), (45, 28), (46, 24), (44, 19), (46, 14), (44, 8), (35, 8), (15, 19), (30, 19), (19, 26), (28, 25)]
    for c, r in palms:
        pc = K.palm_date() if (c + r) % 3 else K.palm_young()
        stand('date palm', 'tree', pc, (c - 1) * SQ, (r + 1) * SQ - pc[0].height, solid=[(c, r)])
    p.look('date palm', palms, word='nakhla', text='A date palm drinking from the spring.')
    stand('acacia', 'tree', K.acacia(), 15 * SQ, 25 * SQ - 48, solid=[(17, 24)])
    for c, r, v in ((7, 12, 1), (40, 17, 0), (28, 21, 2), (20, 23, 1), (12, 26, 0), (11, 29, 1), (43, 23, 0), (46, 18, 2), (1, 19, 1), (26, 30, 0)):
        stand('bush', 'plant', K.bush(v), c * SQ, r * SQ, solid=[(c, r)])
    for c, r in ((10, 24), (30, 23), (41, 27), (27, 28)):
        stand('rock', 'rock', K.rock_small(c % 2), c * SQ + 1, r * SQ + 3, solid=[(c, r)])

    # ------------------------------------------------------------------ the way back down to the groves
    for c in (23, 24, 25):
        p.door((c, H - 1), 'palm-groves', (27 if c < 25 else 28, 1), 'down', kind='path')
    p.start(24, H - 2, 'up')

    # ------------------------------------------------------------------ people
    p.background(outdoor=True)
    p.person('khadija', 'khadija', 38, 14, 'left', 'Khadija', note='the healer, worried about her plant')
    p.person('fisher', 'yahyaheadkeeper', 33, 16, 'up', 'Yahya', note='a boy watching the fish', wander=[32, 16, 35, 18],
             talk=['I counted nine fish this morning. Or maybe the same three fish, three times.'])
    for pe in p.people:
        fr_ = cast_frame(pe['cast'], pe['dir'])
        sh, _ = K.cast_shadow(fr_, 24, reach=0.30, drop=0.12, alpha=74, foot=(2, 14), contact=84)
        shadows.append((sh, pe['x'] * SQ, pe['y'] * SQ - 8))
    for sh, x, y in shadows:
        blit(p.ground, sh, x, y)
    return p


if __name__ == '__main__':
    pl = build()
    files = pl.export('amal', moments=[
        ('falls', 'the double waterfall and the stepping stones', (24, 9), ('amal', 30, 12, 'up')),
        ('khadija', "Khadija's bank", (37, 13), ('amal', 36, 15, 'right')),
    ])
    print('wrote', files)
