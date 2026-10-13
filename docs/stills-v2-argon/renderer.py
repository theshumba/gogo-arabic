"""Native 16px still renderer for Gemini 4 Argon (Look Bible + Romestead edition).
A single placement record supplies native drawing, directional & contact shadows,
surface attachment bounds, collision footprints, and Stillroom things.json metadata.
"""
import random, json, copy
from PIL import Image, ImageDraw
from art import AS, P, HERE, ROOT, cast, INK


def px(v):
    return round(v * 16)


def intersects(a, b):
    return a[0] < b[0] + b[2] and a[0] + a[2] > b[0] and a[1] < b[1] + b[3] and a[1] + a[3] > b[1]


def contains(a, b):
    return a[0] <= b[0] and a[1] <= b[1] and a[0] + a[2] >= b[0] + b[2] and a[1] + a[3] >= b[1] + b[3]


class Scene:
    def __init__(self, id, w=72, h=48, bg='sand'):
        self.id = id
        self.w = px(w)
        self.h = px(h)
        self.img = Image.new('RGBA', (self.w, self.h), P[bg])
        self.items = []
        self.terrain = []
        self.water = Image.new('L', self.img.size, 0)
        self.bridges = []
        self.targets = []
        self.lights = []
        self.center = (px(32), px(24))
        self.serial = 0
        self.bg = bg

    def rect(self, name, x, y, w, h, color, kind='ground', border=None, note=''):
        b = [px(x), px(y), px(w), px(h)]
        d = ImageDraw.Draw(self.img)
        d.rectangle(
            (b[0], b[1], b[0] + b[2] - 1, b[1] + b[3] - 1),
            fill=P.get(color, color),
            outline=P.get(border, border) if border else None,
        )
        self.region(name, kind, b, note)

    def region(self, name, kind, b, note=''):
        self.terrain.append({'name': name, 'kind': kind, 'bounds': b, 'note': note})

    def material(self, mask, material):
        if material == 'pave':
            fill = Image.new('RGBA', self.img.size)
            tile = AS['tile-pave']['im']
            for y in range(0, self.h, tile.height):
                for x in range(0, self.w, tile.width):
                    fill.alpha_composite(tile, (x, y))
        elif material == 'grass':
            fill = Image.new('RGBA', self.img.size)
            tile = AS['tile-grass']['im']
            for y in range(0, self.h, tile.height):
                for x in range(0, self.w, tile.width):
                    fill.alpha_composite(tile, (x, y))
        else:
            fill = Image.new('RGBA', self.img.size, P.get(material, material))
        self.img.paste(fill, (0, 0), mask)

    def patch(self, name, pts, material='drift', rim=True):
        """Organic ground patch with optional subtle darker/lighter rim (Look Bible 0)."""
        coords = [(px(x), px(y)) for x, y in pts]
        m = Image.new('L', self.img.size, 0)
        d = ImageDraw.Draw(m)
        d.polygon(coords, fill=255)
        self.material(m, material)
        if rim:
            idraw = ImageDraw.Draw(self.img)
            rim_col = P['stoneHi'] if material in ('worn', 'soil') else P['worn']
            idraw.line(coords + [coords[0]], fill=rim_col, width=1)
        xs = [p[0] for p in coords]
        ys = [p[1] for p in coords]
        self.region(name, 'ground', [min(xs), min(ys), max(xs) - min(xs), max(ys) - min(ys)], material)

    def path(self, name, pts, width=3, material='path', stones=True):
        """Walkable path with lighter curb edge and Romestead-style stepping-stone centre line."""
        pts_px = [(px(x), px(y)) for x, y in pts]
        w_px = px(width)
        # Outer darker curb border
        curb = Image.new('L', self.img.size, 0)
        dc = ImageDraw.Draw(curb)
        dc.line(pts_px, fill=255, width=w_px + 4, joint='curve')
        for x, y in pts_px:
            dc.rectangle((x - w_px // 2 - 2, y - w_px // 2 - 2, x + w_px // 2 + 2, y + w_px // 2 + 2), fill=255)
        self.material(curb, 'stone' if material == 'pave' else 'worn')

        # Main path surface
        mask = Image.new('L', self.img.size, 0)
        d = ImageDraw.Draw(mask)
        d.line(pts_px, fill=255, width=w_px, joint='curve')
        for x, y in pts_px:
            d.rectangle((x - w_px // 2, y - w_px // 2, x + w_px // 2, y + w_px // 2), fill=255)
        self.material(mask, material)

        # Romestead-style stepping-stone centre dashes on main avenues
        if stones and width >= 2.2:
            idraw = ImageDraw.Draw(self.img)
            for (x0, y0), (x1, y1) in zip(pts_px, pts_px[1:]):
                dist = max(1, int(((x1 - x0) ** 2 + (y1 - y0) ** 2) ** 0.5))
                for s in range(8, dist - 6, 14):
                    t = s / dist
                    sx = round(x0 + (x1 - x0) * t)
                    sy = round(y0 + (y1 - y0) * t)
                    idraw.rectangle((sx - 2, sy - 2, sx + 2, sy + 1), fill=P['stone'], outline=P['stoneLo'])

        xs = [p[0] for p in pts_px]
        ys = [p[1] for p in pts_px]
        self.region(
            name,
            'ground',
            [min(xs) - w_px // 2, min(ys) - w_px // 2, max(xs) - min(xs) + w_px, max(ys) - min(ys) + w_px],
            'Walkable route with curb and stepping stones',
        )

    def paving(self, name, x, y, w, h, border=True):
        """Sandstone paved plaza with Romestead stone curb and corner accents."""
        self.patch(name, [(x, y), (x + w, y), (x + w, y + h), (x, y + h)], 'pave', rim=False)
        if border:
            d = ImageDraw.Draw(self.img)
            x0, y0, x1, y1 = px(x), px(y), px(x + w), px(y + h)
            d.rectangle((x0, y0, x1, y1), outline=P['stoneLo'], width=2)
            d.rectangle((x0 + 2, y0 + 2, x1 - 2, y1 - 2), outline=P['stoneHi'], width=1)
            for cx_i in range(x0 + 8, x1 - 4, 16):
                d.rectangle((cx_i, y0 + 1, cx_i + 3, y0 + 3), fill=P['stone'])
                d.rectangle((cx_i, y1 - 3, cx_i + 3, y1 - 1), fill=P['stone'])

    def terrace(self, name, x, y, w, h, material='drift'):
        """Raised ground shelf with lit top rim and visible 6px stone front face (Look Bible 0)."""
        x0, y0, x1, y1 = px(x), px(y), px(x + w), px(y + h)
        self.patch(name, [(x, y), (x + w, y), (x + w, y + h), (x, y + h)], material, rim=False)
        d = ImageDraw.Draw(self.img)
        # Top and side lit rim
        d.line([(x0, y0), (x1, y0)], fill=P['stoneHi'], width=2)
        d.line([(x0, y0), (x0, y1)], fill=P['stoneHi'], width=2)
        d.line([(x1, y0), (x1, y1)], fill=P['stone'], width=2)
        # Visible front vertical rock face along bottom edge
        face_h = 6
        d.rectangle((x0, y1 - face_h, x1, y1), fill=P['stone'], outline=P['stoneLo'])
        d.line([(x0 + 1, y1 - face_h), (x1 - 1, y1 - face_h)], fill=P['stoneHi'])
        for sx in range(x0 + 8, x1 - 4, 10):
            d.line([(sx, y1 - face_h + 1), (sx, y1 - 1)], fill=P['stoneLo'])
        # Soft ground shadow below the terrace face
        sh = Image.new('RGBA', self.img.size, (0, 0, 0, 0))
        ImageDraw.Draw(sh).rectangle((x0 + 2, y1 + 1, x1 + 2, y1 + 3), fill=(40, 20, 16, 55))
        self.img.alpha_composite(sh)

    def courtyard_wall(self, name, x, y, w, h, gates=()):
        """Romestead-style low stone wall enclosure with 3D top face, front face, and gate pillars.
        gates: list of ('south'|'north'|'east'|'west', offset_squares, width_squares)
        """
        d = ImageDraw.Draw(self.img)
        sh = Image.new('RGBA', self.img.size, (0, 0, 0, 0))
        sd = ImageDraw.Draw(sh)
        x0, y0, x1, y1 = px(x), px(y), px(x + w), px(y + h)

        def _h_seg(sx, ex, wy, label):
            if ex - sx < 6:
                return
            sd.rectangle((sx + 2, wy + 7, ex + 3, wy + 10), fill=(40, 20, 16, 65))
            d.rectangle((sx, wy, ex, wy + 7), fill=P['stone'], outline=INK)
            d.rectangle((sx + 1, wy + 1, ex - 1, wy + 3), fill=P['stoneHi'])
            for mx in range(sx + 8, ex - 4, 10):
                d.line([(mx, wy + 4), (mx, wy + 6)], fill=P['stoneLo'])
            # Corner / gate cap pillars
            for px_p in (sx, ex - 5):
                d.rectangle((px_p, wy - 2, px_p + 5, wy + 8), fill=P['stone'], outline=INK)
                d.rectangle((px_p + 1, wy - 1, px_p + 4, wy + 2), fill=P['stoneHi'])
            self.region(label, 'prop', [sx, wy, ex - sx, 8], 'Low stone courtyard wall')

        def _v_seg(wx, sy, ey, label):
            if ey - sy < 6:
                return
            sd.rectangle((wx + 5, sy + 2, wx + 8, ey + 2), fill=(40, 20, 16, 65))
            d.rectangle((wx, sy, wx + 5, ey), fill=P['stone'], outline=INK)
            d.rectangle((wx + 1, sy + 1, wx + 3, ey - 2), fill=P['stoneHi'])
            for my in range(sy + 8, ey - 4, 10):
                d.line([(wx + 1, my), (wx + 4, my)], fill=P['stoneLo'])
            self.region(label, 'prop', [wx, sy, 6, ey - sy], 'Low stone courtyard wall')

        for side, start, end, fixed in [
            ('north', x0, x1, y0),
            ('south', x0, x1, y1 - 7),
            ('west', y0, y1, x0),
            ('east', y0, y1, x1 - 5),
        ]:
            side_gates = sorted([(px(g_off), px(g_off + g_w)) for g_side, g_off, g_w in gates if g_side == side])
            cur = start
            for gs, ge in side_gates:
                if side in ('north', 'south'):
                    _h_seg(cur, gs, fixed, f'{name} ({side})')
                else:
                    _v_seg(fixed, cur, gs, f'{name} ({side})')
                cur = ge
            if side in ('north', 'south'):
                _h_seg(cur, end, fixed, f'{name} ({side})')
            else:
                _v_seg(fixed, cur, end, f'{name} ({side})')

        self.img.alpha_composite(sh)

    def waterway(self, name, pts, width=1):
        coords = [(px(x), px(y)) for x, y in pts]
        d = ImageDraw.Draw(self.img)
        w_px = px(width)
        d.line(coords, fill=P['stoneLo'], width=w_px + 6, joint='curve')
        d.line(coords, fill=P['stoneHi'], width=w_px + 4, joint='curve')
        d.line(coords, fill=P['waterD'], width=w_px, joint='curve')
        d.line(coords, fill=P['water'], width=max(2, w_px - 4), joint='curve')
        # Animated-style water ripple highlights along channel
        for (x0, y0), (x1, y1) in zip(coords, coords[1:]):
            dist = max(1, int(((x1 - x0) ** 2 + (y1 - y0) ** 2) ** 0.5))
            for s in range(6, dist - 6, 14):
                t = s / dist
                rx = round(x0 + (x1 - x0) * t)
                ry = round(y0 + (y1 - y0) * t)
                d.line((rx - 2, ry, rx + 2, ry), fill=P['waterL'])
        ImageDraw.Draw(self.water).line(coords, fill=255, width=w_px, joint='curve')
        xs = [p[0] for p in coords]
        ys = [p[1] for p in coords]
        self.region(
            name,
            'water',
            [min(xs) - w_px // 2, min(ys) - w_px // 2, max(xs) - min(xs) + w_px, max(ys) - min(ys) + w_px],
            'Stone-lined falaj irrigation channel',
        )

    def pool(self, name, pts):
        coords = [(px(x), px(y)) for x, y in pts]
        # Lush green bank around the pool first
        bank_pts = []
        cx = sum(x for x, _ in pts) / len(pts)
        cy = sum(y for _, y in pts) / len(pts)
        for x, y in pts:
            dx = 1.4 if x >= cx else -1.4
            dy = 1.4 if y >= cy else -1.4
            bank_pts.append((x + dx, y + dy))
        self.patch(name + ' grassy bank', bank_pts, 'grass', rim=True)

        shape = Image.new('L', self.img.size, 0)
        ImageDraw.Draw(shape).polygon(coords, fill=255)
        xs = [p[0] for p in coords]
        ys = [p[1] for p in coords]
        b = [min(xs), min(ys), max(xs) - min(xs), max(ys) - min(ys)]
        cells = {
            (x, y)
            for y in range(min(ys) // 16, max(ys) // 16)
            for x in range(min(xs) // 16, max(xs) // 16)
            if shape.getpixel((x * 16 + 8, y * 16 + 8))
        }
        nine = AS['pond9']['im']
        wp = self.water.load()
        for x, y in cells:
            i = 0 if (x - 1, y) not in cells else 2 if (x + 1, y) not in cells else 1
            j = 0 if (x, y - 1) not in cells else 2 if (x, y + 1) not in cells else 1
            tile = nine.crop((i * 16, j * 16, i * 16 + 16, j * 16 + 16))
            self.img.alpha_composite(tile, (x * 16, y * 16))
            for yy in range(16):
                for xx in range(16):
                    r, g, blue, a = tile.getpixel((xx, yy))
                    if a > 128 and blue > 140 and r < 70:
                        wp[x * 16 + xx, y * 16 + yy] = 255
        self.region(name, 'water', b, 'Approved pond9 stone-rimmed water basin')
        rr = random.Random(name)
        d = ImageDraw.Draw(self.img)
        for _ in range(max(12, b[2] * b[3] // 850)):
            x = rr.randrange(b[0] + 7, b[0] + b[2] - 14)
            y = rr.randrange(b[1] + 7, b[1] + b[3] - 7)
            if self.water.getpixel((x, y)) and self.water.getpixel((x + 10, y)):
                d.line((x, y, x + rr.randrange(4, 9), y), fill=P['waterL'])
                d.point((x + 2, y - 1), fill=P['waterD'])

    def bridge(self, name, x, y, w=3, h=2):
        b = [px(x), px(y), px(w), px(h)]
        d = ImageDraw.Draw(self.img)
        d.rectangle((b[0], b[1], b[0] + b[2], b[1] + b[3]), fill=P['wood'], outline=INK)
        for yy in range(b[1] + 2, b[1] + b[3], 5):
            d.line((b[0] + 1, yy, b[0] + b[2] - 1, yy), fill=P['woodHi'])
            d.line((b[0] + 1, yy + 1, b[0] + b[2] - 1, yy + 1), fill=P['woodLo'])
        for xx in [b[0], b[0] + b[2] - 3]:
            d.rectangle((xx, b[1] - 4, xx + 2, b[1] + b[3]), fill=P['woodLo'], outline=INK)
        self.bridges.append(b)
        ImageDraw.Draw(self.water).rectangle((b[0] + 3, b[1], b[0] + b[2] - 3, b[1] + b[3]), fill=0)
        self.region(name, 'ground', b, 'Walkable timber bridge joining dry banks')

    def place(self, key, x, y, name=None, kind='prop', note='', parent=None, surface=None, solid=True, foot=None, depth=None, bubble=None):
        a = AS[key]
        x_px = px(x)
        y_px = px(y)
        im = a['im']
        self.serial += 1
        fp = foot if foot is not None else a['foot']
        bbox = im.getbbox() or (0, 0, *im.size)
        ob = {
            'id': f'{self.id}-{self.serial}',
            'asset': key,
            'name': name or key,
            'kind': kind,
            'x': x_px,
            'y': y_px,
            'bounds': [x_px + bbox[0], y_px + bbox[1], bbox[2] - bbox[0], bbox[3] - bbox[1]],
            'footprint': [x_px + fp[0], y_px + fp[1], fp[2], fp[3]],
            'surface': ([x_px + a['surface'][0], y_px + a['surface'][1], *a['surface'][2:]] if a['surface'] else surface),
            'parent': parent,
            'solid': solid and fp[2] > 0,
            'depth': depth if depth is not None else y_px + fp[1] + fp[3],
            'note': note,
            'bubble': bubble,
        }
        if depth is None and kind == 'ground':
            ob['depth'] = -1
        self.items.append(ob)
        return ob

    def tree(self, x, y, key='palm-royal', name='Date palm'):
        return self.place(key, x, y, name, 'plant', 'Roots on dry land; canopy casts top-left directional shade')

    def person(self, key, x, y, direction='down', note='', bubble=None):
        return self.place(
            'person-' + key + '-' + direction,
            x,
            y - 0.5,
            cast.G_CAST[key]['name'],
            'person',
            note,
            solid=False,
            bubble=bubble,
        )

    def attach(self, key, parent, dx, dy, name, note=''):
        return self.place(
            key,
            (parent['x'] + dx) / 16,
            (parent['y'] + dy) / 16,
            name,
            'prop',
            note,
            parent=parent['id'],
            solid=False,
            depth=parent['depth'] + 0.1,
        )

    def house(self, key, x, y, name, note=''):
        ob = self.place(key, x, y, name, 'building', note)
        a = AS[key]
        if a['door']:
            dx, dy = a['door']
            dest = ((px(x) + dx) / 16, (px(y) + dy + 10) / 16)
            self.targets.append({'name': name + ' threshold', 'point': [round(px(x) + dx), round(px(y) + dy + 10)]})
            self.path(name + ' doorstep', [(dest[0], dest[1] - 0.6), (dest[0], dest[1] + 1.5)], 1.4, 'pave', stones=False)
        return ob

    def fence(self, x, y, length, gap=None):
        for xx in range(px(x), px(x + length) - 35, 32):
            if gap and gap[0] <= xx / 16 < gap[1]:
                continue
            self.place('fence', xx / 16, y, 'Wooden fence')

    def bed(self, name, x, y, w, h, crop='wheat'):
        """Cultivated crop plot with timber curb and irrigated furrows."""
        self.rect(name, x, y, w, h, 'soil', border='woodLo', note='Cultivated crop bed')
        d = ImageDraw.Draw(self.img)
        for yy in range(px(y) + 6, px(y + h) - 4, 16):
            d.line((px(x) + 2, yy, px(x + w) - 2, yy), fill=P['soilHi'], width=2)
            d.line((px(x) + 2, yy + 2, px(x + w) - 2, yy + 2), fill=P['waterD'], width=1)
        im_w, im_h = AS[crop]['im'].size
        for yy in range(px(y) + 2, max(px(y) + 3, px(y + h) - im_h + 1), 18):
            for xx in range(px(x) + 3, max(px(x) + 4, px(x + w) - im_w + 1), 18):
                self.place(crop, xx / 16, yy / 16, name + ' crop', 'plant', 'Rooted in irrigated soil', solid=False)

    def garden(self, name, x, y, w, h):
        pts = [
            (px(x + 0.4), px(y)), (px(x + w - 0.5), px(y)), (px(x + w), px(y + 0.5)),
            (px(x + w), px(y + h - 0.4)), (px(x + w - 0.4), px(y + h)), (px(x + 0.5), px(y + h)),
            (px(x), px(y + h - 0.5)), (px(x), px(y + 0.5)),
        ]
        d = ImageDraw.Draw(self.img)
        d.polygon(pts, fill=P['green'])
        d.line(pts + [pts[0]], fill=P['leaf'], width=2)
        r = random.Random(name)
        for _ in range(int(w * h * 2.5)):
            xx = r.randrange(px(x + 0.3), px(x + w - 0.3))
            yy = r.randrange(px(y + 0.3), px(y + h - 0.3))
            d.line((xx, yy, xx + 2, yy), fill=P['shade'] if _ % 2 else P['leaf'])
        self.region(name, 'ground', [px(x), px(y), px(w), px(h)], 'Irrigated planted garden bank')

    def lowwall(self, name, x, y, w):
        d = ImageDraw.Draw(self.img)
        xx, yy, ww = px(x), px(y), px(w)
        d.rectangle((xx, yy, xx + ww, yy + 9), fill=P['stoneLo'], outline=INK)
        d.rectangle((xx + 1, yy + 1, xx + ww - 1, yy + 5), fill=P['stone'])
        d.line((xx + 1, yy + 1, xx + ww - 1, yy + 1), fill=P['stoneHi'])
        for i in range(xx + 7, xx + ww - 3, 11):
            d.line((i, yy + 3, i, yy + 8), fill=P['stoneLo'])
        self.region(name, 'prop', [xx, yy, ww, 10], 'Low stone wall')

    def texture_ground(self):
        """Rich multi-tone desert ground texture (sand ripples, pebbles, tufts) on exposed ground."""
        d = ImageDraw.Draw(self.img)
        r = random.Random(self.id)
        sand_cols = {tuple(int(P[k][i:i + 2], 16) for i in (1, 3, 5)) for k in ['sand', 'drift', 'worn']}
        for y in range(6, self.h - 6, 10):
            for x in range(6, self.w - 10, 14):
                xx = x + r.randrange(0, 7)
                yy = y + r.randrange(0, 5)
                c = self.img.getpixel((xx, yy))
                if c[:3] in sand_cols and not self.water.getpixel((xx, yy)):
                    roll = r.random()
                    if roll < 0.38:
                        darker = tuple(max(0, v - 12) for v in c[:3]) + (255,)
                        lighter = tuple(min(255, v + 12) for v in c[:3]) + (255,)
                        length = r.choice([2, 3, 5])
                        d.line((xx, yy, xx + length, yy), fill=darker)
                        d.line((xx, yy - 1, xx + length - 1, yy - 1), fill=lighter)
                    elif roll < 0.44:
                        pebble = tuple(max(0, v - 22) for v in c[:3]) + (255,)
                        d.rectangle((xx, yy, xx + 1, yy + 1), fill=pebble)

    def cluster(self, name, x, y, w, h, seed=1, trees=True):
        """Dense oasis palm & scrub cluster framing edges and courtyards."""
        self.patch(name, [(x + 0.5, y), (x + w - 0.8, y), (x + w, y + 1), (x + w - 0.5, y + h), (x + 0.8, y + h + 0.3), (x, y + h - 0.8)], 'worn')
        if trees:
            self.garden(name + ' undergrowth', x + 0.8, y + 1.0, max(2, w - 1.6), max(2, h - 1.8))
        rnd = random.Random(seed)
        tree_choices = ['palm-royal', 'palm-date', 'palm', 'palm-wide', 'palm-small']
        count = max(3, round(w * h / 7.5))
        for _ in range(count):
            xx = x + rnd.uniform(0.2, max(0.3, w - 2.8))
            yy = y + rnd.uniform(0.2, max(0.3, h - 3.8))
            self.tree(xx, yy, rnd.choice(tree_choices) if trees else 'cactus', name)
        for _ in range(max(4, round(w * h / 4.5))):
            xx = x + rnd.uniform(0.2, max(0.4, w - 0.8))
            yy = y + rnd.uniform(0.8, max(1.0, h - 0.8))
            if 0 <= px(xx) < self.w and 0 <= px(yy) < self.h and not self.water.getpixel((px(xx), px(yy))):
                self.place('tuft2' if trees else 'rock2', xx, yy, name + ' ground growth', 'plant' if trees else 'prop', solid=False)

    def lamp(self, x, y, name='Path lantern'):
        ob = self.place('post-lamp', x, y, name, note='Lantern hangs from crossbar; post rooted in stone base')
        self.lights.append([ob['x'] + 16, ob['y'] + 13, 68])
        return ob

    def move(self, key, x, y, direction=None, bubble=None):
        sc = copy.deepcopy(self)
        ob = next(o for o in sc.items if o['kind'] == 'person' and o['asset'].startswith('person-' + key + '-'))
        ax = px(x) - ob['x']
        ay = px(y - 0.5) - ob['y']
        ob['x'] += ax
        ob['y'] += ay
        ob['bounds'][0] += ax
        ob['bounds'][1] += ay
        ob['footprint'][0] += ax
        ob['footprint'][1] += ay
        ob['depth'] += ay
        if direction:
            ob['asset'] = 'person-' + key + '-' + direction
        if bubble is not None:
            ob['bubble'] = bubble
        return sc

    @staticmethod
    def _emote(kind):
        g = {
            '!': ["....k....", "....k....", "....k....", "....k....", ".........", "....k...."],
            '?': ["...kkk...", "..k...k..", ".....k...", "....k....", ".........", "....k...."],
            '...': [".........", ".........", ".........", ".k..k..k.", ".........", "........."],
            'heart': [".........", "..rr.rr..", ".rrrrrrr.", "..rrrrr..", "...rrr...", "....r...."],
            'talk': [".........", "..kkkkk..", "..k...k..", "..kkkkk..", ".........", "........."],
        }[kind]
        cols = {'k': (44, 24, 21, 255), 'r': (176, 62, 50, 255)}
        im = Image.new('RGBA', (11, 12), (0, 0, 0, 0))
        d = ImageDraw.Draw(im)
        paper = (255, 248, 232, 255)
        d.rectangle([1, 0, 9, 8], fill=paper)
        d.rectangle([0, 1, 10, 7], fill=paper)
        d.line([(2, 0), (8, 0)], fill=INK)
        d.line([(2, 8), (8, 8)], fill=INK)
        d.line([(0, 2), (0, 6)], fill=INK)
        d.line([(10, 2), (10, 6)], fill=INK)
        for p in [(1, 1), (9, 1), (1, 7), (9, 7), (4, 9), (5, 9), (4, 10)]:
            im.putpixel(p, INK)
        im.putpixel((5, 8), paper)
        im.putpixel((4, 8), paper)
        for y, row in enumerate(g):
            for x, ch in enumerate(row):
                if ch != '.':
                    im.putpixel((1 + x, 1 + y), cols[ch])
        return im

    def draw(self, evening=False):
        im = self.img.copy()
        # 1. Draw soft directional top-left -> bottom-right ground shadows & dark contact shadows (Look Bible 0)
        sh = Image.new('RGBA', im.size, (0, 0, 0, 0))
        sd = ImageDraw.Draw(sh)
        for ob in self.items:
            a = AS[ob['asset']]
            if not a.get('shadow', True) or ob['parent']:
                continue
            bx, by, bw, bh = ob['bounds']
            fx, fy, fw, fh = ob['footprint']
            base_y = fy + fh if fh > 0 else by + bh
            cx = fx + fw // 2 if fw > 0 else bx + bw // 2
            if ob['kind'] == 'person':
                sd.ellipse((cx - 6, base_y - 2, cx + 7, base_y + 2), fill=(36, 18, 14, 85))
            elif ob['kind'] == 'animal':
                sd.ellipse((cx - bw // 3, base_y - 3, cx + bw // 3 + 3, base_y + 2), fill=(36, 18, 14, 75))
            elif ob['kind'] == 'plant' and bw >= 20:
                sd.ellipse((cx - bw // 3, base_y - 4, cx + bw // 2 + 5, base_y + 4), fill=(36, 18, 14, 60))
                sd.ellipse((cx - 4, base_y - 2, cx + 5, base_y + 2), fill=(36, 18, 14, 95))
            elif ob['kind'] == 'building':
                # Directional cast shadow to right & bottom + crisp contact shadow
                sd.polygon(
                    [(bx + 4, base_y), (bx + bw, base_y - 10), (bx + bw + 8, base_y - 4), (bx + bw + 6, base_y + 3), (bx + 4, base_y + 3)],
                    fill=(36, 18, 14, 58),
                )
                sd.rectangle((bx + 2, base_y - 1, bx + bw - 1, base_y + 1), fill=(30, 14, 12, 95))
            else:
                sd.ellipse((bx + 1, base_y - 2, bx + bw + 2, base_y + 2), fill=(36, 18, 14, 70))
        im.alpha_composite(sh)

        # 2. Draw depth-sorted items
        for ob in sorted(self.items, key=lambda o: o['depth']):
            im.alpha_composite(AS[ob['asset']]['im'], (ob['x'], ob['y']))

        # 3. Draw speech balloons above speakers so they are never hidden behind roofs
        for ob in self.items:
            if ob.get('bubble'):
                em = self._emote(ob['bubble'])
                bx = max(2, min(self.w - 13, ob['x'] + 2))
                by = max(2, ob['y'] - 13)
                im.alpha_composite(em, (bx, by))

        # 4. Evening lighting pass with warm amber light pools around physical light sources
        if evening:
            mask = Image.new('L', im.size, 142)
            d = ImageDraw.Draw(mask)
            glow = Image.new('RGBA', im.size, (0, 0, 0, 0))
            gd = ImageDraw.Draw(glow)
            for x, y, r in self.lights:
                for radius, alpha in [(r, 108), (r * 0.72, 78), (r * 0.46, 46), (r * 0.22, 20)]:
                    d.ellipse((int(x - radius), int(y - radius * 0.68), int(x + radius), int(y + radius * 0.68)), fill=alpha)
                gd.ellipse((int(x - r * 0.55), int(y - r * 0.4), int(x + r * 0.55), int(y + r * 0.4)), fill=(255, 198, 102, 38))
            tint = Image.new('RGBA', im.size, P['night'])
            tint.putalpha(mask)
            im = Image.alpha_composite(im, tint)
            im = Image.alpha_composite(im, glow)
        return im

    def things(self):
        out = []
        for ob in self.terrain + self.items:
            x, y, w, h = ob['bounds']
            out.append(
                dict(
                    name=ob['name'],
                    kind=ob['kind'],
                    x=round(x / 16, 2),
                    y=round(y / 16, 2),
                    w=round(w / 16, 2),
                    h=round(h / 16, 2),
                    note=ob.get('note', ''),
                )
            )
        return out

    def checks(self):
        issues = []
        byid = {o['id']: o for o in self.items}
        solids = [o for o in self.items if o['solid'] and not o['parent']]
        for o in self.items:
            if not contains([0, 0, self.w, self.h], o['bounds']):
                issues.append('Out of bounds: ' + o['name'])
            if o['parent']:
                p = byid[o['parent']]
                if not p['surface'] or not contains(p['surface'], o['bounds']):
                    issues.append('Unsupported: ' + o['name'])
            if o['kind'] in ['person', 'animal', 'plant', 'building'] and o['footprint'][2] > 0:
                x, y, w, h = o['footprint']
                cx = round(x + w / 2)
                cy = round(y + h / 2)
                if 0 <= cx < self.w and 0 <= cy < self.h and self.water.getpixel((cx, cy)):
                    issues.append('In water: ' + o['name'])
            if o['kind'] in ['person', 'animal']:
                for s in solids:
                    if s is not o and intersects(o['footprint'], s['footprint']):
                        issues.append(o['name'] + ' contacts ' + s['name'])
        return sorted(set(issues))


def save_json(path, data):
    path.write_text(json.dumps(data, ensure_ascii=False, indent=2) + '\n')
