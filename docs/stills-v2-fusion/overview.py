"""The Oasis world map, in the style of the first Opus overview Melusi liked: a Pokémon-style town
map on parchment with small drawn icons, updated so the districts sit where the big maps put them.

Palm Village at the bottom middle; the Groves north of it and the Spring north of those, with the
stream running down; the Souk east of the village; the Scholars' Quarter north of the Souk; the
Caravan Road east of both, turning north to the gate at the top right. Numbered badges show the
order the districts open in. Drawn at 400x240 and scaled 4x as a whole.
"""
from PIL import Image, ImageDraw
from lib import OUT, INK

W, H = 400, 240
PARCH = (236, 196, 138, 255)
PARCH_DARK = (222, 178, 118, 255)
WATER = (26, 166, 181, 255)
WATER_HI = (150, 220, 230, 255)
ROAD = (250, 222, 176, 255)
CLIFF = (176, 112, 74, 255)
SOIL = (206, 150, 92, 255)
PAVE = (228, 206, 170, 255)
WHITE = (245, 240, 227, 255)
GOLD = (212, 168, 67, 255)
GREY = (176, 150, 128, 255)
GREEN, GREEN_D = (58, 140, 70, 255), (30, 80, 40, 255)
TRUNK = (120, 72, 48, 255)

DIGITS = {
    '1': ['.#.', '##.', '.#.', '.#.', '###'], '2': ['##.', '..#', '.#.', '#..', '###'], '3': ['###', '..#', '.##', '..#', '###'],
    '4': ['#.#', '#.#', '###', '..#', '..#'], '5': ['###', '#..', '###', '..#', '###'], '6': ['.##', '#..', '###', '#.#', '###'],
}

# district centres and badge spots
DISTRICTS = {
    1: dict(name='Palm Village', badge=(118, 226)),
    2: dict(name='The Palm Groves', badge=(24, 128)),
    3: dict(name='The Spring', badge=(24, 40)),
    4: dict(name='The Souk', badge=(292, 230)),
    5: dict(name="The Scholars' Quarter", badge=(262, 64)),
    6: dict(name='The Caravan Road', badge=(376, 150)),
}


def palm(d, x, y):
    d.line([(x, y), (x, y - 6)], fill=TRUNK, width=1)
    d.ellipse([x - 3, y - 9, x + 3, y - 5], fill=GREEN, outline=GREEN_D)


