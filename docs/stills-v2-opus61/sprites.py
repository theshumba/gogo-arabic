"""Faceless character sprites with head coverings, in two styles, at the world's pixel size.

Style K: the bought Kenmi base body (13x18 px) with its eyes painted out and clothing
layers drawn over it. Style G: our own cast redrawn from scratch at 16x24 px.
Grids: '.' keeps the layer below, '_' erases, any other letter is a palette colour.
"""
from pathlib import Path
from PIL import Image

ROOT = Path(__file__).resolve().parents[2]
KENMI_BASE = ROOT / 'public/assets/kenmi/base/player/player-base/player-base-animations.png'

INK = (32, 20, 26, 255)

CAST = {
    'amal':    dict(name='Amal (player)', head='hijab', body='abaya',
                    h=(47, 127, 134), H=(28, 88, 95), g=(196, 106, 74), G=(143, 70, 50)),
    'umm':     dict(name='Umm Amal (mother)', head='khimar', body='abaya',
                    h=(107, 63, 94), H=(74, 42, 65), g=(70, 61, 78), G=(46, 39, 52)),
    'yusuf':   dict(name='Yusuf (player alt)', head='kufi', body='thobe',
                    h=(243, 237, 224), H=(201, 191, 168), g=(239, 232, 218), G=(200, 189, 166)),
    'hassan':  dict(name='Hassan (trader)', head='ghutra', body='thobe',
                    h=(239, 232, 218), H=(196, 184, 160), g=(216, 199, 163), G=(170, 150, 112)),
    'tariq':   dict(name='Elder Tariq', head='turban', body='bisht',
                    h=(245, 240, 227), H=(205, 196, 176), g=(106, 61, 46), G=(72, 40, 30)),
    'fatima':  dict(name='Fatima (merchant)', head='hijab', body='abaya',
                    h=(212, 168, 67), H=(160, 122, 40), g=(71, 121, 71), G=(51, 90, 51)),
}
FIXED = {
    'a': INK, 'c': (246, 202, 159, 255), 'b': (210, 159, 112, 255),
    'k': (28, 20, 24, 255), 'f': (74, 41, 32, 255), 'w': (243, 237, 224, 255),
    'W': (200, 189, 166, 255), 'y': (212, 168, 67, 255), 'r': (166, 66, 50, 255),
    'd': (0, 0, 0, 70), 'n': (43, 29, 22, 255),
}


def _colour(ch, pal):
    if ch in pal and isinstance(pal[ch], tuple):
        return tuple(pal[ch][:3]) + (255,)
    return FIXED[ch]


def _paint(img, grid, pal, ox=0, oy=0):
    for y, row in enumerate(grid):
        for x, ch in enumerate(row):
            if ch == '.':
                continue
            img.putpixel((ox + x, oy + y), (0, 0, 0, 0) if ch == '_' else _colour(ch, pal))


def _check(grids, width):
    for key, grid in grids.items():
        for row in grid:
            assert len(row) == width, (key, row, len(row))


# ---------------------------------------------------------------- style K (Kenmi base)
# Base frame: 13 wide, rows 0-9 head, 10-15 body, 15-17 shadow. Directions: down, side, up.
K_ROWS = {'down': 0, 'side': 1, 'up': 2}

