"""Rasterise shared native ground and small original pieces; never resize individual art."""
from pathlib import Path
from PIL import Image, ImageDraw
import json, sys
import importlib.util

ROOT = Path(__file__).resolve().parents[1]
ART = ROOT / 'public/assets/opening'
DATA = json.loads((ART / 'placements.json').read_text())
P = DATA['palette']

def image(asset):
    return Image.open(ART / f'{asset}.png').convert('RGBA')

def generate():
    spec = importlib.util.spec_from_file_location("camp_assets", ROOT / "scripts/build-bedouin-welcome-assets.py")
    camp_assets = importlib.util.module_from_spec(spec); spec.loader.exec_module(camp_assets)
    camp_assets.generate(DATA)
    spec = importlib.util.spec_from_file_location('weavers_assets', ROOT / 'scripts/build-bedouin-weavers-assets.py')
    weavers_assets = importlib.util.module_from_spec(spec); spec.loader.exec_module(weavers_assets)
    weavers_assets.generate(DATA, ART)
    spec = importlib.util.spec_from_file_location('stars_assets', ROOT / 'scripts/build-bedouin-stars-assets.py')
    stars_assets = importlib.util.module_from_spec(spec); spec.loader.exec_module(stars_assets)
    stars_assets.generate(DATA, ART)
    spec = importlib.util.spec_from_file_location('departure_assets', ROOT / 'scripts/build-bedouin-departure-assets.py')
    departure_assets = importlib.util.module_from_spec(spec); spec.loader.exec_module(departure_assets)
    departure_assets.generate(DATA, ART)
    spec = importlib.util.spec_from_file_location('arrival_assets', ROOT / 'scripts/build-mountain-arrival-assets.py')
    arrival_assets = importlib.util.module_from_spec(spec); spec.loader.exec_module(arrival_assets)
    arrival_assets.generate(DATA, ART)
    spec = importlib.util.spec_from_file_location('healer_assets', ROOT / 'scripts/build-mountain-healer-assets.py')
    healer_assets = importlib.util.module_from_spec(spec); spec.loader.exec_module(healer_assets)
    healer_assets.generate(DATA, ART)
    spec = importlib.util.spec_from_file_location('hearth_assets', ROOT / 'scripts/build-mountain-hearth-assets.py')
    hearth_assets = importlib.util.module_from_spec(spec); spec.loader.exec_module(hearth_assets)
    hearth_assets.generate(DATA, ART)
    spec = importlib.util.spec_from_file_location('weather_assets', ROOT / 'scripts/build-mountain-weather-assets.py')
    weather_assets = importlib.util.module_from_spec(spec); spec.loader.exec_module(weather_assets)
    weather_assets.generate(DATA, ART)
    spec = importlib.util.spec_from_file_location('shelter_assets', ROOT / 'scripts/build-mountain-shelter-assets.py')
    shelter_assets = importlib.util.module_from_spec(spec); spec.loader.exec_module(shelter_assets)
    shelter_assets.generate(DATA, ART)
    spec = importlib.util.spec_from_file_location('pass_assets', ROOT / 'scripts/build-mountain-pass-assets.py')
    pass_assets = importlib.util.module_from_spec(spec); spec.loader.exec_module(pass_assets)
    pass_assets.generate(DATA, ART)
    spec = importlib.util.spec_from_file_location('mountainScholar_assets', ROOT / 'scripts/mountainScholar-art.py')
    mountainScholar_assets = importlib.util.module_from_spec(spec); spec.loader.exec_module(mountainScholar_assets)
    mountainScholar_assets.generate(DATA, ART)
    spec = importlib.util.spec_from_file_location('coastalArrival_assets', ROOT / 'scripts/coastalArrival-runtime-art.py')
    coastalArrival_assets = importlib.util.module_from_spec(spec); spec.loader.exec_module(coastalArrival_assets)
    coastalArrival_assets.generate(DATA, ART)
    spec = importlib.util.spec_from_file_location('coastalBoatyard_assets', ROOT / 'scripts/coastalBoatyard-runtime-art.py')
    coastalBoatyard_assets = importlib.util.module_from_spec(spec); spec.loader.exec_module(coastalBoatyard_assets)
    coastalBoatyard_assets.generate(DATA, ART)
    spec = importlib.util.spec_from_file_location('pass_word_assets', ROOT / 'scripts/build-mountain-pass-word-art.py')
    pass_word_assets = importlib.util.module_from_spec(spec); spec.loader.exec_module(pass_word_assets)
    pass_word_assets.generate(DATA, ART)
    spec = importlib.util.spec_from_file_location('stories_assets', ROOT / 'scripts/build-bedouin-stories-assets.py')
    stories_assets = importlib.util.module_from_spec(spec); spec.loader.exec_module(stories_assets)
    stories_assets.generate(DATA, ART)
    spec = importlib.util.spec_from_file_location('herds_assets', ROOT / 'scripts/build-bedouin-herds-assets.py')
    herds_assets = importlib.util.module_from_spec(spec); spec.loader.exec_module(herds_assets)
    herds_assets.generate(DATA, ART)
    spec = importlib.util.spec_from_file_location('harvest_assets', ROOT / 'scripts/build-harvest-assets.py')
    harvest_assets = importlib.util.module_from_spec(spec); spec.loader.exec_module(harvest_assets)
    harvest_assets.generate(DATA)
    spec = importlib.util.spec_from_file_location('farm_workshops_assets', ROOT / 'scripts/build-farm-workshops-assets.py')
    farm_workshops_assets = importlib.util.module_from_spec(spec); spec.loader.exec_module(farm_workshops_assets)
    farm_workshops_assets.generate(DATA)
    spec = importlib.util.spec_from_file_location('animal_care_assets', ROOT / 'scripts/build-animal-care-assets.py')
    animal_care_assets = importlib.util.module_from_spec(spec); spec.loader.exec_module(animal_care_assets)
    animal_care_assets.generate(DATA)
    spec = importlib.util.spec_from_file_location('orchard_assets', ROOT / 'scripts/build-orchard-assets.py')
    orchard_assets = importlib.util.module_from_spec(spec); spec.loader.exec_module(orchard_assets)
    orchard_assets.generate(DATA)
    spec = importlib.util.spec_from_file_location('canal_assets', ROOT / 'scripts/build-canal-junction-assets.py')
    canal_assets = importlib.util.module_from_spec(spec); spec.loader.exec_module(canal_assets)
    canal_assets.generate(DATA)
    spec = importlib.util.spec_from_file_location('market_scholar_assets', ROOT / 'scripts/build-market-scholar-assets.py')
    market_scholar_assets = importlib.util.module_from_spec(spec); spec.loader.exec_module(market_scholar_assets)
    market_scholar_assets.generate(DATA)
    spec = importlib.util.spec_from_file_location('farm_village_assets', ROOT / 'scripts/build-farm-village-assets.py')
    farm_village_assets = importlib.util.module_from_spec(spec); spec.loader.exec_module(farm_village_assets)
    farm_village_assets.generate(DATA)
    spec = importlib.util.spec_from_file_location('council_assets', ROOT / 'scripts/build-council-assets.py')
    council_assets = importlib.util.module_from_spec(spec); spec.loader.exec_module(council_assets)
    council_assets.generate(DATA)
    spec = importlib.util.spec_from_file_location('exchange_assets', ROOT / 'scripts/build-exchange-assets.py')
    exchange_assets = importlib.util.module_from_spec(spec); spec.loader.exec_module(exchange_assets)
    exchange_assets.generate(DATA)
    spec = importlib.util.spec_from_file_location('evening_assets', ROOT / 'scripts/build-evening-assets.py')
    evening_assets = importlib.util.module_from_spec(spec); spec.loader.exec_module(evening_assets)
    evening_assets.generate(DATA)
    spec = importlib.util.spec_from_file_location("spring_assets", ROOT / "scripts/build-spring-assets.py")
    spring_assets = importlib.util.module_from_spec(spec); spec.loader.exec_module(spring_assets)
    spring_assets.generate_spring(DATA)
    spec = importlib.util.spec_from_file_location("souk_assets", ROOT / "scripts/build-souk-assets.py")
    souk_assets = importlib.util.module_from_spec(spec); spec.loader.exec_module(souk_assets)
    souk_assets.generate(DATA)
    spec = importlib.util.spec_from_file_location('scholars_assets', ROOT / 'scripts/build-scholars-assets.py')
    scholars_assets = importlib.util.module_from_spec(spec); spec.loader.exec_module(scholars_assets)
    scholars_assets.generate(DATA)
    spec = importlib.util.spec_from_file_location('caravan_assets', ROOT / 'scripts/build-caravan-assets.py')
    caravan_assets = importlib.util.module_from_spec(spec); spec.loader.exec_module(caravan_assets)
    caravan_assets.generate(DATA)
    spec = importlib.util.spec_from_file_location('library_assets', ROOT / 'scripts/build-library-assets.py')
    library_assets = importlib.util.module_from_spec(spec); spec.loader.exec_module(library_assets)
    library_assets.generate(DATA)
    spec = importlib.util.spec_from_file_location('script_assets', ROOT / 'scripts/build-script-assets.py')
    script_assets = importlib.util.module_from_spec(spec); spec.loader.exec_module(script_assets)
    script_assets.generate(DATA)
    spec = importlib.util.spec_from_file_location('makers_assets', ROOT / 'scripts/build-makers-assets.py')
    makers_assets = importlib.util.module_from_spec(spec); spec.loader.exec_module(makers_assets)
    makers_assets.generate(DATA)
    spec = importlib.util.spec_from_file_location('provisions_assets', ROOT / 'scripts/build-provisions-assets.py')
    provisions_assets = importlib.util.module_from_spec(spec); spec.loader.exec_module(provisions_assets)
    provisions_assets.generate(DATA)
    spec = importlib.util.spec_from_file_location('market_assets', ROOT / 'scripts/build-market-arrival-assets.py')
    market_assets = importlib.util.module_from_spec(spec); spec.loader.exec_module(market_assets)
    market_assets.generate(DATA)
    spec = importlib.util.spec_from_file_location('archives_assets', ROOT / 'scripts/build-archives-assets.py')
    archives_assets = importlib.util.module_from_spec(spec); spec.loader.exec_module(archives_assets)
    archives_assets.generate(DATA)
    spec = importlib.util.spec_from_file_location('observatory_assets', ROOT / 'scripts/build-observatory-assets.py')
    observatory_assets = importlib.util.module_from_spec(spec); spec.loader.exec_module(observatory_assets)
    observatory_assets.generate(DATA)
    spec = importlib.util.spec_from_file_location('catalogue_assets', ROOT / 'scripts/build-catalogue-assets.py')
    catalogue_assets = importlib.util.module_from_spec(spec); spec.loader.exec_module(catalogue_assets)
    catalogue_assets.generate(DATA)
    spec = importlib.util.spec_from_file_location('binders_assets', ROOT / 'scripts/build-binders-assets.py')
    binders_assets = importlib.util.module_from_spec(spec); spec.loader.exec_module(binders_assets)
    binders_assets.generate(DATA)
    # Keep all eight original rows byte-for-byte; append the existing faceless courtyard cast.
    sys.path.insert(0, str(ROOT / 'docs/stills'))
    import sprites
    original = Image.open(ROOT / 'experiments/five/v1-pixel/assets/people.png').convert('RGBA')
    people = Image.new('RGBA', (256, len(DATA['peopleRows']) * 24)); people.alpha_composite(original)
    for index, key in enumerate(DATA['castKeys'].values(), 8):
        for direction_index, direction in enumerate(('down', 'left', 'right', 'up')):
            base = sprites.cast_sprite(key, 'side' if direction in ('left', 'right') else direction)
            if direction == 'left': base = sprites.flip(base)
            for frame in range(4):
                pose = base.copy()
                if frame in (1, 3):
                    top, hem = base.crop((0, 0, 16, 17)), base.crop((0, 17, 16, 24))
                    pose = Image.new('RGBA', (16, 24)); pose.alpha_composite(top)
                    pose.alpha_composite(hem, ((1 if frame == 1 else -1) if direction in ('left', 'right') else 0, 17))
                    px = pose.load()
                    for x in (range(3, 8) if frame == 1 else range(8, 13)):
                        if px[x, 22][3] and px[x, 22] != sprites.INK: px[x, 22] = sprites.INK
                people.alpha_composite(pose, ((direction_index * 4 + frame) * 16, index * 24))
    people.save(ART / 'people.png')
    decor = Image.open(ROOT / 'public/assets/kenmi/base/buildings/house-decor/placeable-decoration.png').convert('RGBA')
    water = decor.crop((96, 0, 112, 16)); water = water.crop(water.getbbox())
    assert water.size == (DATA['assets']['carried-water']['w'], DATA['assets']['carried-water']['h']), water.size
    water.save(ART / 'carried-water.png')
    order = Image.new('RGBA', (14, 12)); bread = image('bread')
    for point in [(0, 0), (4, 1), (2, 4)]: order.alpha_composite(bread, point)
    order.save(ART / 'bread-order.png')
    dough = Image.new('RGBA', (12, 8)); ImageDraw.Draw(dough).ellipse((0, 1, 11, 7), fill=P['dough'], outline=P['soil']); dough.save(ART / 'dough.png')
    sluice = Image.new('RGBA', (16, 16)); draw = ImageDraw.Draw(sluice)
    draw.rectangle((0, 0, 15, 15), fill=P['channelInk']); draw.rectangle((2, 2, 13, 13), fill=P['woodSide'])
    for y in (3, 7, 11): draw.line((2, y, 13, y), fill=P['woodLight'])
    sluice.save(ART / 'sluice.png')
    opened = Image.new('RGBA', (16, 16)); draw = ImageDraw.Draw(opened)
    draw.rectangle((0, 0, 2, 15), fill=P['woodSide']); draw.rectangle((13, 0, 15, 15), fill=P['woodSide']); draw.line((0, 0, 15, 0), fill=P['woodLight']); opened.save(ART / 'sluice-open.png')
    cold = image('oven').crop((0, 0, 32, 48)); draw = ImageDraw.Draw(cold)
    draw.rectangle((0, 0, 31, 11), fill=(0, 0, 0, 0)); draw.rectangle((11, 34, 22, 39), fill=P['channelInk']); cold.save(ART / 'oven-cold.png')
    Image.open(ROOT / 'public/assets/kenmi/base/outdoor-decoration/hay-bales.png').convert('RGBA').crop((0, 0, 16, 16)).save(ART / 'straw.png')
    # Small original props and native Kenmi basket, never enlarged inventory art.
    ring = Image.new('RGBA', (9, 7)); d = ImageDraw.Draw(ring)
    d.ellipse((1, 1, 7, 6), outline=P['woodInk']); d.ellipse((2, 1, 6, 5), outline=P['ringGold']); d.line((3, 1, 5, 1), fill=P['ringLight']); ring.save(ART / 'ring.png')
    journal = Image.new('RGBA', (12, 10)); d = ImageDraw.Draw(journal)
    d.rectangle((0, 1, 11, 9), fill=P['woodInk']); d.rectangle((1, 1, 10, 8), fill=P['woodSide']); d.rectangle((2, 2, 9, 7), fill=P['ringLight']); d.line((5, 2, 5, 7), fill=P['woodGrain']); journal.save(ART / 'journal.png')
    seedling = Image.new('RGBA', (12, 14)); d = ImageDraw.Draw(seedling)
    d.rectangle((1, 8, 10, 12), fill=P['woodInk']); d.rectangle((2, 8, 9, 11), fill=P['soil']); d.line((5, 3, 5, 8), fill=P['leaf']); d.rectangle((2, 3, 4, 5), fill=P['leaf']); d.rectangle((6, 1, 9, 3), fill=P['leafLight']); seedling.save(ART / 'seedling.png')
    basket = Image.open(ROOT / 'public/assets/kenmi/base/outdoor-decoration/picnic-basket.png').convert('RGBA').crop((0, 0, 16, 16))
    d = ImageDraw.Draw(basket)
    for x, y in [(5, 5), (9, 5), (7, 7)]: d.rectangle((x, y, x + 2, y + 1), fill=P['dateSkin']); d.point((x, y), fill=P['dateInk'])
    basket.save(ART / 'date-basket.png')
    sand = Image.new('RGBA', (16, 16), P['sand']); d = ImageDraw.Draw(sand)
    for x, y in [(3, 4), (11, 2), (6, 11), (13, 9)]: d.line((x, y, x + 1, y), fill=P['sandDetail'])
    sand.save(ART / 'sand.png')
    for quantity in range(1, 11):
        icon = Image.new('RGBA', (48, 32)); d = ImageDraw.Draw(icon)
        for index in range(quantity):
            x, y = 3 + (index % 5) * 9, 4 + (index // 5) * 13
            d.ellipse((x, y, x + 5, y + 8), fill=P['dateInk']); d.ellipse((x + 1, y + 1, x + 4, y + 7), fill=P['dateSkin']); d.point((x + 2, y + 2), fill=P['ringLight'])
        icon.save(ART / f'quantity-{quantity}.png')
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
    fence_sheet = Image.open(ROOT / 'public/assets/kenmi/base/outdoor-decoration/fences.png').convert('RGBA')
    def draw_native_fence(ground, item):
        tile = fence_sheet.crop((32, 0, 48, 16)) if item['kind'] == 'fence-horizontal' else fence_sheet.crop((0, 16, 16, 32))
        for dy in range(item.get('h', 1)):
            for dx in range(item.get('w', 1)):
                ground.alpha_composite(tile, ((item['x'] + dx) * 16, (item['y'] + dy) * 16))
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
            for item in definition['interactions']:
                if item['kind'].startswith('fence-'): draw_native_fence(ground, item)
        else:
            for y, row in enumerate(definition['ground']):
                for x, cell in enumerate(row):
                    if cell == 'p':
                        pave = Image.open(ROOT / 'docs/mockups/assets/tile-pave.png').convert('RGBA')
                        ground.alpha_composite(pave.crop(((x % 2)*16, (y % 2)*16, (x % 2+1)*16, (y % 2+1)*16)), (x*16,y*16))
                    if cell in 'B=': draw.rectangle((x * 16, y * 16, x * 16 + 15, y * 16 + 15), fill=P['boundaryGround' if cell == 'B' else 'path'])
                    if cell == '=':
                        rows = definition['ground']
                        if y > 0 and rows[y - 1][x] != '=': draw.line((x * 16, y * 16, x * 16 + 15, y * 16), fill=P['pathEdge'])
                        if y + 1 < definition['height'] and rows[y + 1][x] != '=': draw.line((x * 16, y * 16 + 15, x * 16 + 15, y * 16 + 15), fill=P['pathEdge'])
                        if x > 0 and row[x - 1] != '=': draw.line((x * 16, y * 16, x * 16, y * 16 + 15), fill=P['pathEdge'])
                        if x + 1 < definition['width'] and row[x + 1] != '=': draw.line((x * 16 + 15, y * 16, x * 16 + 15, y * 16 + 15), fill=P['pathEdge'])
            pond = image('pond9')
            for item in definition['interactions']:
                if item['kind'] == 'ledge':
                    X, Y, W = item['x'] * 16, item['y'] * 16, item['w'] * 16
                    draw.rectangle((X, Y, X + W - 1, Y + 3), fill=P['ledgeTop'])
                    draw.rectangle((X, Y + 4, X + W - 1, Y + 5), fill=P['ledgeSide'])
                    continue
                if item['kind'].startswith('fence-'):
                    draw_native_fence(ground, item)
                    continue
                X, Y, W, H = item['x'] * 16, item['y'] * 16, item.get('w', 1) * 16, item.get('h', 1) * 16
                if item['kind'] == 'channel':
                    draw.rectangle((X, Y, X + W - 1, Y + H - 1), fill=P['channelStone'])
                    draw.rectangle((X + 2, Y + 2, X + W - 3, Y + H - 3), fill=P['waterDeep'])
                    if W > H:
                        draw.line((X, Y + 1, X + W - 1, Y + 1), fill=P['channelEdge'])
                        draw.rectangle((X + 2, Y + 3, X + W - 3, Y + H - 4), fill=P['water'])
                        for dx in range(4, W - 10, 22):
                            draw.line((X + dx, Y + 5, X + dx + 5, Y + 5), fill=P['waterLight'])
                            draw.line((X + dx + 9, Y + 9, X + dx + 13, Y + 9), fill=P['waterLight'])
                    else:
                        draw.line((X + 1, Y, X + 1, Y + H - 1), fill=P['channelEdge'])
                        draw.rectangle((X + 3, Y + 2, X + W - 4, Y + H - 3), fill=P['water'])
                        for dy in range(4, H - 12, 18): draw.line((X + 5, Y + dy, X + 5, Y + dy + 4), fill=P['waterLight'])
                    continue
                if item['kind'] == 'bridge':
                    draw.rectangle((X, Y, X + W - 1, Y + H - 1), fill=P['woodInk'])
                    draw.rectangle((X + 2, Y + 1, X + W - 3, Y + H - 2), fill=P['woodSide'])
                    for dy in range(2, H - 1, 4): draw.line((X + 2, Y + dy, X + W - 3, Y + dy), fill=P['woodGrain'])
                    continue
                if item['kind'] == 'garden':
                    draw.rectangle((X, Y, X + W - 1, Y + H - 1), fill=P['soil'])
                    for dy in range(6, H - 3, 12):
                        draw.line((X + 3, Y + dy + 4, X + W - 4, Y + dy + 4), fill=P['furrow'])
                        for dx in range(6, W - 3, 12):
                            draw.rectangle((X + dx, Y + dy, X + dx + 3, Y + dy + 3), fill=P['leaf'])
                            draw.point((X + dx + 1, Y + dy), fill=P['leafLight'])
                    continue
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
        if definition['floor'] == 'cave': ground = spring_assets.cave_ground(definition, P)
        ground.save(ART / f'ground-{map_id}.png')
    # Repaired branches use a second shared ground state, not a blue collision box.
    for map_id, branch in [('backlanes', 'channel'), ('grovechannel', 'feed-south'), ('datefarm', 'seedling-feed'), ('reedbanks', 'reed-feed')]:
        ground = Image.open(ART / f'ground-{map_id}.png').convert('RGBA')
        if map_id == 'grovechannel':
            draw = ImageDraw.Draw(ground); draw.rectangle((35 * 16 + 3, 19 * 16, 36 * 16 - 4, 21 * 16 + 3), fill=P['water'])
        ground.save(ART / f'ground-{map_id}-wet.png')
        ground = Image.open(ART / f'ground-{map_id}.png').convert('RGBA')
        draw = ImageDraw.Draw(ground)
        item = next(item for item in DATA['maps'][map_id]['interactions'] if item['id'] == branch)
        X, Y, W, H = item['x'] * 16, item['y'] * 16, item.get('w', 1) * 16, item.get('h', 1) * 16
        draw.rectangle((X + 2, Y + 2, X + W - 3, Y + H - 3), fill=P['furrow'])
        if map_id == 'reedbanks':
            for target in ['reed-bed-feed', 'reed-route-bed']:
                item = next(i for i in DATA['maps'][map_id]['interactions'] if i['id'] == target)
                X, Y, W, H = item['x'] * 16, item['y'] * 16, item.get('w', 1) * 16, item.get('h', 1) * 16
                draw.rectangle((X + 2, Y + 2, X + W - 3, Y + H - 3), fill=P['furrow'] if target.endswith('feed') else P['soil'])
                if target == 'reed-route-bed':
                    for y in range(Y + 8, Y + H - 3, 12): draw.line((X + 3, y, X + W - 4, y), fill=P['furrow'])
        ground.save(ART / f'ground-{map_id}.png')
    camp_assets.build_ground({**DATA, 'maps': {id:m for id,m in DATA['maps'].items() if m['districtId'] in ('bedouin_camp:welcome','bedouin_camp:herds','bedouin_camp:weavers','bedouin_camp:stories')}}, ART)
    weavers_assets.finish_ground({**DATA, 'maps': {id:m for id,m in DATA['maps'].items() if m['districtId']=='bedouin_camp:weavers'}}, ART)
    herds_assets.finish_ground({**DATA, 'maps': {id:m for id,m in DATA['maps'].items() if m['districtId']=='bedouin_camp:herds'}}, ART)
    stories_assets.finish_ground({**DATA, 'maps': {id:m for id,m in DATA['maps'].items() if m['districtId']=='bedouin_camp:stories'}}, ART)
    stars_assets.build_ground({**DATA, 'maps': {id:m for id,m in DATA['maps'].items() if m['districtId']=='bedouin_camp:stars'}}, ART)
    departure_assets.build_ground({**DATA, 'maps': {id:m for id,m in DATA['maps'].items() if m['districtId']=='bedouin_camp:departure'}}, ART)
    arrival_assets.build_ground({**DATA, 'maps': {id:m for id,m in DATA['maps'].items() if m['districtId']=='mountain_village:ridge_arrival'}}, ART)
    healer_assets.build_ground({**DATA, 'maps': {id:m for id,m in DATA['maps'].items() if m['districtId']=='mountain_village:healers_court'}}, ART)
    weather_assets.build_ground({**DATA, 'maps': {id:m for id,m in DATA['maps'].items() if m['districtId']=='mountain_village:weather'}}, ART)
    shelter_assets.build_ground({**DATA, 'maps': {id:m for id,m in DATA['maps'].items() if m['districtId']=='mountain_village:shelter'}}, ART)
    hearth_assets.build_ground({**DATA, 'maps': {id:m for id,m in DATA['maps'].items() if m['districtId']=='mountain_village:hearth_lane'}}, ART)
    mountainScholar_assets.build_ground(DATA, ART)
    coastalArrival_assets.build_ground(DATA, ART)
    coastalBoatyard_assets.build_ground(DATA, ART)
    print(f"Built {len(DATA['maps'])} native ground layers, four water states, held jug and {len(DATA['peopleRows'])} cast rows.")

if __name__ == '__main__': generate()
