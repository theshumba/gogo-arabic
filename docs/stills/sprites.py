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
}
G_CAST['maryam_weaver'] = dict(G_CAST['maryam'], h=(58,64,128), H=(38,42,92), g=(71,121,71), G=(51,90,51), p=(212,168,67))
G_CAST['ibrahim_librarian'] = dict(G_CAST['ibrahim'], h=(215,192,153), H=(158,133,98), g=(53,93,69), G=(35,65,46), p=(239,222,177))
G_CAST['samira_teacher'] = dict(G_CAST['maryam'], head='khimar', h=(117,62,97), H=(83,41,68), g=(216,197,161), G=(164,144,112), p=(117,62,97))
G_CAST['sami_student'] = dict(G_CAST['khalid'], child=False, head='kufi', skin='tan', h=(231,220,187), H=(185,169,132), g=(64,101,126), G=(42,69,87))
G_CAST['rashid_captain'] = dict(G_CAST['rashid'], g=(99,62,47), G=(69,40,30), p=(235,204,148))
G_CAST['suhayb_caravan'] = dict(G_CAST['omar'], head='shemagh', skin='medium', h=(222,195,141), H=(170,137,89), g=(62,90,85), G=(39,62,58), p=(133,59,49))
G_CAST['amina_caravan'] = dict(G_CAST['khadija'], h=(194,128,84), H=(145,87,52), g=(77,98,111), G=(48,64,75), p=(227,202,162))
G_CAST['safiya_traveller'] = dict(G_CAST['noor'], head='shayla', skin='deep', h=(91,65,116), H=(61,43,79), g=(194,168,126), G=(139,115,80), extras=['tail'])
G_CAST['nabil_master'] = dict(G_CAST['tariq'], skin='dark', head='turban', h=(190,199,190), H=(137,151,141), g=(50,71,102), G=(30,47,73), p=(231,205,142), extras=['front','imamah_tail'])
G_CAST['huda_registrar'] = dict(G_CAST['maryam'], head='khimar', skin='tan', h=(205,178,140), H=(159,130,94), g=(108,57,72), G=(76,35,47), p=(223,204,164), extras=['khimar','pin'])
G_CAST['basim_bookseller'] = dict(G_CAST['ibrahim'], skin='deep', head='kufi', h=(173,125,59), H=(119,77,35), g=(74,101,78), G=(43,65,47), p=(227,203,150))
G_CAST['rima_host'] = dict(G_CAST['khadija'], skin='medium', head='shayla', h=(88,109,130), H=(53,70,89), g=(189,145,95), G=(132,91,54), p=(224,201,161))
G_CAST['adil_courier'] = dict(G_CAST['omar'], skin='tan', head='shemagh', h=(202,188,154), H=(147,128,92), g=(111,68,89), G=(76,43,59), p=(191,168,119))
G_CAST['leen_reader'] = dict(G_CAST['noor'], skin='light', head='hijab', h=(113,150,117), H=(72,103,74), g=(121,86,145), G=(80,53,101), p=(224,199,151))
G_CAST['mazin_writer'] = dict(G_CAST['khalid'], child=False, skin='dark', head='kufi', h=(215,191,143), H=(159,126,81), g=(66,110,123), G=(37,75,87), p=(201,152,91))
G_CAST['ruba_visitor'] = dict(G_CAST['maryam'], skin='deep', head='khimar', h=(199,129,103), H=(145,83,65), g=(96,103,146), G=(57,64,99), p=(230,205,167), extras=['khimar','pin'])

G_CAST['rafiq_apprentice'] = dict(G_CAST['khalid'], child=False, skin='medium', head='hair', body='tunic', h=(65,42,28), H=(39,25,18), g=(129,109,76), G=(87,71,45), p=(224,190,127), extras=['belt'])
G_CAST['farid_binder'] = dict(G_CAST['rashid'], skin='tan', head='ghutra', body='jubba', h=(181,192,166), H=(124,142,110), g=(110,73,51), G=(70,42,28), p=(231,214,175), extras=['front'])
G_CAST['nasma_paper'] = dict(G_CAST['maryam'], skin='dark', head='hijab', body='dress', h=(213,188,154), H=(160,134,97), g=(70,112,135), G=(41,73,92), p=(232,202,145), extras=['pin','belt'])
G_CAST['muna_dryer'] = dict(G_CAST['khadija'], skin='light', head='khimar', body='abaya', h=(146,100,112), H=(100,63,75), g=(84,108,76), G=(53,73,46), p=(220,205,156), extras=['khimar'])
G_CAST['salwa_binder'] = dict(G_CAST['noor'], skin='deep', head='shayla', body='jubba', h=(96,130,126), H=(58,88,85), g=(176,140,97), G=(123,90,55), p=(230,212,169), extras=['tail','front'])
G_CAST['dima_cataloguer'] = dict(G_CAST['salwa_binder'], h=(112,101,147), H=(74,65,105), extras=['tail','belt'])
G_CAST['basil_indexer'] = dict(G_CAST['farid_binder'], g=(91,121,132), G=(55,78,92), extras=['front','belt'])
G_CAST['hana_copyist'] = dict(G_CAST['nasma_paper'], g=(148,109,100), G=(99,68,65), extras=['pin','front'])
G_CAST['nadim_reader'] = dict(G_CAST['mazin_writer'], g=(94,131,98), G=(53,88,59), extras=['belt'])
G_CAST['sahar_reader'] = dict(G_CAST['leen_reader'], h=(165,118,101), H=(115,73,63), extras=['tail'])
G_CAST['amir_reader'] = dict(G_CAST['adil_courier'], g=(141,124,164), G=(88,74,112), extras=['belt','front'])

