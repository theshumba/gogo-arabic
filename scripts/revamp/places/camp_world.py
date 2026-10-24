"""The Bedouin Camp, the fifth world: six district maps and their tents (from Codex's Camp).

In story order down the camp road: Tent Lane (Sahm) where the guest is welcomed; the Herd gate (Rafi)
with its marked bays and the far grazing; the Weavers court (Munim) round the weaving frame; the
Story circle (Husam) round the fire; the Watch ground (Nafisa) on the ridge; the Departure circle
(Aziza) with the camels and the council tent where Sufyan waits.
Run: python3 scripts/revamp/places/camp_world.py
"""
import sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE))
from common import Outdoor, rect_squares, SQ          # noqa: E402
import exterior_kit as K                               # noqa: E402
import caravan_kit as C                                # noqa: E402
import camp_kit as A                                   # noqa: E402
import road_kit as R                                   # noqa: E402
import spring_kit as S                                 # noqa: E402
import library_kit as B                                # noqa: E402
import market_kit as M                                 # noqa: E402
import interior_kit as IK                              # noqa: E402
from placekit import Place                             # noqa: E402
from downstairs import put, glow                       # noqa: E402
from caravan_rooms import tent_shell, kit              # noqa: E402

W, H = 40, 28
BASE = 57


def road(o, top_to, top_at, bottom_to=None, bottom_at=None, when=None):
    o.patch(rect_squares(18, 0, 21, H - 1), 'path', 1, wobble=1.6, soften=3)
    for c in (18, 19, 20, 21):
        o.p.door((c, 0), top_to, (c, top_at), 'up', kind='path')
        if bottom_to:
            o.p.door((c, H - 1), bottom_to, (c, bottom_at), 'down', kind='path', when=when)
    o.p.start(19, 1, 'down')


def tent(o, name, w, open_col, col, row, to=None, at=None, look=None, dress=True):
    """A goat-hair tent; dressed with a woven rug at its door and a jar and sacks either side."""
    o.building(name, C.tent(w, open_col), col, row, to, at, look=look)
    if not dress:
        return
    dc, fr = col + open_col, row + 3
    rug, _ = IK.rug_big(44, 18)
    o.p.obj('door rug', 'rug', rug, dc * SQ - 14, fr * SQ - 1, solid=None, flat=True)
    side = [x for x in (col, col + w - 1) if abs(x - dc) > 1]
    for i, x in enumerate(side):
        piece = K.jar(i % 2) if i == 0 else K.sack(seed_of(col, row) % 2)
        o.small('jar' if i == 0 else 'sack', 'jar' if i == 0 else 'sack', piece, x, fr)
    K.footprints(o.g, dc * SQ + 5, fr * SQ + 14, steps=4, direction='up', seed=col + row)


def seed_of(*a):
    return sum((i + 3) * v for i, v in enumerate(a))


def dress(o, seed, avoid=(), drifts=True):
    """Life on open sand: grass tufts, pebbles and low drifts, kept off the road and anything solid."""
    import random
    rnd = random.Random(seed)
    taken = set(o.p.solid) | {(x, y) for x in range(17, 23) for y in range(H)} | set(avoid)
    taken |= {(pe['x'], pe['y']) for pe in o.p.people}
    for _ in range(26):
        c, r = rnd.randrange(1, W - 1), rnd.randrange(2, H - 1)
        if (c, r) in taken:
            continue
        piece = K.grass_tuft(rnd.randrange(3)) if rnd.random() < 0.75 else K.flowers('gold')
        img, m = piece
        o.p.obj('grass', 'plant', img, c * SQ + rnd.randrange(0, 5), (r + 1) * SQ - img.height - rnd.randrange(0, 4), solid=[], flat=False)
    K.pebbles(o.g, [(x, y) for x in range(W) for y in range(H) if (x, y) not in taken], seed=seed, n=60)
    for k in range(3 if drifts else 0):
        x, y = rnd.randrange(16, W * SQ - 80), rnd.randrange(40, H * SQ - 8)
        if not (17 * SQ - 70 < x < 23 * SQ):
            K.sand_drift(o.g, x, y, rnd.randrange(40, 70), seed=seed + k)