def house(d, x, y, roof, w=9, h=7):
    d.rectangle([x, y, x + w, y + h], fill=(230, 196, 150, 255), outline=INK)
    d.rectangle([x - 1, y - 3, x + w + 1, y], fill=roof, outline=INK)
    d.rectangle([x + w // 2 - 1, y + h - 3, x + w // 2 + 1, y + h], fill=INK)


def tent(d, x, y):
    d.polygon([(x, y + 8), (x + 5, y), (x + 10, y + 8)], fill=(233, 218, 188, 255), outline=INK)


def camel(d, x, y):
    d.rectangle([x, y + 3, x + 7, y + 6], fill=(196, 150, 100, 255), outline=INK)
    d.ellipse([x + 2, y, x + 5, y + 3], fill=(196, 150, 100, 255), outline=INK)
    d.line([(x + 7, y + 3), (x + 9, y + 1)], fill=INK)


def badge(img, n, x, y):
    d = ImageDraw.Draw(img)
    d.ellipse([x - 7, y - 7, x + 7, y + 7], fill=INK)
    d.ellipse([x - 6, y - 6, x + 6, y + 6], fill=GOLD)
    for j, row in enumerate(DIGITS[str(n)]):
        for i, ch in enumerate(row):
            if ch == '#':
                img.putpixel((x - 1 + i, y - 2 + j), INK)


def road(d, a, b):
    d.line([a, b], fill=INK, width=7); d.line([a, b], fill=ROAD, width=5)


def overview():
    img = Image.new('RGBA', (W, H), PARCH)
    d = ImageDraw.Draw(img)
    for y in range(0, H, 12):
        for x in range((y // 12 % 2) * 8, W, 16):
            d.line([(x, y + 4), (x + 5, y + 4)], fill=PARCH_DARK)
    # the world's edge: grey stony ground along the top right, beyond the gate
    d.rectangle([300, 0, W, 14], fill=GREY, outline=INK)

    # roads first, so everything sits on them: village north to the Groves and the Spring,
    # village east to the Souk, Souk north to the Scholars', both east to the Caravan Road, then the gate
    V, G, S, K, Q, C, GATE = (118, 196), (100, 130), (100, 62), (236, 196), (236, 96), (330, 150), (356, 14)
    road(d, V, G); road(d, G, S); road(d, V, K); road(d, K, Q); road(d, K, C); road(d, Q, C); road(d, C, GATE)
    for a, b in [(V, G), (G, S), (V, K), (K, Q), (K, C), (C, GATE)]:
        mx, my = (a[0] + b[0]) // 2, (a[1] + b[1]) // 2
        d.rectangle([mx - 1, my - 1, mx, my], fill=INK)

    # 3 · the Spring: cliff along the top, the double waterfall, the pool, the stream running south
    d.rectangle([40, 18, 170, 40], fill=CLIFF, outline=INK)
    for x in range(46, 166, 12):
        d.line([(x, 20), (x, 38)], fill=(150, 94, 60, 255))
    d.ellipse([56, 36, 150, 78], fill=WATER, outline=INK)
    d.rectangle([94, 22, 100, 50], fill=WATER_HI); d.rectangle([106, 22, 112, 50], fill=WATER_HI)
    d.rectangle([101, 44, 105, 50], fill=INK)                       # the cave mouth
    d.line([(103, 78), (103, 110)], fill=WATER, width=3)             # the stream down to the Groves
    for x, y in [(50, 86), (160, 86), (160, 50), (44, 60)]:
        palm(d, x, y)
    # 2 · the Groves: rows of palms on soil, channels between them, the farm at the side
    d.rectangle([36, 104, 150, 168], fill=SOIL, outline=INK)
    for y in (122, 144, 166):
        d.line([(38, y), (148, y)], fill=WATER, width=2)
    for x in range(44, 148, 12):
        for y in (116, 138, 160):
            palm(d, x + (y // 22 % 2) * 6, y)
    house(d, 156, 118, (106, 61, 46, 255))
    house(d, 156, 148, (150, 96, 64, 255), w=11, h=8)
    # 1 · Palm Village: a ring of houses round the well and pond, palms round the edge
    d.ellipse([132, 206, 168, 226], fill=WATER, outline=INK)
    for x, y in [(80, 200), (96, 214), (124, 184), (146, 184)]:
        house(d, x, y, (47, 127, 134, 255))
    d.ellipse([112, 204, 118, 210], fill=(150, 96, 64, 255), outline=INK)   # the well
    for x, y in [(70, 232), (170, 236), (184, 200), (60, 186), (176, 180), (88, 236)]:
        palm(d, x, y)
    # 4 · the Souk: a paved square with the fountain, shops round it, the arch to the yard
    d.rectangle([206, 176, 272, 226], fill=PAVE, outline=INK)
    d.ellipse([236, 198, 244, 206], fill=WATER, outline=INK)
    for x, y in [(210, 166), (232, 162), (256, 166), (280, 190)]:
        house(d, x, y, (196, 106, 74, 255))
    d.rectangle([272, 196, 282, 200], fill=(230, 196, 150, 255), outline=INK)
    for x, y in [(200, 232), (280, 232), (196, 176)]:
        palm(d, x, y)
    # 5 · the Scholars' Quarter: mosque and minarets over a paved courtyard, the library, the school garden
    d.rectangle([214, 92, 262, 118], fill=PAVE, outline=INK)
    d.rectangle([226, 72, 250, 92], fill=WHITE, outline=INK)
    d.ellipse([230, 60, 246, 76], fill=WHITE, outline=INK)
    d.rectangle([220, 64, 223, 92], fill=WHITE, outline=INK); d.rectangle([253, 64, 256, 92], fill=WHITE, outline=INK)
    d.ellipse([236, 102, 240, 106], fill=WATER, outline=INK)
    house(d, 268, 84, (150, 96, 64, 255), w=11, h=8)
    d.rectangle([196, 96, 210, 112], fill=GREEN, outline=GREEN_D)
    house(d, 196, 80, (196, 106, 74, 255), w=8, h=6)
    for x, y in [(210, 128), (270, 128), (280, 70)]:
        palm(d, x, y)
    # 6 · the Caravan Road: dunes, tents round a fire, camel pens, the old fort, the gate of two stones
    for x, y, w in [(300, 60, 40), (340, 110, 50), (310, 200, 44), (360, 220, 30)]:
        d.arc([x, y, x + w, y + 12], 180, 360, fill=(246, 204, 156, 255), width=2)
    for x, y in [(304, 120), (318, 114), (334, 122)]:
        tent(d, x, y)
    d.ellipse([320, 132, 324, 136], fill=(230, 120, 40, 255), outline=INK)
    d.rectangle([300, 170, 330, 188], outline=(106, 61, 46, 255))
    camel(d, 304, 176); camel(d, 316, 178)
    d.rectangle([350, 190, 380, 212], fill=(214, 170, 132, 255), outline=INK)
    d.rectangle([362, 182, 368, 190], fill=(214, 170, 132, 255), outline=INK)
    d.rectangle([350, 12, 353, 30], fill=CLIFF, outline=INK); d.rectangle([359, 12, 362, 30], fill=CLIFF, outline=INK)
    d.ellipse([300, 40, 306, 46], fill=WATER, outline=INK)          # the last well
    for x, y in [(296, 56), (386, 100), (390, 176), (306, 224)]:
        palm(d, x, y)
    # the order the districts open in
    for n, info in DISTRICTS.items():
        badge(img, n, *info['badge'])
    out = img.resize((W * 4, H * 4), Image.NEAREST)
    out.save(OUT / 'overview.png')
    return out


if __name__ == '__main__':
    OUT.mkdir(exist_ok=True)
    overview()
