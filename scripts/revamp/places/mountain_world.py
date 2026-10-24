"""The Mountain Village, the sixth world: six district maps and their rooms (from Codex's Mountain).

In story order down the mountain path: the Arrival bend (Mahir) and the rest house; the Healer's court
(Anwar) with the clinic and its herb garden; Hearth Lane (Nayla) round the long table; the Weather
station (Nadir) on the rocks under the cliff; the Shelter yard (Basim) with its two shelters; the Pass
gate (Nabil) with the stream crossing and Adila in the scholar's house.
Run: python3 scripts/revamp/places/mountain_world.py
"""
import sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE))
from common import Outdoor, shop_room, rect_squares, SQ   # noqa: E402
import exterior_kit as K                                   # noqa: E402
import mountain_kit as N                                   # noqa: E402
import farm_kit as F                                       # noqa: E402
import grove_kit as G                                      # noqa: E402
import spring_kit as S                                     # noqa: E402
import library_kit as B                                    # noqa: E402
import market_kit as M                                     # noqa: E402
import caravan_kit as C                                    # noqa: E402
import camp_kit as A                                       # noqa: E402
import interior_kit as IK                                  # noqa: E402
from camp_world import dress as sand_dress                 # noqa: E402

W, H = 40, 28


def ragged(squares, seed):
    """Snow never lies in rectangles: drop some edge squares and let it spill onto a few neighbours."""
    import random
    rnd = random.Random(seed)
    s = set(squares)
    near = lambda x, y: [(x + 1, y), (x - 1, y), (x, y + 1), (x, y - 1)]
    edge = [q for q in s if any(n not in s for n in near(*q))]
    out = set(s) - {q for q in edge if rnd.random() < 0.35}
    for q in edge:
        for n in near(*q):
            if n not in s and 0 <= n[0] < W and 0 <= n[1] < H and not 17 <= n[0] <= 22 and rnd.random() < 0.25:
                out.add(n)
    return sorted(out)


def soft_snow(g, squares, seed):
    """Snow with a soft, wandering edge (no square corners) and a cool blue rim where it thins out."""
    import numpy as np
    from PIL import Image
    mask = K.organic_mask(squares, g.width, g.height, seed=seed, wobble=4.0, soften=6)
    depth = K.depth_inside(mask, 3)
    a = np.array(g)
    noise = K.value_noise(g.width, g.height, 9, seed + 5)
    body = mask & (depth >= 2)
    a[body, :3] = np.where((noise[body] < 0.72)[:, None], N.SNOW, N.SNOW_S)
    rim = mask & (depth < 2)
    a[rim, :3] = (np.array(N.SNOW_S) * 0.6 + a[rim, :3] * 0.4).astype(np.uint8)
    g.paste(Image.fromarray(a))


def ground(o, seed, snow=()):
    N.paint_meadow(o.g, seed=seed)
    o.snow = set()
    if snow:
        o.snow = set(ragged(snow, seed))
        soft_snow(o.g, sorted(o.snow), seed)


def road(o, top_to, top_at, bottom_to=None, bottom_at=None, when=None):
    o.patch(rect_squares(18, 0, 21, H - 1), 'path', 1, wobble=1.6, soften=3)
    for c in (18, 19, 20, 21):
        o.p.door((c, 0), top_to, (c, top_at), 'up', kind='path')
        if bottom_to:
            o.p.door((c, H - 1), bottom_to, (c, bottom_at), 'down', kind='path', when=when)
    o.p.start(19, 1, 'down')


def house(o, name, w, door_col, col, row, to=None, at=None, look=None, snow=True, smoke=True):
    piece = N.stone_house(w, door_col, snow=snow, seed=col * 3 + row)
    o.building(name, piece, col, row, to, at, look=look)
    if smoke:
        fr, _ = K.chimney_smoke()
        o.p.obj('chimney smoke', 'animation', fr[0], col * SQ + w * SQ - 23, row * SQ - 24, solid=None, depth=row * SQ + 200, frames=fr[1:], fps=5)