K_HEAD = {
    ('hijab', 'down'): [
        "...aaaaaaa...",
        "..ahhhhhhha..",
        ".ahhhhhhhhha.",
        ".ahhbcccbHha.",
        ".ahbcccccbHa.",
        ".ahcccccccHa.",
        ".ahcccccccHa.",
        ".ahhcccccHha.",
        "ahhhhbcbhhHHa",
        "ahhhhhhhhhHHa",
        "ahhhhhhhhhHHa",
    ],
    ('hijab', 'side'): [
        "...aaaaaa....",
        "..ahhhhhha...",
        ".ahhhhhhhha..",
        ".ahhhhhhbca..",
        ".ahhhhhhcca..",
        ".ahhhhhhcca..",
        ".ahhhhhhcca..",
        ".ahhhhhhbca..",
        "ahhhhhhhhha..",
        "ahhhhhhhhHa..",
        "ahhhhhhhhHa..",
    ],
    ('hijab', 'up'): [
        "...aaaaaaa...",
        "..ahhhhhhha..",
        ".ahhhhhhhhha.",
        ".ahhhhhhhhha.",
        ".ahhhhhhhhha.",
        ".ahhhhhhhhha.",
        ".ahhhhhhhhHa.",
        ".ahhhhhhhhHa.",
        "ahhhhhhhhhHHa",
        "ahhhhhhhhhHHa",
        "ahhhhhhhhhHHa",
    ],
    ('kufi', 'down'): [
        "...aaaaaaa...",
        "..ahhhhhhha..",
        ".ahhhhhhhhha.",
        ".annnnnnnnna.",
        ".acccccccccа.",
    ],
    ('kufi', 'side'): [
        "...aaaaaa....",
        "..ahhhhhha...",
        ".ahhhhhhhha..",
        ".annnnnnnca..",
        ".annnnccccа..",
    ],
    ('kufi', 'up'): [
        "...aaaaaaa...",
        "..ahhhhhhha..",
        ".ahhhhhhhhha.",
        ".annnnnnnnna.",
        ".annnnnnnnna.",
        ".annnnnnnnna.",
        ".annnnnnnnna.",
        ".annnnnnnnna.",
    ],
    ('ghutra', 'down'): [
        "...aaaaaaa...",
        "..akkkkkkka..",
        ".ahhhhhhhhha.",
        ".ahhbcccbhHa.",
        ".ahcccccccHa.",
        ".ahcccccccHa.",
        ".ahcccccccHa.",
        ".ahcccccccHa.",
        "ahhhcccccHHHa",
        "ahhhhbbbhhHHa",
    ],
    ('ghutra', 'side'): [
        "...aaaaaa....",
        "..akkkkkka...",
        ".ahhhhhhhha..",
        ".ahhhhhhbca..",
        ".ahhhhhccca..",
        ".ahhhhhccca..",
        ".ahhhhhccca..",
        ".ahhhhhhcca..",
        "ahhhhhhhhha..",
        "ahhhhhhhhHa..",
    ],
    ('ghutra', 'up'): [
        "...aaaaaaa...",
        "..akkkkkkka..",
        ".ahhhhhhhhha.",
        ".ahhhhhhhhha.",
        ".ahhhhhhhhha.",
        ".ahhhhhhhhha.",
        ".ahhhhhhhhHa.",
        ".ahhhhhhhhHa.",
        "ahhhhhhhhhHHa",
        "ahhhhhhhhhHHa",
    ],
    ('turban', 'down'): [
        "..aaaaaaaaa..",
        ".ahhhhhhhhha.",
        "ahhHhhhhHhhHa",
        "aHhhhHhhhhHHa",
        ".abcccccccba.",
    ],
    ('turban', 'side'): [
        "..aaaaaaaa...",
        ".ahhhhhhhha..",
        "ahhHhhhhHhha.",
        "aHhhhHhhhHHa.",
        ".annnnccccа..",
    ],
    ('turban', 'up'): [
        "..aaaaaaaaa..",
        ".ahhhhhhhhha.",
        "ahhHhhhhHhhHa",
        "aHhhhHhhhhHHa",
        ".annnnnnnnna.",
        ".annnnnnnnna.",
        ".annnnnnnnna.",
        ".annnnnnnnna.",
    ],
}
K_HEAD[('khimar', 'down')] = K_HEAD[('hijab', 'down')] + [
    ".ahhhhhhhhHa.",
    ".ahhhhhhhhHa.",
]
K_HEAD[('khimar', 'side')] = K_HEAD[('hijab', 'side')] + [
    ".ahhhhhhhHa..",
    ".ahhhhhhhHa..",
]
K_HEAD[('khimar', 'up')] = K_HEAD[('hijab', 'up')] + [
    ".ahhhhhhhhHa.",
    ".ahhhhhhhhHa.",
]

# Body rows start at row 10 of the frame (neck line) and run to row 15.
K_BODY = {
    ('abaya', 'down'): [
        "..aggggggGa..",
        "..aggggggGa..",
        ".acgggggggca.",
        ".agggggggGGa.",
        "daggggggggGad",
        "ddaafaaafaadd",
    ],
    ('abaya', 'side'): [
        "..agggggGa..",
        "..aggggggca.",
        "..aggggggca.",
        "..agggggGGa.",
        ".daggggggGad",
        "ddaaafaafadd",
    ],
    ('abaya', 'up'): [
        "..aggggggGa..",
        "..aggggggGa..",
        ".acgggggggca.",
        ".agggggggGGa.",
        "daggggggggGad",
        "ddaafaaafaadd",
    ],
    ('thobe', 'down'): [
        "..agggGgggа..",
        "..aggggggGa..",
        ".acgggggggca.",
        ".agggggggGGa.",
        "daggggggggGad",
        "ddaafaaafaadd",
    ],
    ('bisht', 'down'): [
        "..agwwwwwga..",
        "..aygwwwgya..",
        ".acgwwwwwgca.",
        ".aggwwwwwgGa.",
        "daggwwwwwgGad",
        "ddaafaaafaadd",
    ],
    ('bisht', 'side'): [
        "..agwwwwga..",
        "..agwwwwca..",
        "..aygwwwca..",
        "..aggwwwGa..",
        ".daggwwwGad.",
        "ddaaafaafadd",
    ],
    ('bisht', 'up'): [
        "..aggggggGa..",
        "..aggggggGa..",
        ".acgggggggca.",
        ".agggggggGGa.",
        "daggggggggGad",
        "ddaafaaafaadd",
    ],
}
K_BODY[('thobe', 'side')] = K_BODY[('abaya', 'side')]
K_BODY[('thobe', 'up')] = K_BODY[('abaya', 'up')]