def acacia(o, c, r, look=None):
    o.stand('acacia', 'tree', K.acacia(), (c - 2) * SQ, (r + 1) * SQ - 48, solid=[(c, r)], look=look)


def camels(o, spots, look=None):
    for i, (c, r) in enumerate(spots):
        o.stand('camel', 'animal', R.camel_lying(0), c * SQ - 2, (r + 1) * SQ - 24, solid=[(c, r), (c + 1, r)],
                frames=[R.camel_lying(1)[0]], fps=1, look=look if i == 0 else None)


def goats(o, spots):
    for i, (c, r) in enumerate(spots):
        o.stand('goat', 'animal', K.goat(i % 2), c * SQ + 1, r * SQ + 1, solid=[(c, r)], frames=[K.goat(1 - i % 2)[0]], fps=2)


def fire(o, c, r, look=None):
    o.p.ground.alpha_composite(A.fire_glow(44, 70), (c * SQ + 8 - 44, r * SQ + 8 - 44))
    fr = [A.campfire(f)[0] for f in range(4)]
    o.stand('campfire', 'fire', (fr[0], {'anchor': 22}), c * SQ - 4, (r + 1) * SQ - 22, solid=[(c, r)], frames=fr[1:], fps=6, look=look)


def rocks(o, spots):
    for i, (c, r) in enumerate(spots):
        o.small('rock', 'rock', K.rock_small(i % 3), c, r)


# ------------------------------------------------------------------ the six districts
def camp_arrival():
    o = Outdoor('camp-arrival', 'Tent Lane', 'دَرْبُ الْخِيَامِ', W, H, seed=251)
    road(o, 'harvest-green', 26, 'herd-gate', 1, 'campWelcomePassed')
    o.patch(rect_squares(2, 11, 16, 16), 'sand_light', 3, wobble=3.0, soften=6)
    tent(o, 'the guest tent', 5, 2, 3, 7, look={'word': 'khayma', 'text': 'The guest tent, swept and ready, with fresh water inside.'})
    tent(o, "Sahm's tent", 6, 2, 10, 2, 'host-tent', (4, 6), look={'word': 'mudif', 'text': "The host's tent, the biggest on the lane. Its flap is always open."})
    tent(o, "the maker's tent", 5, 2, 25, 3, 'maker-tent', (4, 6), look={'word': None, 'text': "Qudama's tent. Poles and rope spill out of the door."})
    tent(o, 'a family tent', 5, 1, 32, 3, look={'word': 'color_red', 'text': 'A tent wall woven with red stripes.'})
    tent(o, 'a family tent', 5, 3, 25, 19)
    tent(o, 'a family tent', 4, 1, 3, 20)
    o.stand('well', 'well', K.well(), 12 * SQ, 13 * SQ - 40, solid=[(12, 11), (13, 11), (12, 12), (13, 12)], look={'word': None, 'text': 'The camp well. Travellers always stop here first.'})
    o.stand('new shade', 'shade', K.shade_cloth(3), 8 * SQ, 12 * SQ - 30, solid=[(8, 11), (10, 11)], when='step:campWelcome:2')
    o.stand('welcome post', 'board', B.join_board(), 15 * SQ, 7 * SQ - 10, solid=[(15, 6), (16, 6)], look={'word': 'ism', 'text': 'The welcome post: the name of every family in the camp, painted in a column.'})
    o.small('coffee', 'brazier', K.coffee_brazier(), 23, 9, look={'word': None, 'text': 'Coffee for the guest, keeping warm on the coals.'})
    o.stand('rail', 'rail', M.hitching_rail(4), 30 * SQ, 13 * SQ - 2, solid=[(30, 12), (33, 12)])
    camels(o, [(30, 14), (34, 15)])
    acacia(o, 36, 9, look={'word': 'color_green', 'text': 'An acacia, small green leaves and long thorns.'})
    acacia(o, 8, 25)
    goats(o, [(14, 21), (12, 23), (15, 24)])
    lf = [K.laundry_line(f)[0] for f in range(2)]
    o.stand('laundry', 'laundry', (lf[0], {'anchor': 32}), 4 * SQ, (17 + 1) * SQ - 32, solid=[(4, 17), (6, 17)], frames=lf[1:], fps=1)
    lf = [K.laundry_line(f)[0] for f in range(2)]
    o.stand('laundry', 'laundry', (lf[0], {'anchor': 32}), 26 * SQ, (10 + 1) * SQ - 32, solid=[(26, 10), (28, 10)], frames=lf[1:], fps=1)
    for c, r in ((28, 7), (29, 7)):
        o.small('crate', 'crate', K.crate(c % 2), c, r)
    tent(o, 'a family tent', 4, 1, 9, 19)
    camels(o, [(11, 15)])
    rocks(o, [(1, 2), (38, 2), (1, 14), (38, 22), (11, 18), (33, 25)])
    o.person('sahm', 'sahmhost', 22, 8, 'left', 'Sahm', note='the host; gives the trial')
    o.person('rania', 'raniaguest', 14, 12, 'left', 'Rania', note='the tired traveller by the well', when='!step:campWelcome:2')
    o.person('rania2', 'raniaguest', 9, 12, 'down', 'Rania', note='resting under the new shade', when='step:campWelcome:2')
    o.person('suhayr', 'suhayrwelcome', 24, 12, 'left', 'Suhayr', talk=['Sahm greets every guest himself. Even the camels get a welcome.'])
    o.person('firyal', 'firyalscribe', 16, 8, 'up', 'Firyal', talk=['I paint the names on the welcome post. Every family, newest at the bottom.'])
    dress(o, o.w * 7 + len(o.p.objects))
    return o.finish()


