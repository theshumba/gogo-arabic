"""The family room and kitchen downstairs (11x9), built from the interior kit.

Mum cooks at the hearth, a low majlis table with a tea tray sits on a carpet, a seat runs down the
left wall, the stairs from the bedroom arrive at the top wall and the door with its mat is at the
bottom centre. Run: python3 scripts/revamp/places/downstairs.py
"""
import sys
from pathlib import Path
from PIL import Image

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[2]
sys.path.insert(0, str(HERE.parent))
sys.path.insert(0, str(ROOT / 'scripts/revamp/art'))
from placekit import Place, SQ   # noqa: E402
import interior_kit as K          # noqa: E402

BASE = 57          # the floor line of things standing against the back wall


def glow(p, cx, cy, r, a):
    g = K.lantern_glow(r, a)
    x0, y0 = cx - r, cy - r
    cl = (max(0, -x0), max(0, -y0))
    g = g.crop((cl[0], cl[1], min(g.width, p.w * SQ - x0), min(g.height, p.h * SQ - y0)))
    p.ground.alpha_composite(g, (max(0, x0), max(0, y0)))


def put(p, name, kind, made, left, floor, solid=None, depth=None, note='', top=None, frames=None, fps=6):
    """Place a kit piece so its outlined body starts at x=left and its floor line is y=floor."""
    img, meta = made
    x = left - meta['bbox'][0]
    y = (top - meta['bbox'][1]) if top is not None else floor - meta['anchor']
    p.obj(name, kind, img, x, y, solid=solid, depth=depth, note=note, frames=frames, fps=fps)
    return x, y, img, meta