def _fix(grids):
    # Normalise any look-alike characters typed by hand.
    for key, grid in grids.items():
        grids[key] = [row.replace('а', 'a') for row in grid]


_fix(K_HEAD)
_fix(K_BODY)


def kenmi_sprite(key, direction):
    """Return a 13x18 RGBA image in the Kenmi style for a cast member."""
    pal = CAST[key]
    sheet = Image.open(KENMI_BASE).convert('RGBA')
    r = K_ROWS[direction]
    frame = sheet.crop((0, r * 64, 64, r * 64 + 64)).crop((25, 23, 38, 41))
    if frame.width != 13:
        frame = frame.crop((0, 0, 13, 18))
    # Paint out the eyes: faceless by rule.
    for y in range(frame.height):
        for x in range(frame.width):
            if y in (6, 7) and 3 <= x <= 9 and frame.getpixel((x, y))[:3] == (14, 7, 27):
                frame.putpixel((x, y), FIXED['c'])
    out = Image.new('RGBA', (13, 18))
    out.alpha_composite(frame)
    head = K_HEAD[(pal['head'], direction)]
    body = K_BODY[(pal['body'], direction)]
    _paint(out, [row.ljust(13, '.') for row in body], pal, oy=10)
    _paint(out, [row.ljust(13, '.') for row in head], pal)
    return out