def herd_gate():
    o = Outdoor('herd-gate', 'The Herd gate', 'بَوَّابَةُ الْقَطِيعِ', W, H, seed=261)
    road(o, 'camp-arrival', 26, 'weavers-court', 1, 'campHerdsPassed')
    o.patch(rect_squares(25, 16, 38, 26), 'grass', 2, wobble=4.0, soften=8)
    o.patch(rect_squares(1, 14, 15, 26), 'grass', 3, wobble=4.0, soften=8)
    o.p.look('far grazing', [(27, 17)], word='color_green', text='Green grazing, far out past the stones.', walkable=True)
    for i, (c, mark) in enumerate(((3, 'triangle'), (7, 'square'), (11, 'circle'), (15, 'square'))):
        o.small('bay post', 'post', A.bay_post(mark), c, 5, look={'word': None, 'text': f'A bay post painted with a {mark}.'})
        if i < 3:
            for x in range(c + 1, c + 4):
                o.small('bay stones', 'rock', K.rock_small(x % 3), x, 5)
    o.building('the supply tent', C.tent(5, 2), 25, 3, 'supply-tent', (4, 6), look={'word': None, 'text': 'The supply tent: feed, water bags and spare rope.'})
    o.stand('trough', 'trough', K.trough(), 31 * SQ, 9 * SQ, solid=[(31, 9), (32, 9)], look={'word': 'maa', 'text': 'Water for the herd.'})
    # the line of stones from the gate out to the far grazing
    for c in range(23, 35, 2):
        o.small('line of stones', 'rock', K.rock_small(c % 3), c, 13)
    o.stand('big rock', 'rock', K.rock_large(), 30 * SQ, 20 * SQ - 14, solid=[(30, 20), (31, 20)])
    acacia(o, 35, 20)
    camels(o, [(29, 22), (33, 22)], look=None)
    o.p.look('triangle group', [(29, 22), (30, 22)], word=None, text='Five camels with a triangle on their bay rope, lying in the shade.')
    camels(o, [(27, 24), (32, 25), (35, 24)])
    camels(o, [(3, 16), (8, 18), (4, 22), (11, 21), (7, 25)])
    o.p.look('the herd', [(3, 15), (4, 15)], word=None, text='The rest of the herd, grazing near the camp.', walkable=True)
    goats(o, [(13, 16), (14, 24)])
    tent(o, "the herders' tent", 5, 2, 2, 8)
    for c in (30, 34):
        o.small('bucket', 'bucket', K.bucket(), c, 10)
    import grove_kit as G
    for i, (c, r) in enumerate(((35, 6), (36, 8))):
        o.stand('hay', 'straw', G.straw_stack(seed=60 + i), c * SQ, r * SQ - 4, solid=[(c, r + 1), (c + 1, r + 1)])
    goats(o, [(24, 18), (37, 17)])
    rocks(o, [(1, 2), (38, 2), (38, 14), (24, 26), (16, 26)])
    o.person('rafi', 'rafiherdkeeper', 22, 8, 'left', 'Rafi', note='the herd keeper; gives the trial')
    o.person('sahla', 'sahlaherder', 9, 7, 'up', 'Sahla', note='at the marked bays')
    o.person('suad', 'suadwaterkeeper', 33, 10, 'left', 'Suad', talk=['A camel can go days without water, but not happily.'])
    o.person('burhan-route', 'burhanroutescribe', 16, 10, 'down', 'Burhan', talk=['I write down which group grazes where. Today the triangle group wandered furthest.'])
    dress(o, o.w * 7 + len(o.p.objects))
    return o.finish()


