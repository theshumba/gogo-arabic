"""Native Kenmi crops and cave ground, always using the shared placement contract."""
from PIL import Image, ImageDraw
from pathlib import Path
ROOT = Path(__file__).resolve().parents[1]
ART = ROOT / 'public/assets/opening'
K = ROOT / 'public/assets/kenmi'
def generate_spring(data):
    for name, definition in data['assets'].items():
        # Each district builder owns its crops and resolves its own source paths.
        if not name.startswith(('spring-', 'cave-')): continue
        if not definition.get('source'): continue
        original = Image.open(K / definition['source']).convert('RGBA')
        if name == 'spring-cliff':
            pillar = original.crop((37, 0, 59, 80))
            px = pillar.load()
            for y in range(80):
                for x in range(22):
                    r, g, b, a = px[x, y]
                    if a and b > r: px[x, y] = (0, 0, 0, 0)
            art = Image.new('RGBA', (32, 80)); art.alpha_composite(pillar); art.alpha_composite(pillar, (16, 0))
        elif name == 'cave-falls':
            art = Image.new('RGBA', (96, 16))
            for frame in range(3):
                # Light visible through the back of the existing waterfall, no resizing.
                tile = original.crop((frame * 96 + 12, 4, frame * 96 + 28, 20))
                for x in (0, 16): art.alpha_composite(tile, (frame * 32 + x, 0))
        elif definition.get('crop'):
            x, y, w, h = definition['crop']; art = original.crop((x, y, x + w, y + h))
        else: art = original
        if definition.get('removeBackground'):
            background = art.getpixel((0, 0)); pixels = art.load()
            for y in range(art.height):
                for x in range(art.width):
                    if pixels[x, y] == background: pixels[x, y] = (0, 0, 0, 0)
        assert art.size == (definition['w'], definition['h']), (name, art.size)
        art.save(ART / f'{name}.png')
    generate_study(data['palette'])

def generate_study(p):
    # Original cloth swatches and native diagrams, no external teaching media.
    art = Image.open(ART / 'pond9.png').convert('RGBA')
    art.alpha_composite(Image.open(ART / 'spring-fish.png'), (16, 16))
    art.save(ART / 'spring-fish-study.png')
    for name in ['red','green','blue','blue-open']:
        art = Image.new('RGBA', (16, 16)); d = ImageDraw.Draw(art)
        d.rectangle((0, 0, 15, 15), fill=p['channelStone']); d.rectangle((2, 2, 13, 13), fill=p['channelInk'])
        if name != 'blue-open':
            d.rectangle((3, 3, 12, 12), fill=p['woodSide'])
            for y in [4, 8, 11]: d.line((3, y, 12, y), fill=p['woodLight'])
        else: d.rectangle((4, 8, 11, 15), fill=p['water'])
        d.rectangle((5, 1, 10, 4), fill=p['cloth' + name.split('-')[0].title()]); d.line((5, 1, 10, 1), fill=p['clothWhite'])
        art.save(ART / f'spring-outlet-{name}.png')
    colours = ['Red', 'Blue', 'Green', 'Yellow', 'White', 'Black']
    for name in colours:
        art = Image.new('RGBA', (12, 10)); d = ImageDraw.Draw(art)
        d.rectangle((0, 1, 11, 9), fill=p['woodInk']); d.rectangle((1, 1, 10, 8), fill=p[f'cloth{name}'])
        d.line((2, 3, 9, 3), fill=p['clothWhite']); d.line((2, 7, 9, 7), fill=p['woodInk'])
        art.save(ART / f'cloth-{name.lower()}.png')
    art = Image.new('RGBA', (48, 48))
    for i, name in enumerate(colours): art.alpha_composite(Image.open(ART / f'cloth-{name.lower()}.png'), (3 + i % 3 * 15, 11 + i // 3 * 16))
    art.save(ART / 'spring-colours.png')
    art = Image.new('RGBA', (48, 48), p['nightSky']); d = ImageDraw.Draw(art)
    d.ellipse((16, 7, 31, 22), fill=p['moonLight']); d.rectangle((0, 31, 47, 47), fill=p['waterDeep'])
    for y, width in [(34, 10), (39, 6), (44, 12)]: d.line((24 - width // 2, y, 24 + width // 2, y), fill=p['moonLight'])
    art.save(ART / 'spring-moon.png')
    table = Image.open(ART / 'table.png').convert('RGBA'); jar = Image.open(ART / 'water-bowl.png').convert('RGBA')
    for position in ['above', 'below', 'behind']:
        art = Image.new('RGBA', (48, 48)); d = ImageDraw.Draw(art)
        if position == 'behind':
            art.alpha_composite(jar, (20, 17)); art.alpha_composite(table, (9, 21))
            d.line((3, 17, 3, 27), fill=p['woodInk']); d.line((2, 17, 5, 17), fill=p['woodInk'])
        else:
            art.alpha_composite(table, (9, 16 if position == 'above' else 7))
            art.alpha_composite(jar, (20, 1 if position == 'above' else 35))
        art.save(ART / f'position-{position}.png')
def cave_ground(definition, palette):
    W, H = definition['width'], definition['height']
    art = Image.new('RGBA', (W * 16, H * 16), palette['void'])
    floor = Image.open(K / 'base/tiles/cave/cave-floor-middle.png').convert('RGBA')
    walls = Image.open(K / 'base/tiles/cave/cave-walls.png').convert('RGBA')
    face = walls.crop((0, 96, 48, 128))
    for y in range(2, H - 1):
        for x in range(1, W - 1): art.alpha_composite(floor, (x * 16, y * 16))
    for x in range(1, W - 1): art.alpha_composite(face.crop(((x % 3) * 16, 0, (x % 3 + 1) * 16, 32)), (x * 16, 0))
    d = ImageDraw.Draw(art)
    for item in definition['interactions']:
        if item['kind'] != 'pond': continue
        X, Y, w, h = item['x'], item['y'], item['w'], item['h']
        d.rectangle((X * 16, Y * 16, (X + w) * 16 - 1, (Y + h) * 16 - 1), fill=palette['waterDeep'])
        # Same nine-slice stone rim as the approved cave reference.
        for dy in range(h):
            for dx in range(w):
                col = 0 if dx == 0 else 2 if dx == w - 1 else 1
                row = 0 if dy == 0 else 2 if dy == h - 1 else 1
                tile = walls.crop((col * 16, row * 16, col * 16 + 16, row * 16 + 16))
                art.alpha_composite(tile, ((X + dx) * 16, (Y + dy) * 16))
        for dx in range(20, w * 16 - 20, 19): d.line((X * 16 + dx, Y * 16 + 28, X * 16 + dx + 4, Y * 16 + 28), fill=palette['waterLight'])
    return art
