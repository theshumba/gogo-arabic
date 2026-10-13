"""Native 16px assets, 13 Oct Look Bible furniture/palms, measured supports, and faceless cast.
All pieces are native 16px scale (k=1). No source library files outside this folder are modified.
"""
from pathlib import Path
import json, hashlib, importlib.util, sys
from PIL import Image, ImageDraw

sys.dont_write_bytecode = True
HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[1]
K = ROOT / 'public/assets/kenmi'
MK = ROOT / 'docs/mockups/assets'
VR = ROOT / 'public/assets/vectoraith'

P = {
    'sand': '#e4a066',
    'drift': '#efd19e',
    'path': '#edd5aa',
    'worn': '#d29158',
    'soil': '#9c623e',
    'soilHi': '#b87d52',
    'stone': '#c28c63',
    'stoneHi': '#ebd1ab',
    'stoneLo': '#7d4d38',
    'ink': '#2c1815',
    'paper': '#f7ebd2',
    'wood': '#965a38',
    'woodHi': '#cc8c58',
    'woodLo': '#5e3622',
    'green': '#558c46',
    'leaf': '#8eb858',
    'shade': '#2e5c38',
    'water': '#00d1e0',
    'waterD': '#00a3a8',
    'waterL': '#7ef2ea',
    'red': '#b5493a',
    'teal': '#348a96',
    'tealLo': '#246876',
    'gold': '#deab4a',
    'night': '#1e2036',
    'void': '#16121c',
}

INK = (44, 24, 21, 255)
WOOD = (150, 90, 56, 255)
WOOD_L = (204, 140, 88, 255)
WOOD_D = (110, 62, 40, 255)
WOOD_T = (196, 132, 84, 255)

AS = {}
PROV = {}


def register(key, im, source, foot=None, surface=None, door=None, patches=None, shadow=True):
    if patches:
        for x, y, col in patches:
            im.putpixel((x, y), col)
    AS[key] = {
        'im': im,
        'foot': foot if foot is not None else [2, max(0, im.height - 7), max(1, im.width - 4), 5],
        'surface': surface,
        'door': door,
        'shadow': shadow,
    }
    PROV[key] = dict(
        source=source,
        nativeSize=list(im.size),
        footprint=AS[key]['foot'],
        surface=surface,
        door=door,
    )
    return im


def load(key, path, crop=None, foot=None, surface=None, door=None, patches=None, shadow=True):
    src = Image.open(path).convert('RGBA')
    im = src.crop((crop[0], crop[1], crop[0] + crop[2], crop[1] + crop[3])) if crop else src.copy()
    if crop:
        assert crop[0] + crop[2] <= src.width and crop[1] + crop[3] <= src.height, key
    register(key, im, str(path.relative_to(ROOT)), foot, surface, door, patches, shadow=shadow)
    PROV[key].update(
        sourceSize=list(src.size),
        crop=crop,
        sha256=hashlib.sha256(path.read_bytes()).hexdigest(),
        licence=(
            'Owned Kenmi, licence register categories.kenmi'
            if 'kenmi' in str(path) or '/mockups/' in str(path)
            else 'Owned VectoRaith, licence register named pack'
        ),
        patches=patches,
    )
    return im


def orig(key, w, h, fn, foot=None, surface=None, door=None, shadow=True):
    im = Image.new('RGBA', (w, h), (0, 0, 0, 0))
    fn(ImageDraw.Draw(im), im)
    register(key, im, 'Original native 16px Look Bible drawing in art.py', foot, surface, door, shadow=shadow)
    return im