def weavers_court():
    o = Outdoor('weavers-court', 'The Weavers court', 'سَاحَةُ النَّسَّاجِينَ', W, H, seed=271)
    road(o, 'herd-gate', 26, 'story-circle', 1, 'campWeaversPassed')
    o.pave(5, 10, 33, 19, seed=27)
    o.stand('weaving frame', 'frame', A.weaving_frame(False), 24 * SQ, 14 * SQ - 44, solid=[(24, 13), (27, 13)], when='!step:campWeavers:2')
    o.stand('weaving frame', 'frame', A.weaving_frame(True), 24 * SQ, 14 * SQ - 44, solid=[(24, 13), (27, 13)], when='step:campWeavers:2')
    o.p.look('finished cloth', [(25, 13), (26, 13)], word=None, text='The weaving frame.', walkable=True)
    tent(o, 'the loom tent', 5, 2, 3, 3, 'loom-tent', (4, 6), look={'word': None, 'text': "Haniya's loom tent. You can hear the shuttle clacking."})
    tent(o, 'the dye tent', 5, 2, 30, 3, 'dye-tent', (4, 6), look={'word': None, 'text': "Sundus's dye tent. The sand by the door is stained every colour."})
    o.stand('dye line', 'dye', S.dye_line(), 9 * SQ, 13 * SQ - 30, solid=[(9, 12), (11, 12)])
    o.p.look('red cloth', [(10, 12)], word='color_red', text='A red cloth, still dripping.', walkable=True)
    o.stand('dye line', 'dye', S.dye_line(), 13 * SQ, 13 * SQ - 30, solid=[(13, 12), (15, 12)])
    o.p.look('blue cloth', [(14, 12)], word='color_blue', text='A blue cloth, drying in the sun.', walkable=True)
    o.stand('pattern board', 'board', B.join_board(), 7 * SQ, 18 * SQ - 10, solid=[(7, 17), (8, 17)], look={'word': 'murabba', 'text': 'The pattern board: squares in a row.'})
    o.p.look('pattern lines', [(9, 17)], word='khatt', text='And straight lines between them.', walkable=True)
    for i, (c, r) in enumerate(((29, 16), (30, 16), (29, 17), (11, 16))):
        o.small('wool', 'wool', A.wool_bale(i + 1), c, r, look={'word': None, 'text': 'Raw wool, waiting to be spun.'} if i == 0 else None)
    for c, r in ((15, 17), (31, 12)):
        o.small('spun thread', 'basket', K.basket(2), c, r)
    tent(o, 'a family tent', 5, 2, 3, 21)
    tent(o, 'a family tent', 5, 2, 30, 21)
    goats(o, [(12, 24), (26, 23), (27, 25)])
    lf = [K.laundry_line(f)[0] for f in range(2)]
    o.stand('laundry', 'laundry', (lf[0], {'anchor': 32}), 34 * SQ, (12 + 1) * SQ - 32, solid=[(34, 12), (36, 12)], frames=lf[1:], fps=1)
    for c, r in ((6, 13), (7, 14)):
        o.small('wool', 'wool', A.wool_bale(c), c, r)
    acacia(o, 37, 16); acacia(o, 2, 15)
    o.person('munim', 'munimcoordinator', 22, 9, 'left', 'Munim', note='the weavers coordinator; gives the trial')
    o.person('jalal', 'jalalthreadkeeper', 16, 15, 'left', 'Jalal', talk=['Every thread is counted twice. Once going on, once coming off.'])
    o.person('rabia', 'rabiapatternkeeper', 9, 18, 'left', 'Rabia', talk=['The pattern is older than my grandmother. We keep it exactly.'])
    dress(o, o.w * 7 + len(o.p.objects))
    return o.finish()


