"""District 6: The Caravan Road (tariq al-qafila). 84x48 squares.

One strong idea: the road east out of the oasis through the dunes, past the old fort ruins
and the caravanserai camp, to the gate of standing stones where Captain Rashid holds the
last trial and the master scholar waits.
"""
from lib import *

TW, TH = 84, 48
CENTRE = (44, 24)          # the camp between the ruins and the gate
MOMENTS = [
    dict(name='gate', cx=74, cy=8, amal=(71, 11, 'right'), lines=[
        ('الطَّرِيقُ طَوِيلٌ وَالْعِلْمُ مَعَكِ', 'ar'),
        ('Sayyid: The road is long, and knowledge goes with you.', 'en')]),
    dict(name='camp', cx=30, cy=33, amal=(31, 30, 'down')),
    dict(name='ruins', cx=16, cy=10, amal=(17, 13, 'up'), lines=[
        ('هٰذَا حِصْنٌ قَدِيمٌ', 'ar'),
        ('Hamza: This is an old fort.', 'en')]),
]


def T(t):
    return t * 16


def build(amal=(20, 26, 'right')):
    sc = Scene.tiles(TW, TH, SAND)

    # ---- dunes first, then the road winding east across them
    for x, y, w, h in [(T(4), T(8), 70, 18), (T(30), T(4), 64, 16), (T(50), T(38), 80, 20),
                       (T(6), T(20), 64, 14), (T(64), T(18), 34, 10), (T(20), T(44), 60, 12),
                       (T(40), T(30), 40, 10), (T(70), T(30), 50, 12)]:
        dune(sc, x, y, w, h)
    # the road: in from the west, a bend south through the camp, then north-east to the gate
    sc.rect(0, T(24), T(30), 32, PATH)
    sc.rect(T(28), T(24), T(6), T(16), PATH)
    sc.rect(T(30), T(22), T(30), 32, PATH)
    sc.rect(T(58), T(8), T(4), T(16), PATH)
    sc.rect(T(58), T(8), T(16), 32, PATH)
    for x, y, w, h in [(10, 26, 6, 4), (34, 30, 8, 4), (46, 24, 6, 4), (66, 6, 6, 2), (60, 24, 8, 3)]:
        sc.rect(T(x), T(y), T(w), T(h), PATH)
    # wheel ruts along the road
    for x in range(T(2), T(56), 24):
        sc.rect(x, T(24) + 6, 8, 1, SAND_DARK); sc.rect(x + 6, T(24) + 24, 8, 1, SAND_DARK)
    grains(sc, 61, 260, (0, 0, T(TW), T(TH)), SAND_DARK)
    grains(sc, 62, 110, (0, 0, T(TW), T(TH)), SAND_LIGHT)
    speckle(sc, seed=63, n=360)

    # ---- the gate, east edge: stony grey ground and two standing stones
    stone = (176, 150, 128, 255)
    sc.rect(T(72), 0, T(12), T(48), (196, 150, 112, 255))
    sc.rect(T(72), 0, 6, T(48), stone)
    for y in range(0, T(48), 16):
        sc.rect(T(72) + 2, y, 2, 8, (158, 130, 110, 255))
    for y in (T(2), T(8), T(16), T(26), T(34), T(42)):
        sc.add(BIG_ROCK, T(74) + (y % 3) * 30, y - 8)
    sc.add(OBELISK, T(72), T(4))
    sc.add(OBELISK, T(72), T(14))
    sc.add(DEAD_TREE, T(76), T(10)); sc.add(HALF_DEAD, T(78), T(30))

    # ---- the old fort ruins, north-west: a broken square of walls with a standing gate
    wall_h, wall_v = FENCEWALL.crop((16, 0, 64, 16)), FENCEWALL.crop((0, 0, 16, 64))
    for i, x in enumerate((T(2), T(6), T(12), T(16))):
        sc.add(wall_h, x, T(2))                                # the north wall, with a gap for the gate
    sc.add(wall_v, T(2), T(3)); sc.add(wall_v.crop((0, 0, 16, 32)), T(20), T(3))
    sc.add(wall_v, T(2), T(9)); sc.add(wall_v.crop((0, 16, 16, 48)), T(20), T(10))
    sc.add(wall_h, T(2), T(14)); sc.add(wall_h.crop((0, 0, 32, 16)), T(6), T(14))
    sc.add(wall_h.crop((0, 0, 48, 16)), T(14), T(14))
    sc.add(cut(TEMPLE_PARTS, 48, 16, 32, 48), T(9), T(2))      # the standing gate in the gap
    sc.add(cut(TEMPLE_PARTS, 17, 94, 14, 33), T(12), T(12))    # a fallen column stub
    sc.add(cut(TEMPLE_PARTS, 33, 94, 14, 33), T(17), T(6))
    for x, y in [(T(5), T(6)), (T(13), T(9)), (T(8), T(11)), (T(16), T(12)), (T(4), T(12))]:
        sc.add(DROCK_S, x, y)
    sc.add(BONES, T(10), T(10)); sc.add(CACTUS, T(22), T(6)); sc.add(DEAD_BUSH, T(18), T(15))
    sc.add(V['signpost'], T(18), T(22))

    # ---- a waystation at the bend: trough, water sacks, a spare wheel
    sc.add(TROUGH, T(36), T(27)); sc.add(WATER_SACK, T(38) + 4, T(27))
    sc.add(V['cart'], T(42), T(28)); sc.add(BARREL, T(44) + 4, T(27))
    sc.ground(MAT, T(35), T(29))

    # ---- the north dunes: a broken watch-tower, a cactus stand, dry dead things
    sc.add(cut(TEMPLE_PARTS, 48, 87, 32, 41), T(36), T(4))
    sc.add(cut(TEMPLE_PARTS, 1, 84, 14, 43), T(40), T(6))
    sc.add(wall_h.crop((16, 0, 48, 16)), T(34), T(10))
    for x, y in [(T(37), T(9)), (T(42), T(7)), (T(34), T(12))]:
        sc.add(DROCK_S, x, y)
    for x, y in [(T(50), T(4)), (T(53), T(7)), (T(57), T(3)), (T(61), T(9)), (T(55), T(13))]:
        sc.add(CACTUS if (x + y) % 2 else CACTUS_BIG, x, y)
    sc.add(DEAD_TREE, T(48), T(10)); sc.add(HALF_DEAD, T(66), T(15))
    sc.add(BONES, T(59), T(16)); sc.add(SCARAB, T(64), T(12))

    # ---- the caravanserai camp, south centre: tents, fire, the camel pen
    sc.add(TENT, T(26), T(30)); sc.add(TENT, T(36), T(32))
    sc.add(CAMPFIRE, T(32), T(33))
    sc.ground(MAT, T(33), T(35)); sc.ground(DRUG[0], T(24), T(33))
    sc.add(WATER_SACK, T(39), T(34)); sc.add(JAR, T(31), T(31)); sc.add(SACK, T(35), T(31))
    sc.add(BARREL, T(41), T(32))
    fence_h(sc, T(16), T(30), 4); fence_h(sc, T(16), T(36) + 4, 4)
    fence_v(sc, T(16), T(30) + 11, 1); fence_v(sc, T(28) - 2, T(30) + 11, 1)
    sc.add(KCAMEL_EAT, T(18), T(32)); sc.add(CAMEL_REST, T(22), T(33))
    sc.add(flipx(CAMEL), T(20), T(35))
    sc.add(TROUGH, T(25), T(31))
    sc.add(V['bucket'], T(15), T(33))

    # ---- the road dressing: a loaded cart, a walking camel, milestones of rock
    sc.add(V['cart-covered'], T(52), T(19))
    sc.add(flipx(CAMEL), T(55), T(18))
    sc.add(KCAMEL_WALK, T(44), T(25))
    for x, y in [(T(6), T(27)), (T(38), T(21)), (T(62), T(7)), (T(24), T(23))]:
        sc.add(DROCK_S, x, y)
    sc.add(BONES_BIG, T(66), T(34))
    sc.add(CACTUS_BIG, T(48), T(12)); sc.add(CACTUS, T(33), T(6))
    sc.add(DEAD_BUSH, T(58), T(40)); sc.add(DEAD_TREE, T(10), T(40))
    sc.add(SCARAB, T(47), T(37)); sc.add(DGRASS, T(14), T(26)); sc.add(DGRASS, T(50), T(28))
    sc.add(FERN, T(70), T(22))
    # dressing along the road's north side, where the crops look emptiest
    sc.add(DGRASS, T(46), T(21)); sc.add(DGRASS, T(39), T(20)); sc.add(DGRASS, T(51), T(26))
    sc.add(DEAD_BUSH, T(50), T(23)); sc.add(DROCK_S, T(44), T(19)); sc.add(BONES, T(36), T(18))
    sc.add(SCARAB, T(54), T(26)); sc.add(V['signpost'], T(33), T(21))
    sc.add(LADDER, T(30), T(44))                      # a dropped ladder by the south rocks
    sc.add(V['signpost'], T(56), T(6))

    # ---- south-east: a ruined boundary wall and the last stragglers' camp
    sc.add(wall_h, T(56), T(38)); sc.add(wall_h.crop((0, 0, 32, 16)), T(64), T(40))
    sc.add(wall_v.crop((0, 0, 16, 48)), T(60), T(39))
    sc.add(TENT, T(50), T(40)); sc.add(CAMPFIRE, T(54) + 8, T(42))
    sc.ground(DRUG[2], T(48), T(43)); sc.add(SACK, T(56), T(43)); sc.add(JAR, T(57) + 6, T(44))
    sc.add(DEAD_BUSH, T(68), T(42)); sc.add(BONES, T(44), T(44))
    for x, y in [(T(34), T(41)), (T(38), T(44)), (T(46), T(37)), (T(62), T(44)), (T(20), T(42))]:
        sc.add(DROCK_S if (x + y) % 2 else DGRASS, x, y)

    # ---- rocks and dead things hold the edges; a few hardy palms west
    palms_row(sc, [-16, 40, 100, 160], -22, small=True)
    for x in (280, 400, 520, 700, 900, 1100, 1300):
        sc.add(BIG_ROCK, x, -14)
    for x, y in [(-16, 60), (-14, 160), (-18, 260), (-16, 360), (-14, 460), (-18, 560), (-14, 660)]:
        sc.add(DEAD_TREE if y % 3 else BIG_ROCK, x, y)
    for x, y in [(1328, 60), (1332, 160), (1326, 260), (1332, 360), (1328, 460), (1332, 560)]:
        sc.add(BIG_ROCK if y % 2 else DEAD_BUSH, x, y)
    for x in (40, 180, 340, 500, 680, 880, 1080, 1260):
        sc.add(BIG_ROCK, x, T(45))

    # ---- people
    put_person(sc, 'rashid', 74, 8, 'left', bubble='!')       # the trial: the captain at the gate
    put_person(sc, 'sayyid', 75, 10, 'down')                  # the master scholar waits beyond
    put_person(sc, 'hamza', 20, 32, 'right')                  # the camel driver, in the pen
    put_person(sc, 'mustafa', 33, 34, 'left')                 # resting by the fire
    put_person(sc, 'nadia', 44, 23, 'right')                  # walking beside the camel
    put_person(sc, 'tahir', 58, 21, 'right', bubble='...')    # watching the road east
    put_person(sc, 'amal', *amal[:2], amal[2])
    return sc


def render_all():
    build().render('d6-map', scale=2)
    for kind, tw, th, zoom in (('phone', 22, 12, 2), ('laptop', 30, 19, 3), ('monitor', 40, 22, 4)):
        build().shot(f'd6-{kind}', *CENTRE, tw, th, zoom)
    for m in MOMENTS:
        build(amal=m['amal']).shot(f"d6-moment-{m['name']}", m['cx'], m['cy'], 30, 19, 3,
                                   lines=m.get('lines'))


if __name__ == '__main__':
    OUT.mkdir(exist_ok=True)
    render_all()