# ---------------------------------------------------------------- style G (our cast, 16x24)
G_HEAD = {
    ('hijab', 'down'): [
        ".....aaaaaa.....",
        "...aahhhhhhaa...",
        "..ahhhhhhhhhha..",
        ".ahhhhhhhhhhhHa.",
        ".ahhhbccccbhhHa.",
        ".ahhbccccccbhHa.",
        ".ahhccccccccHHa.",
        ".ahhccccccccHHa.",
        ".ahhccccccccHHa.",
        ".ahhhbccccbhHHa.",
        "ahhhhhbccbhhhHHa",
        "ahhhhhhhhhhhhHHa",
        "ahhhhhhhhhhhhHHa",
        ".ahhhhhhhhhhHHa.",
    ],
    ('hijab', 'side'): [
        ".....aaaaaa.....",
        "...aahhhhhhaa...",
        "..ahhhhhhhhhha..",
        ".ahhhhhhhhhhhha.",
        ".ahhhhhhhhhbcca.",
        ".ahhhhhhhhhccca.",
        ".ahhhhhhhhhcccca",
        ".ahhhhhhhhhccca.",
        ".ahhhhhhhhhccca.",
        ".ahhhhhhhhhbcca.",
        "ahhhhhhhhhhhhha.",
        "ahhhhhhhhhhhhHa.",
        "ahhhhhhhhhhhhHa.",
        ".ahhhhhhhhhhHa..",
    ],
    ('hijab', 'up'): [
        ".....aaaaaa.....",
        "...aahhhhhhaa...",
        "..ahhhhhhhhhha..",
        ".ahhhhhhhhhhhHa.",
        ".ahhhhhhhhhhhHa.",
        ".ahhhhhhhhhhhHa.",
        ".ahhhhhhhhhhhHa.",
        ".ahhhhhhhhhhhHa.",
        ".ahhhhhhhhhhHHa.",
        ".ahhhhhhhhhhHHa.",
        "ahhhhhhhhhhhhHHa",
        "ahhhhhhhhhhhhHHa",
        "ahhhhhhhhhhhhHHa",
        ".ahhhhhhhhhhHHa.",
    ],
    ('kufi', 'down'): [
        ".....aaaaaa.....",
        "....ahhhhhha....",
        "...ahhhhhhhha...",
        "..ahhhhhhhhhha..",
        "..annnnnnnnnna..",
        "..anccccccccna..",
        "..acccccccccca..",
        "..acccccccccca..",
        "..acccccccccca..",
        "..abccccccccba..",
        "...abccccccba...",
        "....abbccbba....",
        ".....abccba.....",
        "......____......",
    ],
    ('kufi', 'side'): [
        ".....aaaaaa.....",
        "....ahhhhhha....",
        "...ahhhhhhhha...",
        "..ahhhhhhhhhha..",
        "..annnnnnnnnna..",
        "..annnnnnnncca..",
        "..annnnnncccca..",
        "..annnnncccccca.",
        "..anbnncccccca..",
        "..annncccccca...",
        "...annbccccba...",
        "....abbccbba....",
        ".....abccba.....",
        "......____......",
    ],
    ('kufi', 'up'): [
        ".....aaaaaa.....",
        "....ahhhhhha....",
        "...ahhhhhhhha...",
        "..ahhhhhhhhhha..",
        "..annnnnnnnnna..",
        "..annnnnnnnnna..",
        "..annnnnnnnnna..",
        "..annnnnnnnnna..",
        "..annnnnnnnnna..",
        "..annnnnnnnnna..",
        "...annnnnnnna...",
        "....abbbbbba....",
        ".....abccba.....",
        "......____......",
    ],
    ('ghutra', 'down'): [
        ".....aaaaaa.....",
        "...aakkkkkkaa...",
        "..akkkkkkkkkka..",
        ".ahhhhhhhhhhhHa.",
        ".ahhhbccccbhhHa.",
        ".ahhbccccccbhHa.",
        ".ahhccccccccHHa.",
        ".ahhccccccccHHa.",
        ".ahhccccccccHHa.",
        ".ahhhbccccbhHHa.",
        "ahhhhhbccbhhhHHa",
        "ahhhhhhhhhhhhHHa",
        ".ahha.____.aHa..",
        "..aa........aa..",
    ],
    ('ghutra', 'side'): [
        ".....aaaaaa.....",
        "...aakkkkkkaa...",
        "..akkkkkkkkkka..",
        ".ahhhhhhhhhhhha.",
        ".ahhhhhhhhhbcca.",
        ".ahhhhhhhhhccca.",
        ".ahhhhhhhhhcccca",
        ".ahhhhhhhhhccca.",
        ".ahhhhhhhhhccca.",
        ".ahhhhhhhhhbcca.",
        "ahhhhhhhhhhhhha.",
        "ahhhhhhhhhhhhHa.",
        "ahhhhhhhhhhhHa..",
        ".aaaaaaaaaaaa...",
    ],
    ('ghutra', 'up'): [
        ".....aaaaaa.....",
        "...aakkkkkkaa...",
        "..akkkkkkkkkka..",
        ".ahhhhhhhhhhhHa.",
        ".ahhhhhhhhhhhHa.",
        ".ahhhhhhhhhhhHa.",
        ".ahhhhhhhhhhhHa.",
        ".ahhhhhhhhhhhHa.",
        ".ahhhhhhhhhhHHa.",
        ".ahhhhhhhhhhHHa.",
        "ahhhhhhhhhhhhHHa",
        "ahhhhhhhhhhhhHHa",
        "ahhhhhhhhhhhhHHa",
        ".aaaaaaaaaaaaaa.",
    ],
    ('turban', 'down'): [
        "....aaaaaaaa....",
        "..aahhhhhhhhaa..",
        ".ahhHhhhhhHhhhHa",
        ".aHhhhHhhhhhHHHa",
        ".ahhhhhhHhhhhHHa",
        "..aaaaaaaaaaaaa.",
        "..acccccccccca..",
        "..acccccccccca..",
        "..acccccccccca..",
        "..awcccccccwwa..",
        "..awwwbccbwwwa..",
        "...awwwwwwwwa...",
        "....awwwwwwa....",
        ".....aaaaaa.....",
    ],
    ('turban', 'side'): [
        "....aaaaaaaa....",
        "..aahhhhhhhhaa..",
        ".ahhHhhhhhHhhhHa",
        ".aHhhhHhhhhhHHHa",
        ".ahhhhhhHhhhhHHa",
        "..aaaaaaaaaaaaa.",
        "..annnnnncccca..",
        "..annnnncccccca.",
        "..annnnnccccca..",
        "..annnnnwcccwa..",
        "...annnwwwwwwa..",
        "...awwwwwwwwa...",
        "....awwwwwwa....",
        ".....aaaaaa.....",
    ],
    ('turban', 'up'): [
        "....aaaaaaaa....",
        "..aahhhhhhhhaa..",
        ".ahhHhhhhhHhhhHa",
        ".aHhhhHhhhhhHHHa",
        ".ahhhhhhHhhhhHHa",
        "..aaaaaaaaaaaaa.",
        "..annnnnnnnnna..",
        "..annnnnnnnnna..",
        "..annnnnnnnnna..",
        "..annnnnnnnnna..",
        "...annnnnnnna...",
        "....abbbbbba....",
        ".....abccba.....",
        "......____......",
    ],
}
G_HEAD[('khimar', 'down')] = G_HEAD[('hijab', 'down')]
G_HEAD[('khimar', 'side')] = G_HEAD[('hijab', 'side')]
G_HEAD[('khimar', 'up')] = G_HEAD[('hijab', 'up')]

