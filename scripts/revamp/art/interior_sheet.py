"""Builds the interior kit sheet and its Stillroom things.json.

Run from the repo root: python3 scripts/revamp/art/interior_sheet.py
Writes docs/stills-revamp-kit-interiors/png/kit-interiors.png (4x), bakery-preview.png and things.json.
"""
import json
import sys
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[2]
sys.path.insert(0, str(HERE))
sys.path.insert(0, str(HERE.parent))
import interior_kit as K  # noqa: E402
from placekit import Place, cast_frame  # noqa: E402

OUT = ROOT / 'docs/stills-revamp-kit-interiors'
ZOOM = 4
BG = (22, 18, 28, 255)
TEXT = (251, 238, 210, 255)
FONT = ImageFont.truetype(str(ROOT / 'public/assets/fonts/PixeloidSans.ttf'), 18)
SMALL = ImageFont.truetype(str(ROOT / 'public/assets/fonts/PixeloidSans.ttf'), 15)
SHEET_W = 440          # native px


def crop(img_meta, box):
    img, meta = img_meta
    return img.crop(box), dict(meta, size=(box[2] - box[0], box[3] - box[1]), anchor=box[3] - box[1] - 1)


def groups():
    k = K
    kit = k._item
    shell_k = k.kitchen_shell()
    shell_b = k.bakery_shell()
    return [
        ('FAMILY ROOM: cooking and water', [
            (kit(k.hearth, 'hearth, flame 1', 'hearth', 0), 0),
            (kit(k.hearth, 'hearth, flame 2', 'hearth', 1), 0),
            (kit(k.hearth, 'hearth, flame 3', 'hearth', 2), 0),
            (kit(k.dallah, 'dallah', 'cookware'), 0),
            (kit(k.pot_lidded, 'cooking pot', 'cookware'), 0),
            (kit(k.water_station, 'water jar and basin', 'water'), 0),
            (kit(k.kitchen_counter, 'kitchen counter', 'counter'), 0),
            (kit(k.bread_basket, 'bread basket', 'food'), 0),
            (kit(k.flour_bowl, 'flour bowl', 'food'), 0),
            (kit(k.rolling_pin, 'rolling pin', 'tool'), 0),
            (kit(k.flour_sack, 'flour sack', 'sack', 'stand'), 0),
            (kit(k.flour_sack, 'flour sack, open', 'sack', 'open'), 0),
            (kit(k.sacks_pile, 'sacks pile', 'sack'), 0),
            (kit(k.broom, 'broom', 'tool'), 0),
        ]),
        ('FAMILY ROOM: majlis', [
            (kit(k.low_table, 'low table', 'table'), 0),
            (kit(k.tray_cups, 'tray, cups, dates', 'food'), 0),
            (kit(k.floor_cushion, 'cushion teal', 'cushion', 'teal'), 0),
            (kit(k.floor_cushion, 'cushion rust', 'cushion', 'rust'), 0),
            (kit(k.floor_cushion, 'cushion plum', 'cushion', 'plum'), 0),
            (kit(k.floor_cushion, 'cushion olive', 'cushion', 'olive'), 0),
            (kit(k.majlis_seat, 'majlis seat, back wall', 'seat', 3), 0),
            (kit(k.majlis_seat, 'majlis seat, side wall', 'seat', 3, True), 0),
            (kit(k.rug_big, 'carpet', 'rug'), 0),
        ]),
        ('FAMILY ROOM: walls, doors, stairs, light', [
            (kit(k.stairs_down, 'stairs from the bedroom', 'stairs'), 0),
            (kit(k.door_south, 'door', 'door'), 0),
            (kit(k.door_mat, 'door mat', 'mat'), 0),
            (kit(k.sandals, 'sandals', 'detail'), 0),
            (kit(k.wall_shelf, 'wall shelf', 'shelf'), 30),
            (kit(k.wall_picture, 'wall picture', 'wall picture'), 32),
            (kit(k.lantern, 'lantern, glow 1', 'lantern', 0), 24),
            (kit(k.lantern, 'lantern, glow 2', 'lantern', 1), 24),
            (kit(k.window_kitchen, 'window', 'window'), 26),
            (kit(k.herb_bunch, 'hanging herbs', 'wall detail'), 24),
            (kit(k.herb_pot, 'herb pot', 'plant'), 0),
            (kit(k.storage_jars, 'storage jars', 'jars'), 0),
        ]),
        ('BAKERY', [
            (kit(k.bakery_counter, 'counter, 5 long', 'counter', 5), 0),
            (kit(k.bread_tray_full, 'bread tray', 'food'), 0),
            (kit(k.bread_oven, 'oven, fire 1', 'oven', 0), 0),
            (kit(k.bread_oven, 'oven, fire 2', 'oven', 1), 0),
            (kit(k.bread_oven, 'oven, fire 3', 'oven', 2), 0),
            (kit(k.peel, 'wooden peel', 'tool'), 0),
            (kit(k.baker_table, 'dough table', 'table'), 0),
            (kit(k.crate, 'crate of dates', 'crate', 'dates'), 0),
            (kit(k.crate, 'crate of onions', 'crate', 'onions'), 0),
            (kit(k.bread_shelf, 'bread shelf', 'shelf'), 30),
            (kit(k.goods_shelf, 'goods shelf', 'shelf'), 30),
            (kit(k.bakery_sign, 'loaf sign', 'sign'), 34),
            (kit(k.loaf, 'round loaf', 'food', 'round'), 0),
            (kit(k.loaf, 'flat bread', 'food', 'flat'), 0),
            (kit(k.loaf, 'long loaf', 'food', 'long'), 0),
        ]),
        ('FLOORS AND WALLS (two rooms, not the bedroom)', [
            (crop(shell_k, (0, 0, 112, 112)), 0),
            (crop(shell_b, (0, 0, 112, 112)), 0),
        ]),
    ]