def build():
    p = Place('downstairs', 'Home, downstairs', 11, 9, label_ar='الطَّابِقُ السُّفْلِيُّ')
    shell, _ = K.kitchen_shell(11, 9, door_col=5, soot=(18, 62))
    p.paint(shell, 0, 0)

    # light on the floor: the day through the door, the window, the lantern and the fire
    from PIL import ImageDraw
    spill = Image.new('RGBA', (176, 144), (0, 0, 0, 0))
    ImageDraw.Draw(spill).polygon([(80, 128), (96, 128), (112, 100), (64, 100)], fill=(255, 238, 190, 40))
    p.ground.alpha_composite(spill)
    p.ground.alpha_composite(K.window_light(16, 30, 12, 62), (92, 48))
    glow(p, 141, 44, 22, 62)
    glow(p, 31, 62, 26, 44)
    rug, _ = K.rug_big(88, 58)
    p.paint(rug, 40, 63, name='majlis carpet', kind='rug', note='flat, walk-on')
    mat, _ = K.door_mat()
    p.paint(mat, 80, 130, name='door mat', kind='mat', note='in the doorway')

    # ---- back wall, left to right
    put(p, 'hanging herbs', 'wall detail', K.herb_bunch(), 2, 19)
    put(p, 'broom', 'tool', K.broom(), 3, BASE, solid=[(0, 3)], note='broom leaning in the corner')
    hx, hy, _hi, _hm = put(p, 'hearth', 'hearth', K.hearth(0), 16, BASE, solid=[(1, 3), (2, 3), (3, 3)],
        note='pot and dallah on the slab, fire, wood niche', frames=[K.hearth(1)[0], K.hearth(2)[0]], fps=8)
    col = K.chimney_column(hy - 2)
    p.obj('chimney breast', 'wall', col[0], hx + 14, 2, solid=None, depth=hy, note='plaster column up into the beam')
    put(p, 'wall picture', 'wall picture', K.wall_picture(), 144, 26, note='camel and crescent moon')
    cx, cy, cimg, cmeta = put(p, 'counter', 'counter', K.kitchen_counter(), 64, BASE, solid=[(4, 3), (5, 3)])
    ctop = cy + 9
    for name, made, dx in (('bread basket', K.bread_basket(), 3), ('flour bowl', K.flour_bowl(), 19), ('rolling pin', K.rolling_pin(), 18)):
        im, _m = made if isinstance(made, tuple) else (made, None)
        yy = ctop - im.height + (0 if name != 'rolling pin' else 0)
        if name == 'rolling pin':
            yy = ctop - im.height - 6
            continue
        p.obj(name, 'food' if name != 'flour bowl' else 'cookware', im, cx + dx, yy, solid=None, depth=300,
              note='on the counter, never the floor')
    put(p, 'window', 'window', K.window_kitchen(), 87, 33, note='lattice window, light falls on the floor')
    put(p, 'stairs from the bedroom', 'stairs', K.stairs_down(), 109, 50, solid=None, note='the way up; arrive at (7, 3)')
    put(p, 'lantern', 'lantern', K.lantern(0), 132, 33, note='bracket lantern, glow painted on the floor', frames=[K.lantern(1)[0]], fps=3)
    p.look('lamp', [(8, 2), (7, 2)], word='misbah', text='The lamp on its bracket. Mum lights it before the sun goes down.')
    put(p, 'flour sack', 'sack', K.flour_sack('stand'), 128, BASE, solid=[(8, 3)])
    put(p, 'wall shelf', 'shelf', K.wall_shelf(), 62, 29, note='jars, plates and bowls')
    put(p, 'water jar and basin', 'water', K.water_station(), 144, BASE, solid=[(9, 3), (10, 3)])

    # ---- the middle: seat, table, cushions, tea
    put(p, 'majlis seat', 'seat', K.majlis_seat(4, True), 0, 0, solid=[(0, 4), (0, 5), (0, 6), (0, 7)], top=62)
    tx, ty, timg, tmeta = put(p, 'low table', 'table', K.low_table(), 64, 104, solid=[(4, 5), (5, 5), (6, 5), (4, 6), (5, 6), (6, 6)])
    tray, _t = K.tray_cups(), None
    p.obj('tea tray', 'food', tray, tx + 9, ty + 12 - tray.height + 1, solid=None, depth=300, note='cups of tea and a bowl of dates')
    put(p, 'cushion', 'cushion', K.floor_cushion('teal'), 44, 99, depth=90)
    put(p, 'cushion', 'cushion', K.floor_cushion('rust'), 106, 99, depth=90)
    put(p, 'cushion', 'cushion', K.floor_cushion('plum'), 72, 80, depth=70)
    put(p, 'cushion', 'cushion', K.floor_cushion('olive'), 72, 120, depth=130)

    # ---- by the door and the right corner
    put(p, 'sandals', 'detail', K.sandals(), 66, 124, depth=125)
    put(p, 'herb pot', 'plant', K.herb_pot(), 130, 125, solid=[(8, 7)])
    put(p, 'storage jars', 'jars', K.storage_jars(), 141, 125, solid=[(9, 7), (10, 7)])
    dimg, dmeta = K.door_south()
    p.obj('door', 'door', dimg, 73, 127, solid=None, depth=140, note='the way out to the village')

    # ---- walls and exits
    for x in range(11):
        for y in range(3):
            if (x, y) != (7, 2):
                p.block((x, y))
    for x in range(11):
        if x != 5:
            p.block((x, 8))
    p.door((7, 2), to='bedroom', at=(7, 3), facing='down', kind='stairs')
    p.door((5, 8), to='village-corner', at=(2, 6), facing='down', kind='door')
    p.start(7, 3, 'down')

    # ---- things to look at (eight, with words that exist in NATIVE_WORDS)
    p.look('hearth', [(1, 3), (2, 3), (3, 3)], word='mawqid', text="Mum's hearth. The pot has been on since before dawn.")
    p.look('bread', [(4, 3)], word='khubz', text='Bread from this morning under a checked cloth, and Mum\'s flour bowl beside it.')
    p.look('window', [(6, 2)], word='nafidha', text='Morning light through the lattice. It lands right on the carpet.')
    p.look('flour', [(8, 3)], word='daqiq', text='A sack of flour for the week. Mum stamps each one with an ear of wheat.')
    p.look('water', [(9, 3)], word='maa', text='The big jar keeps the water cool. The ladle rests on its lid.')
    p.look('shelf', [(5, 3)], word='raff', text='Jars of oil and spice, plates and bowls, all within Mum\'s reach.')
    p.look('table', [(4, 5), (5, 5), (6, 5), (4, 6), (5, 6), (6, 6)], word='tawila', text='A low table for tea and dates. Everyone sits on the cushions around it.')
    p.look('door', [(5, 8)], word='bab', text='The door to the village. Your sandals are by the mat.', walkable=True)

    # ---- Mum at work, facing the pot
    p.sound('fire', (2, 2), radius=7)
    p.person('umm', 'umm', 2, 4, 'up', 'Umm Amal', talk=['Stirring the pot. Breakfast will not wait for anyone.'],
             note='cooking at the hearth')
    return p


if __name__ == '__main__':
    for f in build().export():
        print(f)