# Body rows 13-23 (row 13 overlaps the bottom of the head grid).
G_BODY = {
    ('abaya', 'down'): [
        "..agggggggggGa..",
        ".acgggggggggGca.",
        ".acgggggggggGca.",
        ".abgggggggggGba.",
        "..agggggggggGa..",
        "..agggggggggGa..",
        "..aggggggggGGa..",
        ".agggggggggGGGa.",
        ".agggggggggGGGa.",
        ".daaffaaaaffaad.",
        "..dddddddddddd..",
    ],
    ('abaya', 'side'): [
        "...agggggggGa...",
        "...aggggggcGa...",
        "...aggggggcGa...",
        "...aggggggbGa...",
        "...agggggggGa...",
        "...agggggggGa...",
        "...aggggggGGa...",
        "..agggggggGGGa..",
        "..agggggggGGGa..",
        "..daafaaaaffad..",
        "..dddddddddddd..",
    ],
    ('abaya', 'up'): [
        "..agggggggggGa..",
        ".agggggggggggGa.",
        ".acgggggggggGca.",
        ".abgggggggggGba.",
        "..agggggggggGa..",
        "..agggggggggGa..",
        "..aggggggggGGa..",
        ".agggggggggGGGa.",
        ".agggggggggGGGa.",
        ".daaffaaaaffaad.",
        "..dddddddddddd..",
    ],
    ('bisht', 'down'): [
        "..agywwwwwwygGa.",
        ".acgywwwwwwyGca.",
        ".acggwwwwwwgGca.",
        ".abggwwwwwwgGba.",
        "..aggwwwwwwgGa..",
        "..aggwwwwwwgGa..",
        "..aggwwwwwWgGa..",
        ".agggwwwwwWgGGa.",
        ".agggwwwwwWgGGa.",
        ".daaffaaaaffaad.",
        "..dddddddddddd..",
    ],
    ('bisht', 'side'): [
        "...agwwwwwgGa...",
        "...agywwwwcGa...",
        "...agywwwwcGa...",
        "...aggwwwwbGa...",
        "...aggwwwwgGa...",
        "...aggwwwwgGa...",
        "...aggwwwWgGa...",
        "..agggwwwWgGGa..",
        "..agggwwwWgGGa..",
        "..daafaaaaffad..",
        "..dddddddddddd..",
    ],
}
G_BODY[('thobe', 'down')] = G_BODY[('abaya', 'down')]
G_BODY[('thobe', 'side')] = G_BODY[('abaya', 'side')]
G_BODY[('thobe', 'up')] = G_BODY[('abaya', 'up')]
G_BODY[('bisht', 'up')] = G_BODY[('abaya', 'up')]

_check(G_HEAD, 16)
_check(G_BODY, 16)


SKIN = {
    'light': ((246, 202, 159), (210, 159, 112)),
    'medium': ((224, 172, 122), (184, 130, 86)),
    'tan': ((198, 140, 92), (158, 104, 64)),
    'deep': ((150, 98, 64), (112, 70, 44)),
    'dark': ((108, 70, 48), (78, 48, 32)),
}

