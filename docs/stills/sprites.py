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
    if ch in 'hHgG':
        return tuple(pal[ch]) + (255,)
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


def cast_sprite(key, direction):
    """Return a 16x24 RGBA image in our own redrawn style."""
    pal = CAST[key]
    out = Image.new('RGBA', (16, 24))
    _paint(out, G_BODY[(pal['body'], direction)], pal, oy=13)
    _paint(out, G_HEAD[(pal['head'], direction)], pal)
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