def story_circle():
    o = Outdoor('story-circle', 'The Story circle', 'حَلْقَةُ الْحِكَايَاتِ', W, H, seed=281)
    road(o, 'weavers-court', 26, 'watch-ground', 1, 'campStoriesPassed')
    o.patch(o.ellipse(11, 14, 8, 6), 'sand_light', 4, wobble=2.0, soften=6)
    fire(o, 11, 14, look={'word': 'hikaya', 'text': 'The story fire. Everyone tells the day here, in turn.'})
    for c, r in ((7, 11), (13, 11), (6, 17), (14, 17)):
        o.stand('bench', 'seat', K.bench(), c * SQ, r * SQ - 2, solid=[(c, r), (c + 1, r)])
    tent(o, 'the record tent', 5, 2, 27, 4, 'record-tent', (4, 6), look={'word': None, 'text': "Burhan's record tent, where the day's stories are written down."})
    o.stand('record board', 'board', B.join_board(), 25 * SQ, 13 * SQ - 10, solid=[(25, 12), (26, 12)], look={'word': 'wasf', 'text': "The record board: each day's events, with a short description of each."})
    for c, r in ((4, 8), (17, 20)):
        o.stand('lamp', 'light', K.lantern_post(), c * SQ + 1, (r + 1) * SQ - 15 - 16, solid=[(c, r)])
    tent(o, 'a family tent', 5, 2, 3, 2)
    tent(o, 'a family tent', 5, 2, 27, 18)
    tent(o, 'a family tent', 4, 1, 32, 11)
    camels(o, [(4, 23), (9, 24)])
    big, _ = IK.rug_big(112, 64)
    o.p.obj('story rug', 'rug', big, 6 * SQ - 4, 12 * SQ - 2, solid=None, flat=True)
    o.small('coffee', 'brazier', K.coffee_brazier(), 9, 14, look={'word': None, 'text': 'Coffee for the storytellers.'})
    lf = [K.laundry_line(f)[0] for f in range(2)]
    o.stand('laundry', 'laundry', (lf[0], {'anchor': 32}), 30 * SQ, (16 + 1) * SQ - 32, solid=[(30, 16), (32, 16)], frames=lf[1:], fps=1)
    for c, r in ((2, 5), (8, 5)):
        o.small('jar', 'jar', K.jar(c % 2), c, r)
    acacia(o, 37, 25); acacia(o, 1, 25)
    rocks(o, [(38, 2), (15, 25), (24, 24)])
    o.person('husam', 'husamcirclehost', 22, 9, 'left', 'Husam', note='the circle host; gives the trial')
    o.person('yusra', 'yusrastoryteller', 10, 16, 'up', 'Yusra', note='by the fire with her account')
    o.person('arwa', 'arwawitness', 15, 13, 'left', 'Arwa', note='on the far bench')
    o.person('nabila', 'nabilareflector', 8, 13, 'right', 'Nabila', talk=['I listen more than I tell. You learn more that way.'])
    dress(o, o.w * 7 + len(o.p.objects))
    return o.finish()


