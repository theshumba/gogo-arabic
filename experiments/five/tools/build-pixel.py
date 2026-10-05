"""Cut the owned pixel art (Kenmi, VectoRaith, approved mockup pieces) and our 16x24 cast into
v1-pixel/assets/ for the pixel variations. Everything stays at native size.
Run: python3 experiments/five/tools/build-pixel.py
"""
from pathlib import Path
import json, sys
from PIL import Image, ImageDraw

ROOT = Path(__file__).resolve().parents[3]
sys.path.insert(0, str(ROOT / 'docs/stills'))
import sprites as S  # noqa: E402

OUT = Path(__file__).resolve().parents[1] / 'v1-pixel/assets'
OUT.mkdir(parents=True, exist_ok=True)
K = ROOT / 'public/assets/kenmi/base/buildings'
MK = ROOT / 'docs/mockups/assets'
VR = ROOT / 'public/assets/vectoraith'
LW = ROOT / 'public/assets/living-world'
INK = (32, 20, 26, 255)
atlas = {}


def load(p):
    return Image.open(p).convert('RGBA')


def trim(im):
    bb = im.getbbox()
    return im.crop(bb) if bb else im


def save(name, im, **meta):
    im.save(OUT / f'{name}.png')
    atlas[name] = {'w': im.width, 'h': im.height, **meta}


def cut(p, x, y, w, h):
    return load(p).crop((x, y, x + w, y + h))


# ---------------------------------------------------------------- people: 4 directions x 4 frames
PEOPLE = ['amal', 'umm', 'fatima', 'tariq', 'hassan', 'layla', 'noor', 'jaddah']


def step(im, direction, which):
    """A walking pose: the hem sways one pixel and one foot shows while the other is tucked."""
    out = Image.new('RGBA', im.size)
    top, hem = im.crop((0, 0, 16, 17)), im.crop((0, 17, 16, 24))
    sway = 1 if which == 'a' else -1
    out.alpha_composite(top, (0, 0))
    out.alpha_composite(hem, (sway if direction != 'up' and direction != 'down' else 0, 17))
    px = out.load()
    if direction in ('down', 'up'):
        # hide one foot under the hem (row 22): left foot on step a, right foot on step b
        xs = range(3, 8) if which == 'a' else range(8, 13)
        for x in xs:
            if px[x, 22][3] and px[x, 22] != INK:
                px[x, 22] = INK
        if which == 'a':
            for x in range(9, 13):
                if px[x, 21][3] and px[x, 21] != INK:
                    pass
    else:
        for x in range(16):
            if px[x, 22][3] and px[x, 22] != INK:
                px[x, 22] = INK
        fx = 5 if which == 'a' else 9
        for x in (fx, fx + 1):
            px[x, 22] = px[7, 21] if px[7, 21][3] else px[x, 22]
    return out


rows = []
for key in PEOPLE:
    sheet = Image.new('RGBA', (16 * 16, 24))
    for di, d in enumerate(['down', 'left', 'right', 'up']):
        base = S.cast_sprite(key, 'side' if d in ('left', 'right') else d)
        if d == 'left':
            base = S.flip(base)
        frames = [base, step(base, d, 'a'), base, step(base, d, 'b')]
        for fi, f in enumerate(frames):
            sheet.alpha_composite(f, ((di * 4 + fi) * 16, 0))
    rows.append(sheet)
people = Image.new('RGBA', (256, 24 * len(PEOPLE)))
for i, r in enumerate(rows):
    people.alpha_composite(r, (0, i * 24))
save('people', people, rows=PEOPLE, frame=[16, 24])

# ---------------------------------------------------------------- balloons
def emote(kind):
    g = {
        '!': ["....k....", "....k....", "....k....", "....k....", ".........", "....k...."],
        '?': ["...kkk...", "..k...k..", ".....k...", "....k....", ".........", "....k...."],
        '...': [".........", ".........", ".........", ".k..k..k.", ".........", "........."],
        'heart': [".........", "..rr.rr..", ".rrrrrrr.", "..rrrrr..", "...rrr...", "....r...."],
        'talk': [".........", "..kkkkk..", "..k...k..", "..kkkkk..", ".........", "........."],
    }[kind]
    cols = {'k': (44, 24, 21, 255), 'r': (166, 66, 50, 255)}
    im = Image.new('RGBA', (11, 12))
    d = ImageDraw.Draw(im)
    paper, ink = (255, 248, 232, 255), (44, 24, 21, 255)
    d.rectangle([1, 0, 9, 8], fill=paper); d.rectangle([0, 1, 10, 7], fill=paper)
    d.line([(2, 0), (8, 0)], fill=ink); d.line([(2, 8), (8, 8)], fill=ink)
    d.line([(0, 2), (0, 6)], fill=ink); d.line([(10, 2), (10, 6)], fill=ink)
    for p in [(1, 1), (9, 1), (1, 7), (9, 7), (4, 9), (5, 9), (4, 10)]:
        im.putpixel(p, ink)
    im.putpixel((5, 8), paper); im.putpixel((4, 8), paper)
    for y, row in enumerate(g):
        for x, ch in enumerate(row):
            if ch != '.':
                im.putpixel((1 + x, 1 + y), cols[ch])
    return im


for k, n in [('!', 'bang'), ('?', 'ask'), ('...', 'dots'), ('heart', 'heart'), ('talk', 'talk')]:
    save(f'emote-{n}', emote(k))
bub = Image.new('RGBA', (22, 24))
d = ImageDraw.Draw(bub)
d.rounded_rectangle([0, 0, 21, 19], radius=3, fill=(255, 248, 232, 255), outline=(44, 24, 21, 255))
d.polygon([(9, 19), (13, 19), (10, 23)], fill=(255, 248, 232, 255), outline=(44, 24, 21, 255))
d.line([(10, 19), (12, 19)], fill=(255, 248, 232, 255))
save('item-balloon', bub)

