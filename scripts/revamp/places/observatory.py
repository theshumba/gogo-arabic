"""The Observatory: the fifth district of the Ancient Library (from Codex's Observatory).

The domed observatory tower in its court, with the stairs up to the roof platform (its own map), the
observation record room where Hani keeps drawings of the sky at four times of day, the instrument
workshop, a practice garden with an armillary sphere and a weather vane, and the reader's lodging.
Plus the roof: an open platform with the telescope, a star chart, the vane and the whole sky.
Run: python3 scripts/revamp/places/observatory.py
"""
import sys
from pathlib import Path
from PIL import Image, ImageDraw

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[2]
sys.path.insert(0, str(HERE))
sys.path.insert(0, str(HERE.parent))
sys.path.insert(0, str(ROOT / 'scripts/revamp/art'))
import exterior_kit as K                             # noqa: E402
import souk_kit as U                                 # noqa: E402
import library_kit as B                              # noqa: E402
import scholars_kit as Q                             # noqa: E402
from placekit import Place, SQ, cast_frame           # noqa: E402

W, H = 40, 28
INK = (44, 24, 21)


def rect_squares(x0, y0, x1, y1):
    return [(x, y) for x in range(x0, x1 + 1) for y in range(y0, y1 + 1)]


def ellipse_squares(cx, cy, rx, ry, w=W, h=H):
    return [(x, y) for x in range(w) for y in range(h) if ((x + 0.5 - cx) / rx) ** 2 + ((y + 0.5 - cy) / ry) ** 2 <= 1.0]


def blit(dst, img, x, y):
    sx, sy = max(0, -x), max(0, -y)
    ex, ey = min(img.width, dst.width - x), min(img.height, dst.height - y)
    if ex <= sx or ey <= sy:
        return
    dst.alpha_composite(img.crop((sx, sy, ex, ey)), (x + sx, y + sy))


def stairs_up():
    """Stone steps climbing up the side of a wall, 32x40."""
    im = Image.new('RGBA', (32, 40), (0, 0, 0, 0))
    d = ImageDraw.Draw(im)
    for i in range(8):
        y = 36 - i * 5
        d.rectangle([2 + i * 2, y - 4, 31, y], fill=INK); d.rectangle([3 + i * 2, y - 3, 30, y - 1], fill=B.SANDSTONE_L)
        d.line([(3 + i * 2, y - 1), (30, y - 1)], fill=B.SANDSTONE_D)
    return im, {'name': 'stairs', 'anchor': 40}