def watch_ground():
    o = Outdoor('watch-ground', 'The Watch ground', 'مَرْصَدُ التَّلِّ', W, H, seed=291)
    road(o, 'story-circle', 26, 'departure-circle', 1, 'campStarsPassed')
    o.patch(o.ellipse(7, 6, 7, 5), 'sand_light', 5, wobble=2.0, soften=6)
    o.patch(o.ellipse(32, 5, 6, 4), 'sand_light', 6, wobble=2.0, soften=6)
    o.small('cairn', 'cairn', A.cairn(), 6, 5)
    o.p.look('first stop', [(6, 5)], word=None, text='A cairn on the hill top.')
    flag = [B.flag_pole(f)[0] for f in range(3)]
    o.stand('peak marker', 'flag', (flag[0], {'anchor': 40}), 32 * SQ - 1, 5 * SQ - 24, solid=[(32, 4)], frames=flag[1:], fps=3)
    o.p.look('second stop', [(32, 4)], word=None, text='The peak marker.')
    o.stand('night lamp', 'light', K.lantern_post(), 10 * SQ + 1, 21 * SQ - 31, solid=[(10, 20)])
    o.p.look('third stop', [(10, 20)], word=None, text='The night-watch lamp.')
    tent(o, 'the chart tent', 5, 2, 26, 16, 'chart-tent', (4, 6), look={'word': None, 'text': "Siham's chart tent. Rolled maps lean in the doorway."})
    # the slope: a broken line of rocks running down from the hill
    for i, (c, r) in enumerate(((2, 11), (4, 12), (6, 12), (9, 11), (12, 10), (14, 9))):
        o.small('slope rocks', 'rock', K.rock_small(i % 3), c, r)
    for c, r in ((28, 9), (36, 10)):
        o.stand('large rock', 'rock', K.rock_large(), c * SQ, r * SQ - 14, solid=[(c, r), (c + 1, r)])
    acacia(o, 4, 24); acacia(o, 36, 23)
    tent(o, 'a lookout tent', 4, 1, 3, 15)
    goats(o, [(8, 17), (33, 13)])
    rocks(o, [(1, 2), (38, 2), (15, 23), (24, 25)])
    o.person('nafisa', 'nafisasurveyor', 22, 9, 'left', 'Nafisa', note='the surveyor; gives the trial')
    o.person('mahdi', 'mahdiguide', 8, 7, 'left', 'Mahdi', talk=['I have walked this ridge a thousand times. Each stop shows something the last one hid.'])
    o.person('lamis', 'lamisobserver', 30, 6, 'left', 'Lamis', talk=['On a clear night you can see the coast fires from here.'])
    o.person('nawfal', 'nawfaltraveller', 13, 20, 'left', 'Nawfal', talk=['I came over that ridge last week. The chart sent me the long way round.'])
    o.person('safwan', 'safwanpathkeeper', 24, 21, 'up', 'Safwan', talk=['I keep the path clear of fallen rocks. Somebody has to.'])
    dress(o, o.w * 7 + len(o.p.objects))
    return o.finish()


def departure_circle():
    o = Outdoor('departure-circle', 'The Departure circle', 'حَلْقَةُ الرَّحِيلِ', W, H, seed=301)
    road(o, 'watch-ground', 26, 'mountain-arrival', 1, 'campMasterPassed')
    o.patch(o.ellipse(28, 16, 9, 6), 'sand_light', 7, wobble=2.0, soften=6)
    o.building('the council tent', C.tent(7, 3), 4, 3, 'council-tent', (6, 6), look={'word': 'majlis', 'text': 'The council tent, the largest in the camp.'})
    tent(o, 'the store tent', 5, 2, 28, 3, 'store-tent', (4, 6), look={'word': None, 'text': "Tamim's store tent, nearly empty now: everything is packed."})
    camels(o, [(26, 14), (31, 14)])
    camels(o, [(34, 19), (24, 21)])
    for c, r in ((27, 18), (32, 18)):
        o.small('bundle', 'bundle', A.bundle(c), c, r)
    lf = [K.laundry_line(f)[0] for f in range(2)]
    o.stand('laundry', 'laundry', (lf[0], {'anchor': 32}), 33 * SQ, (9 + 1) * SQ - 32, solid=[(33, 9), (35, 9)], frames=lf[1:], fps=1)
    o.small('bundle', 'bundle', A.bundle(1), 25, 17)
    o.small('bundle', 'bundle', A.bundle(2), 30, 17)
    o.p.look('bundles', [(25, 17)], word=None, text='Two big bundles by the kneeling camels.')
    o.small('rope', 'rope', C.rope_coil(), 33, 17, look={'word': 'habl', 'text': 'Rope for tying the loads.'})
    o.small('bags', 'sack', K.sack(0), 34, 15, look={'word': 'kis', 'text': 'Bags, packed and tied.'})
    fire(o, 12, 19)
    o.stand('bench', 'seat', K.bench(), 9 * SQ, 22 * SQ - 2, solid=[(9, 22), (10, 22)])
    tent(o, 'a family tent', 5, 2, 30, 21)
    tent(o, 'a family tent', 4, 1, 3, 13)
    goats(o, [(5, 25), (8, 26)])
    acacia(o, 37, 12); acacia(o, 15, 25)
    rocks(o, [(1, 2), (38, 2), (1, 26), (38, 26)])
    o.person('aziza', 'azizacoordinator', 22, 9, 'left', 'Aziza', note='the departure coordinator; gives the trial')
    o.person('murad', 'muradcompanion', 28, 16, 'left', 'Murad', note='your companion, checking the loads')
    o.person('hafsa', 'hafsatraveller', 13, 20, 'left', 'Hafsa', note='by the fire, waiting for news')
    o.person('khalida', 'khalidaresthost', 10, 18, 'right', 'Khalida', talk=['Rest before a journey, not after. That is what my mother said.'])
    dress(o, o.w * 7 + len(o.p.objects))
    return o.finish()


