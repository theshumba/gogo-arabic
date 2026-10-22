"""The binders' yard rooms: Nasma's paper store, Farid's binding workshop and Muna's drying room.
Run: python3 scripts/revamp/places/binders_rooms.py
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
import library_kit as B                # noqa: E402
from downstairs import put, glow       # noqa: E402
from souk_rooms import room, kit       # noqa: E402

BASE = 57
INK = (44, 24, 21)


def tool(kind):
    """Small binding tools for the bench, drawn at true scale."""
    im = Image.new('RGBA', (12, 6), (0, 0, 0, 0))
    d = ImageDraw.Draw(im)
    if kind == 'needle':
        d.line([(0, 3), (10, 2)], fill=(200, 200, 210)); d.point([(9, 2)], fill=INK)
    elif kind == 'scissors':
        d.line([(0, 0), (8, 5)], fill=(150, 150, 164)); d.line([(0, 5), (8, 0)], fill=(150, 150, 164))
        d.ellipse([7, 0, 11, 2], outline=INK); d.ellipse([7, 3, 11, 5], outline=INK)
    elif kind == 'ruler':
        d.rectangle([0, 1, 11, 4], fill=INK); d.rectangle([1, 2, 10, 3], fill=(214, 170, 100))
        for x in range(2, 10, 2):
            d.point([(x, 2)], fill=INK)
    elif kind == 'ink':
        d.rectangle([3, 1, 8, 5], fill=INK); d.rectangle([4, 2, 7, 4], fill=(30, 30, 60)); d.rectangle([4, 0, 7, 1], fill=(150, 120, 80))
    elif kind == 'thread':
        d.ellipse([3, 0, 9, 5], fill=INK); d.ellipse([4, 1, 8, 4], fill=(196, 58, 50))
    elif kind == 'torn':
        d.polygon([(0, 0), (10, 0), (8, 2), (11, 3), (9, 5), (0, 5)], fill=(244, 236, 214)); d.line([(8, 2), (11, 3), (9, 5)], fill=(160, 140, 120))
    return im


def marks_board():
    """A board of word pairs told apart only by their vowel marks (shapes, no real writing), 44x24."""
    im = Image.new('RGBA', (44, 24), (0, 0, 0, 0))
    d = ImageDraw.Draw(im)
    d.rectangle([0, 0, 43, 23], fill=INK); d.rectangle([1, 1, 42, 22], fill=(150, 104, 64)); d.rectangle([3, 3, 40, 20], fill=(238, 226, 196))
    for row, y in enumerate((7, 12, 17)):
        for x0 in (6, 24):
            d.line([(x0, y), (x0 + 12, y)], fill=(60, 40, 40))
            d.point([(x0 + 3, y - 2), (x0 + 8, y - 2 if x0 == 6 else y + 2)], fill=(196, 58, 50))
    return im, {'bbox': (0, 0, 44, 24), 'anchor': 24}


def paper_store():
    p = room('paper-store', "Nasma's paper store", 'مَخْزَنُ الْوَرَقِ', 10, 8, 5, 'binders-yard', (4, 11))
    put(p, 'goods shelf', 'shelf', K.goods_shelf(), 3, 44)
    put(p, 'goods shelf', 'shelf', K.goods_shelf(), 35, 44)
    put(p, 'goods shelf', 'shelf', K.goods_shelf(), 112, 44)
    put(p, 'crate', 'crate', K.crate('onions'), 140, BASE, solid=[(8, 3), (9, 3)])
    cx, cy, _, _ = put(p, 'counter', 'counter', K.bakery_counter(4), 48, 96, solid=[(3, 5), (4, 5), (5, 5), (6, 5)])
    p.obj('pages', 'paper', Image.new('RGBA', (12, 5), (244, 236, 214, 255)), cx + 4, cy - 1, solid=None, depth=300)
    p.obj('torn page', 'paper', tool('torn'), cx + 22, cy, solid=None, depth=300)
    p.obj('ink', 'paper', tool('ink'), cx + 40, cy, solid=None, depth=300)
    p.look('pages', [(3, 5)], word='safha', text='Loose pages, each one marked with its place in a book.')
    p.look('torn page', [(4, 5)], word='mumazzaq', text='A torn page, waiting to be mended.')
    p.look('ink', [(5, 5), (6, 5)], word='hibr', text='A pot of black ink, thick as honey.')
    p.person('nasma', 'nasmapaper', 5, 4, 'down', 'Nasma', note='behind her counter')
    return p


def workshop():
    p = room('binding-workshop', "Farid's binding workshop", 'وَرْشَةُ التَّجْلِيدِ', 11, 8, 5, 'binders-yard', (14, 11))
    glow(p, 90, 40, 28, 50)
    put(p, 'marks board', 'board', marks_board(), 64, 18)
    put(p, 'leather', 'leather', kit(B.leather_stack()), 8, BASE, solid=[(0, 3)])
    put(p, 'book press', 'press', kit(B.book_press()), 140, BASE, solid=[(8, 3), (9, 3)])
    tx, ty, timg, _ = put(p, 'binding bench', 'table', K.low_table(), 40, 96, solid=[(2, 5), (3, 5), (4, 5)])
    for k, kind in enumerate(('thread', 'needle', 'scissors', 'ruler')):
        p.obj(kind, 'tool', tool(kind), tx + 2 + k * 9, ty + 1, solid=None, depth=ty + timg.height + 1)
    tx2, ty2, timg2, _ = put(p, 'cover table', 'table', K.low_table(), 104, 96, solid=[(6, 5), (7, 5), (8, 5)])
    p.obj('cover', 'book', B.goods('books')[0], tx2 + 12, ty2 - 4, solid=None, depth=ty2 + timg2.height + 1)
    p.obj('glue', 'glue', B.glue_pot()[0], tx2 + 30, ty2 - 6, solid=None, depth=ty2 + timg2.height + 1)
    p.look('marks board', [(4, 3), (5, 3), (6, 3)], word=None, text='')
    p.look('binding bench', [(2, 5), (3, 5), (4, 5)], word=None, text='Thread, a needle, scissors and a ruler, laid out in a row.')
    p.look('thread', [(2, 6)], word='khayt', text='Strong red thread for sewing pages.', walkable=True)
    p.look('needle', [(3, 6)], word='ibra', text='A long binding needle.', walkable=True)
    p.look('scissors', [(4, 6)], word='maqass', text='Heavy scissors for trimming pages.', walkable=True)
    p.look('ruler', [(1, 5)], word='mistara', text='A ruler, so every page is cut the same.')
    p.look('cover', [(6, 5), (7, 5)], word='ghilaf', text='A new leather cover, waiting for its book.')
    p.look('glue', [(8, 5)], word='samgh', text='Glue for the spine.')
    p.look('leather', [(0, 3)], word='jild', text='Soft leather for covers.')
    p.look('book press', [(8, 3), (9, 3)], word='mikbas', text='A smaller press for single books.')
    p.person('farid-in', 'faridbinder', 6, 4, 'down', 'Farid', note='at his bench')
    return p


def drying_room():
    p = room('drying-room', "Muna's drying room", 'غُرْفَةُ التَّجْفِيفِ', 10, 8, 5, 'binders-yard', (23, 11), shell='kitchen')
    glow(p, 40, 50, 30, 60)
    for x, wet in ((24, True), (96, False)):
        fr = [B.drying_rack(f)[0] for f in range(2)]
        put(p, 'wet sheets' if wet else 'dry sheets', 'rack', kit((fr[0], {'anchor': 29})), x, 80, solid=[(x // 16, 4), (x // 16 + 2, 4)],
            frames=fr[1:], fps=1)
    put(p, 'brush', 'glue', kit(B.glue_pot()), 74, BASE, solid=[(4, 3)])
    p.look('wet sheets', [(1, 4), (2, 4), (3, 4)], word='mubtall', text='Wet sheets, dripping onto the floor.')
    p.look('dry sheets', [(6, 4), (7, 4), (8, 4)], word='jaaf', text='Dry sheets, crisp and flat, ready for binding.')
    p.look('brush', [(4, 3)], word='fursha', text='A wide brush for smoothing wet pages flat.')
    p.person('muna-in', 'munadryer', 5, 5, 'up', 'Muna', note='between the racks')
    return p


if __name__ == '__main__':
    for b in (paper_store, workshop, drying_room):
        b().export()
        print('built', b.__name__)