def build():
    p = Place('observatory-court', 'The Observatory', W, H, label_ar='الْمَرْصَدُ')
    g = K.base_sand(W, H, seed=111)
    shadows = []
    P = lambda squares, kind, seed, **kw: K.paint_patch(g, squares, kind, seed, **kw)
    P(rect_squares(18, 0, 21, 27), 'path', 1, wobble=1.6, soften=3)
    P(rect_squares(3, 17, 15, 25), 'grass', 2, wobble=4.0, soften=8)
    p.ground = g
    K.paving(p.ground, rect_squares(10, 12, 30, 15), seed=61)

    def stand(name, kind, piece, x, y, solid=None, shadow=True, look=None, frames=None, fps=6, depth=None, **skw):
        img, m = piece
        if shadow:
            if kind == 'building':
                skw = dict(dict(reach=0.5, drop=0.2, alpha=108), **skw)
            sh, _ = K.cast_shadow(img, m['anchor'], foot=m.get('foot'), **skw)
            shadows.append((sh, x, y))
        sq = 'base' if solid is None else solid
        return p.obj(name, kind, img, x, y, solid=sq, look=look, note=m.get('notes', ''), frames=frames, fps=fps, depth=depth)

    def building(name, piece, col, row, to=None, at=None, look=None):
        img, m = piece
        stand(name, 'building', piece, col * SQ, row * SQ, solid=[(col + a, row + b) for a, b in m['solid']], look=look)
        if to:
            dx, dy = m['door']
            p.door((col + dx, row + dy), to, at, 'up')

    building('the observatory', B.observatory_tower(), 22, 3, look={'word': 'marsad', 'text': 'The observatory. Its dome opens at night so the telescope can see the sky.'})
    stand('stairs to the roof', 'stairs', stairs_up(), 28 * SQ, 11 * SQ - 40 + 16, solid=[(29, 10)])
    p.door((28, 10), 'observatory-roof', (3, 10), 'up', kind='stairs')
    p.look('stairs', [(29, 10)], word='daraj', text='Stone stairs up the side of the tower to the roof.')
    building('the record room', U.shop(5, 'gold', 'book', door_col=1, seed=71), 8, 6, 'observation-records', (5, 6),
             look={'word': 'mulahaza', 'text': 'The record room, where every observation is written down.'})
    building('the instrument workshop', U.shop(5, 'red', 'anvil', door_col=1, seed=72), 32, 6, 'instrument-workshop', (5, 6), look={'word': None, 'text': 'The instrument workshop. Brass shavings glitter on the step.'})
    building("the reader's lodging", K.home_small(), 2, 5, look={'word': 'bayt', 'text': "The reader's lodging, for scholars who stay to watch the night sky."})
    stand('wall', 'wall', K.low_wall_run(18, 9, specials={}), 0, 0, solid=[(i, 0) for i in range(18)], shadow=False)
    stand('wall', 'wall', K.low_wall_run(18, 10, specials={}), 22 * SQ, 0, solid=[(22 + i, 0) for i in range(18)], shadow=False)
    # the practice garden: instruments and their shadows
    stand('armillary sphere', 'instrument', B.armillary(), 6 * SQ, 19 * SQ - 8, solid=[(6, 18)],
          look={'word': 'samaa', 'text': 'Brass rings showing how the sky turns around the earth.'})
    stand('weather vane', 'instrument', B.weather_vane(), 10 * SQ, 19 * SQ - 18, solid=[(10, 18)],
          look={'word': 'rih', 'text': 'The weather vane swings round with every change of wind.'})
    for c, r in ((5, 22), (11, 22)):
        stand('bench', 'seat', K.bench(), c * SQ, r * SQ - 2, solid=[(c, r), (c + 1, r)])
    stand('sundial', 'stone', (Q.reading_stand()[0], {'anchor': 14}), 8 * SQ + 1, 21 * SQ + 2, solid=[(8, 21)],
          look={'word': 'nahar', 'text': 'A sundial. Its shadow tells the time all through the daytime.'})
    for c in (11, 29):
        stand('lantern', 'light', K.lantern_post(), c * SQ + 1, 12 * SQ - 15, solid=[(c, 12)],
              look={'word': 'misbah', 'text': 'A lamp for the night watch.'} if c == 11 else None)
    palms = [(1, 12), (1, 26), (16, 26), (24, 26), (38, 26), (38, 14), (16, 2), (24, 2)]
    for c, r in palms:
        pc = K.palm_date() if (c + r) % 3 else K.palm_young()
        stand('date palm', 'tree', pc, (c - 1) * SQ, (r + 1) * SQ - pc[0].height, solid=[(c, r)])
    import caravan_kit as C
    p.paint(C.compass_rose(48)[0], 28 * SQ, 18 * SQ, 'star mosaic', 'ground detail', 'a star of coloured stone')
    p.look('star mosaic', [(29, 19), (30, 19)], word='najm', text='A great star set into the paving in coloured stone.', walkable=True)
    for c, r in ((25, 21), (33, 21)):
        stand('bench', 'seat', K.bench(), c * SQ, r * SQ - 2, solid=[(c, r), (c + 1, r)])
    for i, (c, r) in enumerate(((36, 12), (37, 12), (36, 13))):
        stand('crate', 'crate', K.crate(i % 2), c * SQ + 1, r * SQ - 1, solid=[(c, r)])
    for c, r, v in ((24, 17, 1), (35, 17, 0), (30, 24, 2)):
        stand('bush', 'plant', K.bush(v), c * SQ, r * SQ, solid=[(c, r)])
    for c in (18, 19, 20, 21):
        p.door((c, 0), 'script-court', (c, 26), 'up', kind='path')
        p.door((c, H - 1), 'archive-gate', (c, 26), 'up', kind='path', when='observatoryPassed')
    p.start(19, 1, 'down')
    p.background(outdoor=True)
    p.person('hani', 'haniobserver', 20, 13, 'down', 'Hani', note='the observer, in the court; gives the trial')
    p.person('lamis', 'lamisobserver', 7, 20, 'right', 'Lamis', talk=['At noon the sundial shadow is shortest. I check it every day.'])
    for pe in p.people:
        fr_ = cast_frame(pe['cast'], pe['dir'])
        sh, _ = K.cast_shadow(fr_, 24, reach=0.30, drop=0.12, alpha=74, foot=(2, 14), contact=84)
        shadows.append((sh, pe['x'] * SQ, pe['y'] * SQ - 8))
    for sh, x, y in shadows:
        blit(p.ground, sh, x, y)
    return p


