"""Builds the exterior kit sheets: every piece laid out in labelled groups, each beside the 16x24
person standing on the same base line, at native size, then the whole sheet scaled 4x with
Image.NEAREST. Labels are added after scaling. Also writes things.json (Stillroom format).

Run from the repo root: python3 scripts/revamp/art/exterior_sheet.py
"""
import json
import sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[2]
sys.path.insert(0, str(HERE))
sys.path.insert(0, str(HERE.parent))
from PIL import Image, ImageDraw, ImageFont          # noqa: E402
import exterior_kit as K                              # noqa: E402
from placekit import cast_frame                       # noqa: E402

SQ, ZOOM = 16, 4
OUT = ROOT / 'docs/stills-revamp-kit-exteriors'
FONT = ImageFont.truetype(str(ROOT / 'public/assets/fonts/PixeloidSans.ttf'), 18)
BG, TEXT = (22, 18, 28), (251, 238, 210)
SHEET_W = 520          # native px, 2080 px scaled


class Item:
    """One thing on a sheet: label, kind, a list of frames (native images), its meta, and ground flag."""
    def __init__(self, label, kind, frames, m, flat=False, person=True, shadow=True, note=''):
        self.label, self.kind, self.m = label, kind, m
        self.frames = frames if isinstance(frames, list) else [frames]
        self.flat, self.person, self.shadow, self.note = flat, person, shadow, note


def one(label, kind, fn, *a, **kw):
    img, m = fn(*a)
    return Item(label, kind, [img], m, **kw)


def several(label, kind, fn, argsets, **kw):
    res = [fn(*a) for a in argsets]
    return Item(label, kind, [r[0] for r in res], res[0][1], **kw)


def label_w(text):
    return int(FONT.getlength(text) / ZOOM) + 3


def cell(item):
    """Render one item: sand strip, shadow, piece(s), person. Returns (image, anchor_y, positions)."""
    fr = item.frames
    gap = 3
    pw = sum(f.width for f in fr) + gap * (len(fr) - 1)
    ph = max(f.height for f in fr)
    anchor = item.m['anchor'] if not item.flat else ph
    shpad = 0 if (item.flat or not item.shadow) else int(ph * 0.45) + 4
    person_w = 16 + 5 if item.person else 0
    w = max(pw + shpad + person_w + 4, label_w(item.label + ' ' + '%dx%d' % item.m['size']))
    need_top = (24 - anchor + 2) if (item.person and not item.flat) else 0
    top = max(6, need_top)
    h = top + max(ph, anchor + 4) + 6
    im = Image.new('RGBA', (w, h), (0, 0, 0, 0))
    x = 2
    pos = []
    for f in fr:
        if not item.flat and item.shadow:
            sh, _ = K.cast_shadow(f, item.m['anchor'], foot=item.m.get('foot'))
            im.alpha_composite(sh, (x, top))
        im.alpha_composite(f, (x, top))
        pos.append((x, top, f.width, f.height))
        x += f.width + gap
    if item.person:
        px = x + shpad + 1
        im.alpha_composite(cast_frame('amal'), (px, top + anchor - 23 - 1 if not item.flat else top + ph - 23))
    return im, pos