G_CAST['tasnim_teacher'] = dict(G_CAST['khadija'], h=(188,171,135), H=(139,117,82), g=(83,111,129), G=(49,72,92), extras=['khimar','front'])
G_CAST['salim_learner'] = dict(G_CAST['mazin_writer'], head='kufi', g=(174,142,86), G=(121,91,46), extras=['belt'])
G_CAST['wafa_learner'] = dict(G_CAST['leen_reader'], head='wrap', h=(96,143,121), H=(57,99,78), g=(166,117,98), G=(117,76,61), extras=['pin','belt'])
G_CAST['yusra_vowels'] = dict(G_CAST['salwa_binder'], head='hijab', h=(125,119,166), H=(79,72,112), g=(177,163,127), G=(125,111,80), extras=['khimar'])
G_CAST['najwa_writer'] = dict(G_CAST['nasma_paper'], head='shayla', h=(218,200,159), H=(160,141,101), g=(122,92,123), G=(78,54,80), extras=['tail','front'])

G_CAST['hani_observer'] = dict(G_CAST['nabil_master'], head='kufi', g=(102,124,153), G=(58,77,108), extras=['front','belt'])
G_CAST['munir_reader'] = dict(G_CAST['rafiq_apprentice'], head='turban', h=(180,150,107), H=(128,97,63), g=(84,118,99), G=(47,77,59), extras=['imamah_tail','belt'])
G_CAST['sawsan_scribe'] = dict(G_CAST['tasnim_teacher'], head='shayla', h=(133,112,156), H=(85,67,111), g=(191,154,109), G=(138,104,66), extras=['tail','pin'])
G_CAST['rida_maker'] = dict(G_CAST['nasma_paper'], head='wrap', h=(121,146,135), H=(73,99,84), g=(151,107,94), G=(105,65,54), extras=['pin','belt'])
G_CAST['ferial_reader'] = dict(G_CAST['wafa_learner'], head='khimar', h=(184,166,129), H=(129,108,74), g=(105,121,162), G=(65,77,113), extras=['khimar','front'])
G_CAST['latif_keeper'] = dict(G_CAST['nabil_master'], head='kufi', g=(152,120,76), G=(98,73,46), extras=['front','belt'])
G_CAST['hisham_reader'] = dict(G_CAST['salim_learner'], head='turban', g=(123,142,154), G=(75,92,111), extras=['front','belt'])
G_CAST['farah_archivist'] = dict(G_CAST['sahar_reader'], head='khimar', h=(157,112,80), H=(109,70,47), g=(116,143,99), G=(68,95,58), extras=['khimar','front'])
G_CAST['abir_conservator'] = dict(G_CAST['najwa_writer'], head='hijab', h=(114,142,155), H=(65,92,112), g=(180,147,105), G=(124,93,57), extras=['front'])
G_CAST['ilyas_scholar'] = dict(G_CAST['ibrahim_librarian'], head='kufi', g=(169,156,126), G=(113,99,72), extras=['front','belt'])
G_CAST['nada_courier'] = dict(G_CAST['wafa_learner'], head='khimar', h=(145,128,164), H=(92,77,113), g=(155,125,92), G=(102,76,49), extras=['khimar','front'])

G_CAST['qasim_dispatcher'] = dict(G_CAST['rashid_captain'], head='turban', h=(201,178,136), H=(146,119,77), g=(112,89,136), G=(73,55,94), extras=['imamah_tail','belt'])
G_CAST['iman_weigher'] = dict(G_CAST['abir_conservator'], head='wrap', h=(186,152,87), H=(126,96,49), g=(80,125,116), G=(45,82,72), extras=['pin','belt'])
G_CAST['nawal_scribe'] = dict(G_CAST['farah_archivist'], head='hijab', h=(143,161,182), H=(91,109,132), g=(154,103,89), G=(103,60,48), extras=['pin','front'])
G_CAST['salma_trader'] = dict(G_CAST['salwa_binder'], head='khimar', h=(171,137,151), H=(115,83,97), g=(104,137,96), G=(60,89,54), extras=['khimar','belt'])
G_CAST['usama_host'] = dict(G_CAST['basil_indexer'], head='ghutra', h=(221,208,171), H=(164,148,108), g=(130,98,76), G=(83,58,40), extras=['front','belt'])
G_CAST['kamal_trader'] = dict(G_CAST['mazin_writer'], head='kufi', h=(164,174,145), H=(105,119,86), g=(115,128,158), G=(67,79,109), extras=['belt'])