def build_sheet():
    OUT.mkdir(parents=True, exist_ok=True)
    (OUT / 'png').mkdir(exist_ok=True)
    meas = ImageDraw.Draw(Image.new('RGBA', (4, 4)))
    person = cast_frame('amal')
    cells = []          # (group index, img, meta, hang, cell_w, above, label lines)
    for gi, (gname, items) in enumerate(groups()):
        for (img, meta), hang in items:
            lines = [meta['name'], '%dx%d' % (meta['size'][0], meta['size'][1])]
            lw = max(meas.textlength(t, font=SMALL) for t in lines) / ZOOM + 4
            cw = int(max(16 + 3 + img.width + 8, lw))
            above = max(24, meta['anchor'] + 1 + hang) + 2
            cells.append((gi, img, meta, hang, cw, above, lines))
    # flow into rows, each group starts a new row
    rows, cur, curw, cg = [], [], 0, None
    for c in cells:
        if cur and (c[0] != cg or curw + c[4] > SHEET_W):
            rows.append(cur); cur, curw = [], 0
        cur.append(c); curw += c[4]; cg = c[0]
    rows.append(cur)
    # vertical layout (native px): group title strip, then the row
    y = 4
    plan, titles, last_g = [], [], None
    for row in rows:
        gi = row[0][0]
        if gi != last_g:
            titles.append((groups_names()[gi], y)); y += 8; last_g = gi
        above = max(c[5] for c in row)
        base = y + above
        plan.append((row, base)); y = base + 14
    H = y + 4
    sheet = Image.new('RGBA', (SHEET_W, H), BG)
    things, labels = [], []
    for row, base in plan:
        x = 3
        for (gi, img, meta, hang, cw, above, lines) in row:
            sheet.alpha_composite(person, (x, base - 24))
            ox = x + 19
            bottom = base - hang
            oy = bottom - (meta['anchor'] + 1)
            if hang:     # a plaster backing so wall things do not float in the void
                d = ImageDraw.Draw(sheet)
                d.rectangle([ox - 2, oy - 3, ox + img.width + 1, base - 1], fill=(236, 220, 190, 255))
                d.line([(ox - 2, base - 1), (ox + img.width + 1, base - 1)], fill=(150, 90, 56, 255))
            sheet.alpha_composite(img, (ox, oy))
            labels.append((x, base + 2, lines))
            things.append({'name': meta['name'], 'kind': meta['kind'], 'x': round(ox / 16, 2), 'y': round(oy / 16, 2),
                           'w': round(img.width / 16, 2), 'h': round(img.height / 16, 2),
                           'note': '%dx%d px; floor line y=%d; %s' % (img.width, img.height, meta['anchor'], meta['notes'])})
            x += cw
    big = sheet.resize((sheet.width * ZOOM, sheet.height * ZOOM), Image.NEAREST)
    d = ImageDraw.Draw(big)
    for (tx, ty, lines) in labels:
        d.text((tx * ZOOM, ty * ZOOM), lines[0], font=SMALL, fill=TEXT)
        d.text((tx * ZOOM, ty * ZOOM + 18), lines[1], font=SMALL, fill=(196, 176, 140, 255))
    for (t, ty) in titles:
        d.text((3 * ZOOM, ty * ZOOM), t, font=FONT, fill=(240, 206, 120, 255))
    big.save(OUT / 'png/kit-interiors.png')
    return things


