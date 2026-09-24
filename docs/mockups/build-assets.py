# Cuts single frames out of the game's own sprite sheets for the HTML mockups.
# Run from anywhere: python3 docs/mockups/build-assets.py
import os
from PIL import Image

HERE = os.path.dirname(os.path.abspath(__file__))
PUB = os.path.normpath(os.path.join(HERE, '..', '..', 'public', 'assets'))
K = os.path.join(PUB, 'kenmi')
OUT = os.path.join(HERE, 'assets')
os.makedirs(OUT, exist_ok=True)

CROPS = {
    'palm': ('desert/props/palm-tree-1.png', (48, 0, 96, 64)),
    'palm-small': ('desert/props/palm-tree-2.png', (32, 0, 64, 48)),
    'acacia': ('desert/props/acacia-tree.png', (80, 0, 160, 64)),
    'house-big': ('desert/houses/desert-house-4.1.png', None),
    'house-tall': ('desert/houses/desert-house-2.1.png', None),
    'house-blue': ('desert/houses/desert-house-1.4.png', None),
    'house-arch': ('desert/houses/desert-house-3.1.png', None),
    'pergola': ('desert/houses/pergola.png', None),
    'rug-red': ('desert/props/desert-rugs.png', (0, 0, 48, 32)),
    'rug-blue': ('desert/props/desert-rugs.png', (0, 32, 48, 64)),
    'rug-green': ('desert/props/desert-rugs.png', (0, 64, 48, 96)),
    'sack': ('desert/props/desert-pots-sacks.png', (16, 0, 32, 16)),
    'pot': ('desert/props/desert-pots-sacks.png', (32, 0, 48, 16)),
    'jar': ('desert/props/desert-pots-sacks.png', (0, 0, 16, 16)),
    'gold-pot': ('desert/props/golden-pots.png', (16, 0, 32, 16)),
    'campfire-strip': ('desert/props/desert-campfire.png', None),
    'obelisk': ('desert/temple/desert-obelisk-1.png', None),
    'temple': ('desert/temple/desert-temple.png', None),
    'camel': ('desert/animals/camel/camel-1.png', (0, 0, 48, 32)),
    'camel-rest': ('desert/animals/camel/camel-1.png', (0, 224, 48, 256)),
    'pond9': ('desert/tiles/desert-water-tiles-1.png', (48, 0, 96, 48)),
    'grass9': ('desert/tiles/desert-grass.png', (0, 0, 48, 48)),
    'well': ('base/outdoor-decoration/well.png', None),
    'fountain': ('base/outdoor-decoration/fountain.png', (0, 40, 32, 80)),
    'boat': ('base/outdoor-decoration/boat.png', None),
    'chest': ('dungeons/objects/chest-anim.png', (0, 0, 32, 32)),
    'chest-open': ('dungeons/objects/chest-anim.png', (224, 0, 256, 32)),
    'rock': ('desert/props/desert-rocks.png', (32, 0, 48, 16)),
    'rock-big': ('desert/props/desert-rocks.png', (80, 16, 112, 32)),
    'tuft': ('desert/props/desert-grass-props.png', (0, 0, 16, 16)),
    'tuft2': ('desert/props/desert-grass-props.png', (16, 0, 32, 16)),
    'oak': ('base/trees/big-oak-tree.png', (64, 0, 128, 80)),
    'spruce': ('base/trees/medium-spruce-tree.png', (32, 0, 64, 48)),
    'scarecrow': ('base/outdoor-decoration/scarecrows.png', (0, 0, 32, 32)),
    'windmill': ('base/buildings/buildings/unique-buildings/windmill/windmill.png', (0, 0, 80, 112)),
    'fisher-house': ('base/buildings/buildings/unique-buildings/fisherman-house/fisherman-house-base-blue.png', None),
    'stall-blue': ('base/buildings/buildings/unique-buildings/stalls/market-stalls.png', (96, 0, 144, 48)),
    'stall-red': ('base/buildings/buildings/unique-buildings/stalls/market-stalls.png', (0, 0, 48, 48)),
    'stall-orange': ('base/buildings/buildings/unique-buildings/stalls/market-stalls.png', (144, 0, 192, 48)),
    'stall-green': ('base/buildings/buildings/unique-buildings/stalls/market-stalls.png', (48, 0, 96, 48)),
    'house-lime': ('base/buildings/buildings/houses/limestone/house-2-limestone-base-blue.png', None),
    'house-stone': ('base/buildings/buildings/houses/stone/house-3-stone-base-black.png', None),
    'tent': ('base/buildings/buildings/tent/tent-big.png', None),
    'wheat': ('base/crops/crops.png', (80, 0, 96, 32)),
    'corn': ('base/crops/crops.png', (80, 128, 96, 160)),
    'carrot': ('base/crops/crops.png', (64, 64, 80, 96)),
    'sheep': ('base/animals/sheep/sheep-01.png', (0, 0, 32, 32)),
    'flower': ('base/outdoor-decoration/flowers.png', (0, 0, 16, 16)),
    'flower2': ('base/outdoor-decoration/flowers.png', (32, 16, 48, 32)),
    'tile-grass': ('base/tiles/grass/grass-1-middle.png', None),
    'tile-path': ('base/tiles/grass/path-middle.png', None),
    'tile-pave': ('base/tiles/pavement-tiles.png', (0, 0, 32, 32)),
    'tile-deck': ('base/tiles/wooden-deck-tiles.png', (16, 16, 32, 32)),
}

NPCS = ['guide-amira', 'merchant-fatima', 'elder-tariq', 'librarian-ibrahim', 'trader-hassan',
        'vizier-abbas', 'wanderer-ali', 'farmer-omar', 'healer-khadija', 'captain-rashid',
        'poet-rumi', 'scribe-amina', 'imam-muhammad']


def bbox_crop(im):
    return im.crop(im.getbbox())


for name, (rel, box) in CROPS.items():
    im = Image.open(os.path.join(K, rel)).convert('RGBA')
    (im.crop(box) if box else im).save(os.path.join(OUT, name + '.png'))

for n in NPCS:
    im = Image.open(os.path.join(PUB, 'sprites', 'npcs', 'faceless', n + '.png')).convert('RGBA')
    bbox_crop(im.crop((0, 0, 128, 128))).save(os.path.join(OUT, 'npc-' + n + '.png'))

body = Image.open(os.path.join(PUB, 'sprites', 'player', 'bodies', 'desert-thobe.png')).convert('RGBA').crop((0, 0, 128, 128))
head = Image.open(os.path.join(PUB, 'sprites', 'player', 'heads', 'kufi.png')).convert('RGBA').crop((0, 0, 128, 128))
body.alpha_composite(head)
bbox_crop(body).save(os.path.join(OUT, 'player.png'))

bodyb = Image.open(os.path.join(PUB, 'sprites', 'player', 'bodies', 'desert-thobe.png')).convert('RGBA').crop((0, 384, 128, 512))
headb = Image.open(os.path.join(PUB, 'sprites', 'player', 'heads', 'kufi.png')).convert('RGBA').crop((0, 384, 128, 512))
bodyb.alpha_composite(headb)
bbox_crop(bodyb).save(os.path.join(OUT, 'player-back.png'))

import shutil
shutil.copy(os.path.join(PUB, 'backgrounds', 'pixel-fishes.gif'), os.path.join(OUT, 'pixel-fishes.gif'))
shutil.copy(os.path.join(PUB, 'fonts', 'PixeloidSans.ttf'), os.path.join(OUT, 'PixeloidSans.ttf'))

print('wrote', len(os.listdir(OUT)), 'files to', OUT)