def build_sheet(title, groups, filename, sand=True):
    """groups: list of (group title, [Item]). Returns (image path, things list)."""
    rows = []                 # each row: (title or None, [Item cells])
    for gtitle, items in groups:
        rows.append(('title', gtitle))
        cur, curw = [], 0
        for it in items:
            c, pos = cell(it)
            if cur and curw + c.width + 4 > SHEET_W:
                rows.append(('row', cur)); cur, curw = [], 0
            cur.append((it, c, pos)); curw += c.width + 4
        if cur:
            rows.append(('row', cur))
    # measure
    LABEL_H = 8                         # native px reserved under each row for labels (32 scaled)
    TITLE_H = 9
    heights = []
    for kind, data in rows:
        if kind == 'title':
            heights.append(TITLE_H)
        else:
            heights.append(max(c.height for _, c, _ in data) + LABEL_H + 3)
    H = sum(heights) + 6
    sheet = Image.new('RGBA', (SHEET_W, H), (*BG, 255))
    things = []
    labels = []                         # (x, y, text) in scaled coords added later
    y = 3
    for (kind, data), hh in zip(rows, heights):
        if kind == 'title':
            labels.append((4 * ZOOM, y * ZOOM, data, True))
            y += hh
            continue
        band_h = hh - LABEL_H - 1
        if sand:
            strip = K.base_sand(SHEET_W // SQ + 1, band_h // SQ + 2, seed=y)
            sheet.alpha_composite(strip.crop((0, 0, SHEET_W, band_h)), (0, y))
        x = 2
        for it, c, pos in data:
            sheet.alpha_composite(c, (x, y + band_h - c.height))
            for (fx, fy, fw, fh), fi in zip(pos, range(len(pos))):
                things.append({'name': it.label + ('' if len(pos) == 1 else ' frame %d' % fi), 'kind': it.kind,
                               'x': round((x + fx) / SQ, 2), 'y': round((y + band_h - c.height + fy) / SQ, 2),
                               'w': round(fw / SQ, 2), 'h': round(fh / SQ, 2),
                               'note': it.note or it.m.get('notes', '')})
            labels.append((x * ZOOM, (y + band_h + 1) * ZOOM, '%s %dx%d' % (it.label, *it.m['size']), False))
            x += c.width + 4
        y += hh
    big = sheet.resize((sheet.width * ZOOM, sheet.height * ZOOM), Image.NEAREST)
    d = ImageDraw.Draw(big)
    for lx, ly, text, bold in labels:
        d.text((lx + 2, ly), text, font=FONT, fill=TEXT)
        if bold:
            d.line([(lx + 2, ly + 22), (lx + 2 + int(FONT.getlength(text)), ly + 22)], fill=TEXT)
    OUT.mkdir(parents=True, exist_ok=True)
    (OUT / 'png').mkdir(exist_ok=True)
    big.convert('RGB').save(OUT / 'png' / filename)
    return filename, things, sheet.size


def patch_sample(kind, seed=1, w=6, h=4):
    g = K.base_sand(w, h, seed=3)
    if kind == 'sand_mid':                      # the sheet itself is mid sand, so show it on a darker ground
        K.paint_patch(g, [(x, y) for x in range(w) for y in range(h)], 'sand_dark', 99, rim=False, wobble=0, soften=1)
    K.paint_patch(g, [(x, y) for x in range(1, w - 1) for y in range(1, h - 1)], kind, seed)
    return g, {'name': 'ground-' + kind, 'size': g.size, 'solid': [], 'anchor': g.height,
               'notes': 'Ground patch: soft organic edge, lit rim top left, shaded rim bottom right.'}


def main():
    sheets = {}

    # ---------------------------------------------------------------- buildings
    buildings = [
        one('home 4x4', 'building', K.home_small, note='door square (1, 3); whole footprint solid except the door'),
        one('home 5x5', 'building', K.home_big, note='door square (1, 4); upstairs room, terrace, ladder'),
        one('bakery 6x5', 'building', K.bakery, note='door square (2, 4); chimney smoke anchored at x 54, y 4'),
        Item('chimney smoke', 'animation', [f for f in K.chimney_smoke()[0]], K.chimney_smoke()[1], person=False, shadow=False,
             note='3 frames, loop; place above the bakery chimney'),
        one('wall and gate 6x3', 'building', K.wall_gate, note='walk through (2, 2) and (3, 2)'),
        Item('low wall', 'wall', [K.low_wall(k, i)[0] for i, k in enumerate(('left', 'mid', 'post', 'spout', 'right'))],
             K.low_wall('mid')[1], note='left, mid, post, drain spout, right columns; solid'),
        one('timber gate 2x1', 'gate', K.wall_door, note='closed gate set in a wall, solid'),
        Item('wall shade', 'shade', [K.wall_shade(4)[0]], K.wall_shade(4)[1], person=False, shadow=False, flat=True,
             note='translucent shade patch over a wall'),
        one('palm crown', 'tree', K.palm_crown, shadow=False, note='crown only, for palms looking over a wall'),
        Item('low wall single', 'wall', [K.low_wall_run(4, 2)[0]], K.low_wall_run(4)[1], note='a run of 4'),
        Item('door mat', 'ground detail', [K.door_mat()[0]], K.door_mat()[1], flat=True),
    ]
    sheets['kit-exteriors-buildings.png'] = ('Exterior kit: buildings and walls', [('Buildings and walls, three-quarter view, light from the top left', buildings)])

    # ---------------------------------------------------------------- nature
    nature = [
        one('date palm 2x4', 'tree', K.palm_date, note='solid (1, 3); fronds draw over people behind'),
        one('young palm 2x3', 'tree', K.palm_young),
        one('acacia 4x3', 'tree', K.acacia, note='solid trunk (2, 2)'),
        several('bush', 'plant', K.bush, [(0,), (1,), (2,)]),
        several('grass tuft', 'ground detail', K.grass_tuft, [(0,), (1,), (2,)], flat=True, person=False),
        several('flowers', 'ground detail', K.flowers, [('gold',), ('red',), ('violet',), ('white',)], flat=True, person=False),
        several('rock small', 'rock', K.rock_small, [(0,), (1,)]),
        one('rock large 2x2', 'rock', K.rock_large),
        one('ledge big 4x2', 'ledge', K.ledge_big, 4, 1, note='raised ledge: lit top face, clear front face; solid'),
        one('ledge 4 wide', 'ledge', K.ledge, 4, note='autotile: left, mid, right, single columns'),
        Item('ledge columns', 'ledge', [K.ledge_piece(k, 0)[0] for k in ('left', 'mid', 'right', 'single')], K.ledge_piece('mid')[1]),
        several('reeds', 'plant', K.reeds, [(0,), (1,)]),
    ]
    sheets['kit-exteriors-nature.png'] = ('Exterior kit: nature', [('Trees, plants and rocks', nature)])

    # ---------------------------------------------------------------- props
    props = [
        one('well 2x2.5', 'well', K.well, note='solid (0, 2) (1, 2); bucket on rope, water jar'),
        one('market stall 3x3', 'stall', K.market_stall),
        one('cart 3x2', 'cart', K.cart, True),
        one('cart empty', 'cart', K.cart, False),
        one('lantern post', 'light', K.lantern_post),
        Item('lantern glow', 'light', [K.lantern_glow()[0]], K.lantern_glow()[1], person=False, shadow=False, flat=True),
        several('laundry line', 'laundry', K.laundry_line, [(0,), (1,)], note='2 frames'),
        one('banner', 'banner', K.banner),
        one('shade cloth 3', 'shade', K.shade_cloth, 3),
        one('shade cloth 4', 'shade', K.shade_cloth, 4, note='4 wide: a bench fits between the poles'),
        one('coffee brazier', 'brazier', K.coffee_brazier),
        Item('date mat', 'ground detail', [K.date_mat(3, 2, 1)[0]], K.date_mat()[1], flat=True),
        Item('plank bridge', 'bridge', [K.plank_bridge()[0]], K.plank_bridge()[1], flat=True),
        several('channel', 'water', K.channel, [(4, f) for f in range(4)], flat=True, note='irrigation channel, 4 frames'),
        one('bench', 'seat', K.bench),
        several('frond fence', 'fence', K.frond_fence, [(0,), (1,), (2,)]),
        one('trough', 'trough', K.trough),
        several('jar', 'jar', K.jar, [(0,), (1,), (2,)]),
        several('sack', 'sack', K.sack, [(0,), (1,), (2,)]),
        several('crate', 'crate', K.crate, [(0,), (1,)]),
        several('basket', 'basket', K.basket, [(0,), (1,), (2,), (3,)]),
        one('bucket', 'tool', K.bucket),
        one('broom', 'tool', K.broom),
        several('hen', 'animal', K.hen, [(0, 0), (1, 0), (0, 1), (0, 2)], note='frames 0 stand, 1 peck; 3 colours'),
        several('goat', 'animal', K.goat, [(0,), (1,)], note='2 frames'),
    ]
    sheets['kit-exteriors-props.png'] = ('Exterior kit: props', [('Props grouped by job: water, market, washing, animals, stores', props)])

    # ---------------------------------------------------------------- ground
    ground = []
    for k in ('sand_light', 'sand_mid', 'sand_dark', 'sand_deep', 'path', 'earth', 'wet', 'grass', 'straw', 'shade'):
        img, m = patch_sample(k, seed=sum(map(ord, k)) % 50)
        ground.append(Item(k.replace('_', ' '), 'ground', [img], m, flat=True, person=False))
    pv = K.base_sand(6, 4, seed=3)
    K.paving(pv, [(x, y) for x in range(1, 5) for y in range(1, 3)], seed=7)
    ground.append(Item('paving', 'ground', [pv], {'name': 'paving', 'size': pv.size, 'solid': [], 'anchor': 48,
                                                  'notes': 'Flagstone paving with a raised kerb on its lower right edge'}, flat=True, person=False))
    fp = K.base_sand(3, 4, seed=3)
    K.footprints(fp, 22, 34, steps=7, direction='down', seed=3)
    ground.append(Item('footprints', 'ground detail', [fp], {'name': 'footprints', 'size': fp.size, 'solid': [], 'anchor': 48,
                                                           'notes': 'Trail of prints leading to a door'}, flat=True, person=False))
    pb = K.base_sand(3, 3, seed=3)
    K.pebbles(pb, [(x, y) for x in range(3) for y in range(3)], seed=5, n=9)
    ground.append(Item('pebbles', 'ground detail', [pb], {'name': 'pebbles', 'size': pb.size, 'solid': [], 'anchor': 48,
                                                        'notes': 'Scattered pebbles'}, flat=True, person=False))
    dr = K.base_sand(3, 2, seed=3)
    K.sand_drift(dr, 6, 24, 36, seed=4)
    ground.append(Item('sand drift', 'ground detail', [dr], {'name': 'drift', 'size': dr.size, 'solid': [], 'anchor': 32,
                                                           'notes': 'A low drift, lit ridge, shaded lee'}, flat=True, person=False))
    # the helper at work: the same 8x4 area flat, then dressed with patches
    flat = K.base_sand(8, 4, seed=3)
    dressed = K.base_sand(8, 4, seed=3)
    K.paint_patch(dressed, [(x, y) for x in range(1, 5) for y in range(0, 3)], 'sand_light', 11)
    K.paint_patch(dressed, [(x, y) for x in range(4, 8) for y in range(1, 4)], 'sand_dark', 12)
    K.paint_patch(dressed, [(1, 3), (2, 3), (0, 3)], 'grass', 13)
    K.paint_patch(dressed, [(x, 2) for x in range(0, 8)], 'path', 14, wobble=3)
    for im in (flat, dressed):
        ImageDraw.Draw(im).rectangle([0, 0, im.width - 1, im.height - 1], outline=K.INK)
    for im, label in ((flat, 'one flat sheet'), (dressed, 'paint_patch() at work')):
        ground.append(Item(label, 'ground', [im], {'name': label, 'size': im.size, 'solid': [], 'anchor': im.height,
                                                   'notes': 'paint_patch(ground, squares, kind, seed) paints a natural patch'}, flat=True, person=False))
    # water frames
    frames = [K.pond(5, 3, f)[0] for f in range(4)]
    for i, f in enumerate(frames):
        bg = K.base_sand(5, 3, seed=3)
        bg.alpha_composite(f)
        ground.append(Item('pond frame %d' % i, 'water', [bg], {'name': 'pond', 'size': bg.size, 'solid': [], 'anchor': 48,
                                                              'notes': 'Oasis pond with stone rim and ripples, 4 frames'}, flat=True, person=False))
    sheets['kit-exteriors-ground.png'] = ('Exterior kit: ground', [('Ground patches, paving, details and the pond', ground)])

    record = {'screens': {}}
    for fname, (label, groups) in sheets.items():
        f, things, size = build_sheet(label, groups, fname)
        record['screens'][f] = {'label': label, 'squarePx': SQ, 'zoom': ZOOM, 'camera': [0, 0], 'things': things}
        print('wrote', f, size)
    (OUT / 'things.json').write_text(json.dumps(record, indent=1, ensure_ascii=False))
    print('wrote things.json')


if __name__ == '__main__':
    main()
