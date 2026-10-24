"""The Souk's five rooms, built from the interior kit: the bakery, the spice shop, the travellers' inn,
Maryam's weaving room and the smith's workshop. Each has its back wall of goods, a counter or work
place, a keeper with a reason to be there, things to look at with the Souk's words, and its door
back to the square.
Run: python3 scripts/revamp/places/souk_rooms.py
"""
import sys
from pathlib import Path
from PIL import Image, ImageDraw

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[2]
sys.path.insert(0, str(HERE))
sys.path.insert(0, str(HERE.parent))
sys.path.insert(0, str(ROOT / 'scripts/revamp/art'))
from placekit import Place, SQ        # noqa: E402
import interior_kit as K               # noqa: E402
import souk_kit as U                   # noqa: E402
from downstairs import put, glow       # noqa: E402

BASE = 57
INK = (44, 24, 21)


def outside(place_id):
    """The name of the place a room's door leads back to, as it reads mid-sentence ('the Souk')."""
    import json
    f = Path(__file__).resolve().parents[3] / 'public/revamp/places' / place_id / 'place.json'
    label = json.loads(f.read_text())['label'] if f.exists() else 'the street'
    return 'the' + label[3:] if label.startswith('The ') else label


def room(pid, label, label_ar, w, h, door, back_to, at, shell='bakery'):
    p = Place(pid, label, w, h, label_ar=label_ar)
    img, _ = (K.bakery_shell(w, h, door_col=door) if shell == 'bakery' else K.kitchen_shell(w, h, door_col=door, soot=(w * 16 - 30, 40)))
    p.paint(img, 0, 0)
    spill = Image.new('RGBA', (w * SQ, h * SQ), (0, 0, 0, 0))
    ImageDraw.Draw(spill).polygon([(door * SQ, (h - 1) * SQ), (door * SQ + 16, (h - 1) * SQ), (door * SQ + 32, (h - 2) * SQ - 12), (door * SQ - 16, (h - 2) * SQ - 12)], fill=(255, 238, 190, 40))
    p.ground.alpha_composite(spill)
    mat, _ = K.door_mat()
    p.paint(mat, door * SQ, h * SQ - 14, name='door mat', kind='mat')
    dimg, _ = K.door_south()
    p.obj('door', 'door', dimg, door * SQ - 7, h * SQ - 17, solid=None, depth=h * SQ + 12)
    p.block_rect(0, 0, w - 1, 2)
    for x in range(w):
        if x != door:
            p.block((x, h - 1))
    p.door((door, h - 1), back_to, at, 'down')
    p.start(door, h - 2, 'up')
    p.look('door', [(door, h - 1)], word='bab', text=f'The door back out to {outside(back_to)}.', walkable=True)
    return p