# ------------------------------------------------------------------ inside the tents
def tent_room(pid, label, label_ar, back_to, at, w=9, h=8, door=4, wall=(), tables=(), looks=(), people=(), cushions=((36, 'teal'), (112, 'rust'))):
    """Inside a goat-hair tent. wall: [(name, made, left_px, solid)]; tables: [(name, x_px, goods)]."""
    p = Place(pid, label, w, h, label_ar=label_ar)
    p.paint(tent_shell(w, h, door), 0, 0)
    rug, _ = IK.rug_big(w * SQ - 48, 52)
    p.paint(rug, 24, 60, name='carpet', kind='rug')
    for name, made, left, solid in wall:
        put(p, name, 'wall piece', made, left, BASE, solid=solid)
    for name, x, goods in tables:
        tx, ty, timg, _ = put(p, name, 'table', IK.low_table(), x, 96, solid=[(x // 16 + i, 5) for i in range(3)])
        for k, gimg in enumerate(goods):
            p.obj(name + ' goods', 'goods', gimg, tx + 4 + k * 12, ty + 1 - max(0, gimg.height - 8), solid=None, depth=ty + timg.height + 1)
    for cx, col in cushions:
        put(p, 'cushion', 'cushion', IK.floor_cushion(col), cx, 104)
    p.block_rect(0, 0, w - 1, 2)
    for x in range(w):
        if x != door:
            p.block((x, h - 1))
    p.door((door, h - 1), back_to, at, 'down')
    p.start(door, h - 2, 'up')
    for name, squares, word, text in looks:
        p.look(name, squares, word=word, text=text)
    for pid_, cast, x, y, facing, name, talk in people:
        p.person(pid_, cast, x, y, facing, name, talk=talk or [])
    return p


def rooms():
    jars = IK.storage_jars()
    return [
        tent_room('host-tent', "Sahm's tent", 'خَيْمَةُ سَهْم', 'camp-arrival', (12, 5),
                  wall=[('water jars', jars, 6, [(0, 3), (1, 3)]), ('coffee', kit(K.coffee_brazier()), 118, [(7, 3)])],
                  tables=[('low table', 52, [IK.dallah()[0] if isinstance(IK.dallah(), tuple) else IK.dallah()])],
                  looks=[('water jars', [(0, 3), (1, 3)], 'maa', 'Cool water for every guest.')],
                  people=[('nahla', 'nahlacustodian', 6, 4, 'down', 'Nahla', ['Sahm\'s tent is open day and night. I keep the coffee hot.'])]),
        tent_room('maker-tent', "Qudama's tent", 'خَيْمَةُ قُدَامَة', 'camp-arrival', (27, 6),
                  wall=[('poles', kit(M.timber()), 6, [(0, 3), (1, 3)]), ('rope', kit(C.rope_coil()), 120, [(7, 3)])],
                  looks=[('poles', [(0, 3), (1, 3)], None, 'Tent poles, long and short.'), ('rope', [(7, 3)], 'habl', 'A coil of rope for the guy lines.')],
                  people=[('qudama', 'qudamamaker', 4, 4, 'down', 'Qudama', None)]),
        tent_room('supply-tent', 'The supply tent', 'خَيْمَةُ الْمُؤَنِ', 'herd-gate', (27, 6),
                  wall=[('sacks', IK.sacks_pile(), 6, [(0, 3), (1, 3)]), ('water jars', jars, 118, [(7, 3), (8, 3)])],
                  looks=[('feed sacks', [(0, 3), (1, 3)], None, 'Sacks of feed for the herd.')],
                  people=[('anis', 'anisfeedkeeper', 4, 4, 'down', 'Anis', None)]),
        tent_room('loom-tent', 'The loom tent', 'خَيْمَةُ النَّوْلِ', 'weavers-court', (5, 6),
                  wall=[('loom', kit(A.weaving_frame(False)), 40, [(2, 3), (5, 3)])],
                  looks=[('loom', [(2, 3), (3, 3), (4, 3), (5, 3)], 'nawl', "Haniya's loom, the warp threads stretched tight.")],
                  people=[('haniya', 'haniyaweaver', 4, 5, 'up', 'Haniya', None)]),
        tent_room('dye-tent', 'The dye tent', 'خَيْمَةُ الصِّبَاغَةِ', 'weavers-court', (32, 6),
                  wall=[('dye pots', jars, 6, [(0, 3), (1, 3)]), ('dye line', kit(S.dye_line()), 88, [(5, 3), (7, 3)])],
                  looks=[('dye pots', [(0, 3), (1, 3)], 'sibgh', 'Pots of dye: madder red, indigo blue.')],
                  people=[('sundus', 'sundusdyer', 4, 4, 'down', 'Sundus', None)]),
        tent_room('record-tent', 'The record tent', 'خَيْمَةُ السِّجِلِّ', 'story-circle', (29, 7),
                  wall=[('shelf', IK.wall_shelf(), 100, None)],
                  tables=[('writing table', 52, [M.bill()[0]])],
                  looks=[('writing table', [(3, 5), (4, 5), (5, 5)], 'tasheeh', 'The shared record, with a fresh correction in the margin.')],
                  people=[('burhan', 'burhanrecorder', 6, 4, 'down', 'Burhan', None)]),
        tent_room('chart-tent', 'The chart tent', 'خَيْمَةُ الْخَرَائِطِ', 'watch-ground', (28, 19),
                  wall=[('rolled charts', jars, 118, [(7, 3), (8, 3)])],
                  tables=[('chart table', 52, [])],
                  looks=[('chart table', [(3, 5), (4, 5), (5, 5)], 'jiha', 'The road chart, with every direction marked round its edge.')],
                  people=[('siham', 'sihamchartkeeper', 6, 4, 'down', 'Siham', None)]),
        tent_room('council-tent', 'The council tent', 'خَيْمَةُ الْمَجْلِسِ', 'departure-circle', (7, 6), w=13, door=6,
                  wall=[('majlis seat', kit(IK.majlis_seat(4, False)), 20, [(1, 3), (2, 3), (3, 3), (4, 3)]), ('water jars', jars, 166, [(10, 3), (11, 3)])],
                  tables=[('folio table', 136, [])],
                  looks=[('folio table', [(8, 5), (9, 5), (10, 5)], 'qarar', "The council's decisions, written in a folio.")],
                  people=[('nuha', 'nuhaplanner', 6, 4, 'down', 'Nuha', None), ('sufyan', 'sufyanscholar', 11, 5, 'left', 'Sufyan', None)],
                  cushions=((40, 'teal'), (80, 'rust'))),
        tent_room('store-tent', 'The store tent', 'خَيْمَةُ الْمَخْزَنِ', 'departure-circle', (30, 6),
                  wall=[('sacks', IK.sacks_pile(), 6, [(0, 3), (1, 3)])],
                  looks=[('sacks', [(0, 3), (1, 3)], 'huzma', 'The last bundle, waiting to be carried out.')],
                  people=[('tamim', 'tamimstorekeeper', 5, 4, 'down', 'Tamim', ['Everything that is not tied down goes in a bundle. Then we tie the bundle down.'])]),
    ]


if __name__ == '__main__':
    for b in (camp_arrival, herd_gate, weavers_court, story_circle, watch_ground, departure_circle):
        b().export()
        print('built', b.__name__)
    for r in rooms():
        r.export()
        print('built', r.id)