# Six native faceless Provision Lanes variants; earlier rows are preserved.
G_CAST['rami_provisioner'] = dict(G_CAST['basil_indexer'], head='turban', h=(183,147,107), H=(124,88,58), g=(110,143,116), G=(67,96,73), extras=['imamah_tail','belt'])
G_CAST['suha_baker'] = dict(G_CAST['abir_conservator'], head='wrap', h=(196,176,136), H=(138,117,78), g=(141,98,111), G=(92,56,68), extras=['pin','front'])
G_CAST['bashir_grocer'] = dict(G_CAST['rashid_captain'], head='ghutra', h=(195,203,185), H=(135,151,122), g=(137,112,85), G=(87,67,45), extras=['front','belt'])
G_CAST['harun_grainkeeper'] = dict(G_CAST['salim_learner'], head='kufi', h=(152,135,112), H=(96,77,56), g=(133,152,177), G=(84,105,131), extras=['belt'])
G_CAST['sanaa_cook'] = dict(G_CAST['farah_archivist'], head='khimar', h=(126,151,166), H=(75,101,117), g=(183,155,114), G=(124,99,64), extras=['khimar','front'])
G_CAST['duha_planner'] = dict(G_CAST['wafa_learner'], head='shayla', h=(159,140,177), H=(102,80,126), g=(104,136,130), G=(61,88,81), extras=['tail','pin'])

# Six native faceless Craft Streets variants, appended after the preserved cast.
G_CAST['nabil_repairkeeper'] = dict(G_CAST['basil_indexer'], head='turban', h=(166,151,118), H=(108,90,56), g=(131,106,145), G=(83,61,96), extras=['imamah_tail','belt'])
G_CAST['lutfi_cardkeeper'] = dict(G_CAST['mazin_writer'], head='kufi', h=(144,174,165), H=(87,118,108), g=(167,142,101), G=(109,86,50), extras=['belt'])
G_CAST['salma_potter'] = dict(G_CAST['salwa_binder'], head='khimar', h=(176,137,116), H=(117,81,62), g=(123,153,157), G=(71,102,105), extras=['khimar','front'])
G_CAST['idris_metalworker'] = dict(G_CAST['rashid_captain'], head='ghutra', h=(189,193,168), H=(129,138,106), g=(137,115,94), G=(86,67,47), extras=['front','belt'])
G_CAST['huda_mender'] = dict(G_CAST['farah_archivist'], head='hijab', h=(158,135,173), H=(101,79,121), g=(142,162,117), G=(87,110,64), extras=['pin','front'])
G_CAST['rima_samplekeeper'] = dict(G_CAST['wafa_learner'], head='shayla', h=(140,163,185), H=(85,110,136), g=(164,120,130), G=(107,72,82), extras=['tail','pin'])

for _k, _v in G_CAST.items():
    CAST.setdefault(_k, _v)


# Six Exchange workers retain the native faceless grids with distinct existing costume details.
for _new, _old, _overrides in [
    ('firas_accountkeeper','nabil_repairkeeper',{'skin':'dark','extras':['front','belt']}),
    ('mahir_auditor','lutfi_cardkeeper',{'skin':'medium','extras':['imamah_tail','front']}),
    ('hala_cashier','huda_mender',{'skin':'light','extras':['pattern','pin']}),
    ('adnan_seller','idris_metalworker',{'skin':'tan','extras':['belt']}),
    ('zainab_cardkeeper','rima_samplekeeper',{'skin':'deep','extras':['khimar','pin']}),
    ('masud_accountant','nabil_master',{'skin':'dark','extras':['front']}),
]:
    G_CAST[_new] = dict(G_CAST.get(_old) or CAST[_old], **_overrides)
    CAST.setdefault(_new, G_CAST[_new])


# Evening hosts and two finite guest groups append native faceless costume variants.
for _new, _old, _skin, _extra in [
    ('evening_safwanhost','nabil_master','dark','front'),
    ('evening_maysunhost','rima_host','tan','pin'),
    ('evening_razanhost','samira_teacher','light','khimar'),
    ('evening_khawlaguest','huda_mender','deep','belt'),
    ('evening_walidguest','lutfi_cardkeeper','medium','imamah_tail'),
    ('evening_othmanguest','idris_metalworker','tan','pattern'),
    ('evening_fawziguest','adnan_seller','dark','belt'),
    ('evening_sundusguest','zainab_cardkeeper','medium','khimar'),
    ('evening_hindguest','rima_samplekeeper','light','tail'),
    ('evening_nashitguest','masud_accountant','deep','front'),
    ('council_sabircouncil','nabil_master','medium','belt'),
    ('council_fadilabuyer','sanaa_cook','tan','khimar'),
    ('council_basirabuyer','zainab_cardkeeper','deep','tail'),
    ('council_mazharcarrier','idris_metalworker','dark','imamah_tail'),
    ('council_rimscribe','nawal_scribe','light','pin'),
    ('council_suhaylwarehouse','harun_grainkeeper','medium','pattern'),
    ('tahir_market_scholar','ilyas_scholar','deep','imamah_tail'),
]:
    G_CAST[_new] = dict(G_CAST.get(_old) or CAST[_old], skin=_skin, extras=[_extra])
    CAST.setdefault(_new,G_CAST[_new])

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


