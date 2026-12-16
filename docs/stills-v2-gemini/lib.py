"""Native 16 px composition engine for Gemini 3.8 Flash Oasis stills.
All placement, asset extraction, and review metadata share identical calls.
No individual asset scaling: composition at 16 px, scaled once per scene.
"""
import sys
sys.dont_write_bytecode = True
import json, random
from dataclasses import dataclass
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont
import foundation as B
import sprites as S

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[1]
K, VR, MK = B.K, B.VR, B.MK
SAND = B.SAND; PATH = B.PATH; INK = B.INK; PAPER = B.PAPER
PAL = {
    'sand': SAND,
    'drift': (240, 190, 138, 255),
    'sand-shadow': B.SAND_DARK,
    'path': PATH,
    'grass': (126, 137, 72, 255),
    'ink': INK,
    'paper': PAPER,
    'earth': (163, 103, 68, 255),
    'wood': (106, 61, 46, 255),
    'water': B.WATER,
    'water-deep': B.WATER_D,
    'water-light': B.WATER_L,
    'void': B.VOID
}
FONT = ImageFont.truetype(str(HERE / 'assets/PixeloidSans.ttf'), 8)

@dataclass
class Art:
    name: str
    kind: str
    im: Image.Image

def art(name, kind, path, box=None):
    im = B.load(path)
    if box: im = im.crop(box)
    return Art(name, kind, im)

A = {}
for n in ['palm', 'palm-small', 'acacia', 'flower', 'flower2', 'tuft', 'tuft2', 'wheat', 'carrot']:
    A[n] = art(n, 'plant', MK / f'{n}.png')
for n in ['house-blue', 'house-tall', 'house-arch', 'house-big', 'well', 'tent']:
    A[n] = art(n, 'building', MK / f'{n}.png')
for n in ['pot', 'jar', 'sack', 'rock', 'rock-big', 'rug-red', 'rug-blue', 'rug-green', 'obelisk', 'chest', 'scarecrow']:
    A[n] = art(n, 'prop', MK / f'{n}.png')
for n in ['camel', 'camel-rest', 'sheep']:
    A[n] = art(n, 'animal', MK / f'{n}.png')
for n in ['tile-pave', 'tile-deck', 'grass9', 'pond9']:
    A[n] = art(n, 'water' if n == 'pond9' else 'ground', MK / f'{n}.png')
for n in ['house-small', 'house-b', 'house-2story-a', 'house-2story-b', 'big-house', 'mosque', 'minaret', 'fruit-shop', 'shop-2story', 'tavern', 'arch-big']:
    A[n] = art(n, 'building', VR / f'{n}.png')
for n in ['bench', 'cart', 'cart-covered', 'banner', 'bunting-1', 'bunting-2', 'bucket', 'signboard', 'signpost', 'pillar', 'jars', 'lamp-post', 'fruit-stall', 'water-tub', 'hedge', 'potted-palm', 'fountain', 'boat', 'jetty'] + [f'crate-fruit-{i}' for i in range(1, 6)]:
    kind = 'water' if n in ['fountain', 'water-tub'] else 'plant' if n in ['hedge', 'potted-palm'] else 'prop'
    A[n] = art(n, kind, VR / f'{n}.png')
for c in ['orange', 'green', 'red', 'blue']:
    A['stall-' + c] = art('stall-' + c, 'building', MK / f'stall-{c}.png')