def groups_names():
    return ['FAMILY ROOM: cooking and water', 'FAMILY ROOM: majlis', 'FAMILY ROOM: walls, doors, stairs, light',
            'BAKERY', 'FLOORS AND WALLS (two rooms, not the bedroom)']


def bakery_preview():
    """The bakery composed with the kit (preview only, not a game place): 11x8 squares."""
    p = Place('bakery-preview', "Fatima's bakery", 11, 8)
    shell, _ = K.bakery_shell()
    p.paint(shell, 0, 0)
    base = 57

    def put(name, kind, made, left, floor=base, solid='none', depth=None, note=''):
        img, meta = made
        x = left - meta['bbox'][0]
        y = floor - meta['anchor']
        p.obj(name, kind, img, x, y, solid=None, depth=depth, note=note)
        return x, y, img, meta

    put('flour sacks', 'sack', K.sacks_pile(), 2)
    put('goods shelf', 'shelf', K.goods_shelf(), 3, floor=44)
    put('crates', 'crate', K.crate('dates'), 34)
    put('crate', 'crate', K.crate('onions'), 52, floor=base)
    put('crate on top', 'crate', K.crate('onions'), 40, floor=base - 13, depth=base + 1)
    put('bread shelf', 'shelf', K.bread_shelf(), 34, floor=34)
    put('loaf sign', 'sign', K.bakery_sign(), 86, floor=26)
    put('water jar', 'water', K.water_station(), 86)
    put('bread oven', 'oven', K.bread_oven(1), 114)
    put('peel', 'tool', K.peel(), 164)
    # counter and the things on it
    cx, cy, cimg, cmeta = put('counter', 'counter', K.bakery_counter(5), 40, floor=100)
    top = cy + 9
    tray = K.bread_tray_full()
    p.obj('bread tray', 'food', tray[0], cx + 4, top - 11, solid=None, depth=300)
    p.obj('bread tray', 'food', tray[0], cx + 36, top - 11, solid=None, depth=300)
    bb = K.bread_basket()
    p.obj('bread basket', 'food', bb, cx + 66, top - 12, solid=None, depth=300)
    put('baker table', 'table', K.baker_table(), 130, floor=94)
    mat = K.door_mat()[0]
    p.paint(mat, 5 * 16, 7 * 16 + 1)
    put('door', 'door', K.door_south(), 5 * 16 - 9, floor=8 * 16 - 1 + 0)
    p.person('fatima', 'fatima', 5, 4, 'down', 'Fatima')
    p.person('noor', 'noor', 3, 6, 'up', 'a customer')
    img = p.compose()
    big = img.resize((img.width * ZOOM, img.height * ZOOM), Image.NEAREST)
    big.save(OUT / 'png/bakery-preview.png')
    return p.things


if __name__ == '__main__':
    things = build_sheet()
    bakery = bakery_preview()
    record = {'screens': {
        'kit-interiors.png': {'label': 'Interior kit: family room, bakery, floors', 'squarePx': 16, 'zoom': ZOOM,
                              'camera': [0, 0], 'things': things},
        'bakery-preview.png': {'label': 'Bakery composed from the kit (preview)', 'squarePx': 16, 'zoom': ZOOM,
                               'camera': [0, 0], 'things': bakery}}}
    (OUT / 'things.json').write_text(json.dumps(record, indent=1, ensure_ascii=False))
    print('sheet ok', len(things), 'things')