def records():
    from souk_rooms import room
    from downstairs import put
    import interior_kit as IK
    p = room('observation-records', 'The record room', 'غُرْفَةُ الْمُلَاحَظَاتِ', 10, 8, 5, 'observatory-court', (9, 11))
    for i, kind in enumerate(('morning', 'day', 'evening', 'night')):
        p.obj('drawing of the ' + kind, 'drawing', B.sky_drawing(kind)[0], (1 + i * 2) * SQ + 8, 1 * SQ + 6, solid=None, flat=True)
    tx, ty, timg, _ = put(p, 'record desk', 'table', IK.low_table(), 56, 96, solid=[(3, 5), (4, 5), (5, 5)])
    p.obj('records', 'paper', B.goods('letters')[0], tx + 12, ty - 2, solid=None, depth=ty + timg.height + 1)
    put(p, 'goods shelf', 'shelf', IK.goods_shelf(), 120, 44)
    p.look('drawing of the morning', [(1, 3), (2, 3)], word='sabahTime', text='The sky drawn at morning: the sun low and pink.')
    p.look('drawing of the day', [(3, 3), (4, 3)], word='nahar', text='The sky drawn in the daytime: blue, the sun high.')
    p.look('drawing of the evening', [(5, 3), (6, 3)], word='masa', text='The sky drawn at evening: orange, the sun going down.')
    p.look('drawing of the night', [(7, 3), (8, 3)], word='layl', text='The sky drawn at night: dark, with the moon and stars.')
    p.look('record desk', [(3, 5), (4, 5), (5, 5)], word='mulahaza', text='Observations written in neat rows: what was seen, and when.')
    p.person('hani-in', 'haniobserver', 7, 5, 'left', 'Hani', note='at the record desk')
    return p


def workshop():
    from souk_rooms import room
    p = room('instrument-workshop', 'The instrument workshop', 'وَرْشَةُ الْآلَاتِ', 10, 8, 5, 'observatory-court', (33, 11))
    p.ground.alpha_composite(Image.new('RGBA', p.ground.size, (10, 6, 16, 170)))
    beam = Image.new('RGBA', p.ground.size, (0, 0, 0, 0))
    ImageDraw.Draw(beam).polygon([(76, 20), (84, 20), (112, 110), (64, 110)], fill=(255, 240, 190, 120))
    p.ground.alpha_composite(beam)
    p.obj('armillary', 'instrument', B.armillary()[0], 2 * SQ, 4 * SQ - 8, solid=[(2, 3)])
    p.look('darkness', [(1, 5), (8, 5)], word='zalam', text='The room is kept dark on purpose.', walkable=True)
    p.look('beam of light', [(5, 5), (6, 5)], word='daw', text='One beam of light through a pinhole draws the sun on the floor.', walkable=True)
    p.look('armillary', [(2, 3)], word=None, text='An armillary sphere being mended.')
    return p