def loom():
    """A floor loom, 40x34: a timber frame, warp threads, a half-woven red and gold cloth, a bench."""
    im = Image.new('RGBA', (40, 34), (0, 0, 0, 0))
    d = ImageDraw.Draw(im)
    for x0 in (1, 35):
        d.rectangle([x0, 0, x0 + 3, 33], fill=INK); d.rectangle([x0 + 1, 1, x0 + 2, 32], fill=(150, 96, 60))
    d.rectangle([1, 0, 38, 3], fill=INK); d.rectangle([2, 1, 37, 2], fill=(180, 120, 76))
    for x in range(6, 35, 2):
        d.line([(x, 4), (x, 18)], fill=(232, 222, 196))
    for y in range(19, 27):
        col = (196, 58, 50) if (y // 2) % 2 else (232, 190, 60)
        d.line([(5, y), (34, y)], fill=col)
    d.rectangle([4, 27, 35, 29], fill=INK); d.rectangle([5, 27, 34, 28], fill=(180, 120, 76))
    return im, {'bbox': (0, 0, 40, 34), 'anchor': 33}


def kit(made):
    """Wrap a souk_kit or interior piece for put()."""
    img, m = made
    if 'bbox' not in m:
        m = dict(m, bbox=(0, 0, img.width, img.height))
    return img, m


def bakery():
    p = room('souk-bakery', 'The Souk bakery', 'مَخْبَزُ السُّوقِ', 10, 8, 5, 'souk', (16, 14))
    glow(p, 130, 62, 28, 46)
    put(p, 'flour sacks', 'sack', K.sacks_pile(), 2, BASE, solid=[(0, 3), (1, 3)])
    put(p, 'bread shelf', 'shelf', K.bread_shelf(), 34, 34)
    put(p, 'bread oven', 'oven', K.bread_oven(0), 110, BASE, solid=[(7, 3), (8, 3), (9, 3)], frames=[K.bread_oven(1)[0], K.bread_oven(2)[0]], fps=8)
    cx, cy, _, _ = put(p, 'counter', 'counter', K.bakery_counter(4), 32, 96, solid=[(2, 5), (3, 5), (4, 5), (5, 5)])
    for dx in (4, 36):
        p.obj('bread tray', 'food', K.bread_tray_full()[0], cx + dx, cy - 2, solid=None, depth=300)
    put(p, "baker's table", 'table', K.baker_table(), 120, 94, solid=[(7, 4), (8, 4), (7, 5), (8, 5)])
    p.look('flour', [(0, 3), (1, 3)], word='daqiq', text='Flour from the groves mill, in sacks taller than you.')
    p.look('oven', [(7, 3), (8, 3), (9, 3)], word=None, text='A bigger oven than Fatima\'s. It never quite goes out.')
    p.look('bread', [(2, 5), (3, 5), (4, 5)], word='khubz', text='Round loaves and flat bread, warm from the oven.')
    p.person('suha', 'suhabaker', 3, 4, 'down', 'Suha', note='behind the counter',
             talk=['Bread for the road? Travellers buy ten loaves and eat three before the gate.'])
    return p


def spice_shop():
    p = room('spice-shop', 'The spice shop', 'دُكَّانُ التَّوَابِلِ', 10, 8, 5, 'souk', (21, 14))
    put(p, 'goods shelf', 'shelf', K.goods_shelf(), 3, 44)
    put(p, 'goods shelf', 'shelf', K.goods_shelf(), 35, 44)
    put(p, 'goods shelf', 'shelf', K.goods_shelf(), 112, 44)
    put(p, 'storage jars', 'jar', K.storage_jars(), 70, BASE, solid=[(4, 3), (5, 3)])
    put(p, 'sacks', 'sack', K.sacks_pile(), 140, BASE, solid=[(8, 3), (9, 3)])
    cx, cy, _, _ = put(p, 'counter', 'counter', K.bakery_counter(4), 48, 96, solid=[(3, 5), (4, 5), (5, 5), (6, 5)])
    for k in range(4):
        p.obj('soap', 'goods', U.goods('soap')[0], cx + 6 + k * 14, cy - 1, solid=None, depth=300)
    p.look('soap', [(3, 5), (4, 5), (5, 5), (6, 5)], word='sabun', text='Olive soap, cut into bars and stamped with a little star.')
    p.look('storage jars', [(4, 3), (5, 3)], word='jarra', text='Jars of oil and pickled lemons.')
    p.person('bashir', 'bashirgrocer', 5, 4, 'down', 'Bashir', note='behind the counter',
             talk=['Cumin, saffron, cardamom... and soap, because everyone forgets soap.'])
    return p


def inn():
    p = room('travellers-inn', "The travellers' inn", 'نُزُلُ الْمُسَافِرِينَ', 12, 9, 5, 'souk', (29, 14), shell='kitchen')
    glow(p, 40, 40, 24, 50); glow(p, 150, 40, 24, 50)
    rug, _ = K.rug_big(104, 58)
    p.paint(rug, 40, 72, name='carpet', kind='rug')
    put(p, 'shelf', 'shelf', K.wall_shelf(), 6, 26)
    put(p, 'water station', 'water', K.water_station(), 150, BASE, solid=[(9, 3), (10, 3)])
    put(p, 'storage jars', 'jar', K.storage_jars(), 60, BASE, solid=[(3, 3), (4, 3)])
    for lx in (34, 144):
        put(p, 'lantern', 'light', K.lantern(0), lx, 30, frames=[K.lantern(1)[0]], fps=3)
    tx, ty, timg, _ = put(p, 'low table', 'table', K.low_table(), 72, 100, solid=[(4, 6), (5, 6), (6, 6)])
    p.obj('tea', 'food', K.tray_cups()[0] if isinstance(K.tray_cups(), tuple) else K.tray_cups(), tx + 10, ty - 2, solid=None, depth=ty + timg.height + 1)
    for cx, col in ((56, 'teal'), (124, 'rust'), (90, 'plum')):
        put(p, 'cushion', 'cushion', K.floor_cushion(col), cx, 116 if cx != 90 else 84)
    p.look('water for guests', [(9, 3), (10, 3)], word='maa', text='Every guest is given water before anything else is said.')
    p.look('low table', [(4, 6), (5, 6), (6, 6)], word='tawila', text='Tea and dates, set out for whoever comes in from the road.')
    p.person('rima', 'rimahost', 8, 4, 'down', 'Rima', note='the innkeeper, by the water jar')
    p.person('khawla', 'khawlaguest', 3, 6, 'right', 'Khawla', note='a guest resting',
             talk=['Three days on a camel. I will not stand up until tomorrow.'])
    return p


def weaver():
    p = room('weaver-room', "Maryam's weaving room", 'غُرْفَةُ النَّسِيجِ', 9, 8, 2, 'souk', (34, 14), shell='kitchen')
    put(p, 'loom', 'loom', loom(), 60, BASE + 8, solid=[(4, 3), (5, 3), (6, 3), (4, 4), (5, 4), (6, 4)])
    put(p, 'shelf', 'shelf', K.wall_shelf(), 8, 26)
    tx, ty, timg, _ = put(p, 'table', 'table', K.low_table(), 96, 104, solid=[(6, 6), (7, 6), (8, 6)])
    p.obj('cloth', 'goods', U.goods('cloth')[0], tx + 6, ty - 2, solid=None, depth=ty + timg.height + 1)
    p.obj('thread', 'goods', U.goods('thread')[0], tx + 24, ty - 1, solid=None, depth=ty + timg.height + 1)
    p.look('loom', [(4, 4), (5, 4), (6, 4)], word='qumash', text='Half a cloth on the loom, red and gold, growing a row at a time.')
    p.look('thread', [(6, 6), (7, 6), (8, 6)], word='khayt', text='Spools of thread, dyed with the Spring\'s colours.')
    p.person('haniya', 'haniyaweaver', 5, 5, 'up', 'Haniya', note="Maryam's apprentice, at the loom",
             talk=['Maryam sells, I weave. One day it will be the other way round.'])
    return p


def smith():
    p = room('smith-workshop', "The smith's workshop", 'وَرْشَةُ الْحَدَّادِ', 10, 8, 5, 'souk', (40, 14))
    glow(p, 40, 62, 34, 70)
    put(p, 'forge', 'forge', K.bread_oven(0), 8, BASE, solid=[(0, 3), (1, 3), (2, 3)], frames=[K.bread_oven(1)[0], K.bread_oven(2)[0]], fps=8)
    put(p, 'goods shelf', 'shelf', K.goods_shelf(), 70, 44)
    put(p, 'crate', 'crate', K.crate('onions'), 140, BASE, solid=[(8, 3), (9, 3)])
    put(p, 'anvil', 'tool', kit(U.anvil()), 72, 96, solid=[(4, 5)])
    tx, ty, timg, _ = put(p, 'table', 'table', K.low_table(), 112, 100, solid=[(7, 6), (8, 6), (9, 6)])
    for k in range(3):
        p.obj('key', 'goods', U.goods('key')[0], tx + 6 + k * 11, ty + 1, solid=None, depth=ty + timg.height + 1)
    p.look('forge', [(0, 3), (1, 3), (2, 3)], word=None, text='The forge, roaring. The air shakes above it.')
    p.look('anvil', [(4, 5)], word='haddad', text='The anvil, bright on top from a thousand blows.')
    p.look('keys', [(7, 6), (8, 6), (9, 6)], word='miftah', text='New keys, each cut to fit one lock in the Oasis and no other.')
    p.person('idris', 'idrismetalworker', 5, 4, 'down', 'Idris', note="the smith's son, minding the forge",
             talk=['My father is outside cooling off. I am not allowed to touch the hammer. Yet.'])
    return p


if __name__ == '__main__':
    for build in (bakery, spice_shop, inn, weaver, smith):
        for f in build().export():
            pass
        print('built', build.__name__)
