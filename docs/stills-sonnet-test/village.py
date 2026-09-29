"""District 1: Palm Village (qaryat an-nakhil). The approved opening screen, re-made in this test folder."""
from lib import *


def village():
    sc = Scene(SAND)
    # the path: from the gap in the palms at the top, down past the well, out to each door
    sc.rect(144, 0, 32, 140, PATH)
    sc.rect(40, 124, 216, 20, PATH)
    sc.rect(52, 108, 16, 18, PATH)
    sc.rect(236, 116, 16, 10, PATH)
    speckle(sc, seed=7, n=60)
    # the fence: palms and acacias along the top and sides, rocks and water at the bottom
    for x in [-14, 16, 46, 80, 108]:
        sc.add(PALM, x, -22)
    for x in [184, 212, 244, 276, 300]:
        sc.add(PALM, x, -22)
    sc.add(PALM, -20, 40); sc.add(PALM, -20, 40)
    sc.add(PALM, -18, 70); sc.add(PALM_S, -8, 140)
    sc.add(PALM, 292, 44); sc.add(ACACIA, 262, 150)
    sc.nine(POND, 176, 152, 96, 48)
    sc.add(PALM_S, 140, 146); sc.add(PALM_S, 272, 130)
    for x, y in [(10, 170), (112, 172)]:
        sc.add(BIG_ROCK, x, y)
    # houses: home on the left, the neighbour on the right, a stall between
    sc.add(load(MK / 'house-blue.png'), 24, 30)
    sc.add(load(MK / 'house-tall.png'), 206, -8)
    sc.add(load(MK / 'stall-orange.png'), 88, 70)
    sc.add(WELL, 172, 76)
    sc.add(vr('signpost'), 180, 26)
    for i, (x, y) in enumerate([(106, 112), (112, 112), (122, 114)]):
        sc.add([POT, JAR, SACK][i], x, y)
    for x, y in [(78, 152), (86, 156), (232, 108)]:
        sc.ground(FLOWER if x % 2 else FLOWER2, x, y)
    # people: Shaykh Tariq stands in the way out, and holds this district's trial
    put_person(sc, 'tariq', 9, 2, 'down', bubble='...')
    put_person(sc, 'fatima', 8, 7, 'down')
    put_person(sc, 'hassan', 13, 8, 'left', bubble='!')
    put_person(sc, 'amal', 4, 7, 'right')
    return sc.render('district-1-village')


if __name__ == '__main__':
    OUT.mkdir(exist_ok=True)
    village()