def roof():
    """The roof platform: stone floor with a low parapet, the telescope, a star chart table, a vane."""
    w, h = 16, 12
    p = Place('observatory-roof', 'The observatory roof', w, h, label_ar='سَطْحُ الْمَرْصَدِ')
    floor = Image.new('RGBA', (w * SQ, h * SQ), (130, 190, 230, 255))
    d = ImageDraw.Draw(floor)
    for y in range(0, 3 * SQ):                                   # the sky above the parapet
        t = y / (3 * SQ)
        d.line([(0, y), (w * SQ, y)], fill=(int(110 + 50 * t), int(170 + 30 * t), int(220 + 10 * t), 255))
    d.ellipse([200, 6, 214, 20], fill=(252, 240, 160))           # the sun
    d.ellipse([40, 10, 50, 20], fill=(236, 232, 214)); d.ellipse([44, 8, 54, 18], fill=(130, 180, 226))   # the daytime moon
    for cx, cy in ((90, 14), (140, 22)):
        d.ellipse([cx, cy, cx + 30, cy + 10], fill=(244, 244, 248)); d.ellipse([cx + 8, cy - 5, cx + 24, cy + 7], fill=(250, 250, 252))
    p.ground = floor
    K.paving(p.ground, rect_squares(0, 3, w - 1, h - 1), seed=81)
    p.ground.alpha_composite(Image.new('RGBA', (w * SQ, 6), (150, 120, 90, 255)), (0, 3 * SQ - 6))
    p.block_rect(0, 0, w - 1, 2)
    for x in range(w):
        p.block((x, h - 1))
    for y in range(3, h):
        p.block((0, y)); p.block((w - 1, y))
    p.solid.discard((1, 10)); p.solid.discard((0, 10))
    tele = Image.new('RGBA', (24, 30), (0, 0, 0, 0)); td = ImageDraw.Draw(tele)
    td.line([(4, 29), (12, 14)], fill=INK); td.line([(20, 29), (12, 14)], fill=INK)
    td.polygon([(6, 14), (20, 2), (23, 5), (9, 17)], fill=INK); td.polygon([(7, 14), (20, 3), (22, 5), (9, 16)], fill=(190, 150, 60))
    p.obj('telescope', 'instrument', tele, 7 * SQ, 6 * SQ - 14, solid=[(7, 5), (8, 5)])
    p.look('telescope', [(7, 5), (8, 5)], word='najm', text='The telescope. At night it shows stars nobody can see with their eyes alone.')
    p.obj('star chart', 'paper', B.sky_drawing('night')[0], 11 * SQ, 7 * SQ, solid=[(11, 7)])
    p.look('star chart', [(11, 7)], word='rasm', text='A drawing of the night sky, every star in its place.')
    p.obj('vane', 'instrument', B.weather_vane()[0], 13 * SQ + 1, 6 * SQ - 18, solid=[(13, 5)])
    p.look('sun', [(12, 2), (13, 2)], word='shams', text='The sun, too bright to look at for long.')
    p.look('moon', [(2, 2), (3, 2)], word='qamar', text='The moon, pale in the daytime sky.')
    p.look('clouds', [(5, 2), (6, 2), (8, 2), (9, 2)], word='sahab', text='White clouds drifting east.')
    p.look('sky', [(x, 2) for x in range(2, 14)], word='samaa', text='The whole sky, from one edge of the world to the other.')
    p.look('roof', [(4, 8), (5, 8)], word='sath', text='The flat roof of the observatory, open to the sky.', walkable=True)
    p.door((1, 10), 'observatory-court', (28, 11), 'down', kind='stairs')
    p.start(2, 10, 'right')
    p.background(outdoor=True)
    p.person('watcher', 'hishamreader', 10, 9, 'up', 'Hisham', talk=['I have counted the stars every night for a year. I am up to three thousand.'])
    return p


if __name__ == '__main__':
    print(build().export('amal', moments=[('court', 'the observatory and its court', (22, 10), ('amal', 20, 15, 'up'))]))
    print(roof().export())
    print(records().export())
    print(workshop().export())
