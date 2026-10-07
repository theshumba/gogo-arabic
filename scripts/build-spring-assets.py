"""Native Kenmi crops and cave ground, always using the shared placement contract."""
from PIL import Image, ImageDraw
from pathlib import Path
ROOT = Path(__file__).resolve().parents[1]
ART = ROOT / 'public/assets/opening'
K = ROOT / 'public/assets/kenmi'
def generate_spring(data):
    for name, definition in data['assets'].items():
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
        assert art.size == (definition['w'], definition['h']), (name, art.size)
        art.save(ART / f'{name}.png')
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