G_HEAD[('sport', 'down')] = [
    ".....aaaaaa.....",
    "...aahhhhhhaa...",
    "..appppppppppa..",
    ".ahhhhhhhhhhhHa.",
    ".ahhbccccccbhHa.",
    ".ahhccccccccHHa.",
    ".ahhccccccccHHa.",
    ".ahhccccccccHHa.",
    ".ahhbccccccbHHa.",
    "..ahhbccccbhHa..",
    "..ahhhbccbhhHa..",
    "..ahhhhhhhhhHa..",
    "...ahhhhhhhHa...",
    "....aaaaaaaa....",
]
G_HEAD[('sport', 'side')] = [
    ".....aaaaaa.....",
    "...aahhhhhhaa...",
    "..apppppppppha..",
    ".ahhhhhhhhhhbca.",
    ".ahhhhhhhhhccca.",
    ".ahhhhhhhhhcccca",
    ".ahhhhhhhhhccca.",
    ".ahhhhhhhhhccca.",
    ".ahhhhhhhhhbcca.",
    "..ahhhhhhhhhha..",
    "..ahhhhhhhhhha..",
    "..ahhhhhhhhhHa..",
    "...ahhhhhhhHa...",
    "....aaaaaaaa....",
]
G_HEAD[('sport', 'up')] = [
    ".....aaaaaa.....",
    "...aahhhhhhaa...",
    "..appppppppppa..",
    ".ahhhhhhhhhhhHa.",
    ".ahhhhhhhhhhhHa.",
    ".ahhhhhhhhhhhHa.",
    ".ahhhhhhhhhhhHa.",
    ".ahhhhhhhhhhhHa.",
    ".ahhhhhhhhhhhHa.",
    "..ahhhhhhhhhHa..",
    "..ahhhhhhhhhHa..",
    "..ahhhhhhhhhHa..",
    "...ahhhhhhhHa...",
    "....aaaaaaaa....",
]
for _d in ('down', 'side', 'up'):
    G_HEAD[('hair', _d)] = G_HEAD[('kufi', _d)]
    G_HEAD[('shemagh', _d)] = G_HEAD[('ghutra', _d)]
    G_HEAD[('shayla', _d)] = G_HEAD[('hijab', _d)]
    G_HEAD[('wrap', _d)] = G_HEAD[('hijab', _d)]
    G_HEAD[('imamah', _d)] = G_HEAD[('turban', _d)]
    G_BODY[('jubba', _d)] = G_BODY[('abaya', _d)]
    G_BODY[('dress', _d)] = G_BODY[('abaya', _d)]
    G_BODY[('tunic', _d)] = G_BODY[('abaya', _d)]
_check(G_HEAD, 16)

# Our cast: every person differs in covering, colour, pattern, skin tone, age and clothing.
G_CAST = {
    'amal':     dict(name='Amal', note='player · hijab', head='hijab', body='dress', skin='light', child=True,
                     h=(47, 127, 134), H=(28, 88, 95), g=(196, 106, 74), G=(143, 70, 50), p=(212, 168, 67), extras=['belt']),
    'yusuf':    dict(name='Yusuf', note='player · kufi', head='kufi', body='thobe', skin='medium', child=True,
                     h=(243, 237, 224), H=(201, 191, 168), g=(239, 232, 218), G=(200, 189, 166)),
    'umm':      dict(name='Umm Amal', note='khimar', head='hijab', body='abaya', skin='light',
                     h=(107, 63, 94), H=(74, 42, 65), g=(70, 61, 78), G=(46, 39, 52), extras=['khimar']),
    'jaddah':   dict(name='Jaddah Salma', note='khimar · elder', head='hijab', body='abaya', skin='tan',
                     h=(176, 170, 164), H=(132, 126, 120), g=(44, 38, 44), G=(28, 24, 28), extras=['khimar']),
    'fatima':   dict(name='Fatima', note='shayla', head='shayla', body='abaya', skin='deep',
                     h=(212, 168, 67), H=(160, 122, 40), g=(71, 121, 71), G=(51, 90, 51), extras=['tail']),
    'maryam':   dict(name='Maryam', note='wrapped, pinned', head='wrap', body='dress', skin='medium',
                     h=(143, 168, 118), H=(104, 128, 84), g=(233, 218, 188), G=(196, 178, 146), p=(166, 66, 50), extras=['pin', 'belt']),
    'khadija':  dict(name='Khadija', note='khimar', head='hijab', body='abaya', skin='dark',
                     h=(245, 240, 227), H=(205, 196, 176), g=(44, 62, 104), G=(30, 42, 74), extras=['khimar']),
    'noor':     dict(name='Noor', note='patterned hijab', head='hijab', body='abaya', skin='tan',
                     h=(190, 96, 64), H=(142, 66, 42), g=(222, 190, 140), G=(182, 150, 104), p=(245, 222, 160), extras=['pattern']),
    'zahra':    dict(name='Zahra', note='hijab · trimmed abaya', head='hijab', body='jubba', skin='light',
                     h=(58, 64, 128), H=(38, 42, 92), g=(120, 60, 90), G=(86, 40, 64), p=(212, 168, 67), extras=['front']),
    'layla':    dict(name='Layla', note='sport hijab · child', head='sport', body='tunic', skin='medium', child=True,
                     h=(222, 124, 150), H=(176, 88, 112), g=(150, 120, 190), G=(112, 86, 150), p=(255, 240, 220)),
    'hassan':   dict(name='Hassan', note='red shemagh', head='shemagh', body='thobe', skin='tan',
                     h=(239, 232, 218), H=(196, 184, 160), g=(216, 199, 163), G=(170, 150, 112), p=(176, 48, 48), extras=['pattern']),
    'rashid':   dict(name='Captain Rashid', note='ghutra · jubba', head='ghutra', body='jubba', skin='deep',
                     h=(245, 240, 227), H=(205, 196, 176), g=(40, 58, 92), G=(26, 38, 62), p=(212, 168, 67), extras=['front']),
    'tariq':    dict(name='Shaykh Tariq', note='imamah · bisht', head='imamah', body='bisht', skin='medium',
                     h=(245, 240, 227), H=(205, 196, 176), g=(106, 61, 46), G=(72, 40, 30), extras=['imamah_tail']),
    'ibrahim':  dict(name='Ibrahim', note='green imamah · jubba', head='imamah', body='jubba', skin='light',
                     h=(78, 128, 88), H=(54, 94, 62), g=(58, 94, 140), G=(40, 66, 102), p=(233, 218, 188), extras=['front', 'imamah_tail']),
    'omar':     dict(name='Omar', note='embroidered kufi', head='kufi', body='thobe', skin='dark',
                     h=(243, 237, 224), H=(201, 191, 168), g=(176, 200, 214), G=(132, 158, 176), p=(166, 66, 50), extras=['pattern']),
    'bilal':    dict(name='Bilal', note='kufi · child', head='kufi', body='tunic', skin='dark', child=True,
                     h=(60, 110, 70), H=(42, 80, 50), g=(233, 218, 188), G=(196, 178, 146)),
    'khalid':   dict(name='Khalid', note='bare head · student', head='hair', body='thobe', skin='light', child=True,
                     h=(43, 29, 22), H=(30, 20, 16), g=(214, 222, 230), G=(170, 180, 192)),
    'abbas':    dict(name='Abbas', note='turban · bisht', head='turban', body='bisht', skin='tan',
                     h=(96, 60, 110), H=(70, 42, 80), g=(40, 30, 30), G=(26, 20, 20), p=(212, 168, 67)),
    # Added in the Oasis world test: the kuttab teacher and two more townspeople.
    'idris':    dict(name='Ustadh Idris', note='red imamah · jubba', head='imamah', body='jubba', skin='deep',
                     h=(158, 56, 52), H=(112, 36, 36), g=(48, 110, 112), G=(32, 78, 82), p=(233, 218, 188), extras=['front', 'imamah_tail']),
    'nadia':    dict(name='Nadia', note='wrapped · plum', head='wrap', body='dress', skin='deep',
                     h=(150, 62, 96), H=(108, 40, 68), g=(226, 196, 120), G=(184, 152, 84), p=(245, 222, 160), extras=['pin', 'belt']),
    'suhayb':   dict(name='Suhayb', note='blue shemagh · camel keeper', head='shemagh', body='thobe', skin='medium',
                     h=(239, 232, 218), H=(196, 184, 160), g=(150, 120, 84), G=(112, 86, 58), p=(56, 88, 168), extras=['pattern']),
}
for _k, _v in G_CAST.items():
    CAST.setdefault(_k, _v)