# Farm Village workers append native faceless costume variants without altering earlier cast rows.
for _new,_old,_skin,_head,_farm_extras in [
    ('farm_naim','rami_provisioner','tan','ghutra',['front','belt']),
    ('farm_hajar','huda_mender','dark','khimar',['khimar','pin']),
    ('farm_rahma','duha_planner','deep','shayla',['tail','front']),
    ('farm_samah','suha_baker','light','hijab',['pin','belt']),
    ('farm_zubayr','idris_metalworker','medium','turban',['imamah_tail','belt']),
    ('farm_ashraf','harun_grainkeeper','dark','kufi',['pattern','belt']),
]:
    G_CAST[_new]=dict(G_CAST.get(_old) or CAST[_old],skin=_skin,head=_head,extras=_farm_extras)
    CAST.setdefault(_new,G_CAST[_new])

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

# Original native Canal Junction cast variants, six new adult working people.
for _new,_old,_skin,_head,_canal_extras,_cloth,_shade in [
    ('water_hamid','farm_naim','medium','kufi',['pattern','belt'],(73,99,118),(43,62,78)),
    ('water_lubna','farm_hajar','light','shayla',['tail','pin'],(142,105,139),(99,67,99)),
    ('water_faris','farm_zubayr','dark','ghutra',['front','belt'],(132,146,105),(83,99,65)),
    ('water_hanan','farm_samah','tan','khimar',['khimar','pin'],(92,142,124),(50,94,82)),
    ('water_shafi','farm_ashraf','deep','turban',['imamah_tail','belt'],(181,137,90),(124,88,52)),
    ('water_ibtisam','farm_rahma','medium','hijab',['pattern','pin'],(97,119,173),(59,75,118)),
]:
    G_CAST[_new]=dict(G_CAST[_old],skin=_skin,head=_head,extras=_canal_extras,g=_cloth,G=_shade,child=False)

# Six distinct faceless Orchard costumes append after every earlier stable cast row.
for _new,_old,_skin,_head,_orchard_extras,_cloth,_shade in [
    ('orchard_salih','farm_naim','deep','ghutra',['front','belt'],(119,136,94),(72,89,54)),
    ('orchard_dalia','farm_hajar','medium','hijab',['pattern','pin'],(174,112,100),(117,65,65)),
    ('orchard_fouad','farm_zubayr','light','turban',['imamah_tail','belt'],(115,104,149),(72,64,103)),
    ('orchard_asma','farm_samah','dark','shayla',['tail','pin'],(182,155,102),(125,98,56)),
    ('orchard_husam','farm_ashraf','tan','kufi',['pattern','belt'],(97,133,155),(54,82,106)),
    ('orchard_najat','farm_rahma','medium','khimar',['khimar','pin'],(150,119,156),(96,73,104)),
]:
    G_CAST[_new]=dict(G_CAST[_old],skin=_skin,head=_head,extras=_orchard_extras,g=_cloth,G=_shade,child=False)

# Appended keeper costumes preserve all prior native cast rows and their pixels.
for _new,_old,_skin,_head,_animal_extras,_cloth,_shade in [
    ('animal_yahya','orchard_salih','dark','turban',['imamah_tail','belt'],(147,116,90),(95,67,48)),
    ('animal_sumayya','orchard_dalia','tan','khimar',['khimar','pin'],(111,146,128),(65,97,80)),
    ('animal_ayman','orchard_husam','deep','kufi',['pattern','belt'],(179,150,98),(116,90,53)),
    ('animal_dawud','orchard_fouad','medium','ghutra',['front','belt'],(128,142,163),(76,88,110)),
    ('animal_ruqayya','orchard_asma','light','shayla',['tail','pin'],(158,111,137),(101,66,88)),
    ('animal_lubna','orchard_najat','dark','hijab',['pattern','pin'],(132,124,168),(78,70,115)),
]:
    G_CAST[_new]=dict(G_CAST[_old],skin=_skin,head=_head,extras=_animal_extras,g=_cloth,G=_shade,child=False)

# Six appended native Workshop costumes, keeping every earlier row intact.
for _new,_old,_skin,_head,_workshop_extras,_cloth,_shade in [
    ('workshop_sadiq','animal_yahya','medium','ghutra',['front','belt'],(112,137,149),(68,89,100)),
    ('workshop_marwan','animal_dawud','dark','kufi',['pattern','belt'],(166,142,106),(105,83,56)),
    ('workshop_imran','animal_ayman','tan','turban',['imamah_tail','belt'],(115,140,102),(66,89,55)),
    ('workshop_samira','animal_sumayya','deep','khimar',['khimar','pin'],(172,128,148),(112,74,93)),
    ('workshop_bushra','animal_ruqayya','light','hijab',['pattern','pin'],(137,127,166),(84,75,112)),
    ('workshop_nuh','orchard_husam','medium','kufi',['belt'],(150,107,92),(98,62,51)),
]:
    G_CAST[_new]=dict(G_CAST[_old],skin=_skin,head=_head,extras=_workshop_extras,g=_cloth,G=_shade,child=False)

