"""A symbolic route map in the approved Opus overview style, plus complete cast sheet.
Map symbols and characters rendered at native pixel scale.
"""
from lib import *

def build():
    s = Scene('The Oasis · six connected districts', 40, 24, bg=(236, 196, 138, 255))
    d = ImageDraw.Draw(s.img)
    
    # Sand texture stippling
    for y in range(0, 384, 12):
        for x in range((y // 12 % 2) * 8, 640, 16):
            d.line([(x, y + 4), (x + 4, y + 4)], fill=(222, 178, 118, 255))
            
    ink = PAL['ink']
    road = (250, 222, 176, 255)
    green = (58, 140, 70, 255)
    
    def record(n, k, b):
        s.record(n, k, b[0], b[1], b[2] - b[0], b[3] - b[1])
        
    routes = [
        [(302, 314), (150, 228), (291, 191)],
        [(150, 228), (153, 126), (413, 119)],
        [(302, 314), (291, 191), (354, 79), (514, 60), (572, 0)],
        [(291, 191), (413, 119)]
    ]
    for pts in routes:
        d.line(pts, fill=ink, width=9, joint='curve')
        d.line(pts, fill=road, width=5, joint='curve')
        for a, b in zip(pts, pts[1:]):
            record('district road', 'ground', (min(a[0], b[0]) - 4, min(a[1], b[1]) - 4, max(a[0], b[0]) + 5, max(a[1], b[1]) + 5))
            
    def palm(x, y):
        d.line([(x, y), (x, y - 7)], fill=(120, 72, 48), width=2)
        d.ellipse((x - 4, y - 13, x + 4, y - 6), fill=green, outline=(30, 80, 40))
        record('palm grove symbol', 'plant', (x - 4, y - 13, x + 5, y + 1))
        
    def house(x, y, c):
        d.rectangle((x, y, x + 13, y + 11), fill=road, outline=ink)
        d.rectangle((x - 1, y - 4, x + 14, y), fill=c, outline=ink)
        d.rectangle((x + 5, y + 6, x + 8, y + 11), fill=ink)
        record('house symbol', 'building', (x - 1, y - 4, x + 15, y + 12))
        
    # District 02: Palm Groves
    for x in range(61, 172, 15):
        for y in [191, 209, 227, 245]:
            palm(x, y)
    for y in [217, 253]:
        d.line([(56, y), (176, y)], fill=PAL['water-deep'], width=3)
        record('grove irrigation', 'water', (56, y - 2, 177, y + 2))
    for x, y in [(173, 186), (177, 237)]:
        house(x, y, (106, 61, 46))
        
    # District 03: The Spring
    d.rectangle((396, 47, 461, 81), fill=(176, 112, 74), outline=ink)
    d.ellipse((379, 75, 482, 128), fill=(26, 166, 181), outline=ink)
    record('spring bowl', 'water', (379, 75, 483, 129))
    for x in [416, 439]:
        d.rectangle((x, 53, x + 5, 99), fill=(150, 220, 230))
        record('waterfall symbol', 'water', (x, 53, x + 6, 100))
    for x, y in [(380, 118), (473, 127)]:
        palm(x, y)
        
    # District 01: Palm Village
    for x, y in [(275, 293), (300, 302), (327, 290), (318, 326), (270, 322), (247, 305)]:
        house(x, y, (47, 127, 134))
    d.ellipse((301, 314, 308, 321), fill=(26, 166, 181), outline=ink)
    record('village well symbol', 'water', (301, 314, 309, 322))
    
    # District 04: The Souk
    for x, y in [(268, 168), (292, 164), (316, 178), (275, 207), (307, 207)]:
        house(x, y, (196, 106, 74))
    d.ellipse((287, 186, 299, 198), fill=(26, 166, 181), outline=ink)
    record('souk fountain symbol', 'water', (287, 186, 300, 199))
    
    # District 05: Scholars' Quarter
    d.rectangle((327, 58, 360, 82), fill=PAPER, outline=ink)
    d.ellipse((332, 42, 354, 65), fill=PAPER, outline=ink)
    d.rectangle((366, 45, 371, 82), fill=PAPER, outline=ink)
    record('mosque and minaret symbols', 'building', (327, 42, 372, 83))
    house(304, 76, (106, 61, 46))
    house(380, 60, (106, 61, 46))
    
    # District 06: Caravan Road
    for x, y in [(492, 60), (518, 71), (542, 55)]:
        d.polygon([(x, y + 14), (x + 10, y), (x + 20, y + 14)], fill=PAPER, outline=ink)
        record('traveller tent symbol', 'building', (x, y, x + 21, y + 15))
    for x in [550, 578]:
        d.rectangle((x, 16, x + 5, 36), fill=(176, 112, 74), outline=ink)
        record('caravan gate symbol', 'building', (x, 16, x + 6, 37))
        
    for x, y in [(62, 90), (95, 122), (213, 298), (363, 335), (539, 281), (574, 196), (227, 57), (473, 310)]:
        palm(x, y)
        
    # District labels
    labels = [
        (238, 350, '01  PALM VILLAGE', '72 x 48 squares'),
        (44, 273, '02  PALM GROVES', '72 x 48 squares'),
        (393, 145, '03  THE SPRING', '72 x 48 squares'),
        (236, 233, '04  THE SOUK', '72 x 48 squares'),
        (268, 4, '05  SCHOLARS', '72 x 48 squares'),
        (490, 100, '06  CARAVAN ROAD', '80 x 52 squares')
    ]
    for x, y, t, sub in labels:
        d.rectangle((x - 4, y - 3, x + 133, y + 24), fill=road, outline=ink)
        d.text((x, y), t, font=FONT, fill=ink)
        d.text((x, y + 12), sub, font=FONT, fill=ink)
        
    d.text((20, 18), 'THE OASIS', font=ImageFont.truetype(str(HERE / 'assets/PixeloidSans.ttf'), 16), fill=ink)
    d.text((20, 40), 'Follow the roads. Return to old friends.', font=FONT, fill=ink)
    return s.finish()

def cast():
    s = Scene('The Oasis cast', 40, 27, bg=(243, 221, 178, 255))
    d = ImageDraw.Draw(s.img)
    d.text((16, 10), 'THE PEOPLE OF THE OASIS', font=ImageFont.truetype(str(HERE / 'assets/PixeloidSans.ttf'), 12), fill=INK)
    d.text((16, 29), '25 people · front, side and back · one native pixel size', font=FONT, fill=INK)
    
    for i, (key, p) in enumerate(S.G_CAST.items()):
        x = 12 + (i % 5) * 126
        y = 50 + (i // 5) * 75
        d.rectangle((x, y, x + 115, y + 66), outline=(196, 153, 102), fill=(255, 240, 206))
        for j, direction in enumerate(['down', 'right', 'up']):
            s.person(key, (x + 23 + j * 28) / 16, (y + 13 + 7) / 16, direction, note=p['note'])
        d.text((x + 6, y + 40), p['name'], font=FONT, fill=INK)
        d.text((x + 6, y + 52), p['note'].split(' · ')[-1][:23], font=FONT, fill=(111, 81, 64))
    return s.finish()