# 1. Existing approved mockup & Kenmi cuts
for key in [
    'palm', 'palm-small', 'acacia', 'pot', 'jar', 'sack', 'well',
    'flower', 'flower2', 'tuft', 'tuft2',
    'house-blue', 'house-arch', 'house-tall', 'house-big',
    'rug-red', 'rug-green', 'rug-blue',
    'tent', 'obelisk', 'wheat', 'corn', 'carrot', 'scarecrow',
    'pond9', 'tile-pave', 'tile-grass', 'tile-deck'
]:
    im = Image.open(MK / (key + '.png'))
    w, h = im.size
    foot = None
    door = None
    has_shadow = key not in ['flower', 'flower2', 'tuft', 'tuft2', 'rug-red', 'rug-green', 'rug-blue', 'pond9', 'tile-pave', 'tile-grass', 'tile-deck', 'wheat', 'corn', 'carrot']
    if key in ['palm', 'palm-small']:
        foot = [w // 2 - 3, h - 19, 6, 9]
    if key == 'acacia':
        foot = [w // 2 - 5, h - 22, 10, 12]
    if key.startswith('house'):
        foot = [6, h - 30, w - 12, 27]
        door = [w // 2, h - 1]
    if key == 'house-blue':
        door = [40, h - 1]
    if key == 'tent':
        foot = [5, h - 24, w - 10, 22]
        door = [w // 2, h - 1]
    load(key, MK / (key + '.png'), foot=foot, door=door, shadow=has_shadow)

# 2. Owned VectoRaith native 16px cuts
for key in [
    'house-small', 'house-b', 'big-house', 'fruit-shop', 'shop-2story',
    'tavern', 'mosque', 'minaret', 'arch-big', 'fountain', 'lamp-post',
    'potted-palm', 'bench', 'signboard', 'water-tub', 'bucket', 'hedge',
    'crate-fruit-1', 'crate-fruit-2', 'crate-fruit-3', 'cart', 'cart-covered',
    'pillar', 'signpost', 'banner'
]:
    im = Image.open(VR / (key + '.png'))
    w, h = im.size
    building = key in ['house-small', 'house-b', 'big-house', 'fruit-shop', 'shop-2story', 'tavern', 'mosque', 'minaret']
    foot = [3, h - 27, w - 6, 25] if building else None
    door = ([w // 2, h - 1] if building and key != 'minaret' else None)
    if key in ['house-small', 'house-b']:
        door = [20, h - 1]
    if key == 'mosque':
        door = [40, h - 1]
    if key == 'fountain':
        foot = [6, h - 24, w - 12, 21]
    if key == 'lamp-post':
        foot = [3, h - 6, 7, 5]
    load('vr-' + key, VR / (key + '.png'), foot=foot, door=door)

# 3. Native Kenmi sheet cuts
for key, file, box, foot, sh in [
    ('palm-wide', 'desert/props/palm-tree-2.png', (32, 0, 32, 48), [12, 31, 7, 9], True),
    ('palm-tall', 'desert/props/palm-tree-1.png', (48, 0, 48, 64), [21, 32, 6, 10], True),
    ('rock', 'desert/props/desert-rocks.png', (0, 0, 16, 16), [3, 8, 10, 5], True),
    ('rock2', 'desert/props/desert-rocks.png', (19, 4, 10, 9), [0, 5, 10, 4], False),
    ('rock-big', 'desert/props/desert-rocks.png', (32, 0, 32, 32), [4, 18, 24, 10], True),
    ('cactus', 'desert/props/cactus.png', (32, 0, 32, 32), [10, 23, 13, 7], True),
    ('reed', 'base/outdoor-decoration/outdoor-decor-animations/water-decor-animations/water-plants/cattail-1-anim.png', (0, 0, 16, 16), [0, 0, 0, 0], False),
    ('lily', 'base/outdoor-decoration/outdoor-decor-animations/water-decor-animations/water-plants/lillypad-green-1-anim.png', (0, 0, 16, 16), [0, 0, 0, 0], False),
    ('trough', 'base/outdoor-decoration/water-troughs.png', (16, 0, 32, 16), [2, 8, 28, 7], True),
    ('hay', 'base/outdoor-decoration/hay-bales.png', (0, 0, 16, 16), [2, 8, 12, 6], True),
    ('barrel', 'base/outdoor-decoration/barrels.png', (0, 0, 16, 32), [2, 22, 12, 7], True),
    ('shelf-single', 'base/buildings/house-decor/indoor-decor.png', (32, 64, 16, 32), [1, 20, 14, 11], True),
    ('shelf-wide', 'base/buildings/house-decor/bookshelves.png', (16, 0, 32, 32), [2, 20, 28, 11], True),
    ('clock', 'base/buildings/house-decor/indoor-decor.png', (0, 64, 16, 32), [1, 20, 14, 11], True),
    ('chest-wood', 'base/buildings/house-decor/indoor-decor.png', (80, 16, 16, 16), [1, 8, 14, 8], True),
    ('plant-pot', 'base/buildings/house-decor/indoor-decor.png', (64, 112, 16, 16), [4, 11, 8, 4], True),
    ('potted-tree', 'base/buildings/house-decor/indoor-decor.png', (32, 96, 16, 32), [3, 22, 10, 8], True),
    ('stool-wood', 'base/buildings/house-decor/chairs.png', (160, 48, 16, 16), [2, 8, 12, 7], True),
    ('floor', 'base/buildings/houses-interiors/wood-floor-tiles.png', (32, 0, 16, 16), [0, 0, 0, 0], False),
    ('wall', 'base/buildings/houses-interiors/interior-walls.png', (16, 64, 16, 16), [0, 0, 0, 0], False),
    ('cliff', 'desert/tiles/desert-cliff-tiles-1.png', (32, 32, 16, 48), [0, 0, 16, 48], False),
    ('cliff-top', 'desert/tiles/desert-cliff-tiles-1.png', (32, 0, 16, 32), [0, 0, 16, 32], False),
    ('waterfall', 'desert/tiles/desert-cliff-waterfall-1.png', (0, 0, 48, 96), [0, 0, 0, 0], False),
    ('cave', 'base/tiles/cliff/stone-cliff-1-cave-entrance.png', (0, 0, 48, 48), [0, 0, 0, 0], False),
]:
    load(key, K / file, box, foot, shadow=sh)

# 4. Existing Kenmi animals with facial pixels patched to adjacent coat colour (no faces rule)
load(
    'camel',
    K / 'desert/animals/camel/camel-1.png',
    (0, 0, 48, 32),
    [14, 22, 19, 6],
    patches=[(11, 7, (230, 156, 105, 255)), (12, 7, (230, 156, 105, 255)), (8, 9, (230, 156, 105, 255))],
)
load(
    'camel-rest',
    MK / 'camel-rest.png',
    None,
    [6, 8, 24, 9],
    patches=[(6, 5, (230, 156, 105, 255)), (7, 5, (230, 156, 105, 255))],
)
load(
    'chicken',
    K / 'base/animals/chicken/chicken-01.png',
    (0, 0, 32, 32),
    [11, 20, 8, 3],
    patches=[(14, 14, (255, 255, 255, 255)), (14, 15, (255, 255, 255, 255))],
)
load(
    'sheep',
    K / 'base/animals/sheep/sheep-01.png',
    (0, 0, 32, 32),
    [9, 19, 14, 3],
    patches=[(9, 12, (71, 71, 71, 255)), (12, 12, (71, 71, 71, 255)), (9, 13, (71, 71, 71, 255)), (12, 13, (71, 71, 71, 255))],
)

# 5. Approved cast (18 base + 6 additional distinct Oasis villagers = 24 faceless cast members)
spec = importlib.util.spec_from_file_location('approved_cast', ROOT / 'docs/stills/sprites.py')
cast = importlib.util.module_from_spec(spec)
spec.loader.exec_module(cast)

cast.G_CAST.update({
    'saeed': dict(
        name='Saeed', note='master baker · ochre kufi', head='kufi', body='thobe', skin='tan',
        h=(204, 142, 72), H=(148, 92, 42), g=(242, 232, 206), G=(196, 178, 144),
        extras=['belt'], p=(156, 82, 52)
    ),
    'huda': dict(
        name='Ustadha Huda', note='kuttab teacher · teal khimar', head='hijab', body='abaya', skin='medium',
        h=(48, 114, 104), H=(32, 78, 72), g=(118, 84, 66), G=(82, 58, 46),
        extras=['khimar']
    ),
    'amina': dict(
        name='Amina', note='manuscript scribe · indigo shayla', head='shayla', body='dress', skin='dark',
        h=(88, 104, 162), H=(54, 66, 114), g=(216, 158, 86), G=(164, 110, 52),
        extras=['tail', 'belt'], p=(246, 224, 170)
    ),
    'salim': dict(
        name='Salim', note='grove irrigator · wrapped turban', head='turban', body='tunic', skin='deep',
        h=(198, 186, 138), H=(148, 134, 88), g=(108, 138, 70), G=(72, 98, 46)
    ),
    'zayd': dict(
        name='Zayd', note='potter & water carrier · red shemagh', head='shemagh', body='tunic', skin='light',
        h=(244, 236, 224), H=(198, 186, 166), g=(144, 96, 68), G=(104, 68, 46),
        p=(178, 58, 48), extras=['pattern', 'belt']
    ),
    'halima': dict(
        name='Halima', note='spice & herb seller · patterned hijab', head='hijab', body='dress', skin='tan',
        h=(176, 74, 62), H=(128, 48, 40), g=(72, 124, 112), G=(48, 88, 80),
        p=(238, 198, 108), extras=['pattern', 'pinned']
    ),
})

for key in cast.G_CAST:
    for direction in ['down', 'up', 'left', 'right']:
        im = cast.cast_sprite(key, 'side' if direction in ['left', 'right'] else direction)
        if direction == 'left':
            im = im.transpose(Image.Transpose.FLIP_LEFT_RIGHT)
        register('person-' + key + '-' + direction, im, 'docs/stills/sprites.py G_CAST ' + key, [4, 19, 8, 4])

# 6. Approved 1 Oct living-world original samples
for key, name, size in [('oven', 'bread-oven', (32, 48)), ('loom', 'weaving-loom', (32, 40)), ('laundry', 'laundry-line', (48, 32))]:
    path = ROOT / 'docs/stills-living-world/out/original-assets' / (name + '.png')
    load(key, path, (0, 0, *size), foot=[3, size[1] - 12, size[0] - 6, 9])
    PROV[key]['licence'] = 'Gogo original, approved 1 October samples'


# ==============================================================================
# 7. 13 Oct 2026 Look Bible Original Native 16px Kit
#    - Tall Date Palms (2.5 people tall: 38x62 and 34x56, dark 1px outline, dates)
#    - Proportioned Furniture checked against the 16x24 person (bed 26x40, desk 38x26,
#      drawers 16x18, long counter 48x20, readable painting 34x24, calligraphy 36x22,
#      stairwell 30x26, arched window 20x28)
#    - True-scale outlined small items (book, ink, candle, jug, cup, bread, dates, dallah)
# ==============================================================================

def _draw_tall_date_palm(d, im, w=38, h=62, lean=2):
    """Look Bible Section 2: Date palm standing ~2.5 people tall (38x62 px) with
    ringed curved trunk, golden date bunches, shaded underside and lit upper fronds."""
    cx = w // 2
    ty_top = 18
    ty_bot = h - 4
    # Trunk with 1px dark outline and warm ringed segments
    for y in range(ty_top, ty_bot):
        t = (y - ty_top) / max(1, (ty_bot - ty_top))
        curve = round(lean * (1.0 - (2 * t - 1) ** 2))
        tx = cx + curve
        rad = 2 if t < 0.65 else 3
        d.line((tx - rad - 1, y, tx + rad + 1, y), fill=INK)
        ring = (y // 3) % 2 == 0
        body = (146, 88, 52, 255) if ring else (122, 70, 42, 255)
        hi = (182, 116, 72, 255) if ring else (154, 94, 56, 255)
        d.line((tx - rad, y, tx + rad, y), fill=body)
        d.point((tx - rad, y), fill=hi)
    # Root base flare
    bx = cx
    d.rectangle((bx - 4, ty_bot - 2, bx + 4, ty_bot), fill=INK)
    d.rectangle((bx - 3, ty_bot - 2, bx + 3, ty_bot - 1), fill=(122, 70, 42, 255))

    top_x = cx + round(lean * 0.3)
    # Lower shaded fronds
    G_DARK = (34, 84, 46, 255)
    G_MID = (56, 122, 62, 255)
    G_HI = (94, 162, 78, 255)
    G_SUN = (132, 192, 92, 255)

    fronds_back = [
        [(top_x, 16), (top_x - 14, 21), (top_x - 17, 26), (top_x - 9, 22)],
        [(top_x, 16), (top_x + 14, 21), (top_x + 17, 26), (top_x + 9, 22)],
        [(top_x, 14), (top_x - 10, 6), (top_x - 15, 9), (top_x - 6, 13)],
        [(top_x, 14), (top_x + 10, 6), (top_x + 15, 9), (top_x + 6, 13)],
    ]
    for poly in fronds_back:
        d.polygon(poly, fill=G_DARK, outline=INK)

    # Golden date clusters hanging under crown
    for dx in (-4, 3):
        d.rectangle((top_x + dx - 2, 17, top_x + dx + 2, 22), fill=INK)
        for py in range(18, 22):
            for px_i in range(top_x + dx - 1, top_x + dx + 2):
                d.point((px_i, py), fill=(218, 152, 54, 255) if (px_i + py) % 2 == 0 else (176, 108, 36, 255))

    # Main arching fronds with lit upper ridges
    fronds_main = [
        [(top_x, 14), (top_x - 9, 10), (top_x - 17, 14), (top_x - 18, 19), (top_x - 11, 16), (top_x - 4, 15)],
        [(top_x, 14), (top_x + 9, 10), (top_x + 17, 14), (top_x + 18, 19), (top_x + 11, 16), (top_x + 4, 15)],
        [(top_x, 12), (top_x - 6, 4), (top_x - 13, 4), (top_x - 14, 8), (top_x - 7, 9), (top_x - 2, 12)],
        [(top_x, 12), (top_x + 6, 4), (top_x + 13, 4), (top_x + 14, 8), (top_x + 7, 9), (top_x + 2, 12)],
        [(top_x, 12), (top_x - 3, 2), (top_x, 0), (top_x + 3, 2), (top_x + 2, 10), (top_x - 2, 10)],
    ]
    for poly in fronds_main:
        d.polygon(poly, fill=G_MID, outline=INK)
    # Lit top highlights (top-left light source)
    d.line([(top_x - 3, 11), (top_x - 11, 11), (top_x - 16, 14)], fill=G_HI, width=2)
    d.line([(top_x + 3, 11), (top_x + 10, 11), (top_x + 15, 14)], fill=G_HI, width=1)
    d.line([(top_x - 2, 8), (top_x - 8, 5), (top_x - 12, 5)], fill=G_SUN, width=2)
    d.line([(top_x + 2, 8), (top_x + 8, 5), (top_x + 12, 5)], fill=G_HI, width=1)
    d.line([(top_x, 2), (top_x - 1, 8)], fill=G_SUN, width=2)


orig('palm-royal', 38, 62, lambda d, im: _draw_tall_date_palm(d, im, 38, 62, 2), [15, 52, 8, 8])
orig('palm-date', 34, 56, lambda d, im: _draw_tall_date_palm(d, im, 34, 56, -2), [13, 46, 8, 8])


def _bed_big(d, im):
    """Look Bible single bed 26x40: headboard, pillow, turned-down sheet, teal quilt with gold border."""
    d.rectangle([0, 0, 25, 39], fill=INK)
    d.rectangle([1, 1, 24, 7], fill=WOOD)
    d.line([(1, 1), (24, 1)], fill=WOOD_L)
    for x in (4, 9, 14, 19):
        d.line([(x, 3), (x, 6)], fill=WOOD_D)
    d.rectangle([2, 8, 23, 36], fill=(238, 234, 226, 255))
    d.rectangle([5, 9, 20, 15], fill=(250, 248, 242, 255))
    d.line([(5, 15), (20, 15)], fill=(206, 200, 192, 255))
    d.rectangle([4, 9, 4, 14], fill=INK)
    d.rectangle([21, 9, 21, 14], fill=INK)
    d.line([(5, 8), (20, 8)], fill=INK)
    d.rectangle([2, 17, 23, 19], fill=(244, 240, 232, 255))
    d.line([(2, 19), (23, 19)], fill=(206, 200, 192, 255))
    d.rectangle([2, 20, 23, 35], fill=(52, 138, 150, 255))
    d.rectangle([2, 20, 3, 35], fill=(36, 104, 118, 255))
    d.rectangle([22, 20, 23, 35], fill=(36, 104, 118, 255))
    d.rectangle([5, 22, 20, 33], outline=(214, 168, 72, 255))
    for x in range(8, 19, 5):
        for y in (25, 30):
            d.point([(x, y), (x - 1, y + 1), (x + 1, y + 1), (x, y + 2)], fill=(214, 168, 72, 255))
    d.rectangle([1, 35, 24, 38], fill=WOOD)
    d.line([(1, 35), (24, 35)], fill=WOOD_L)
    d.rectangle([0, 0, 2, 39], fill=INK)
    d.rectangle([23, 0, 25, 39], fill=INK)
    d.line([(1, 0), (1, 38)], fill=WOOD_D)
    d.line([(24, 0), (24, 38)], fill=WOOD_D)


orig('bed-big', 26, 40, _bed_big, [1, 10, 24, 29])


def _desk_big(d, im):
    """Look Bible writing desk 38x26: top surface, front drawer bank, knee space, legs."""
    d.rectangle([0, 0, 37, 21], fill=INK)
    d.rectangle([1, 1, 36, 9], fill=WOOD_T)
    d.line([(1, 1), (36, 1)], fill=(224, 164, 110, 255))
    d.line([(1, 9), (36, 9)], fill=WOOD_D)
    d.rectangle([1, 10, 36, 20], fill=WOOD)
    d.rectangle([4, 11, 23, 20], fill=(70, 40, 30, 255))
    d.rectangle([26, 11, 35, 15], outline=WOOD_D)
    d.rectangle([26, 16, 35, 20], outline=WOOD_D)
    d.point([(30, 13), (31, 13), (30, 18), (31, 18)], fill=(232, 196, 110, 255))
    d.rectangle([1, 21, 3, 25], fill=INK)
    d.rectangle([2, 21, 2, 24], fill=WOOD_D)
    d.rectangle([34, 21, 36, 25], fill=INK)
    d.rectangle([35, 21, 35, 24], fill=WOOD_D)


orig('desk-big', 38, 26, _desk_big, [1, 12, 36, 13], surface=[2, -4, 34, 14])


def _drawers_small(d, im):
    """Look Bible bedside drawers 16x18."""
    d.rectangle([0, 0, 15, 16], fill=INK)
    d.rectangle([1, 1, 14, 5], fill=WOOD_T)
    d.line([(1, 1), (14, 1)], fill=(224, 164, 110, 255))
    d.rectangle([1, 6, 14, 15], fill=WOOD)
    d.line([(2, 10), (13, 10)], fill=WOOD_D)
    d.point([(7, 8), (8, 8), (7, 13), (8, 13)], fill=(232, 196, 110, 255))
    d.rectangle([1, 16, 2, 17], fill=INK)
    d.rectangle([13, 16, 14, 17], fill=INK)


orig('drawers-small', 16, 18, _drawers_small, [1, 8, 14, 9], surface=[0, -4, 16, 14])


def _counter_long(d, im):
    """Bakery / shop / library counter 48x20 with panelled front and deep top surface."""
    d.rectangle([0, 0, 47, 18], fill=INK)
    d.rectangle([1, 1, 46, 8], fill=WOOD_T)
    d.line([(1, 1), (46, 1)], fill=(228, 170, 116, 255))
    d.line([(1, 8), (46, 8)], fill=WOOD_D)
    d.rectangle([1, 9, 46, 17], fill=WOOD)
    for x in (3, 17, 31):
        d.rectangle([x, 10, x + 11, 16], outline=WOOD_D)
    d.rectangle([1, 18, 4, 19], fill=INK)
    d.rectangle([43, 18, 46, 19], fill=INK)


orig('counter-long', 48, 20, _counter_long, [1, 9, 46, 10], surface=[2, -4, 44, 14])


def _table(d, im):
    d.rectangle((2, 10, 4, 17), fill=WOOD_D)
    d.rectangle((29, 10, 31, 17), fill=WOOD_D)
    d.rectangle((0, 0, 33, 12), fill=WOOD, outline=INK)
    d.rectangle((1, 1, 32, 8), fill=WOOD_T)
    d.line((1, 1, 32, 1), fill=WOOD_L)
    d.line((1, 9, 32, 9), fill=WOOD_D)


orig('table', 34, 18, _table, [1, 8, 32, 9], surface=[2, -4, 30, 14])


def _majlis_cushion(d, im):
    d.rectangle([0, 1, 13, 9], fill=INK)
    d.rectangle([1, 2, 12, 8], fill=(176, 62, 50, 255))
    d.line([(2, 2), (11, 2)], fill=(214, 96, 78, 255))
    d.rectangle([3, 4, 10, 6], outline=(232, 188, 92, 255))


orig('cushion', 14, 10, _majlis_cushion, [0, 0, 0, 0], shadow=False)


def _painting_oasis(d, im):
    """Look Bible bedroom painting 34x24: house, palm, dune, sun."""
    F, w, wl = (44, 24, 21, 255), (150, 92, 48, 255), (196, 136, 74, 255)
    d.rectangle([0, 0, 33, 23], fill=F)
    d.rectangle([1, 1, 32, 22], fill=w)
    d.line([(1, 1), (32, 1)], fill=wl)
    d.line([(1, 1), (1, 22)], fill=wl)
    d.rectangle([3, 3, 30, 20], fill=(250, 214, 150, 255))
    d.rectangle([3, 3, 30, 7], fill=(242, 186, 120, 255))
    d.ellipse([22, 5, 27, 10], fill=(253, 236, 140, 255))
    d.point([(24, 4)], fill=(253, 236, 140, 255))
    d.polygon([(3, 15), (12, 12), (22, 14), (30, 12), (30, 20), (3, 20)], fill=(228, 160, 102, 255))
    d.rectangle([3, 17, 30, 20], fill=(211, 143, 88, 255))
    d.rectangle([14, 11, 23, 17], fill=(236, 196, 140, 255))
    d.rectangle([13, 10, 24, 11], fill=(150, 92, 48, 255))
    d.rectangle([17, 14, 19, 17], fill=(110, 62, 36, 255))
    d.rectangle([21, 13, 22, 14], fill=(60, 120, 150, 255))
    for x, y in [(8, 17), (8, 16), (8, 15), (9, 14), (9, 13), (9, 12), (10, 11), (10, 10)]:
        d.point([(x, y)], fill=(110, 62, 36, 255))
        d.point([(x + 1, y)], fill=(140, 84, 48, 255))
    G, g = (36, 96, 52, 255), (62, 137, 72, 255)
    d.polygon([(10, 9), (4, 9), (5, 8), (9, 7)], fill=g)
    d.polygon([(11, 9), (17, 10), (16, 8), (12, 7)], fill=g)
    d.polygon([(10, 9), (6, 12), (5, 11), (8, 8)], fill=G)
    d.polygon([(11, 9), (15, 13), (16, 12), (12, 8)], fill=G)
    d.rectangle([9, 8, 11, 9], fill=(150, 90, 50, 255))


orig('painting-oasis', 34, 24, _painting_oasis, [0, 0, 0, 0], shadow=False)


def _calligraphy_board(d, im):
    """Look Bible readable wall board 36x22 for the library/kuttab."""
    d.rectangle([0, 0, 35, 21], fill=INK)
    d.rectangle([1, 1, 34, 20], fill=WOOD)
    d.line([(1, 1), (34, 1)], fill=WOOD_L)
    d.rectangle([3, 3, 32, 18], fill=(36, 84, 92, 255))
    d.rectangle([4, 4, 31, 17], outline=(218, 172, 78, 255))
    # Large high-contrast pixel calligraphy strokes (7px tall, 2px thick)
    gold = (248, 214, 122, 255)
    d.rectangle([25, 7, 26, 14], fill=gold)  # Alif
    d.rectangle([18, 9, 22, 13], outline=gold)  # Qaf loop
    d.rectangle([14, 12, 18, 13], fill=gold)
    d.line([(14, 13), (12, 15)], fill=gold, width=2)  # Ra
    d.rectangle([8, 7, 9, 14], fill=gold)  # Alif
    d.point([(20, 7), (22, 7), (8, 5)], fill=gold)


orig('calligraphy-board', 36, 22, _calligraphy_board, [0, 0, 0, 0], shadow=False)


def _arch_window(d, im):
    """Look Bible arched window 20x28."""
    F, Fl, glass, glass2 = (92, 52, 36, 255), (176, 112, 68, 255), (150, 214, 236, 255), (118, 188, 222, 255)
    d.rectangle([2, 8, 17, 25], fill=F)
    d.ellipse([2, 0, 17, 16], fill=F)
    d.rectangle([4, 9, 15, 23], fill=glass)
    d.ellipse([4, 2, 15, 14], fill=glass)
    d.rectangle([4, 16, 15, 23], fill=glass2)
    d.line([(9, 3), (9, 23)], fill=F)
    d.line([(10, 3), (10, 23)], fill=Fl)
    d.line([(4, 14), (15, 14)], fill=F)
    d.point([(6, 6), (7, 5), (13, 10)], fill=(232, 248, 252, 255))
    d.rectangle([0, 24, 19, 27], fill=Fl)
    d.line([(0, 27), (19, 27)], fill=F)


orig('arch-window', 20, 28, _arch_window, [0, 0, 0, 0], shadow=False)


def _stair_well(d, im):
    """Look Bible stairs down 30x26, flipped so open side faces left."""
    K_c, ML, MD, GR, VOID_c, ST, SR, SD = (
        (31, 31, 31, 255), (119, 199, 159, 255), (71, 119, 95, 255), (127, 127, 127, 255),
        (71, 71, 87, 255), (183, 160, 120, 255), (150, 122, 84, 255), (96, 70, 40, 255)
    )
    tmp = Image.new('RGBA', (30, 26), (0, 0, 0, 0))
    td = ImageDraw.Draw(tmp)
    td.rectangle([0, 0, 29, 25], fill=K_c)
    td.rectangle([1, 1, 28, 24], fill=ML)
    td.rectangle([5, 4, 28, 6], fill=MD)
    td.rectangle([5, 19, 28, 21], fill=MD)
    td.rectangle([4, 4, 5, 21], fill=MD)
    td.rectangle([6, 7, 28, 8], fill=GR)
    td.rectangle([6, 9, 28, 18], fill=VOID_c)
    for i in range(6):
        x0 = 8 + i * 3
        top = 17 - i * 2
        td.rectangle([x0, top, 28, 18], fill=ST)
        td.line([(x0, top), (x0, 18)], fill=SR)
        td.line([(x0 + 1, top), (x0 + 1, 18)], fill=SD if i % 2 else SR)
    td.rectangle([27, 9, 28, 18], fill=SR)
    td.rectangle([1, 22, 28, 23], fill=GR)
    td.line([(1, 24), (28, 24)], fill=K_c)
    td.rectangle([28, 9, 29, 18], fill=(0, 0, 0, 0))
    flipped = tmp.transpose(Image.Transpose.FLIP_LEFT_RIGHT)
    im.paste(flipped, (0, 0))


orig('stair-well', 30, 26, _stair_well, [0, 0, 0, 0], shadow=False)


def _stair_mat(d, im):
    K_c = (31, 31, 31, 255)
    d.rectangle([0, 0, 13, 21], fill=K_c)
    for y in range(1, 21):
        d.line([(1, y), (12, y)], fill=(223, 87, 63, 255) if (y // 3) % 2 else (199, 63, 55, 255))
    for x in (2, 6, 10):
        d.rectangle([x, 1, x + 1, 2], fill=K_c)
        d.rectangle([x, 19, x + 1, 20], fill=K_c)


orig('stair-mat', 14, 22, _stair_mat, [0, 0, 0, 0], shadow=False)


# True-scale outlined small items (3 to 9 px, always placed on furniture surfaces)
def _book(d, im):
    d.rectangle([0, 1, 8, 5], fill=(120, 40, 36, 255))
    d.rectangle([1, 0, 3, 4], fill=(246, 240, 224, 255))
    d.rectangle([5, 0, 7, 4], fill=(246, 240, 224, 255))
    d.line([(4, 0), (4, 4)], fill=(150, 120, 100, 255))
    d.line([(2, 2), (3, 2)], fill=(150, 140, 130, 255))
    d.line([(5, 2), (6, 2)], fill=(150, 140, 130, 255))


orig('book', 9, 6, _book, [0, 0, 0, 0], shadow=False)


def _candle(d, im):
    d.point([(2, 0)], fill=(255, 220, 110, 255))
    d.point([(2, 1)], fill=(250, 150, 60, 255))
    d.rectangle([1, 2, 3, 5], fill=(246, 238, 214, 255))
    d.line([(3, 2), (3, 5)], fill=(214, 200, 170, 255))
    d.rectangle([0, 6, 4, 7], fill=(200, 150, 60, 255))
    d.line([(0, 7), (4, 7)], fill=(140, 96, 40, 255))


orig('candle', 5, 8, _candle, [0, 0, 0, 0], shadow=False)


def _ink(d, im):
    d.line([(3, 0), (1, 4)], fill=(240, 236, 228, 255))
    d.rectangle([2, 4, 4, 6], fill=(40, 40, 60, 255))


orig('ink', 5, 7, _ink, [0, 0, 0, 0], shadow=False)


def _jug(d, im):
    d.rectangle([1, 0, 3, 1], fill=INK)
    d.rectangle([1, 2, 4, 8], fill=INK)
    d.rectangle([2, 1, 2, 1], fill=(196, 110, 70, 255))
    d.rectangle([2, 3, 3, 7], fill=(196, 110, 70, 255))
    d.line([(2, 3), (2, 7)], fill=(222, 144, 96, 255))
    d.line([(5, 3), (6, 4)], fill=INK)
    d.line([(6, 5), (5, 6)], fill=INK)


orig('jug', 7, 9, _jug, [0, 0, 0, 0], shadow=False)


def _cup(d, im):
    d.rectangle([0, 0, 3, 3], fill=INK)
    d.rectangle([1, 1, 2, 2], fill=(196, 110, 70, 255))
    d.point([(1, 1)], fill=(120, 60, 40, 255))


orig('cup', 4, 4, _cup, [0, 0, 0, 0], shadow=False)


def _bread(d, im):
    d.ellipse((0, 0, 7, 4), fill='#dda15f', outline='#2c1815')
    d.line((2, 1, 2, 2), fill='#f5d093')
    d.line((5, 1, 5, 2), fill='#f5d093')


orig('bread', 8, 5, _bread, [0, 0, 0, 0], shadow=False)


def _dough(d, im):
    d.ellipse((0, 0, 7, 4), fill='#f5e4c1', outline='#7d4d38')
    d.point([(3, 2), (5, 2)], fill='#fff5db')


orig('dough', 8, 5, _dough, [0, 0, 0, 0], shadow=False)


def _dallah(d, im):
    """Brass Arabic coffee pot (dallah) 9x11, outlined."""
    d.rectangle([3, 1, 5, 2], fill=INK)
    d.rectangle([2, 3, 6, 9], fill=INK)
    d.rectangle([3, 3, 5, 8], fill=(224, 174, 72, 255))
    d.line([(3, 3), (3, 8)], fill=(248, 212, 118, 255))
    d.point([(4, 0)], fill=(224, 174, 72, 255))
    d.line([(1, 4), (0, 6)], fill=INK)
    d.point([(1, 5)], fill=(224, 174, 72, 255))
    d.line([(7, 4), (8, 7), (7, 8)], fill=INK)


orig('dallah', 9, 11, _dallah, [0, 0, 0, 0], shadow=False)


def _tray(d, im):
    d.rectangle((0, 0, 17, 9), fill=P['woodLo'], outline=INK)
    d.rectangle((1, 1, 16, 7), fill=P['gold'])
    for x in [3, 7, 11, 14]:
        d.ellipse((x, 2, x + 2, 5), fill='#7d4935')
        d.point((x, 2), fill='#ad704a')


orig('dates', 18, 10, _tray, [0, 0, 0, 0], shadow=False)


def _smallbasket(d, im):
    d.rectangle((1, 3, 12, 10), fill='#b5824c', outline=INK)
    d.arc((2, 0, 11, 6), 180, 360, fill=INK)
    for y in [5, 8]:
        d.line((2, y, 11, y), fill=P['gold'])


orig('basket', 14, 12, _smallbasket, [1, 6, 12, 5])


def _sack(d, im):
    d.ellipse((1, 3, 12, 14), fill='#d5bd8c', outline=INK)
    d.line((4, 3, 9, 3), fill=P['wood'])
    d.rectangle((4, 1, 9, 3), fill=P['woodHi'])
    d.line((3, 6, 3, 10), fill=P['paper'])


orig('flour', 14, 16, _sack, [2, 9, 10, 6])


def _waypost(d, im):
    d.rectangle((0, 0, 23, 9), fill=P['wood'], outline=INK)
    d.rectangle((10, 10, 13, 20), fill=P['woodLo'], outline=INK)
    d.line((2, 2, 21, 2), fill=P['woodHi'])
    d.polygon([(5, 5), (15, 5), (13, 3), (18, 5), (13, 7), (15, 5)], fill=P['paper'])


orig('waypost', 24, 21, _waypost, [10, 17, 4, 4])


def _stool(d, im):
    d.rectangle((2, 4, 3, 9), fill=P['woodLo'])
    d.rectangle((9, 4, 10, 9), fill=P['woodLo'])
    d.rectangle((0, 0, 12, 5), fill=P['woodHi'], outline=INK)


orig('stool', 13, 10, _stool, [1, 4, 11, 6], [1, 1, 10, 3])


def _sluice(d, im):
    for x in [0, 36]:
        d.rectangle((x, 0, x + 5, 24), fill=P['wood'], outline=INK)
        d.rectangle((x + 1, 2, x + 4, 4), fill=P['gold'])
    d.rectangle((3, 4, 38, 7), fill=P['woodHi'], outline=INK)
    d.rectangle((10, 8, 31, 19), fill=P['wood'], outline=INK)
    d.line((12, 11, 29, 11), fill=P['woodHi'])


orig('sluice', 42, 26, _sluice, [0, 17, 6, 8])


def _post_lamp(d, im):
    d.rectangle((2, 0, 4, 40), fill=P['woodLo'], outline=INK)
    d.line((4, 1, 16, 1), fill=INK, width=2)
    d.line((16, 1, 16, 6), fill=INK)
    d.polygon([(12, 7), (19, 7), (20, 9), (19, 18), (16, 21), (12, 18), (11, 9)], fill=INK)
    d.rectangle((13, 9, 18, 17), fill=P['gold'])
    d.rectangle((15, 10, 16, 16), fill=P['paper'])
    d.rectangle((0, 39, 6, 42), fill=P['stoneLo'], outline=INK)


orig('post-lamp', 22, 44, _post_lamp, [0, 39, 7, 4])


def _tack(d, im):
    d.rectangle((1, 0, 3, 21), fill=P['woodLo'], outline=INK)
    d.line((3, 3, 15, 3), fill=P['woodLo'], width=2)
    d.arc((6, 4, 14, 16), 0, 340, fill=P['gold'], width=2)


orig('tack', 18, 24, _tack, [1, 19, 3, 4])


def _shovel(d, im):
    d.line((5, 0, 5, 18), fill=P['woodLo'], width=2)
    d.polygon([(1, 16), (8, 16), (8, 21), (5, 25), (1, 21)], fill='#748584', outline=INK)
    d.line((2, 1, 8, 1), fill=P['woodLo'])


orig('shovel', 11, 26, _shovel, [1, 19, 8, 6])


def _fence(d, im):
    for x in [0, 16, 32]:
        d.rectangle((x, 0, x + 3, 14), fill=P['woodLo'], outline=INK)
        d.point((x + 1, 1), fill=P['woodHi'])
    for y in [4, 10]:
        d.rectangle((1, y, 34, y + 2), fill=P['woodHi'])
        d.line((1, y + 2, 34, y + 2), fill=INK)


orig('fence', 36, 16, _fence, [0, 11, 36, 4])


def _archruin(d, im):
    for x in [0, 49]:
        d.rectangle((x, 0, x + 14, 63), fill=P['stone'], outline=INK)
        for y in range(6, 63, 10):
            d.line((x + 1, y, x + 13, y), fill=P['stoneLo'])
            d.line((x + 2, y + 1, x + 12, y + 1), fill=P['stoneHi'])
    d.rectangle((5, 0, 59, 13), fill=P['stone'], outline=INK)
    d.rectangle((15, 1, 48, 4), fill=P['stoneHi'])


orig('ruin-gate', 64, 66, _archruin, [0, 49, 15, 15], door=[32, 64])


def export_derived():
    for key in [
        'palm-royal', 'palm-date', 'bed-big', 'desk-big', 'drawers-small',
        'counter-long', 'painting-oasis', 'calligraphy-board', 'arch-window',
        'stair-well', 'stair-mat', 'camel', 'chicken', 'sheep',
        'bread', 'dough', 'book', 'ink', 'candle', 'jug', 'cup', 'dallah',
        'dates', 'basket', 'flour', 'table', 'post-lamp', 'sluice', 'waypost', 'ruin-gate'
    ]:
        AS[key]['im'].save(HERE / 'derived' / (key + '.png'))
    (HERE / 'art-provenance.json').write_text(json.dumps(PROV, indent=2) + '\n')