# Seven appended Harvest costumes preserve all previous 130 native rows.
for _new,_old,_skin,_head,_harvest_extras,_cloth,_shade in [
    ('harvest_fathi','workshop_sadiq','dark','turban',['imamah_tail','belt'],(151,132,98),(94,77,49)),
    ('harvest_hamza','workshop_imran','light','kufi',['pattern','belt'],(110,141,110),(62,88,62)),
    ('harvest_munawar','workshop_marwan','deep','ghutra',['front','belt'],(112,135,168),(64,84,114)),
    ('harvest_maimuna','workshop_samira','medium','khimar',['khimar','pin'],(173,116,102),(113,68,58)),
    ('harvest_rafa','workshop_bushra','tan','hijab',['pattern','pin'],(133,123,169),(81,70,117)),
    ('harvest_tammam','workshop_nuh','medium','kufi',['pattern','belt'],(156,151,108),(99,93,58)),
    ('harvest_akram','workshop_sadiq','dark','turban',['imamah_tail','belt'],(102,143,137),(55,90,84)),
]:
    G_CAST[_new]=dict(G_CAST[_old],skin=_skin,head=_head,extras=_harvest_extras,g=_cloth,G=_shade,child=False)

# Unregistered Camp welcome construction costumes; earlier cast rows remain unchanged.
for _new,_old,_skin,_head,_camp_extras,_cloth,_shade,_wrap,_wrap_shade in [
    ('camp_suhayr','harvest_fathi','tan','turban',['imamah_tail','belt'],(162,125,102),(104,73,52),(190,172,135),(125,108,77)),
    ('camp_sahm','harvest_tammam','deep','ghutra',['front','belt'],(99,137,164),(53,86,113),(234,220,190),(175,151,119)),
    ('camp_rania','harvest_maimuna','light','shayla',['tail','pin'],(161,121,149),(98,65,88),(91,145,109),(46,91,61)),
    ('camp_munira','harvest_rafa','dark','wrap',['pattern','pin'],(202,161,106),(134,99,54),(91,145,109),(46,91,61)),
    ('camp_qudama','workshop_marwan','medium','kufi',['pattern','belt'],(99,137,164),(53,86,113),(147,118,92),(94,70,47)),
    ('camp_nahla','animal_lubna','deep','khimar',['khimar','pin'],(118,139,104),(65,89,54),(216,179,112),(145,113,55)),
    ('camp_firyal','orchard_najat','tan','hijab',['pattern','pin'],(140,132,173),(83,75,118),(163,113,119),(102,63,68)),
]:
    G_CAST[_new]=dict(G_CAST[_old],skin=_skin,head=_head,extras=_camp_extras,g=_cloth,G=_shade,h=_wrap,H=_wrap_shade,child=False)

# Camp actions remain native 16x24 and separate from every preserved walking row.
CAMP_SEATED_BODY = [
    '..agggggggggGa..',
    '.agggggggggggGa.',
    '.aggggGGGGgggGa.',
    'agggggGaaggggGGa',
    '.affaaaGGaaaaff.',
    '..dddddddddddd..',
]
CAMP_WORK_BODY = [
    [
        '...agggggggGa...',
        '...agggggggGacc.',
        '...agggggggGabba',
        '...agggggggGa...',
        '...appppppppa...',
        '...agggggggGa...',
        '...aggggggGGa...',
        '..agggggggGGGa..',
        '..agggggggGGGa..',
        '..daafaaaaffad..',
        '..dddddddddddd..',
    ],
    [
        '...agggggggGacca',
        '...agggggggGabba',
        '...agggggggGa...',
        '...agggggggGa...',
        '...appppppppa...',
        '...agggggggGa...',
        '...aggggggGGa...',
        '..agggggggGGGa..',
        '..agggggggGGGa..',
        '..daafaaaaffad..',
        '..dddddddddddd..',
    ],
    [
        '...agggggggGacc.',
        '...agggggggGabba',
        '...agggggggGa...',
        '...agggggggGa...',
        '...appppppppa...',
        '...agggggggGa...',
        '...aggggggGGa...',
        '..agggggggGGGa..',
        '..agggggggGGGa..',
        '..daafaaaaffad..',
        '..dddddddddddd..',
    ],
    [
        '...agggggggGa...',
        '...agggggggGa...',
        '...agggggggGacc.',
        '...agggggggGabba',
        '...appppppppa...',
        '...agggggggGa...',
        '...aggggggGGa...',
        '..agggggggGGGa..',
        '..agggggggGGGa..',
        '..daafaaaaffad..',
        '..dddddddddddd..',
    ],
]
_check({'seated': CAMP_SEATED_BODY, **{i: grid for i, grid in enumerate(CAMP_WORK_BODY)}},16)