def _pal(key):
    pal = dict(G_CAST.get(key) or CAST[key])
    c, b = SKIN[pal.get('skin', 'light')]
    pal.setdefault('c', c); pal.setdefault('b', b)
    pal.setdefault('p', pal['H'])
    return pal


def _extras(img, pal, direction):
    ex = pal.get('extras', [])
    px = img.load()
    h, H, p = pal['h'] + (255,), pal['H'] + (255,), pal['p'] + (255,)
    if 'pattern' in ex:
        rows = range(1, 13) if pal['head'] != 'kufi' else range(1, 4)
        for y in rows:
            for x in range(16):
                if px[x, y] == h and (x + 2 * y) % 4 == 0:
                    px[x, y] = p
    if 'khimar' in ex:
        cape = {'down': (2, 13), 'side': (3, 12), 'up': (2, 13)}[direction]
        for y in range(13, 19):
            for x in range(cape[0], cape[1] + 1):
                if px[x, y][3] and px[x, y] != INK:
                    px[x, y] = H if x >= cape[1] - 1 else h
        for x in range(cape[0], cape[1] + 1):
            if px[x, 19][3]:
                px[x, 19] = INK
    if 'tail' in ex and direction != 'up':
        x0 = 11 if direction == 'down' else 2
        for y in range(10, 20):
            px[x0, y] = h; px[x0 + 1, y] = H; px[x0 + 2, y] = INK
        px[x0, 20] = INK; px[x0 + 1, 20] = INK
    if 'pin' in ex and direction == 'down':
        px[10, 10] = p
    if 'imamah_tail' in ex and direction != 'down':
        x0 = 2 if direction == 'side' else 11
        for y in range(4, 14):
            px[x0, y] = h if y % 3 else H; px[x0 - 1 if direction == 'side' else x0 + 1, y] = INK
    if 'front' in ex and direction == 'down':
        for y in range(14, 22):
            px[7, y] = p; px[8, y] = p
    if 'belt' in ex:
        for x in range(16):
            if px[x, 17][3] and px[x, 17] != INK and px[x, 17] not in (pal['c'] + (255,), pal['b'] + (255,)):
                px[x, 17] = p