A['bread'] = art('bread', 'prop', K / 'base/icons/outline/food-icons-outline.png', (48, 0, 64, 16))
A['fence-h'] = art('fence', 'prop', K / 'base/outdoor-decoration/fences.png', (21, 3, 53, 14))
A['fence-v'] = art('fence', 'prop', K / 'base/outdoor-decoration/fences.png', (5, 3, 11, 35))
A['waterfall'] = art('waterfall', 'water', K / 'desert/tiles/desert-cliff-waterfall-1.png', (0, 0, 96, 96))
A['cliff'] = art('cliff', 'ground', K / 'desert/tiles/desert-cliff-tiles-1.png', (32, 32, 64, 96))
A['dune'] = art('wind-shaped dune', 'ground', K / 'desert/tiles/desert-cliff-tiles-1.png', (144, 80, 192, 128))
A['dead-tree'] = art('dead tree', 'plant', K / 'desert/props/dead-tree.png')
A['cactus'] = art('cactus', 'plant', K / 'desert/props/cactus.png', (41, 4, 54, 30))
A['fire'] = art('campfire', 'prop', K / 'desert/props/desert-campfire.png', (48, 0, 64, 16))
A['mat'] = art('sleeping mat', 'prop', K / 'desert/props/sleeping-mat.png')
A['table'] = art('table', 'prop', K / 'base/buildings/house-decor/tables.png', (65, 11, 95, 32))
A['shelf'] = art('bookshelf', 'prop', K / 'base/buildings/house-decor/bookshelves.png', (17, 1, 47, 31))
A['window'] = art('window', 'prop', K / 'base/buildings/house-decor/windows-single.png', (0, 0, 32, 32))
A['book'] = art('open book', 'prop', K / 'base/buildings/house-decor/placeable-decoration.png', (83, 54, 92, 62))
A['lamp'] = art('reading lamp', 'prop', K / 'base/buildings/house-decor/standing-lamps.png', (3, 4, 14, 31))
A['bed'] = art('bed', 'prop', K / 'base/buildings/house-decor/beds.png', (0, 0, 32, 32))
A['plaster'] = art('plaster', 'ground', K / 'base/buildings/houses-interiors/interior-walls.png', (16, 64, 32, 80))
A['floor'] = art('wood floor', 'ground', K / 'base/buildings/houses-interiors/wood-floor-tiles.png', (32, 0, 48, 16))
A['cave-floor'] = art('cave floor', 'ground', K / 'base/tiles/cave/cave-floor-1.png', (0, 0, 16, 16))
A['cave-wall'] = art('cave wall', 'ground', K / 'base/tiles/cave/cave-walls.png', (0, 96, 48, 128))
A['furnace'] = art('baking oven', 'prop', K / 'base/buildings/house-decor/furnace-anim.png', (0, 0, 16, 32))
A['rock-big'] = art('dry rock outcrop', 'prop', K / 'desert/props/desert-rocks.png', (32, 0, 64, 32))
A['tile-deck'] = art('bridge planks', 'ground', K / 'desert/tiles/desert-cliff-tiles-1.png', (112, 16, 128, 32))
A['cliff'] = art('continuous cliff wall', 'ground', K / 'desert/tiles/desert-cliff-tiles-1.png', (32, 48, 48, 64))
for n, p in [('reed', 'cattail-1-anim'), ('lily', 'lillypad-green-1-anim')]:
    A[n] = art(n, 'plant', K / f'base/outdoor-decoration/outdoor-decor-animations/water-decor-animations/water-plants/{p}.png', (0, 0, 16, 16))
A['duck'] = art('duck', 'animal', K / 'base/animals/duck/duck-01.png', (0, 0, 32, 32))
A['hen'] = art('hen', 'animal', K / 'base/animals/chicken/chicken-01.png', (0, 0, 16, 16))

# Oasis working cast enhancements
S.G_CAST.update({
    'saeed': dict(name='Saeed', note='baker · ochre kufi', head='kufi', body='thobe', skin='tan', h=(198, 137, 66), H=(145, 88, 40), g=(243, 232, 204), G=(196, 174, 138), extras=['belt'], p=(152, 78, 50)),
    'huda': dict(name='Huda', note='teacher · teal khimar', head='hijab', body='abaya', skin='medium', h=(47, 111, 101), H=(30, 74, 70), g=(116, 82, 64), G=(80, 56, 45), extras=['khimar']),
    'amina': dict(name='Amina', note='scribe · indigo shayla', head='shayla', body='dress', skin='dark', h=(89, 105, 161), H=(53, 66, 113), g=(215, 156, 85), G=(162, 108, 50), extras=['tail', 'belt'], p=(245, 222, 168)),
    'salim': dict(name='Salim', note='herb grower · wrapped turban', head='turban', body='tunic', skin='deep', h=(196, 185, 137), H=(146, 133, 88), g=(107, 136, 69), G=(71, 96, 45)),
})

