"""Look Bible stills: scenes rebuilt to the 13 Oct 2026 Look Bible.

Composed at native 16 px (320x192 view), then scaled 4x as a whole. Writes png/ and
things.json for Stillroom. Run: python3 docs/stills-look-bible/build.py
"""
import json, sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parents[1] / 'stills'))
from PIL import Image, ImageDraw
import scenes as B

HERE = Path(__file__).resolve().parent
PNG = HERE / 'png'
DEC = B.K / 'base/buildings/house-decor'
SQ = 16
THINGS = {}


class Scene(B.Scene):
    def __init__(self, bg):
        super().__init__(bg)
        self.things = []

    def thing(self, name, kind, x, y, w, h, note=''):
        self.things.append({'name': name, 'kind': kind, 'x': round(x / SQ, 2), 'y': round(y / SQ, 2),
                            'w': round(w / SQ, 2), 'h': round(h / SQ, 2), 'note': note})

    def place(self, name, kind, im, x, y, note='', depth=None):
        self.add(im, x, y, depth)
        self.thing(name, kind, x, y, im.width, im.height, note)

    def save(self, file, label):
        out = self.render(file[:-4])
        (HERE / 'png' / file).write_bytes((B.OUT / file).read_bytes())
        (B.OUT / file).unlink()
        THINGS[file] = {'label': label, 'squarePx': SQ, 'zoom': B.SCALE, 'camera': [0, 0], 'things': self.things}
        return out


def piece(sheet, x, y, w, h):
    return B.cut(DEC / sheet, x, y, w, h)