# ---------------------------------------------------------------- interiors (Kenmi)
DECOR, BEDS, WALLS, FLOORS = K / 'house-decor/indoor-decor.png', K / 'house-decor/beds.png', K / 'houses-interiors/interior-walls.png', K / 'houses-interiors/wood-floor-tiles.png'
save('wall', cut(WALLS, 16, 64, 16, 16))
save('wall-trim', cut(WALLS, 16, 48, 16, 4))
save('floor-wood', cut(FLOORS, 32, 0, 16, 16))
save('floor-tile', cut(FLOORS, 96, 32, 32, 32))
save('bookshelf', trim(cut(K / 'house-decor/bookshelves.png', 0, 0, 16, 32)))
save('wardrobe', trim(cut(K / 'house-decor/drawers.png', 0, 96, 16, 16)))
save('bed', trim(cut(BEDS, 32, 32, 16, 32)))
save('lamp', trim(cut(K / 'house-decor/standing-lamps.png', 0, 0, 16, 32)))
save('plant', trim(cut(DECOR, 32, 96, 16, 32)))
save('window', trim(cut(K / 'house-decor/windows-single.png', 0, 0, 32, 32)))
save('table', trim(cut(K / 'house-decor/tables.png', 0, 8, 32, 24)))
save('counter-half', trim(cut(K / 'house-decor/tables.png', 0, 32, 48, 32)))
save('dresser', trim(cut(K / 'house-decor/drawers.png', 64, 48, 32, 16)))
save('rack', trim(cut(K / 'house-decor/bookshelves.png', 144, 0, 16, 32)))
deco = K / 'house-decor/placeable-decoration.png'
save('bread', trim(cut(deco, 0, 48, 16, 16)))
# The bowl of dates: Kenmi's wooden plate, with the dates drawn on so the picture shows the word.
plate = cut(deco, 112, 32, 16, 16)
DATE = {'D': (70, 28, 18, 255), 'd': (112, 52, 30, 255), 'H': (176, 102, 64, 255)}
for y, (x0, row) in {6: (6, 'HDD'), 7: (4, 'DDd.HDD'), 8: (5, 'HDD.Dd')}.items():
    for i, ch in enumerate(row):
        if ch != '.':
            plate.putpixel((x0 + i, y), DATE[ch])
save('dates', trim(plate))
# Water, for the word card: Kenmi's white bowl filled with water (the jar itself is the word for jar).
save('water-bowl', trim(cut(deco, 80, 16, 16, 16)))

# Noor's raisins: Kenmi's wooden bowl from the same sheet, heaped by hand with raisins.
bowl = cut(deco, 96, 32, 16, 16)
RAISIN = {'R': (61, 33, 51, 255), 'M': (94, 51, 70, 255), 'H': (140, 79, 99, 255)}
for y, (x0, row) in {5: (6, 'RHR'), 6: (6, 'MRM'), 7: (5, 'RHRMR'), 8: (6, 'MRH')}.items():
    for i, ch in enumerate(row):
        bowl.putpixel((x0 + i, y), RAISIN[ch])
save('raisins', trim(bowl))

# Mum's painted sign for the bedroom wall: a small framed board, its writing a painted suggestion of بيتي.
sign = Image.new('RGBA', (14, 11))
d = ImageDraw.Draw(sign)
FRAME, FRAME_LIT, PAPER, PAINT, ACCENT = (92, 52, 34, 255), (150, 94, 58, 255), (246, 228, 190, 255), (52, 30, 26, 255), (196, 98, 58, 255)
d.rectangle([0, 0, 13, 9], fill=FRAME)
d.line([(1, 1), (12, 1)], fill=FRAME_LIT)
d.rectangle([2, 2, 11, 7], fill=PAPER)
for x in range(3, 11):
    sign.putpixel((x, 5), PAINT)
for p in [(10, 4), (8, 4), (6, 4), (4, 4), (7, 3), (8, 3), (9, 7), (3, 7), (4, 7)]:
    sign.putpixel(p, PAINT)
sign.putpixel((3, 3), ACCENT)
for x in range(1, 14):
    sign.putpixel((x, 10), (0, 0, 0, 60))
save('mumsign', sign)
for n in ['jar', 'pot', 'sack', 'palm', 'palm-small', 'acacia', 'rock-big', 'well', 'flower', 'flower2', 'tuft', 'tuft2',
          'house-blue', 'house-tall', 'house-arch', 'stall-orange', 'camel-rest', 'pond9', 'rug-green', 'rug-red', 'rug-blue']:
    save(n, load(MK / f'{n}.png'))
# A whole desert rock (the mockup's rock piece was cut through the middle of one).
save('rock', trim(cut(ROOT / 'public/assets/kenmi/desert/props/desert-rocks.png', 16, 16, 16, 16)))
save('signpost', load(VR / 'signpost.png'))
oven = load(LW / 'bread-oven.png')
save('oven', oven, frames=16, frame=[oven.width // 16, oven.height])

(OUT / 'atlas.json').write_text(json.dumps(atlas, indent=1))
(OUT / 'CREDITS.txt').write_text('World and interior art: Kenmi (Cute Fantasy) and VectoRaith packs owned by Go-Go Arabic, plus approved mockup pieces cut from them.\n'
                                 'Cast: Go-Go Arabic original 16x24 characters from docs/stills/sprites.py. Oven: approved living-world sample.\n'
                                 'Not for redistribution outside the project.\n')
print(f'{len(atlas)} pieces in {OUT}')
