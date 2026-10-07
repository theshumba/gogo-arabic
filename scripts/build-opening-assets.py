"""Rasterise shared native ground and small original pieces; never resize individual art."""
from pathlib import Path
from PIL import Image, ImageDraw
import json

ROOT = Path(__file__).resolve().parents[1]
ART = ROOT / 'public/assets/opening'
DATA = json.loads((ART / 'placements.json').read_text())
P = DATA['palette']

def image(asset):
    return Image.open(ART / f'{asset}.png').convert('RGBA')

def generate():
    for word_id, icon in DATA['wordIcons'].items():
        art = image(icon['asset'])
        if icon['crop']:
            x, y, width, height = icon['crop']; art = art.crop((x, y, x + width, y + height))
        art.save(ART / f'word-{word_id}.png')
    counter = Image.new('RGBA', (144, 18)); draw = ImageDraw.Draw(counter)
    draw.rectangle((0, 0, 143, 17), fill=P['woodInk'])
    draw.rectangle((1, 1, 142, 6), fill=P['woodTop'])
    draw.line((1, 1, 142, 1), fill=P['woodLight'])
    draw.rectangle((1, 8, 142, 16), fill=P['woodSide'])
    for x in range(8, 140, 16): draw.line((x, 9, x, 16), fill=P['woodGrain'])
    for x in range(5, 140, 23): draw.line((x, 3, x + 1, 3), fill=P['woodLight'])
    counter.save(ART / 'counter.png')
    for direction in ('up', 'down'):
        stairs = Image.new('RGBA', (16, 16)); draw = ImageDraw.Draw(stairs)
        for row in range(4):
            colour = (60 + row * 18, 38 + row * 10, 30 + row * 8) if direction == 'down' else (150 - row * 20, 96 - row * 12, 64 - row * 8)
            draw.rectangle((0, row * 4, 15, row * 4 + 3), fill=colour)
            draw.line((0, row * 4, 15, row * 4), fill=P['stepTrim'])
        stairs.save(ART / f'stairs-{direction}.png')
    mat = Image.new('RGBA', (32, 6), P['mat']); ImageDraw.Draw(mat).rectangle((2, 2, 29, 3), fill=P['matTrim']); mat.save(ART / 'doormat.png')
    for map_id, definition in DATA['maps'].items():
        ground = Image.new('RGBA', (definition['width'] * 16, definition['height'] * 16), P['sand'] if not definition['interior'] else P['void'])
        draw = ImageDraw.Draw(ground)
        if definition['interior']:
            floor = image('floor-tile' if definition['floor'] == 'tile' else 'floor-wood')
            for y in range(2, definition['height']):
                for x in range(definition['width']):
                    tile = floor.crop(((x % 2) * 16, (y % 2) * 16, (x % 2 + 1) * 16, (y % 2 + 1) * 16)) if floor.width == 32 else floor
                    ground.alpha_composite(tile, (x * 16, y * 16))
            for y in range(2):
                for x in range(definition['width']): ground.alpha_composite(image('wall'), (x * 16, y * 16))
            for x in range(definition['width']): ground.alpha_composite(image('wall-trim'), (x * 16, 0))
            draw.rectangle((0, 29, ground.width - 1, 31), fill=P['wallEdge'])
        else:
            for y, row in enumerate(definition['ground']):
                for x, cell in enumerate(row):
                    if cell in 'B=': draw.rectangle((x * 16, y * 16, x * 16 + 15, y * 16 + 15), fill=P['boundaryGround' if cell == 'B' else 'path'])
                    if cell == '=':
                        rows = definition['ground']
                        if y > 0 and rows[y - 1][x] != '=': draw.line((x * 16, y * 16, x * 16 + 15, y * 16), fill=P['pathEdge'])
                        if y + 1 < definition['height'] and rows[y + 1][x] != '=': draw.line((x * 16, y * 16 + 15, x * 16 + 15, y * 16 + 15), fill=P['pathEdge'])
                        if x > 0 and row[x - 1] != '=': draw.line((x * 16, y * 16, x * 16, y * 16 + 15), fill=P['pathEdge'])
                        if x + 1 < definition['width'] and row[x + 1] != '=': draw.line((x * 16 + 15, y * 16, x * 16 + 15, y * 16 + 15), fill=P['pathEdge'])
            pond = image('pond9')
            for item in definition['interactions']:
                if item['kind'] != 'pond': continue
                for dy in range(item.get('h', 1)):
                    for dx in range(item.get('w', 1)):
                        column = 0 if dx == 0 else 2 if dx == item['w'] - 1 else 1
                        row = 0 if dy == 0 else 2 if dy == item['h'] - 1 else 1
                        ground.alpha_composite(pond.crop((column * 16, row * 16, column * 16 + 16, row * 16 + 16)), ((item['x'] + dx) * 16, (item['y'] + dy) * 16))
            # Deterministic, bounded tufts only on walkable sand, clear of water and objects.
            for y in range(3, definition['height'] - 2):
                for x in range(2, definition['width'] - 2):
                    if definition['ground'][y][x] != '.' or (x * 37 + y * 13) % 11: continue
                    if any(item['x'] <= x < item['x'] + item['width'] and item['y'] <= y < item['y'] + item['height'] for item in definition['collision']): continue
                    ground.alpha_composite(image('tuft' if x % 2 else 'tuft2'), (x * 16 + 2, y * 16 + 7))
        ground.save(ART / f'ground-{map_id}.png')
    print('Built four opening ground layers and native counter, steps and mat.')

if __name__ == '__main__': generate()