def camp_action_sprite(key, action, frame=0):
    """Only authored mat-facing guests and left-facing shade work, no face or scale change."""
    out=Image.new('RGBA',(16,24));pal=_pal(key)
    if action=='seated':
        assert key in ('camp_rania','camp_munira') and frame==0
        _paint(out,CAMP_SEATED_BODY,pal,oy=18)
        out.alpha_composite(cast_sprite(key,'up').crop((0,0,16,13)),(0,5))
    elif action=='working':
        assert key=='camp_qudama' and frame in range(4)
        _paint(out,CAMP_WORK_BODY[frame],pal,oy=13)
        out.alpha_composite(cast_sprite(key,'side').crop((0,0,16,13)),(int(frame in (1,2)),0))
        out=flip(out)
    else:raise ValueError('Unknown Camp action')
    return out

# Six new Herds costumes append without changing any registered walking row.
for _new,_old,_skin,_head,_herds_extras,_cloth,_shade,_wrap,_wrap_shade in [
    ('herds_rafi','camp_sahm','tan','turban',['imamah_tail','belt'],(155,128,91),(98,75,45),(220,195,151),(153,124,85)),
    ('herds_sahla','camp_rania','deep','khimar',['khimar','pin'],(110,143,143),(59,92,92),(177,130,111),(118,77,63)),
    ('herds_anis','camp_qudama','light','kufi',['pattern','belt'],(170,128,110),(110,75,60),(107,132,114),(60,83,64)),
    ('herds_suad','camp_munira','medium','shayla',['tail','pin'],(138,123,169),(83,69,117),(213,181,112),(147,115,58)),
    ('herds_burhan','camp_suhayr','dark','ghutra',['front','belt'],(110,132,162),(61,81,110),(224,212,182),(161,141,109)),
    ('herds_madiha','camp_firyal','tan','wrap',['pattern','pin'],(155,119,140),(99,66,88),(117,145,106),(66,94,58)),
]:
    G_CAST[_new]=dict(G_CAST[_old],skin=_skin,head=_head,extras=_herds_extras,g=_cloth,G=_shade,h=_wrap,H=_wrap_shade,child=False)

# Weavers costumes append, preserving all 150 registered cast rows.
for _new,_old,_skin,_head,_weavers_extras,_cloth,_shade,_wrap,_wrap_shade in [
    ('weavers_haniya','camp_rania','medium','khimar',['khimar','pin'],(123,139,102),(72,88,57),(205,167,100),(142,106,54)),
    ('weavers_munim','camp_sahm','dark','kufi',['front','belt'],(117,118,151),(67,67,104),(184,170,138),(125,108,76)),
    ('weavers_sundus','camp_munira','tan','wrap',['pattern','pin'],(179,119,105),(119,70,60),(136,151,111),(82,96,62)),
    ('weavers_jalal','camp_suhayr','deep','ghutra',['front','belt'],(137,112,148),(85,63,97),(228,214,178),(159,141,105)),
    ('weavers_rabia','camp_firyal','light','shayla',['tail','pattern'],(167,136,99),(108,83,50),(109,151,148),(61,98,95)),
    ('weavers_humayd','camp_qudama','medium','turban',['imamah_tail','belt'],(142,118,94),(90,72,50),(196,174,130),(131,110,71)),
]:
    G_CAST[_new]=dict(G_CAST[_old],skin=_skin,head=_head,extras=_weavers_extras,g=_cloth,G=_shade,h=_wrap,H=_wrap_shade,child=False)

def weavers_action_sprite(frame=0):
    """Haniya's original right-facing 16x24 pull poses, with her unchanged faceless head."""
    assert frame in range(4)
    key='weavers_haniya';out=Image.new('RGBA',(16,24));pal=_pal(key)
    _paint(out,CAMP_WORK_BODY[frame],pal,oy=13)
    out.alpha_composite(cast_sprite(key,'side').crop((0,0,16,13)),(int(frame in (1,2)),0))
    return out

# Source-only Stories costumes append after every existing native walking row.
for _new,_old,_skin,_head,_stories_extras,_cloth,_shade,_wrap,_wrap_shade in [
    ('stories_yusra','weavers_haniya','deep','khimar',['khimar','pin'],(116,142,122),(65,91,70),(208,185,139),(141,117,77)),
    ('stories_burhan','weavers_munim','medium','kufi',['pattern','belt'],(116,137,166),(65,84,114),(184,170,138),(125,108,76)),
    ('stories_arwa','weavers_sundus','tan','shayla',['tail','pin'],(176,117,114),(115,65,67),(224,197,153),(157,128,89)),
    ('stories_husam','weavers_humayd','dark','turban',['imamah_tail','belt'],(151,135,109),(96,81,60),(202,176,119),(137,113,59)),
    ('stories_nabila','weavers_rabia','light','hijab',['pattern','pin'],(141,125,168),(87,73,115),(110,148,137),(61,95,85)),
    ('stories_safwan','weavers_jalal','tan','ghutra',['front','belt'],(174,144,102),(113,87,53),(218,207,179),(151,137,105)),
]:
    G_CAST[_new]=dict(G_CAST[_old],skin=_skin,head=_head,extras=_stories_extras,g=_cloth,G=_shade,h=_wrap,H=_wrap_shade,child=False)

