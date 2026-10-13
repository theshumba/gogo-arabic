#!/usr/bin/env python3
"""Build all 44 Oasis stills for Gemini 4 Argon (Look Bible + Romestead edition).
Composes scenes at native 16px resolution, renders shaped Arabic learning overlays,
scales each entire scene once with nearest-neighbour sampling, and writes things.json.
"""
import sys, subprocess, json, textwrap
from PIL import Image, ImageDraw, ImageFont

sys.dont_write_bytecode = True
from scenes import *
from interiors import INTERIORS
from art import export_derived, PROV, INK

FONT = ImageFont.truetype(str(ROOT / 'public/assets/fonts/PixeloidSans.ttf'), 9)
FONT11 = ImageFont.truetype(str(ROOT / 'public/assets/fonts/PixeloidSans.ttf'), 11)
RENDERS = []
SCREENS = {}
PLACEMENTS = {}
CHECKS = {}
USED = set()
VOCAB = {v['id']: v for v in json.loads((ROOT / 'src/data/vocabulary.json').read_text())}


def overview():
    """Opus-style cartographic world overview of all 6 Oasis districts (45x28 squares at 2x = 1440x896)."""
    s = Scene('overview', 45, 28, 'paper')
    d = ImageDraw.Draw(s.img)
    # Parchment border frame
    d.rectangle((6, 6, s.w - 7, s.h - 7), outline=P['woodLo'], width=2)
    d.rectangle((10, 10, s.w - 11, s.h - 11), outline=P['gold'], width=1)

    d.text((24, 18), 'THE OASIS · SIX CONNECTED DISTRICTS', font=ImageFont.truetype(str(ROOT / 'public/assets/fonts/PixeloidSans.ttf'), 18), fill=P['ink'])
    d.text((25, 42), 'From Amal’s bedroom in Palm Village to the Caravan Gate · Look Bible & Romestead edition', font=FONT, fill=P['woodLo'])

    # Subtle dune contour lines on the parchment
    for x, y, w in [(450, 52, 150), (510, 84, 130), (24, 104, 94), (535, 345, 140), (29, 359, 130)]:
        for j in range(3):
            d.line([(x, y + j * 5), (x + 20, y - 3 + j * 5), (x + w - 28, y + 2 + j * 5), (x + w, y + j * 5)], fill=P['stoneHi'])

    nodes = {
        'village': (170, 329),
        'groves': (112, 214),
        'spring': (284, 125),
        'souk': (404, 333),
        'scholars': (450, 174),
        'caravan': (606, 249),
    }
    links = [
        ('village', 'groves'),
        ('groves', 'spring'),
        ('village', 'souk'),
        ('spring', 'scholars'),
        ('souk', 'scholars'),
        ('souk', 'caravan'),
        ('scholars', 'caravan'),
    ]
    for a, b in links:
        x, y = nodes[a]
        xx, yy = nodes[b]
        mid = ((x + xx) // 2, y if a == 'village' and b == 'souk' else (y + yy) // 2)
        pts = [(x, y), mid, (xx, yy)]
        d.line(pts, fill=P['woodLo'], width=8)
        d.line(pts, fill=P['drift'], width=4)
        s.region(a + ' to ' + b, 'ground', [min(x, xx) - 4, min(y, yy) - 4, abs(xx - x) + 8, abs(yy - y) + 8], 'Symbolic route between districts')

    # Headwater channel from The Spring to Palm Groves
    d.line([(280, 144), (257, 173), (160, 190), (121, 198)], fill=P['waterD'], width=4)
    d.line([(280, 144), (257, 173), (160, 190), (121, 198)], fill=P['waterL'], width=2)

    for key, (x, y) in nodes.items():
        # Walled compound medallion under each district icon
        d.rounded_rectangle((x - 44, y - 40, x + 44, y + 14), radius=6, fill=P['drift'], outline=P['woodLo'], width=2)
        if key == 'village':
            for dx, dy, roof in [(-31, -22, P['teal']), (-12, -32, P['wood']), (9, -22, P['red'])]:
                d.rectangle((x + dx, y + dy, x + dx + 17, y + dy + 14), fill=P['stoneHi'], outline=P['woodLo'])
                d.rectangle((x + dx - 1, y + dy - 3, x + dx + 18, y + dy), fill=roof, outline=P['woodLo'])
                d.rectangle((x + dx + 6, y + dy + 7, x + dx + 10, y + dy + 14), fill=P['woodLo'])
            d.ellipse((x - 4, y - 4, x + 8, y + 6), fill=P['water'], outline=P['woodLo'])
        elif key == 'groves':
            for yy in range(y - 33, y - 1, 12):
                d.line((x - 38, yy + 10, x + 36, yy + 10), fill=P['waterD'], width=2)
                for xx in range(x - 34, x + 34, 13):
                    d.line((xx, yy + 2, xx, yy + 8), fill=P['woodLo'])
                    d.polygon([(xx - 4, yy + 2), (xx, yy - 3), (xx + 4, yy + 2), (xx, yy + 1)], fill=P['green'])
        elif key == 'spring':
            d.rectangle((x - 32, y - 35, x + 31, y - 5), fill=P['stone'], outline=P['woodLo'])
            d.ellipse((x - 36, y - 6, x + 36, y + 12), fill=P['water'], outline=P['woodLo'])
            for dx in [-16, 10]:
                d.rectangle((x + dx, y - 34, x + dx + 6, y + 3), fill=P['waterL'])
            d.rectangle((x + 20, y - 18, x + 28, y - 6), fill=P['ink'])
        elif key == 'souk':
            for dx, col in [(-32, P['red']), (-10, P['teal']), (12, P['gold'])]:
                d.rectangle((x + dx, y - 26, x + dx + 19, y - 8), fill=P['stoneHi'], outline=P['woodLo'])
                d.rectangle((x + dx, y - 21, x + dx + 19, y - 16), fill=col)
            d.ellipse((x - 7, y - 5, x + 7, y + 7), fill=P['water'], outline=P['woodLo'])
        elif key == 'scholars':
            d.rectangle((x - 20, y - 20, x + 18, y + 2), fill=P['paper'], outline=P['woodLo'])
            d.ellipse((x - 16, y - 35, x + 14, y - 7), fill=P['teal'], outline=P['woodLo'])
            d.rectangle((x + 23, y - 38, x + 30, y + 2), fill=P['paper'], outline=P['woodLo'])
            d.polygon([(x + 22, y - 38), (x + 26, y - 46), (x + 31, y - 38)], fill=P['gold'], outline=P['woodLo'])
        else:
            for dx in [-28, 21]:
                d.rectangle((x + dx, y - 28, x + dx + 8, y + 4), fill=P['stone'], outline=P['woodLo'])
            d.rectangle((x - 24, y - 28, x + 25, y - 21), fill=P['stoneHi'], outline=P['woodLo'])
            d.polygon([(x - 16, y - 4), (x - 6, y - 19), (x + 5, y - 4)], fill=P['paper'], outline=P['woodLo'])
            d.line([(x + 6, y - 18), (x + 12, y - 48)], fill=P['woodLo'], width=4)
        s.region(key + ' district symbol', 'building', [x - 47, y - 48, 94, 70], 'Symbolic cartography of this collection')

    labels = {
        'village': ('01 · Palm Village', 'Home, shared well & Fatima’s shop'),
        'groves': ('02 · Palm Groves', 'Falaj sluice, tall palms & harvest'),
        'spring': ('03 · The Spring', 'Twin falls, herb refuge & hidden cave'),
        'souk': ('04 · The Souk', 'Fountain court, bakery & weavers'),
        'scholars': ('05 · Scholars’ Quarter', 'Mosque court, kuttab & library'),
        'caravan': ('06 · Caravan Road', 'Departure gate, camel yard & fort'),
    }
    for k, (line, note) in labels.items():
        x, y = nodes[k]
        y += 28
        ww = max(d.textbbox((0, 0), line, font=FONT11)[2], d.textbbox((0, 0), note, font=FONT)[2]) + 18
        d.rounded_rectangle((x - ww // 2, y - 5, x + ww // 2, y + 29), radius=3, fill=P['paper'], outline=P['woodLo'])
        d.text((x, y + 3), line, font=FONT11, anchor='mm', fill=P['ink'])
        d.text((x, y + 18), note, font=FONT, anchor='mm', fill=P['woodLo'])

    d.text((24, 421), 'Symbolic cartography · roads and water channels match the six district layouts', font=FONT, fill=P['woodLo'])
    return s


def castsheet():
    """44-oasis-cast.png: All 24 distinct faceless cast members in a 6x4 grid (44x31 squares at 3x = 2112x1488)."""
    s = Scene('cast', 44, 31, 'paper')
    d = ImageDraw.Draw(s.img)
    d.rectangle((6, 6, s.w - 7, s.h - 7), outline=P['woodLo'], width=2)
    d.text((18, 14), 'THE PEOPLE OF THE OASIS · 24 HAND-AUTHORED FACELESS CAST MEMBERS', font=ImageFont.truetype(str(ROOT / 'public/assets/fonts/PixeloidSans.ttf'), 15), fill=P['ink'])
    d.text((18, 35), 'Every person differs in headwear, garment, skin tone and role. Drawn at native 16×24 pixels (front, side, back).', font=FONT, fill=P['woodLo'])

    for i, key in enumerate(ROLES):
        col = i % 6
        row = i // 6
        x = 16 + col * 112
        y = 56 + row * 106
        d.rounded_rectangle((x, y, x + 104, y + 98), radius=3, fill=P['drift'], outline=P['stoneLo'])
        d.line((x + 2, y + 38, x + 102, y + 38), fill=P['stone'])
        for j, face in enumerate(['down', 'right', 'up']):
            s.place(
                'person-' + key + '-' + face,
                (x + 15 + j * 27) / 16,
                (y + 9) / 16,
                cast.G_CAST[key]['name'],
                'person',
                ROLES[key],
                solid=False,
            )
        name = cast.G_CAST[key]['name'].replace('Jaddah ', '').replace('Shaykh ', '').replace('Captain ', '').replace('Ustadha ', '')
        d.text((x + 6, y + 42), name, font=FONT11, fill=P['ink'])
        for line_no, line in enumerate(textwrap.wrap(ROLES[key], 16)[:2]):
            d.text((x + 6, y + 58 + line_no * 11), line, font=FONT, fill=P['woodLo'])
    return s


def emit(num, slug, s, label, group, view, center=None, size=None, zoom=3, overlay=None, evening=False, caption=''):
    name = f'{num:02}-{slug}.png'
    im = s.draw(evening)
    if size:
        cx, cy = center or s.center
        w, h = size
        cam = [round(cx - w / 2), round(cy - h / 2)]
        assert cam[0] >= 0 and cam[1] >= 0 and cam[0] + w <= s.w and cam[1] + h <= s.h, (name, cam)
        im = im.crop((cam[0], cam[1], cam[0] + w, cam[1] + h))
    else:
        cam = [0, 0]
    native = HERE / 'inspection' / 'native'
    native.mkdir(parents=True, exist_ok=True)
    im.save(native / name)

    # Filter things to items visible within camera crop (or full scene if uncropped)
    all_things = s.things()
    if size:
        tx0, ty0 = cam[0] / 16, cam[1] / 16
        tx1, ty1 = (cam[0] + size[0]) / 16, (cam[1] + size[1]) / 16
        vis_things = [
            t for t in all_things
            if t['x'] < tx1 and (t['x'] + t['w']) > tx0 and t['y'] < ty1 and (t['y'] + t['h']) > ty0
        ]
    else:
        vis_things = all_things

    SCREENS[name] = dict(label=label, squarePx=16, zoom=zoom, camera=cam, things=vis_things)
    record = dict(
        file=name,
        label=label,
        group=group,
        view=view,
        width=im.width * zoom,
        height=im.height * zoom,
        zoom=zoom,
        nativeWidth=im.width,
        nativeHeight=im.height,
        camera=cam,
        caption=caption,
        overlay=overlay,
        evening=evening,
    )
    RENDERS.append(record)
    PLACEMENTS[name] = dict(
        scene=s.id,
        worldSize=[s.w, s.h],
        cameraCenter=[cam[0] + im.width / 2, cam[1] + im.height / 2],
        placements=s.items,
        terrain=s.terrain,
        targets=s.targets,
        lights=s.lights,
    )
    CHECKS[name] = s.checks()
    for o in s.items:
        if o['kind'] == 'person':
            USED.add(o['asset'].split('-')[1])
    return name


def moment_specs(key, s):
    if key == 'village':
        a = s.move('amal', 26, 25.5, 'up')
        b = s.move('amal', 31, 27.5, 'up', bubble='!')
        return [
            (
                a,
                (px(27), px(24)),
                'Coming home to Palm Village',
                None,
                False,
                'Umm Amal welcomes Amal at the blue house threshold, with the shared well and Fatima’s shop in view.',
            ),
            (
                b,
                (px(31), px(25)),
                'First word at the village well',
                dict(
                    type='beginner',
                    id='water_1',
                    title='Look at the water first. Then hear its name.',
                    action='Next: connect the sound to the water · Quran 21:30 root tag',
                    status='Heard at the well · not yet tested',
                ),
                False,
                'Sound-first presentation for a learner who cannot read Arabic yet, with verified Quran 21:30 root tag.',
            ),
        ]
    if key == 'groves':
        a = s.move('amal', 16, 35.8, 'up')
        b = s.move('amal', 35, 21.5, 'up', bubble='?')
        return [
            (
                a,
                (px(18), px(31)),
                'Sorting the date harvest',
                None,
                False,
                'Picked dates move from woven basket to sorting tray to crate and waiting cart under the tall palms.',
            ),
            (
                b,
                (px(35), px(20)),
                'Opening the falaj sluice gate',
                None,
                False,
                'Omar and Salim direct water from the settling basin through the stone-lined channel to the young palms.',
            ),
        ]
    if key == 'spring':
        a = s.move('amal', 45, 21, 'up', bubble='!')
        b = s.move('amal', 45, 41, 'right').move('khadija', 47.2, 40.5, 'left', bubble='talk')
        return [
            (
                a,
                (px(43), px(19)),
                'The dry stone route behind the falls',
                None,
                False,
                'Carved stone steps and a timber bridge lead safely to the cave mouth beside the double waterfall.',
            ),
            (
                b,
                (px(45), px(38.5)),
                'Khadija’s sanctuary and herb garden',
                None,
                False,
                'Khadija and Halima prepare mountain herbs on a raised stone terrace beside the reed pool.',
            ),
        ]
    if key == 'souk':
        a = s.move('amal', 20, 25.5, 'left')
        b = s.move('amal', 20, 26, 'up')
        holder = next(o for o in a.items if o['asset'].startswith('person-amal-'))
        holder['surface'] = [holder['x'] - 4, holder['y'] + 14, 8, 5]
        a.attach('bread', holder, -4, 14, 'A small loaf in Amal’s hand', 'Native 8 × 5 pixel world prop held at the forward hand')
        return [
            (
                a,
                (px(20), px(24)),
                'Fresh bread at Noor’s counter',
                dict(
                    type='word',
                    id='bread_1',
                    title='Noor hands over warm bread for the road.',
                    action='Next: carry the loaf to Captain Rashid’s caravan',
                    status='Met in the Souk · practise to unlock recall',
                ),
                False,
                'A properly scaled 8 × 5 loaf rests in Amal’s hand while Noor and Saeed work the bakery counter and clay oven.',
            ),
            (
                b,
                (px(20), px(24)),
                'The last batch at dusk',
                None,
                True,
                'Evening falls over the Souk: the clay bread oven and crossbar post lanterns cast warm pools of light.',
            ),
        ]
    if key == 'scholars':
        a = s.move('amal', 21, 36.5, 'left').move('ibrahim', 18.5, 34, 'down', bubble='talk')
        b = s.move('amal', 29, 40, 'right')
        return [
            (
                a,
                (px(20), px(34)),
                'A book in its place',
                dict(
                    type='sentence',
                    id='small_1',
                    title='Ibrahim points out the vowelled manuscript on the reading table.',
                    action='Next: read word by word from right to left',
                    status='Contextual sentence · full harakat',
                ),
                False,
                'A complete vowelled Classical Arabic sentence belongs to the visible book and scholar in the garden court.',
            ),
            (
                b,
                (px(29), px(38)),
                'Studying herbs and letters in the court',
                None,
                False,
                'Students gather between the mosque fountain, the hedged reading terrace and the library entrance.',
            ),
        ]
    a = s.move('amal', 37, 22, 'up')
    b = s.move('amal', 71, 22, 'up', bubble='!')
    return [
        (
            a,
            (px(37), px(20)),
            'Ready to depart at the Caravan Gate',
            None,
            False,
            'Captain Rashid, loaded carts and rested camels face the twin waystones and stone departure arch.',
        ),
        (
            b,
            (px(71), px(20)),
            'Steps down to the old fort cellar',
            None,
            False,
            'A clear sandstone track leads onto the raised fort plateau and down the recessed cellar stairway.',
        ),
    ]


def main():
    emit(
        1,
        'oasis-overview',
        overview(),
        'The Oasis · six connected districts',
        'Overview',
        'Overview',
        zoom=2,
        caption='Opus-style symbolic cartography matching the six district layouts and water channels.',
    )
    for i, (key, title, fn) in enumerate(DISTRICTS):
        s = finish(fn())
        base = 2 + i * 7
        emit(
            base,
            key + '-full',
            s,
            title + ' · full district',
            title,
            'Full district',
            zoom=1,
            caption=f'{s.w // 16} × {s.h // 16} squares at 1×. Romestead-style walled courtyards, tall date palms and one pixel scale throughout.',
        )
        for j, (view, w, h, zoom) in enumerate([('Phone', 352, 192, 2), ('Laptop', 480, 304, 3), ('Monitor', 640, 352, 4)]):
            emit(
                base + 1 + j,
                key + '-' + view.lower(),
                s,
                title + ' · ' + view.lower(),
                title,
                view,
                size=(w, h),
                zoom=zoom,
                caption=f'Same player position and camera centre ({w // 16} × {h // 16} squares at {zoom}×). Larger screens reveal more of the world.',
            )
        for j, (m, c, title2, overlay, evening, caption) in enumerate(moment_specs(key, s)):
            if overlay:
                v = VOCAB[overlay['id']]
                overlay.update(
                    arabic=v['exampleSentence']['arabic'] if overlay['type'] == 'sentence' else v['arabic'],
                    english=v['exampleSentence']['english'] if overlay['type'] == 'sentence' else v['english'],
                    pronunciation=v['exampleSentence']['transliteration'] if overlay['type'] == 'sentence' else v['transliteration'],
                    source='src/data/vocabulary.json#' + v['id'],
                )
            emit(
                base + 4 + j,
                key + f'-moment-{j + 1}',
                m,
                title2,
                title,
                'Moment',
                center=c,
                size=(480, 304),
                zoom=3,
                overlay=overlay,
                evening=evening,
                caption=caption,
            )
        inside = INTERIORS[key]()
        emit(
            base + 6,
            key + '-interior',
            inside,
            title + ' · interior',
            title,
            'Interior',
            zoom=4 if key == 'village' else 3,
            caption='Built to the 13 Oct 2026 Look Bible: 3-row patterned wall, frieze, wainscot, arched window light and furniture sized to the 16×24 person.',
        )
    emit(
        44,
        'oasis-cast',
        castsheet(),
        'The people of the Oasis · 24 cast members',
        'Cast',
        'Cast',
        zoom=3,
        caption='All 24 distinct hand-authored 16×24 faceless people used across the Oasis districts and interiors.',
    )
    assert len(RENDERS) == 44
    save_json(HERE / 'things.json', dict(screens=SCREENS))
    save_json(HERE / 'placements.json', PLACEMENTS)
    save_json(HERE / 'manifest.json', RENDERS)
    save_json(HERE / 'inspection' / 'placement-checks.json', CHECKS)
    export_derived()
    issues_found = {k: v for k, v in CHECKS.items() if v}
    print(json.dumps(issues_found, indent=2))
    print('44 native scenes composed; distinct cast keys used:', len(USED))
    if '--native-only' not in sys.argv:
        subprocess.run(['node', str(HERE / 'overlays.mjs')], check=True, cwd=ROOT)
        finalize()


def finalize():
    records = json.loads((HERE / 'manifest.json').read_text())
    for r in records:
        im = Image.open(HERE / 'inspection/native' / r['file']).convert('RGBA')
        overlay = HERE / 'inspection/overlays' / r['file']
        if r['overlay']:
            layer = Image.open(overlay).convert('RGBA')
            assert layer.getbbox(), r['file'] + ' has an empty overlay'
            im.alpha_composite(layer)
        im.resize((r['width'], r['height']), Image.Resampling.NEAREST).convert('RGB').save(HERE / 'png' / r['file'])

    w = 1440
    cw = 240
    ch = 190
    out = Image.new('RGB', (w, 8 * ch), P['void'])
    d = ImageDraw.Draw(out)
    for i, r in enumerate(records):
        im = Image.open(HERE / 'png' / r['file'])
        im.thumbnail((232, 153), Image.Resampling.NEAREST)
        x = (i % 6) * cw
        y = (i // 6) * ch
        out.paste(im, (x + (cw - im.width) // 2, y))
        d.text((x + 5, y + 157), f'{i + 1:02} {r["label"][:31]}', font=FONT, fill=P['paper'])
    out.save(HERE / 'contact-sheet.jpg', quality=92)

    data = json.dumps(records, ensure_ascii=False).replace('</', '<\\/')
    template = (HERE / 'viewer.html').read_text()
    (HERE / 'index.html').write_text(template.replace('/*__MANIFEST__*/', data))
    print('Final 44 PNGs, contact-sheet.jpg, things.json and index.html written.')


if __name__ == '__main__':
    if '--finalize' in sys.argv:
        finalize()
    else:
        main()
