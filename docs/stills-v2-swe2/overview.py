"""The Oasis overview: a town-map style diagram of all six districts and the order they open.
Drawn small and scaled up whole, like the district stills.
"""
from PIL import Image, ImageDraw, ImageFont
from lib import *

BADGE_FONT = ImageFont.truetype(str(HERE / 'assets/PixeloidSans.ttf'), 8)

INK = (44, 24, 21, 255)
ROAD_INK, ROAD = (44, 24, 21, 255), (250, 222, 176, 255)
WATER_O, CLIFF = (26, 166, 181, 255), (176, 112, 74, 255)
GREEN, GREEN_D = (58, 140, 70, 255), (30, 80, 40, 255)
CREAM = (245, 240, 227, 255)
BADGE = (196, 76, 60, 255)

W, H = 480, 288


def palm(d, x, y):
    d.line([(x, y), (x, y - 5)], fill=(120, 72, 48, 255), width=1)
    d.ellipse([x - 3, y - 9, x + 3, y - 5], fill=GREEN, outline=GREEN_D)


def house(d, x, y, roof):
    d.rectangle([x, y, x + 9, y + 7], fill=(230, 196, 150, 255), outline=INK)
    d.rectangle([x - 1, y - 3, x + 10, y], fill=roof, outline=INK)


def tent(d, x, y):
    d.polygon([(x, y + 8), (x + 5, y), (x + 10, y + 8)], fill=(233, 218, 188, 255), outline=INK)


def badge(d, x, y, n):
    d.ellipse([x - 7, y - 7, x + 7, y + 7], fill=BADGE, outline=INK, width=1)
    tb = d.textbbox((0, 0), str(n), font=BADGE_FONT)
    d.text((x - (tb[2] - tb[0]) / 2, y - (tb[3] - tb[1]) / 2 - 1), str(n), font=BADGE_FONT, fill=PAPER)


def build():
    img = Image.new('RGBA', (W, H), (236, 196, 138, 255))
    d = ImageDraw.Draw(img)
    for y in range(0, H, 12):
        for x in range((y // 12 % 2) * 8, W, 16):
            d.line([(x, y + 4), (x + 5, y + 4)], fill=(222, 178, 118, 255))

    # ---- the Spring, north-centre: cliff, waterfall, pool
    d.rectangle([140, 18, 236, 46], fill=CLIFF, outline=INK)
    d.rectangle([180, 18, 196, 46], fill=(150, 220, 230, 255))
    d.ellipse([132, 46, 244, 88], fill=WATER_O, outline=INK)
    for x, y in [(122, 60), (248, 58), (140, 92), (234, 90)]:
        palm(d, x, y)

    # ---- Palm Village, south-west of the spring
    for x, y in [(84, 178), (98, 172), (112, 182), (90, 190), (108, 194), (126, 176)]:
        house(d, x, y, (196, 106, 74, 255))
    d.ellipse([104, 172, 116, 180], fill=WATER_O, outline=INK)             # the well
    for x, y in [(70, 168), (140, 190), (78, 200), (132, 164), (96, 204), (150, 176)]:
        palm(d, x, y)

    # ---- Palm Groves, east of the village: palm rows and channels
    for x in range(216, 320, 14):
        for y in (176, 192, 208):
            palm(d, x + (y // 16 % 2) * 6, y)
    d.line([(216, 186), (316, 186)], fill=WATER_O, width=2)
    d.line([(216, 202), (316, 202)], fill=WATER_O, width=2)
    house(d, 322, 184, (106, 61, 46, 255))
    d.rectangle([326, 176, 346, 182], fill=(230, 196, 150, 255), outline=INK)  # storehouse

    # ---- the Souk, south-east: a market square with stalls
    d.rectangle([252, 224, 336, 268], fill=(214, 178, 138, 255), outline=INK)
    for x, y in [(260, 232), (284, 232), (308, 232), (260, 250), (296, 250), (320, 250)]:
        d.rectangle([x, y, x + 9, y + 6], fill=(233, 218, 188, 255), outline=INK)
        d.line([(x, y), (x + 9, y)], fill=(196, 106, 74, 255), width=2)
    d.ellipse([286, 238, 298, 246], fill=WATER_O, outline=INK)             # the fountain

    # ---- the Scholars' Quarter, north-east: mosque, minaret, library
    d.rectangle([330, 58, 352, 82], fill=CREAM, outline=INK)
    d.ellipse([334, 48, 348, 60], fill=CREAM, outline=INK)
    d.rectangle([356, 46, 359, 82], fill=CREAM, outline=INK)
    house(d, 370, 66, (96, 110, 150, 255))                                 # the library
    house(d, 318, 84, (47, 127, 134, 255))                                 # the kuttab
    for x, y in [(312, 60), (368, 90), (300, 78)]:
        palm(d, x, y)

    # ---- the Caravan Road, far east: dunes, tents, the gate
    for x, y in [(392, 150), (430, 170), (460, 140), (404, 196), (444, 210), (466, 180)]:
        d.arc([x - 8, y - 4, x + 8, y + 4], 180, 360, fill=SAND_DARK)
    tent(d, 402, 156); tent(d, 416, 164); tent(d, 434, 148)
    for x, y in [(452, 156), (462, 168)]:
        d.ellipse([x, y, x + 6, y + 4], fill=(196, 150, 90, 255), outline=INK)  # camels
    d.rectangle([388, 112, 396, 136], fill=CLIFF, outline=INK)             # gate stones
    d.rectangle([412, 112, 420, 136], fill=CLIFF, outline=INK)
    d.rectangle([388, 96, 476, 112], fill=(196, 150, 112, 255), outline=INK)  # the grey way on

    # ---- scatter dressing in the open sand between districts
    for x, y in [(60, 120), (90, 100), (170, 130), (200, 142), (240, 122), (262, 142), (300, 112),
                 (170, 220), (200, 230), (220, 250), (60, 230), (36, 250), (86, 250), (140, 240)]:
        palm(d, x, y)
    for x, y in [(50, 60), (80, 40), (110, 30), (270, 60), (420, 40), (450, 60)]:
        d.arc([x - 8, y - 4, x + 8, y + 4], 180, 360, fill=SAND_DARK)
        d.arc([x - 6, y - 2, x + 10, y + 6], 180, 360, fill=(216, 170, 112, 255))
    for x, y in [(130, 120), (230, 100), (350, 190), (36, 140), (350, 130)]:
        d.ellipse([x - 3, y - 2, x + 3, y + 2], fill=(190, 140, 100, 255), outline=INK)

    # ---- the roads, drawn over the sand, under the badges
    for a, b in [((110, 170), (110, 130)), ((110, 130), (160, 92)),      # village to the spring
                 ((140, 186), (216, 190)),                              # village to the groves
                 ((150, 210), (252, 240)),                              # village to the souk
                 ((244, 68), (318, 72)),                                # spring to the scholars
                 ((336, 240), (404, 172)),                              # souk to the caravan camp
                 ((414, 156), (404, 124))]:                             # camp to the gate
        d.line([a, b], fill=ROAD_INK, width=6)
        d.line([a, b], fill=ROAD, width=4)

    # ---- the order the districts open
    for x, y, n in [(96, 160, 1), (266, 168, 2), (190, 60, 2), (294, 222, 3), (306, 50, 3), (430, 130, 4)]:
        badge(d, x, y, n)
    return img


if __name__ == '__main__':
    OUT.mkdir(exist_ok=True)
    img = build()
    img.resize((W * 3, H * 3), Image.NEAREST).save(OUT / 'overview.png')
