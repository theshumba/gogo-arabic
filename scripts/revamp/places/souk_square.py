"""The Souk: the fourth district of the Oasis (from Sonnet's approved Souk still and Codex's Souk).

Centrepiece: the round fountain in a paved square. Shops line the north side (the bakery, the spice
shop, the big travellers' inn, Maryam's weaving room and the smith), market stalls stand round the
fountain (Hassan's honey, Maryam's cloth, the spicer's soap), the produce lane runs west, the makers'
lane east, and the caravanserai yard lies to the south with camels, carts and crates. The road from
the village comes in at the top left.
Run: python3 scripts/revamp/places/souk_square.py
"""
import sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE.parent))
sys.path.insert(0, str(HERE.parent / 'art'))
import exterior_kit as K                             # noqa: E402
import road_kit as R                                 # noqa: E402
import souk_kit as U                                 # noqa: E402
from placekit import Place, SQ, cast_frame           # noqa: E402

W, H = 60, 40
PLAZA = (21, 15, 38, 24)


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


def build():
    p = Place('souk', 'The Souk', W, H, label_ar='السُّوقُ')
    g = K.base_sand(W, H, seed=41)
    shadows = []
    P = lambda squares, kind, seed, **kw: K.paint_patch(g, squares, kind, seed, **kw)

    # ------------------------------------------------------------------ ground: lanes and the square
    P(ellipse_squares(30, 20, 20, 12), 'sand_light', 1)
    P(rect_squares(6, 0, 8, 15) + rect_squares(6, 15, 21, 17), 'path', 2, wobble=1.6, soften=3)      # from the village road
    P(rect_squares(38, 15, 56, 17), 'path', 4, wobble=1.6, soften=3)                                # makers' lane east
    P(rect_squares(27, 25, 32, 29), 'path', 5, wobble=1.6, soften=3)                                # down to the yard
    P(rect_squares(15, 30, 44, 37), 'earth', 6, wobble=2.0)                                         # caravanserai yard
    p.ground = g
    K.paving(p.ground, rect_squares(*PLAZA[:2], *PLAZA[2:]), seed=9)
    K.footprints(g, 7 * SQ + 2, 0, steps=8, direction='down', seed=50)
    for sx, sy, w in ((3, 24, 20), (52, 26, 22), (54, 35, 16)):
        K.sand_drift(g, sx * SQ + 2, sy * SQ + 9, w, seed=sx)
    K.pebbles(g, rect_squares(17, 31, 42, 36), seed=8, n=14)

    def stand(name, kind, piece, x, y, solid=None, shadow=True, look=None, note='', frames=None, fps=6, depth=None, **skw):
        img, m = piece
        if shadow:
            if kind == 'building':
                skw = dict(dict(reach=0.5, drop=0.2, alpha=108), **skw)
            sh, _ = K.cast_shadow(img, m['anchor'], foot=m.get('foot'), **skw)
            shadows.append((sh, x, y))
        sq = 'base' if solid is None else solid
        return p.obj(name, kind, img, x, y, solid=sq, look=look, note=note or m.get('notes', ''), frames=frames, fps=fps, depth=depth)

    def building(name, piece, col, row, to=None, at=None, look=None):
        img, m = piece
        squares = [(col + a, row + b) for a, b in m['solid']]
        stand(name, 'building', piece, col * SQ, row * SQ, solid=squares, look=look)
        if to:
            dx, dy = m['door']
            p.door((col + dx, row + dy), to, at, 'up')

    # ------------------------------------------------------------------ the north side, facing the square
    building('the bakery', U.shop(5, 'teal', 'spice', door_col=1, seed=2), 15, 9, 'souk-bakery', (5, 6),
             look={'word': 'khubz', 'text': 'The Souk bakery. The smell of bread reaches the fountain.'})
    building('the spice shop', U.shop(5, 'gold', 'spice', door_col=1, seed=3), 20, 9, 'spice-shop', (5, 6),
             look={'word': None, 'text': 'The spice shop: cumin, saffron and soap in neat rows.'})
    building("the travellers' inn", U.inn(7, 3, seed=6), 26, 7, 'travellers-inn', (5, 6),
             look={'word': 'dayf', 'text': "The travellers' inn, where every guest is given water before a word is said."})
    building("Maryam's weaving room", U.shop(4, 'plum', 'cloth', door_col=0, seed=4), 34, 9, 'weaver-room', (2, 6),
             look={'word': 'qumash', 'text': 'Bolts of cloth hang in the doorway of the weaving room.'})
    building("the smith's workshop", U.shop(5, 'red', 'anvil', door_col=1, seed=5), 39, 9, 'smith-workshop', (5, 6),
             look={'word': 'haddad', 'text': 'The smith works here. You can hear the hammer from across the square.'})
    stand('anvil', 'tool', U.anvil(), 44 * SQ, 14 * SQ - 2, solid=[(44, 14)],
          look={'word': 'haddad', 'text': "The smith's spare anvil, out in the open where the air is cooler."})
    # houses behind and beside the shops fill the lanes
    for col, row, big in ((9, 4, True), (3, 8, False), (14, 3, False), (36, 2, True), (46, 4, False), (51, 7, True), (10, 18, False),
                          (46, 18, False), (51, 18, True), (2, 18, True)):
        building('house', K.home_big() if big else K.home_small(), col, row,
                 look={'word': 'bayt', 'text': 'A house on the edge of the Souk. Its door is shut against the noise.'})
    for c in (19, 25, 33, 38):
        stand('lantern', 'light', K.lantern_post(), c * SQ + 1, 14 * SQ - 15, solid=[(c, 14)])
    stand('banner', 'banner', K.banner(), 25 * SQ, 13 * SQ - 20, solid=[(25, 12)],
          look={'word': 'suq', 'text': 'The Souk banner: everyone in the Oasis meets here sooner or later.'})

    # ------------------------------------------------------------------ the fountain and the stalls round it
    fr = [U.fountain(f)[0] for f in range(4)]
    stand('fountain', 'fountain', (fr[0], {'anchor': 46}), 28 * SQ, 17 * SQ, solid=[(x, y) for x in range(28, 32) for y in (18, 19)],
          frames=fr[1:], fps=5, look={'word': 'maa', 'text': 'The fountain at the heart of the Souk. Children dare each other to drink from the spout.'})
    p.sound('water', (30, 19), radius=10)
    stalls = [
        ("Hassan's honey stall", 22, 16, 'gold', 'honey', 'asal', 'Jars of honey, dark and light, from the hives in the groves.'),
        ("Maryam's cloth stall", 35, 16, 'plum', 'cloth', 'qumash', 'Cloth in every colour, folded high.'),
        ("the spicer's stall", 22, 21, 'green', 'soap', 'sabun', 'Bars of olive soap, stacked like bricks.'),
        ("the thread stall", 35, 21, 'teal', 'thread', 'khayt', 'Spools of thread in every colour, for the weavers.'),
    ]
    for name, sx, sy, aw, goods_kind, word, text in stalls:
        st = U.stall(aw, goods_kind)
        stand(name, 'stall', st, sx * SQ, sy * SQ, solid=[(sx + a, sy + b) for a, b in st[1]['solid']], look={'word': word, 'text': text})
    p.obj('coins', 'goods', U.goods('coin')[0], 25 * SQ + 4, 19 * SQ + 3, solid=None, flat=True)
    p.look('coins', [(25, 19)], word='dirham', text='Coins left on the edge of the stall: silver dirhams.', walkable=True)
    p.obj('key', 'goods', U.goods('key')[0], 43 * SQ + 3, 15 * SQ + 6, solid=None, flat=True)
    p.look('key', [(43, 15)], word='miftah', text='A new key, just cut by the smith, cooling on a stone.', walkable=True)
    stand('bench', 'seat', K.bench(), 27 * SQ, 23 * SQ - 2, solid=[(27, 23), (28, 23)])
    stand('bench', 'seat', K.bench(), 31 * SQ, 23 * SQ - 2, solid=[(31, 23), (32, 23)])

    # ------------------------------------------------------------------ the produce lane west and the makers' lane east
    st = U.stall('red', 'honey')
    for i, (cx, cy) in enumerate(((12, 15), (16, 18), (13, 19))):
        stand('crate of fruit', 'crate', K.crate(i % 2), cx * SQ + 1, cy * SQ - 1, solid=[(cx, cy)])
    for i, (bx, by) in enumerate(((17, 15), (18, 18))):
        stand('basket', 'basket', K.basket(2), bx * SQ + 2, by * SQ + 3, solid=[(bx, by)],
              look={'word': 'tamr', 'text': 'A basket of dates on the ground, full to the brim.'})
    for i, (cx, cy) in enumerate(((47, 14), (50, 16), (53, 14))):
        stand('crate', 'crate', K.crate(i % 2), cx * SQ + 1, cy * SQ - 1, solid=[(cx, cy)])
    stand('cart', 'cart', K.cart(True), 54 * SQ, 15 * SQ, solid=[(x, y) for x in range(54, 57) for y in (15, 16)])

    # ------------------------------------------------------------------ the caravanserai yard, walled, gate on the north
    for x0, n in ((14, 13), (33, 12)):
        wa = K.low_wall_run(n, x0 + 1, specials={})
        stand('yard wall', 'wall', wa, x0 * SQ, 29 * SQ, solid=[(x0 + i, 29) for i in range(n)], shadow=False)
    for y in range(30, 38):
        p.block((14, y)); p.block((44, y))
    for i, (cx, cy) in enumerate(((16, 31), (21, 34), (37, 31), (40, 34))):
        stand('camel', 'animal', R.camel_lying(i % 2), cx * SQ, cy * SQ - 6, solid=[(cx + 1, cy + 1), (cx + 2, cy + 1)],
              frames=[R.camel_lying(1 - i % 2)[0]], fps=1, look={'word': 'jamal', 'text': 'A caravan camel, resting before the long road.'})
    stand('trough', 'trough', K.trough(), 29 * SQ, 35 * SQ, solid=[(29, 35), (30, 35)])
    stand('cart', 'cart', K.cart(False), 33 * SQ, 33 * SQ, solid=[(x, y) for x in range(33, 36) for y in (33, 34)])
    for i, (cx, cy) in enumerate(((25, 31), (26, 31), (25, 32), (35, 36), (18, 36), (19, 36))):
        stand('sacks', 'sack', K.sack(i % 2), cx * SQ + 1, cy * SQ - 1, solid=[(cx, cy)],
              look={'word': 'daqiq', 'text': 'Sacks of flour waiting to be loaded.'} if i == 0 else None)
    for i, (cx, cy) in enumerate(((42, 31), (42, 32), (17, 35))):
        stand('crate', 'crate', K.crate(i % 2), cx * SQ + 1, cy * SQ - 1, solid=[(cx, cy)])
    stand('shade cloth', 'shade', K.shade_cloth(4), 22 * SQ, 38 * SQ - 30, solid=[(22, 37), (25, 37)])

    # ------------------------------------------------------------------ edges: walls, palms
    for x0, n in ((0, 6), (9, 51)):
        wa = K.low_wall_run(n, x0, specials={})
        stand('wall', 'wall', wa, x0 * SQ, 0, solid=[(x0 + i, 0) for i in range(n)], shadow=False)
    palms = [(1, 4), (1, 14), (1, 26), (3, 30), (1, 35), (6, 38), (11, 36), (48, 37), (53, 33), (58, 28), (58, 22), (58, 12),
             (57, 3), (11, 26), (48, 26), (6, 28), (54, 24), (20, 3), (31, 3), (43, 2)]
    for c, r in palms:
        pc = K.palm_date() if (c + r) % 3 else K.palm_young()
        stand('date palm', 'tree', pc, (c - 1) * SQ, (r + 1) * SQ - pc[0].height, solid=[(c, r)])
    for c, r, v in ((8, 24, 1), (51, 25, 0), (17, 26, 2), (42, 26, 1), (7, 31, 0), (51, 31, 2), (55, 38, 1), (4, 38, 0)):
        stand('bush', 'plant', K.bush(v), c * SQ, r * SQ, solid=[(c, r)])

    # ------------------------------------------------------------------ the way in and out
    for c in (6, 7, 8):
        p.door((c, 0), 'village-corner', (c + 20, 17), 'up', kind='path')
    # east along the makers' lane to the Scholars' Quarter, south out of the yard to the Caravan Road
    for r in (15, 16):
        p.door((59, r), 'scholars', (23, 34), 'right', kind='path', when='soukPassed')
    for c in (29, 30, 31):
        p.door((c, 39), 'caravan-road', (4, 1), 'down', kind='path', when='scholarsPassed')
    p.start(7, 1, 'down')

    # ------------------------------------------------------------------ people
    p.background(outdoor=True)
    p.person('hassan', 'hassan', 23, 19, 'down', 'Hassan', note='the trader, at his honey stall; gives the Souk trial')
    p.person('maryam', 'maryam', 36, 19, 'down', 'Maryam', note='the weaver at her cloth stall')
    p.person('spicer', 'soukspicer', 23, 24, 'up', 'Rashida', note="the spicer, beside her soap")
    p.person('smith', 'souksmith', 45, 14, 'left', 'Kamal', note='the smith, taking the air by his anvil',
             talk=['Iron is honest. Hit it right and it does what you ask.'])
    p.person('keeper', 'soukkeeper', 28, 14, 'down', 'Sahl', note="the innkeeper in front of the inn")
    p.person('baker', 'soukbaker', 17, 14, 'down', 'Idris', note='the Souk baker',
             talk=['Fatima taught me to bake, you know. Do not tell her my bread is better.'])
    for pid, cast, x, y, d, name, area, line in (
            ('shopper1', 'samira', 26, 16, 'right', 'Samira', [26, 15, 33, 16], 'I came for honey and I will leave with everything. It is always the way.'),
            ('shopper2', 'amina', 33, 21, 'left', 'Amina', [32, 20, 34, 22], 'Have you tried the oranges? Sweet as honey this year.'),
            ('child', 'sami', 30, 21, 'up', 'Sami', [27, 20, 32, 22], 'I threw a coin in the fountain and wished for a camel.'),
            ('porter', 'adilcourier', 28, 32, 'down', 'Adil', [27, 31, 31, 33], 'Every sack in this yard goes on a camel by sunset.')):
        p.person(pid, cast, x, y, d, name, wander=area, talk=[line])

    for pe in p.people:
        fr_ = cast_frame(pe['cast'], pe['dir'])
        sh, _ = K.cast_shadow(fr_, 24, reach=0.30, drop=0.12, alpha=74, foot=(2, 14), contact=84)
        shadows.append((sh, pe['x'] * SQ, pe['y'] * SQ - 8))
    for sh, x, y in shadows:
        blit(p.ground, sh, x, y)
    p.look('the square', [(26, 22), (33, 22)], word='suq', text='The Souk square, loud with voices from dawn to dusk.', walkable=True)
    return p


if __name__ == '__main__':
    pl = build()
    files = pl.export('amal', moments=[
        ('fountain', 'the fountain and the stalls', (30, 20), ('amal', 30, 24, 'up')),
        ('yard', 'the caravanserai yard', (30, 34), ('amal', 29, 30, 'down')),
    ])
    print('wrote', files)