# Source-only Stars costumes preserve every existing registered walking row.
for _new,_old,_skin,_head,_stars_extras,_cloth,_shade,_wrap,_wrap_shade in [
    ('stars_nafisa','stories_yusra','tan','khimar',['khimar','pin'],(125,144,164),(73,90,112),(213,185,126),(146,119,68)),
    ('stars_mahdi','stories_husam','deep','turban',['imamah_tail','belt'],(163,134,105),(105,79,55),(187,175,135),(122,110,75)),
    ('stars_siham','stories_nabila','medium','hijab',['pattern','pin'],(119,145,113),(68,95,64),(180,128,116),(120,77,66)),
    ('stars_nawfal','stories_burhan','light','kufi',['front','belt'],(141,120,161),(88,68,110),(216,193,153),(148,123,88)),
    ('stars_lamis','stories_arwa','dark','shayla',['tail','pin'],(172,128,107),(112,77,59),(123,148,152),(71,98,102)),
    ('stars_khalida','stories_nabila','deep','wrap',['pattern','pin'],(143,133,101),(89,81,54),(201,164,118),(134,106,65)),
]:
    G_CAST[_new]=dict(G_CAST[_old],skin=_skin,head=_head,extras=_stars_extras,g=_cloth,G=_shade,h=_wrap,H=_wrap_shade,child=False)

# Isolated Departure costumes. Existing cast rows and their pixels remain unchanged.
for _new,_old,_skin,_head,_departure_extras,_cloth,_shade,_wrap,_wrap_shade in [
    ('departure_aziza','stars_nafisa','medium','khimar',['khimar','pin'],(151,117,104),(97,69,59),(208,187,142),(137,115,76)),
    ('departure_murad','stars_mahdi','tan','turban',['imamah_tail','belt'],(110,143,132),(64,95,84),(209,194,157),(139,122,87)),
    ('departure_sufyan','stars_nawfal','deep','kufi',['front','belt'],(149,133,166),(93,77,112),(186,164,112),(120,97,57)),
    ('departure_nuha','stars_siham','light','hijab',['pattern','pin'],(115,138,165),(66,86,113),(185,141,111),(124,85,61)),
    ('departure_tamim','stars_mahdi','dark','ghutra',['front','belt'],(164,147,104),(108,91,53),(162,185,178),(98,122,114)),
    ('departure_hafsa','stars_lamis','tan','shayla',['tail','pin'],(166,130,141),(109,78,90),(142,167,118),(83,107,65)),
]:
    G_CAST[_new]=dict(G_CAST[_old],skin=_skin,head=_head,extras=_departure_extras,g=_cloth,G=_shade,h=_wrap,H=_wrap_shade,child=False)

# Isolated Ridge Arrival costumes. No registered row is appended by this source list.
for _new,_old,_skin,_head,_ridge_extras,_cloth,_shade,_wrap,_wrap_shade in [
    ('ridge_zayna','departure_aziza','deep','khimar',['khimar','pin'],(116,135,148),(63,80,96),(207,183,133),(134,107,69)),
    ('ridge_kamal','departure_murad','medium','turban',['imamah_tail','belt'],(145,116,95),(90,65,49),(185,174,143),(118,105,75)),
    ('ridge_hana','departure_nuha','tan','hijab',['pattern','pin'],(135,103,135),(82,56,86),(181,159,131),(118,97,69)),
    ('ridge_ruba','departure_hafsa','light','shayla',['tail','pin'],(110,145,129),(60,93,79),(146,173,185),(85,112,125)),
    ('ridge_latifa','departure_aziza','dark','wrap',['pattern','pin'],(160,135,93),(100,80,46),(175,153,177),(108,86,111)),
    ('ridge_mahir','departure_sufyan','tan','kufi',['front','belt'],(133,144,108),(78,93,56),(198,185,151),(127,114,81)),
]:
    G_CAST[_new]=dict(G_CAST[_old],skin=_skin,head=_head,extras=_ridge_extras,g=_cloth,G=_shade,h=_wrap,H=_wrap_shade,child=False)

def ridge_rest_sprite():
    """Kamal's original rear-facing seated posture at the same native cast scale."""
    out=Image.new('RGBA',(16,24))
    _paint(out,CAMP_SEATED_BODY,_pal('ridge_kamal'),oy=18)
    out.alpha_composite(cast_sprite('ridge_kamal','up').crop((0,0,16,13)),(0,5))
    return out

# Unregistered Healer's Court adults, preserving all earlier costumes and cast rows.
for _new,_old,_skin,_head,_extras_healer,_cloth,_shade,_wrap,_wrap_shade in [
    ('healer_siham','ridge_zayna','tan','hijab',['pin','belt'],(143,159,169),(87,106,120),(199,183,146),(129,112,78)),
    ('healer_anwar','ridge_mahir','deep','turban',['imamah_tail','belt'],(176,168,134),(116,107,72),(122,151,142),(71,101,92)),
    ('healer_badr','ridge_kamal','light','kufi',['pattern','front'],(123,138,172),(70,87,122),(196,166,125),(127,99,61)),
    ('healer_ruqayya','ridge_latifa','medium','khimar',['khimar','pin'],(164,124,134),(108,74,85),(177,188,154),(110,125,88)),
    ('healer_muna','ridge_ruba','dark','shayla',['tail','pin'],(133,157,115),(79,108,63),(176,145,177),(109,84,113)),
    ('healer_samar','ridge_hana','deep','wrap',['pattern','pin'],(172,148,106),(113,91,52),(146,176,184),(89,117,128)),
]:
    G_CAST[_new]=dict(G_CAST[_old],skin=_skin,head=_head,extras=_extras_healer,g=_cloth,G=_shade,h=_wrap,H=_wrap_shade,child=False)