def shadow(sc, cx, by, w, alpha=70):
    """Soft contact shadow under a standing thing, centred on cx, resting on baseline by."""
    lay = Image.new('RGBA', (B.W, B.H), (0, 0, 0, 0))
    ImageDraw.Draw(lay).ellipse([cx - w // 2, by - 2, cx + w // 2, by + 2], fill=(40, 20, 16, alpha))
    sc.img.alpha_composite(lay)


# The bedroom picture: a framed painting of the home oasis, 34x24 px, drawn with big shapes
# and few colours so it reads at 16 px (house, palm, dune, sun). Nothing that carries
# meaning is under 2 px.
def painting():
    im = Image.new('RGBA', (34, 24), (0, 0, 0, 0))
    d = ImageDraw.Draw(im)
    F, w, wl = (44, 24, 21), (150, 92, 48), (196, 136, 74)
    d.rectangle([0, 0, 33, 23], fill=F)
    d.rectangle([1, 1, 32, 22], fill=w)
    d.line([(1, 1), (32, 1)], fill=wl); d.line([(1, 1), (1, 22)], fill=wl)
    d.rectangle([3, 3, 30, 20], fill=(250, 214, 150))           # evening sky
    d.rectangle([3, 3, 30, 7], fill=(242, 186, 120))
    d.ellipse([22, 5, 27, 10], fill=(253, 236, 140)); d.point([(24, 4)], fill=(253, 236, 140))
    d.polygon([(3, 15), (12, 12), (22, 14), (30, 12), (30, 20), (3, 20)], fill=(228, 160, 102))  # far dune
    d.rectangle([3, 17, 30, 20], fill=(211, 143, 88))             # near sand
    # house: walls, flat roof lip, door, window
    d.rectangle([14, 11, 23, 17], fill=(236, 196, 140)); d.rectangle([13, 10, 24, 11], fill=(150, 92, 48))
    d.rectangle([17, 14, 19, 17], fill=(110, 62, 36)); d.rectangle([21, 13, 22, 14], fill=(60, 120, 150))
    # palm: curved trunk and four fronds
    for i, (x, y) in enumerate([(8, 17), (8, 16), (8, 15), (9, 14), (9, 13), (9, 12), (10, 11), (10, 10)]):
        d.point([(x, y)], fill=(110, 62, 36)); d.point([(x + 1, y)], fill=(140, 84, 48))
    G, g = (36, 96, 52), (62, 137, 72)
    d.polygon([(10, 9), (4, 9), (5, 8), (9, 7)], fill=g)
    d.polygon([(11, 9), (17, 10), (16, 8), (12, 7)], fill=g)
    d.polygon([(10, 9), (6, 12), (5, 11), (8, 8)], fill=G)
    d.polygon([(11, 9), (15, 13), (16, 12), (12, 8)], fill=G)
    d.rectangle([9, 8, 11, 9], fill=(150, 90, 50))
    return im


def window_light(sc, x, y, w, h, slant=8):
    lay = Image.new('RGBA', (B.W, B.H), (0, 0, 0, 0))
    ImageDraw.Draw(lay).polygon([(x, y), (x + w, y), (x + w + slant, y + h), (x + slant, y + h)],
                                fill=(255, 232, 176, 52))
    sc.img.alpha_composite(lay)


def bedroom():
    sc = Scene(B.VOID)
    B.room(sc, 5, 2, 10, 8)
    ox, oy = 80, 32
    floor_top = oy + 32
    # depth: soft shade where wall meets floor, darker band under the ceiling
    lay = Image.new('RGBA', (B.W, B.H), (0, 0, 0, 0))
    ImageDraw.Draw(lay).rectangle([ox, floor_top, ox + 159, floor_top + 3], fill=(70, 36, 24, 70))
    sc.img.alpha_composite(lay)
    sc.rect(ox, oy, 160, 2, (60, 34, 28, 255))

    # back wall: two windows with light falling across the floor
    for wx in (ox + 100, ox + 124):
        B.window(sc, wx, oy + 3)
        sc.thing('window', 'window', wx, oy + 3, 16, 16)
        window_light(sc, wx + 1, floor_top, 14, 30)
    pic = painting()
    sc.ground(pic, ox + 43, oy + 3)
    sc.thing('painting of the oasis at home', 'wall picture', ox + 43, oy + 3, pic.width, pic.height,
             'readable: palm, house, dune, sun; word shown in the text box when looked at')

    # top-left corner: full bookshelf against the wall
    sc.place('bookshelf', 'shelf', piece('bookshelves.png', 16, 0, 32, 32), ox + 4, oy + 6)
    # writing desk under the painting, with a stool, an open book and a candle on it
    desk = piece('tables.png', 0, 8, 32, 24)
    sc.place('writing desk', 'table', desk, ox + 44, oy + 26)
    sc.place('open book', 'item on desk', piece('placeable-decoration.png', 80, 48, 16, 16), ox + 52, oy + 26, depth=oy + 60)
    sc.place('candle', 'item on desk', piece('placeable-decoration.png', 32, 64, 16, 16), ox + 66, oy + 27, depth=oy + 61)
    sc.place('stool', 'chair', piece('chairs.png', 160, 48, 16, 16), ox + 52, oy + 50)
    # right: bed in the corner with a small plant beside it
    sc.place('bed', 'bed', B.cut(B.BEDS, 32, 32, 16, 32), ox + 142, oy + 28)
    sc.place('bedside drawers', 'drawers', piece('drawers.png', 0, 48, 16, 16), ox + 125, oy + 30)
    sc.place('water jug', 'item on drawers', piece('placeable-decoration.png', 96, 0, 16, 16), ox + 127, oy + 22, depth=oy + 47)
    sc.place('chest', 'chest', piece('indoor-decor.png', 80, 16, 16, 16), ox + 141, oy + 62)
    sc.place('small plant', 'plant', B.cut(B.DECOR, 64, 112, 16, 16), ox + 84, oy + 28)
    # floor: rug in the middle, potted tree bottom left, stairs bottom right
    B.rug(sc, 'green', ox + 56, oy + 66)
    sc.thing('rug', 'rug', ox + 56, oy + 66, 48, 32)
    sc.place('potted tree', 'plant', B.cut(B.DECOR, 32, 96, 16, 32), ox + 6, oy + 94)
    B.stairs(sc, ox + 136, oy + 102)
    sc.thing('stairs down', 'exit', ox + 136, oy + 102, 20, 24)

    # Amal on the rug, looking at the painting, with a contact shadow
    shadow(sc, 7 * 16 + 8 + 0, 6 * 16 + 16, 12)
    B.put_person(sc, 'amal', 7, 6, 'up', 'g')
    sc.thing('Amal', 'person', 7 * 16, 5 * 16 + 8, 16, 24)
    return sc.save('01-bedroom.png', 'Bedroom, Look Bible version')


def side_by_side(new, old_path, file):
    old = Image.open(old_path).convert('RGBA').crop((0, 16, 1280, 784))
    gap = 24
    out = Image.new('RGBA', (1280 * 2 + gap, 768 + 56), (22, 18, 28, 255))
    out.alpha_composite(old, (0, 56)); out.alpha_composite(new.convert('RGBA'), (1280 + gap, 56))
    d = ImageDraw.Draw(out)
    d.text((16, 18), 'THE OLD LOOK: the game now (3250)', fill=(251, 238, 210, 255))
    d.text((1280 + gap + 16, 18), 'THE NEW LOOK: Look Bible still', fill=(240, 206, 120, 255))
    out.save(PNG / file)


if __name__ == '__main__':
    B.OUT.mkdir(exist_ok=True)
    new = bedroom()
    if len(sys.argv) > 1:
        side_by_side(new, sys.argv[1], '00-bedroom-old-vs-new.png')
    (HERE / 'things.json').write_text(json.dumps({'screens': THINGS}, indent=1))
    print('ok')