class Scene(B.Scene):
    def __init__(self, label, w=72, h=48, bg=SAND):
        super().__init__(bg, w * 16, h * 16)
        self.label = label
        self.things = []
        self.water = []
        self.bridges = []
        self.people = []
        self.boxes = []
        self.people_images = []

    def record(self, name, kind, x, y, w, h, note='', **extra):
        thing = dict(name=name, kind=kind, x=x / 16, y=y / 16, w=w / 16, h=h / 16)
        if note: thing['note'] = note
        thing.update(extra)
        self.things.append(thing)
        return thing

    def obj(self, key, x, y, name=None, note='', ground=False, flip=False, depth=None):
        a = A[key] if isinstance(key, str) else key
        im = B.flipx(a.im) if flip else a.im
        px, py = round(x * 16), round(y * 16)
        if ground:
            self.ground(im, px, py)
        else:
            self.add(im, px, py, depth)
        bb = im.getbbox() or (0, 0, im.width, im.height)
        thing = self.record(name or a.name, a.kind, px + bb[0], py + bb[1], bb[2] - bb[0], bb[3] - bb[1], note)
        if a.kind in ['person', 'animal', 'building'] or key in ['palm', 'palm-small', 'acacia', 'cart']:
            self.boxes.append((thing, (px, py, im.width, im.height)))
        return thing

    def person(self, key, x, y, d='down', note='', bubble=None):
        im = B.person(key, d)
        py = round(y * 16 - 7)
        px = round(x * 16)
        self.add(im, px, py)
        self.record(S.G_CAST[key]['name'], 'person', px, py, 16, 24, note, feet=[x + .5, y + .875])
        self.people.append((key, px + 8, py + 21))
        self.people_images.append((key, im, px, py))
        if bubble:
            em = B.emote(bubble)
            self.add(em, px + 3, py - 13, depth=99999)
            self.record(f'{S.G_CAST[key]["name"]}: {bubble}', 'prop', px + 3, py - 13, 11, 12, 'reaction balloon')

    def patch(self, x, y, w, h, col='path', name='worn sand path'):
        self.rect(round(x * 16), round(y * 16), round(w * 16), round(h * 16), PAL[col])
        self.record(name, 'ground', x * 16, y * 16, w * 16, h * 16)

    def tiles(self, key, x, y, w, h, name=None):
        self.tile(A[key].im, round(x * 16), round(y * 16), round(w * 16), round(h * 16))
        self.record(name or A[key].name, A[key].kind, x * 16, y * 16, w * 16, h * 16)

    def ninepatch(self, key, x, y, w, h, name=None):
        self.nine(A[key].im, x * 16, y * 16, w * 16, h * 16)
        self.record(name or A[key].name, A[key].kind, x * 16, y * 16, w * 16, h * 16)
        if key == 'pond9':
            self.water.append((x + 1, y + 1, x + w - 1, y + h - 1))

    def pool(self, rects, name):
        cells = set()
        for x, y, w, h in rects:
            cells.update((xx, yy) for yy in range(y, y + h) for xx in range(x, x + w))
            self.record(name, 'water', x * 16, y * 16, w * 16, h * 16)
            self.water.append((x + 1, y + 1, x + w - 1, y + h - 1))
        source = A['pond9'].im
        for x, y in sorted(cells):
            i = 0 if (x - 1, y) not in cells else 2 if (x + 1, y) not in cells else 1
            j = 0 if (x, y - 1) not in cells else 2 if (x, y + 1) not in cells else 1
            self.ground(source.crop((i * 16, j * 16, i * 16 + 16, j * 16 + 16)), x * 16, y * 16)

    def road(self, points, width=3, paved=False):
        d = ImageDraw.Draw(self.img)
        pts = [(int(x * 16), int(y * 16)) for x, y in points]
        d.line(pts, fill=PATH, width=width * 16, joint='curve')
        for (x, y), (xx, yy) in zip(points, points[1:]):
            self.record('connecting lane', 'ground', (min(x, xx) - width / 2) * 16, (min(y, yy) - width / 2) * 16, (abs(x - xx) + width) * 16, (abs(y - yy) + width) * 16)

    def fence(self, x, y, w, h, gap='south'):
        for xx in range(x, x + w, 2):
            self.obj('fence-h', xx, y, name='enclosure north fence')
            if not (gap == 'south' and x + w // 2 - 2 <= xx < x + w // 2 + 2):
                self.obj('fence-h', xx, y + h, name='enclosure south fence')
        for yy in range(y, y + h, 2):
            self.obj('fence-v', x, yy)
            self.obj('fence-v', x + w, yy)

    def channel(self, x, y, w, h):
        self.patch(x, y, w, h, 'earth', 'irrigation stone banks')
        self.rect(x * 16 + 2, y * 16 + 2, w * 16 - 4, h * 16 - 4, PAL['water-deep'])
        self.rect(x * 16 + 3, y * 16 + 3, w * 16 - 6, h * 16 - 6, PAL['water'])
        for xx in range(x * 16 + 5, (x + w) * 16 - 5, 19):
            for yy in range(y * 16 + 5, (y + h) * 16 - 4, 13):
                self.rect(xx, yy, 5, 1, PAL['water-light'])
        self.record('irrigation water', 'water', x * 16 + 2, y * 16 + 2, w * 16 - 4, h * 16 - 4)
        self.water.append((x + .15, y + .15, x + w - .15, y + h - .15))

    def bridge(self, x, y, w, h):
        self.tiles('tile-deck', x, y, w, h, 'wooden crossing')
        self.rect(x * 16, y * 16, 2, h * 16, PAL['wood'])
        self.rect((x + w) * 16 - 2, y * 16, 2, h * 16, PAL['wood'])
        self.bridges.append((x, y, x + w, y + h))
        self.record('bridge', 'prop', x * 16, y * 16, w * 16, h * 16)

    def grove(self, x, y, w, h, small=False, seed=1):
        rng = random.Random(seed)
        for yy in range(y, y + h, 4 if small else 5):
            for xx in range(x, x + w, 3 if small else 4):
                self.obj('palm-small' if small else 'palm', xx + rng.choice([0, .25]), yy + rng.choice([0, .25]), name='date palm')

    def border(self, desert=False):
        rng = random.Random(43)
        for x in range(0, self.w // 16 - 2, 3):
            if (desert and (25 <= x <= 31 or 41 <= x <= 48)) or (not desert and 32 <= x <= 39):
                continue
            for y in [0, self.h // 16 - 4]:
                self.obj('rock-big' if desert else 'palm', x, y + rng.choice([0, .25]), name='district edge')
        for y in range(4, self.h // 16 - 6, 4):
            if 22 <= y <= 33:
                continue
            for x in [0, self.w // 16 - 3]:
                self.obj('rock-big' if desert else 'palm', x, y, name='district edge')

    def base(self, seed):
        rng = random.Random(seed)
        for i in range(1800):
            x = rng.randrange(self.w)
            y = rng.randrange(self.h)
            self.rect(x, y, rng.choice([1, 2, 3]), 1, PAL['sand-shadow'])
        for i in range(30):
            x = rng.randrange(2, self.w // 16 - 6)
            y = rng.randrange(2, self.h // 16 - 3)
            self.drift(x, y, rng.randrange(2, 7))

    def drift(self, x, y, w):
        d = ImageDraw.Draw(self.img)
        px = x * 16
        py = y * 16
        d.polygon([(px, py + 6), (px + w * 5, py), (px + w * 13, py + 2), (px + w * 16, py + 6), (px + w * 14, py + 9), (px + 6, py + 9)], fill=PAL['drift'])
        self.record('windblown sand', 'ground', px, py, w * 16, 10)

    def finish(self):
        self.flush()
        for key, x, y in self.people:
            wet = any(a < x / 16 < b and c < y / 16 < d for a, c, b, d in self.water)
            dry = any(a <= x / 16 <= b and c <= y / 16 <= d for a, c, b, d in self.bridges)
            assert not wet or dry, f'{self.label}: {key} standing in water at {x / 16},{y / 16}'
        return self

def pots(sc, x, y):
    """Storage containers neatly grouped against a wall or work station."""
    for k, dx, dy in [('jar', 0, 0), ('sack', 1, 0.3), ('pot', 1.6, .1)]:
        sc.obj(k, x + dx, y + dy, note='stored beside the work area')

def flowers(sc, x, y):
    for dx, dy in [(0, 0), (1, .5), (2, 0)]:
        sc.obj('flower' if dx != 1 else 'flower2', x + dx, y + dy, ground=True)

def garden(sc, x, y, w, h):
    sc.patch(x, y, w, h, 'grass', 'enclosed garden')
    for xx in range(x + 1, x + w - 1, 2):
        sc.obj('hedge', xx, y - .5)
    flowers(sc, x + 1, y + h - 2)

def house(sc, key, x, y):
    sc.obj(key, x, y)
    h = A[key].im.height / 16
    w = A[key].im.width / 16
    sc.patch(x + w / 2 - .7, y + h - 1, 1.5, 2, 'path', 'doorstep')
    pots(sc, x + w + .25, y + h - 1)

def stall(sc, c, x, y, goods):
    sc.obj('stall-' + c, x, y)
    for i, g in enumerate(goods):
        sc.obj(g, x + .2 + i * .85, y + 2.4, depth=(y + 3.4) * 16, name=g + ' on counter')