def pines(o, spots, snow=False):
    for i, (c, r) in enumerate(spots):
        o.stand('pine', 'tree', N.pine(snow, seed=c + r), c * SQ, (r + 1) * SQ - 48, solid=[(c, r), (c + 1, r)])


def wall(o, x0, y, n):
    o.stand('stone wall', 'wall', N.stone_wall(n, seed=x0 + y), x0 * SQ, y * SQ, solid=[(x0 + i, y) for i in range(n)], shadow=False)


def flock(o, kind, spots):
    for (c, r) in spots:
        fr = [F.animal(kind, f)[0] for f in range(2)]
        o.stand(kind, 'animal', (fr[0], {'anchor': fr[0].height}), c * SQ + (16 - fr[0].width) // 2, (r + 1) * SQ - fr[0].height, solid=[(c, r)], frames=fr[1:], fps=1)


def boulders(o, spots):
    for c, r in spots:
        img, m = K.rock_large()
        o.stand('boulder', 'rock', (grey(img), m), c * SQ, r * SQ - 14, solid=[(c, r), (c + 1, r)])


def rocks(o, spots):
    for i, (c, r) in enumerate(spots):
        img, m = K.rock_small(i % 3)
        o.small('rock', 'rock', (grey(img), m), c, r)


def grey(im):
    """Turn the desert cliff to mountain granite: keep the light, cool the colour."""
    from PIL import Image
    out = im.copy(); px = out.load()
    for y in range(out.height):
        for x in range(out.width):
            r, g, b, a = px[x, y]
            l = (r * 3 + g * 6 + b) // 10
            px[x, y] = (int(l * 0.92), int(l * 0.92), min(255, int(l * 1.0 + 6)), a)
    return out


def dress(o, seed, drifts=False):
    """Life on a mountain meadow: grass tufts, flowers in four colours, a few bushes and pale stones,
    kept off the road, the snow line and anything solid."""
    import random
    rnd = random.Random(seed)
    snow = getattr(o, 'snow', set())
    sand_dress(o, seed, avoid=snow, drifts=False)
    taken = set(o.p.solid) | snow | {(x, y) for x in range(17, 23) for y in range(H)} | {(pe['x'], pe['y']) for pe in o.p.people}
    taken |= {(d['x'], d['y']) for d in o.p.doors} | {(d['x'], d['y'] + 1) for d in o.p.doors}
    kinds = ['violet', 'white', 'red', 'gold']
    for _ in range(36):
        c, r = rnd.randrange(1, W - 1), rnd.randrange(4, H - 1)
        if (c, r) in taken:
            continue
        img, _ = K.flowers(rnd.choice(kinds)) if rnd.random() < 0.6 else K.grass_tuft(rnd.randrange(3))
        o.p.obj('flowers', 'plant', img, c * SQ + rnd.randrange(0, 6), (r + 1) * SQ - img.height - rnd.randrange(0, 5), solid=[], flat=False)
    placed = 0
    for _ in range(40):
        c, r = rnd.randrange(1, W - 1), rnd.randrange(5, H - 1)
        block = {(c, r), (c, r - 1), (c, r + 1), (c - 1, r), (c + 1, r)}
        if placed >= 5 or block & taken:
            continue
        o.stand('bush', 'plant', K.bush(rnd.randrange(3)), c * SQ, r * SQ, solid=[(c, r)])
        taken |= block
        placed += 1


TOP_SNOW = [(x, y) for x in range(W) for y in range(0, 3) if not 17 <= x <= 22]


# ------------------------------------------------------------------ the six districts
def mountain_arrival():
    o = Outdoor('mountain-arrival', 'The Arrival bend', 'مُنْعَطَفُ الْوُصُولِ', W, H, seed=311)
    ground(o, 311, TOP_SNOW + [(x, y) for x in range(0, 6) for y in range(3, 7)] + [(x, y) for x in range(34, 40) for y in range(3, 6)])
    road(o, 'departure-circle', 26, 'healer-court', 1, 'mountainArrivalPassed')
    # the last bend: the path swings out east and back
    o.patch(rect_squares(22, 13, 27, 16), 'path', 2, wobble=1.6, soften=3)
    o.p.look('the last bend', [(25, 14), (26, 14)], word=None, text='The last bend of the path, steep and stony.', walkable=True)
    house(o, 'the rest house', 6, 2, 5, 8, 'rest-house', (5, 6), look={'word': None, 'text': 'The rest house. Smoke from the chimney, warm light in the windows.'})
    vane = B.weather_vane()
    o.stand('weather post', 'post', vane, 13 * SQ + 1, 13 * SQ - vane[0].height, solid=[(13, 12)])
    o.p.look('weather post', [(13, 12)], word=None, text='The weather post.')
    o.stand('woodpile', 'wood', N.woodpile(), 3 * SQ, 13 * SQ - 20, solid=[(3, 12), (4, 12)], look={'word': None, 'text': 'Firewood for the rest house.'})
    for y in (18, 22):
        wall(o, 2, y, 9)
        wall(o, 27, y, 10)
    flock(o, 'sheep', [(4, 20), (7, 20), (9, 24), (30, 20), (34, 24), (31, 25)])
    pines(o, [(1, 7), (36, 7), (32, 9), (1, 14), (36, 14), (24, 4), (28, 6), (13, 4)], snow=False)
    pines(o, [(8, 3), (30, 3)], snow=True)
    boulders(o, [(24, 19), (14, 25)])
    rocks(o, [(16, 8), (23, 9), (12, 17), (28, 12)])
    o.person('mahir', 'ridgemahirteacher', 22, 9, 'left', 'Mahir', note='the teacher who meets travellers; gives the trial')
    o.person('kamal', 'ridgekamaltraveller', 23, 15, 'left', 'Kamal', note='the tired traveller on the bend', when='!step:mountainArrival:2')
    o.person('latifa', 'ridgelatifawatcher', 15, 13, 'left', 'Latifa', talk=['I watch the path. You came up it faster than most.'])
    dress(o, 311, drifts=False)
    return o.finish()


def healer_court():
    o = Outdoor('healer-court', "The Healer's court", 'سَاحَةُ الطَّبِيبِ', W, H, seed=321)
    ground(o, 321, TOP_SNOW)
    road(o, 'mountain-arrival', 26, 'hearth-lane', 1, 'mountainHealerPassed')
    o.pave(4, 10, 16, 15, seed=31)
    house(o, 'the clinic', 7, 3, 4, 4, 'clinic', (5, 6), look={'word': 'iyada', 'text': 'The clinic: thick stone walls, clean white steps.'})
    # the herb garden and the waiting garden
    for i, (bx, by) in enumerate(((25, 6), (30, 6), (25, 10), (30, 10))):
        bed, _ = G.seedling_bed(4, 2, 1.0 if i % 2 else 0.6, seed=i + 40)
        o.p.obj('herb bed', 'garden', bed, bx * SQ, by * SQ, solid=None, flat=True)
        o.p.block(*rect_squares(bx, by, bx + 3, by + 1))
    o.p.look('herb beds', [(25, 8), (26, 8)], word=None, text='Mint, thyme and sage in neat beds.', walkable=True)
    for c, r in ((26, 16), (31, 16), (26, 20)):
        o.stand('bench', 'seat', K.bench(), c * SQ, r * SQ - 2, solid=[(c, r), (c + 1, r)])
    o.p.look('waiting garden', [(29, 18)], word=None, text='The waiting garden: benches in the sun, out of the wet hall.', walkable=True)
    lf = [K.laundry_line(f)[0] for f in range(2)]
    o.stand('towels', 'laundry', (lf[0], {'anchor': 32}), 8 * SQ, 18 * SQ - 32, solid=[(8, 17), (10, 17)], frames=lf[1:], fps=1)
    o.stand('well', 'well', K.well(), 13 * SQ, 20 * SQ - 40, solid=[(13, 18), (14, 18), (13, 19), (14, 19)], look={'word': None, 'text': 'Clean water for the clinic.'})
    pines(o, [(1, 6), (36, 4), (36, 13), (1, 20), (36, 22), (4, 24), (24, 24)])
    house(o, 'a cottage', 5, 1, 30, 21, smoke=True)
    flock(o, 'chicken', [(10, 22), (12, 23), (7, 21)])
    rocks(o, [(16, 3), (23, 3), (16, 24)])
    o.person('anwar', 'courtanwarhealer', 22, 9, 'left', 'Anwar', note='the healer; gives the trial')
    o.person('badr', 'courtbadrvisitor', 15, 12, 'left', 'Badr', note='waiting in the court')
    o.person('samar', 'courtsamargardener', 29, 9, 'down', 'Samar', note='in the herb garden')
    dress(o, 321, drifts=False)
    return o.finish()


def hearth_lane():
    o = Outdoor('hearth-lane', 'Hearth Lane', 'دَرْبُ الْمَوْقِدِ', W, H, seed=331)
    ground(o, 331, TOP_SNOW)
    road(o, 'healer-court', 26, 'weather-station', 1, 'mountainHearthPassed')
    o.pave(4, 12, 35, 17, seed=33)
    house(o, "Salwa's house", 5, 2, 3, 4, look={'word': None, 'text': "Salwa's house. The children are watching from the window."})
    house(o, 'the hearth kitchen', 6, 2, 9, 3, 'hearth-kitchen', (5, 6), look={'word': None, 'text': 'The hearth kitchen. Something is already simmering.'})
    house(o, "Fawzi's store", 5, 1, 25, 4, look={'word': None, 'text': "Fawzi's store: sacks of flour and lentils, carefully counted."})
    house(o, 'a house', 5, 2, 31, 3)
    # the long table down the middle of the lane
    for c in (6, 9, 12):
        o.stand('long table', 'table', K.bench(), c * SQ, 15 * SQ - 2, solid=[(c, 15), (c + 1, 15)])
    o.p.look('long table', [(8, 15)], word=None, text='The long table, set for both households.', walkable=True)
    for c, r in ((7, 14), (10, 14), (13, 14)):
        o.small('bread basket', 'basket', K.basket(1), c, r)
    o.stand('woodpile', 'wood', N.woodpile(), 30 * SQ, 13 * SQ - 20, solid=[(30, 12), (31, 12)])
    o.small('pot', 'jar', K.jar(0), 33, 12)
    for i, (c, r) in enumerate(((27, 12), (28, 12))):
        o.small('sack', 'sack', K.sack(i), c, r)
    house(o, 'a house', 5, 2, 3, 20)
    house(o, 'a house', 6, 3, 28, 20)
    pines(o, [(14, 21), (24, 22), (36, 11), (1, 12)])
    flock(o, 'chicken', [(24, 18), (26, 19), (16, 19)])
    o.person('nayla', 'hearthnaylaorganiser', 22, 10, 'left', 'Nayla', note='the hearth organiser; gives the trial')
    o.person('salwa', 'hearthsalwahousehold', 5, 9, 'down', 'Salwa', note='at her door')
    o.person('fawzi', 'hearthfawzikeeper', 26, 9, 'down', 'Fawzi', note='at his store')
    o.person('lubna', 'hearthlubnaneighbour', 11, 16, 'up', 'Lubna', note='carrying the portions')
    o.person('rashid', 'hearthrashidbaker', 15, 10, 'left', 'Rashid', note='the baker')
    o.person('khadija', 'passkhadijaresthost', 5, 16, 'right', 'Khadija', note='setting the table')
    dress(o, 331, drifts=False)
    return o.finish()


def weather_station():
    o = Outdoor('weather-station', 'The Weather station', 'مَحَطَّةُ الطَّقْسِ', W, H, seed=341)
    ground(o, 341, TOP_SNOW + [(x, y) for x in range(24, 40) for y in range(3, 8)])
    road(o, 'hearth-lane', 26, 'shelter-yard', 1, 'mountainWeatherPassed')
    cl = S.cliff_face(16, 3, seed=7)
    o.p.obj('cliff', 'cliff', grey(cl[0]), 0, 0, solid=None, flat=True)
    o.p.block_rect(0, 0, 15, 2)
    o.patch(rect_squares(1, 3, 15, 5), 'path', 4, wobble=1.0, soften=3)
    o.p.look('covered route', [(6, 4), (7, 4)], word=None, text='The covered route runs under the cliff, out of the wind.', walkable=True)
    house(o, 'the weather hut', 4, 1, 4, 8, 'weather-hut', (4, 6), look={'word': None, 'text': "The weather hut, where Widad keeps the old records."}, smoke=False)
    # the upper station: three vessels on a stone platform
    o.pave(27, 9, 33, 11, seed=35)
    for c in (28, 30, 32):
        o.small('rain vessel', 'vessel', N.rain_vessel(True), c, 10)
    o.p.look('upper station', [(29, 10), (31, 10)], word=None, text='The upper station.', walkable=True)
    vane = B.weather_vane()
    o.stand('weather vane', 'post', vane, 34 * SQ + 1, 11 * SQ - vane[0].height, solid=[(34, 10)])
    # the lower station by the road
    for c in (11, 13):
        o.small('rain vessel', 'vessel', N.rain_vessel(False), c, 15)
    o.p.look('lower station', [(12, 15)], word=None, text='The lower station: two vessels, nearly empty.', walkable=True)
    boulders(o, [(24, 15), (30, 18), (6, 20), (34, 23)])
    rocks(o, [(16, 6), (23, 12), (27, 21), (10, 24), (2, 14)])
    pines(o, [(36, 14), (1, 17), (13, 22), (25, 24)], snow=False)
    pines(o, [(36, 4)], snow=True)
    o.person('nadir', 'weathernadircoordinator', 22, 9, 'left', 'Nadir', note='the station keeper; gives the trial')
    o.person('husam', 'weatherhusamvisitor', 15, 13, 'left', 'Husam', note='the visitor')
    o.person('bushra', 'weatherbushramessenger', 22, 17, 'left', 'Bushra', note='the messenger')
    o.person('aziz', 'weatherazizobserver', 30, 12, 'up', 'Aziz', note='watching the sky')
    dress(o, 341, drifts=False)
    return o.finish()


def shelter_yard():
    o = Outdoor('shelter-yard', 'The Shelter yard', 'سَاحَةُ الْمَلَاجِئِ', W, H, seed=351)
    ground(o, 351, TOP_SNOW)
    road(o, 'weather-station', 26, 'pass-gate', 1, 'mountainShelterPassed')
    o.patch(rect_squares(3, 10, 15, 18), 'earth', 3, wobble=2.0, soften=5)
    house(o, 'the upper shelter', 5, 2, 4, 3, look={'word': 'malja', 'text': 'The upper shelter. Part of its roof is missing.'}, smoke=False)
    house(o, 'the lower shelter', 5, 2, 27, 18, look={'word': None, 'text': 'The lower shelter. Snow has blown in under the door.'}, smoke=False)
    house(o, 'the workshop', 6, 2, 26, 3, 'shelter-workshop', (5, 6), look={'word': None, 'text': "Imad's workshop. Sawdust on the step."})
    o.stand('timber', 'timber', M.timber(), 6 * SQ, 13 * SQ - 2, solid=[(6, 12), (7, 12)], look={'word': None, 'text': 'Four planks. That is all there is.'})
    o.stand('woodpile', 'wood', N.woodpile(), 10 * SQ, 13 * SQ - 20, solid=[(10, 12), (11, 12)])
    o.stand('sewing frame', 'frame', A.weaving_frame(False), 8 * SQ, 17 * SQ - 44, solid=[(8, 16), (11, 16)])
    for c, r in ((4, 15), (5, 16)):
        o.small('blankets', 'wool', A.wool_bale(c), c, r)
    wall(o, 2, 20, 10)
    wall(o, 27, 13, 9)
    pines(o, [(1, 7), (36, 8), (14, 23), (1, 24), (23, 23)], snow=True)
    flock(o, 'sheep', [(4, 23), (8, 24), (11, 22)])
    o.person('basim', 'shelterbasimcoordinator', 22, 9, 'left', 'Basim', note='the shelter keeper; gives the trial')
    o.person('samir', 'sheltersamirestvisitor', 6, 8, 'down', 'Samir', note='by the upper shelter')
    o.person('rana', 'shelterranastopvisitor', 29, 23, 'up', 'Rana', note='at the lower shelter')
    o.person('rahat', 'shelterrahatclothmaker', 10, 17, 'up', 'Rahat', note='sewing the curtain')
    o.person('nuha', 'shelternuhastorekeeper', 3, 14, 'right', 'Nuha', note='airing the bedding')
    dress(o, 351, drifts=False)
    return o.finish()


def pass_gate():
    o = Outdoor('pass-gate', 'The Pass gate', 'بَوَّابَةُ الْمَمَرِّ', W, H, seed=361)
    ground(o, 361, TOP_SNOW + [(x, y) for x in range(28, 40) for y in range(3, 9)])
    road(o, 'shelter-yard', 26, 'harbour-quay', 1, 'mountainMasterPassed')
    # the stream across the map, with the crossing stones where the road meets it
    fr = [K.channel(16, f, end_cap=False)[0] for f in range(4)]
    for x0 in (2, 22):
        o.p.obj('stream', 'water', fr[0], x0 * SQ, 19 * SQ, solid=None, flat=True, frames=fr[1:], fps=4)
        o.p.block(*[(x0 + i, 19) for i in range(16)]); o.p.flowing(*[(x0 + i, 19) for i in range(16)])
    fr2 = [K.channel(4, f, end_cap=False)[0] for f in range(4)]
    o.p.obj('stream', 'water', fr2[0], 18 * SQ, 19 * SQ, solid=None, flat=True, frames=fr2[1:], fps=4)
    for c in (18, 19, 20, 21):
        st = S.stepping_stone(c % 2)[0]
        o.p.obj('crossing stone', 'stone', st, c * SQ + 1, 19 * SQ + 4, solid=None, flat=True)
    o.p.look('the crossing', [(19, 18), (20, 18)], word=None, text='Stones across the stream.', walkable=True)
    # the gate: a stone arch over the road at the far side
    img, m = C.fort_arch()
    arch = (grey(img), m)
    o.stand('the pass gate', 'gate', arch, 18 * SQ + 8, 27 * SQ - 64, solid=[])
    o.p.look('gate', [(17, 26)], word=None, text='The pass gate. Beyond it the road climbs to the high pass.')
    house(o, 'the first station', 4, 1, 30, 9, look={'word': None, 'text': 'A stone hut: the first station on the pass road.'}, smoke=False)
    o.p.look('first station', [(31, 13), (32, 13)], word=None, text='The first station.', walkable=True)
    house(o, "the scholar's house", 6, 2, 4, 4, 'scholar-house', (5, 6), look={'word': None, 'text': "Adila's house. Books are stacked in the window."})
    o.stand('register board', 'board', B.join_board(), 24 * SQ, 8 * SQ - 10, solid=[(24, 7), (25, 7)], look={'word': None, 'text': 'The register board: every name that went over, and every name that came back.'})
    for c in (14, 25):
        img, m = A.cairn()
        o.small('cairn', 'cairn', (grey(img), m), c, 23)
    pines(o, [(1, 12), (12, 11), (36, 15), (2, 22), (34, 22), (27, 24)], snow=True)
    boulders(o, [(9, 14), (26, 13)])
    o.person('nabil', 'passnabilcoordinator', 22, 9, 'left', 'Nabil', note='the pass coordinator; gives the trial')
    o.person('sawsan', 'passsawsanplanner', 16, 9, 'right', 'Sawsan', note='with the plan')
    o.person('mariam', 'passmariamguide', 23, 16, 'left', 'Mariam', note='the guide')
    o.person('salim', 'passsalimattendant', 26, 9, 'left', 'Salim', note='with the list')
    o.person('iyad', 'passiyadnextguide', 15, 16, 'right', 'Iyad', note='the next guide')
    o.person('ruba', 'ridgerubaguide', 24, 22, 'left', 'Ruba', note='keeper of the register')
    dress(o, 361, drifts=False)
    return o.finish()


# ------------------------------------------------------------------ rooms
def rooms():
    shelf = IK.goods_shelf()
    return [
        shop_room('rest-house', 'The rest house', 'بَيْتُ الرَّاحَةِ', 'mountain-arrival', (7, 12), shell='kitchen', w=11,
                  wall=[('hearth', IK.hearth(0), 16, 57, [(1, 3), (2, 3), (3, 3)]), ('shelf', IK.wall_shelf(), 120, 26, None)],
                  tables=[('table', 72, 96, [IK.bread_basket()[0] if isinstance(IK.bread_basket(), tuple) else IK.bread_basket()])],
                  looks=[('fire', [(1, 3), (2, 3), (3, 3)], None, 'A big fire, crackling.', False)],
                  people=[('zayna', 'ridgezaynacoordinator', 8, 4, 'down', 'Zayna', None), ('hana', 'ridgehanahost', 6, 4, 'down', 'Hana', None),
                          ('kamal-rest', 'ridgekamaltraveller', 2, 5, 'up', 'Kamal', ['Much better. The fire, and the company.'], 'step:mountainArrival:2')]),
        shop_room('clinic', 'The clinic', 'الْعِيَادَةُ', 'healer-court', (7, 8), w=11,
                  wall=[('shelf', shelf, 3, 44, None), ('water', IK.water_station(), 136, 57, [(8, 3), (9, 3)])],
                  tables=[('treatment table', 56, 96, [])],
                  looks=[('water', [(8, 3), (9, 3)], None, 'Clean water and soap.', False)],
                  people=[('siham', 'courtsihamsteward', 2, 4, 'down', 'Siham', None), ('ruqayya', 'courtruqayyavisitor', 7, 5, 'left', 'Ruqayya', None),
                          ('muna', 'courtmunaaccompanier', 9, 5, 'left', 'Muna', None), ('latifa', 'ridgelatifawatcher', 2, 6, 'right', 'Latifa', None)]),
        shop_room('hearth-kitchen', 'The hearth kitchen', 'مَطْبَخُ الْمَوْقِدِ', 'hearth-lane', (11, 7), shell='kitchen',
                  wall=[('hearth', IK.hearth(0), 16, 57, [(1, 3), (2, 3), (3, 3)]), ('jars', IK.storage_jars(), 120, 57, [(7, 3), (8, 3)])],
                  tables=[('kitchen table', 56, 96, [K.jar(1)[0]])],
                  people=[('harun', 'hearthharuncook', 5, 4, 'down', 'Harun', None)]),
        shop_room('weather-hut', 'The weather hut', 'كُوخُ الطَّقْسِ', 'weather-station', (5, 12), w=9, door=4,
                  wall=[('records', shelf, 3, 44, None), ('records', shelf, 98, 44, None)],
                  tables=[('record table', 40, 96, [M.bill()[0]])],
                  people=[('widad', 'weatherwidadarchivist', 6, 5, 'left', 'Widad', None)]),
        shop_room('shelter-workshop', 'The workshop', 'الْوَرْشَةُ', 'shelter-yard', (28, 7),
                  wall=[('timber', M.timber(), 8, 57, [(0, 3), (1, 3)]), ('tool rack', M.tool_rack(), 120, 57, [(7, 3), (8, 3)])],
                  tables=[('workbench', 56, 96, [])],
                  people=[('imad', 'shelterimadcarpenter', 7, 5, 'left', 'Imad', None), ('lamia', 'weatherlamiatools', 2, 5, 'right', 'Lamia', None)]),
        shop_room('scholar-house', "The scholar's house", 'بَيْتُ الْعَالِمَةِ', 'pass-gate', (6, 8),
                  wall=[('books', shelf, 3, 44, None), ('books', shelf, 35, 44, None), ('books', shelf, 112, 44, None)],
                  tables=[('folio table', 56, 96, [])],
                  looks=[('folio table', [(3, 5), (4, 5), (5, 5)], None, 'Five manuscript pages wait beside a sixth, still blank.', False)],
                  people=[('adila', 'mountainadilascholar', 7, 5, 'left', 'Adila', None)]),
    ]


if __name__ == '__main__':
    for b in (mountain_arrival, healer_court, hearth_lane, weather_station, shelter_yard, pass_gate):
        b().export()
        print('built', b.__name__)
    for r in rooms():
        r.export()
        print('built', r.id)