def cast_sprite(key, direction):
    """Return a 16x24 RGBA image in our own redrawn style."""
    pal = _pal(key)
    out = Image.new('RGBA', (16, 24))
    _paint(out, G_BODY[(pal['body'], direction)], pal, oy=13)
    _paint(out, G_HEAD[(pal['head'], direction)], pal)
    _extras(out, pal, direction)
    if pal.get('child'):
        # Children: same head, shorter body. Drop three body rows and stand on the same feet.
        top, bottom = out.crop((0, 0, 16, 16)), out.crop((0, 19, 16, 24))
        small = Image.new('RGBA', (16, 24))
        small.alpha_composite(top, (0, 3)); small.alpha_composite(bottom, (0, 19))
        out = small
    return out


G_BODY[('apron', 'down')] = [
    '..agggwwwwggGa..',
    '.acggawwwwagGca.',
    '.acggwwwwwwgGca.',
    '.abggwwwwwwgGba.',
    '..aggwwwwwwgGa..',
    '..aggwwWWwwgGa..',
    '..aggwwwwwwgGa..',
    '.agggwwwwwwgGGa.',
    '.agggggggggGGGa.',
    '.daaffaaaaffaad.',
    '..dddddddddddd..',
]
G_BODY[('apron', 'side')] = [
    '...agggwwggGa...',
    '...agggwwgcGa...',
    '...agggwwgcGa...',
    '...agggwwgbGa...',
    '...agggwwggGa...',
    '...agggwWggGa...',
    '...agggwwgGGa...',
    '..aggggwwgGGGa..',
    '..agggggggGGGa..',
    '..daafaaaaffad..',
    '..dddddddddddd..',
]
G_BODY[('apron', 'up')] = G_BODY[('thobe', 'up')]
G_CAST.update({
    'saeed': dict(name='Saeed',note='baker · linen apron',head='kufi',body='apron',skin='tan',
        h=(210,180,124),H=(158,127,79),g=(128,63,45),G=(87,40,29)),
    'amina': dict(name='Amina',note='scribe · pinned blue wrap',head='wrap',body='dress',skin='dark',
        h=(68,118,164),H=(42,78,116),g=(196,158,95),G=(146,111,61),p=(238,214,166),extras=['pin','belt']),
    'huda': dict(name='Ustadha Huda',note='teacher · green khimar',head='hijab',body='abaya',skin='medium',
        h=(58,110,96),H=(40,80,70),g=(93,74,57),G=(62,48,36),extras=['khimar']),
    'salim': dict(name='Salim',note='harvest keeper · ochre kufi',head='kufi',body='jubba',skin='deep',
        h=(205,151,67),H=(155,108,41),g=(69,105,75),G=(45,74,51),p=(233,211,159),extras=['front']),
    'ranya': dict(name='Ranya',note='gardener · patterned shayla',head='shayla',body='dress',skin='medium',
        h=(146,96,142),H=(101,65,98),g=(75,142,136),G=(46,100,95),p=(244,219,159),extras=['pattern','tail','belt']),
    'hamza': dict(name='Hamza',note='caravan guard · grey ghutra',head='ghutra',body='bisht',skin='dark',
        h=(193,202,209),H=(141,153,165),g=(153,90,53),G=(109,61,34),p=(235,193,101)),
    'zaynab': dict(name='Zaynab',note='elder · indigo khimar',head='hijab',body='abaya',skin='deep',
        h=(112,132,183),H=(73,91,143),g=(108,54,71),G=(73,34,45),extras=['khimar']),
})
_check(G_BODY,16)


def flip(img):
    return img.transpose(Image.FLIP_LEFT_RIGHT)


if __name__ == '__main__':
    S = 6
    keys = list(CAST)
    sheet = Image.new('RGBA', (len(keys) * 3 * 20 * S, 2 * 30 * S), (228, 160, 102, 255))
    for i, k in enumerate(keys):
        for j, d in enumerate(('down', 'side', 'up')):
            x = (i * 3 + j) * 20 * S
            sheet.alpha_composite(kenmi_sprite(k, d).resize((13 * S, 18 * S), Image.NEAREST), (x + 2 * S, 4 * S))
            sheet.alpha_composite(cast_sprite(k, d).resize((16 * S, 24 * S), Image.NEAREST), (x, 32 * S))
    sheet.save('/tmp/lineup-test.png')