def healer_rest_sprite():
    out=Image.new('RGBA',(16,24))
    _paint(out,CAMP_SEATED_BODY,_pal('healer_badr'),oy=18)
    out.alpha_composite(cast_sprite('healer_badr','up').crop((0,0,16,13)),(0,5))
    return out

# Source-only Hearth adults. Every registered costume and walking row stays unchanged.
for _new,_old,_skin,_head,_extras_hearth,_cloth,_shade,_wrap,_wrap_shade in [
    ('hearth_nayla','healer_siham','deep','khimar',['khimar','pin'],(143,115,154),(91,67,105),(210,184,131),(140,112,76)),
    ('hearth_harun','healer_anwar','tan','turban',['imamah_tail','belt'],(126,152,112),(75,102,63),(190,164,119),(124,98,67)),
    ('hearth_fawzi','healer_badr','dark','kufi',['front','belt'],(170,143,107),(111,88,59),(139,165,177),(82,108,120)),
    ('hearth_salwa','healer_ruqayya','light','hijab',['pattern','pin'],(118,143,163),(69,94,114),(184,135,116),(123,80,64)),
    ('hearth_rashid','ridge_kamal','medium','ghutra',['front','belt'],(154,133,102),(99,81,54),(188,188,165),(124,125,101)),
    ('hearth_lubna','healer_muna','tan','shayla',['tail','pin'],(164,120,134),(108,72,84),(152,175,127),(92,114,70)),
]:
    G_CAST[_new]=dict(G_CAST[_old],skin=_skin,head=_head,extras=_extras_hearth,g=_cloth,G=_shade,h=_wrap,H=_wrap_shade,child=False)

# Weather adults reuse the inspected native bodies with distinct costumes.
import importlib.util as _weather_import
from pathlib import Path as _WeatherPath
_weather_spec=_weather_import.spec_from_file_location('weather_cast_builder',_WeatherPath(__file__).resolve().parents[2]/'scripts/build-mountain-weather-assets.py')
_weather_module=_weather_import.module_from_spec(_weather_spec);_weather_spec.loader.exec_module(_weather_module)
from types import SimpleNamespace as _WeatherNamespace
_weather_module.register_cast(_WeatherNamespace(G_CAST=G_CAST))

# Shelter adults append distinct costumes to the same native faceless bodies.
_shelter_spec=_weather_import.spec_from_file_location('shelter_cast_builder',_WeatherPath(__file__).resolve().parents[2]/'scripts/build-mountain-shelter-assets.py')
_shelter_module=_weather_import.module_from_spec(_shelter_spec);_shelter_spec.loader.exec_module(_shelter_module)
_shelter_module.register_cast(_WeatherNamespace(G_CAST=G_CAST))

_pass_spec=_weather_import.spec_from_file_location('pass_cast_builder',_WeatherPath(__file__).resolve().parents[2]/'scripts/build-mountain-pass-assets.py')
_pass_module=_weather_import.module_from_spec(_pass_spec);_pass_spec.loader.exec_module(_pass_module)
_pass_module.register_cast(_WeatherNamespace(G_CAST=G_CAST))
_mountainScholar_spec=_weather_import.spec_from_file_location('mountainScholar_cast_builder',_WeatherPath(__file__).resolve().parents[2]/'scripts/mountainScholar-art.py')
_mountainScholar_module=_weather_import.module_from_spec(_mountainScholar_spec);_mountainScholar_spec.loader.exec_module(_mountainScholar_module)
_mountainScholar_module.register_cast(_WeatherNamespace(G_CAST=G_CAST))
_coastalArrival_spec=_weather_import.spec_from_file_location('coastalArrival_cast_builder',_WeatherPath(__file__).resolve().parents[2]/'scripts/coastalArrival-runtime-art.py')
_coastalArrival_module=_weather_import.module_from_spec(_coastalArrival_spec);_coastalArrival_spec.loader.exec_module(_coastalArrival_module)
_coastalArrival_module.register_cast(_WeatherNamespace(G_CAST=G_CAST))
_coastalBoatyard_spec=_weather_import.spec_from_file_location('coastalBoatyard_cast_builder',_WeatherPath(__file__).resolve().parents[2]/'scripts/coastalBoatyard-runtime-art.py')
_coastalBoatyard_module=_weather_import.module_from_spec(_coastalBoatyard_spec);_coastalBoatyard_spec.loader.exec_module(_coastalBoatyard_module)
_coastalBoatyard_module.register_cast(_WeatherNamespace(G_CAST=G_CAST))
