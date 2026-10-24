"""Bag icons for the rebuilt game's Bag screen (src/revamp/shell/panels/bag.jsx).

Each icon is hand-drawn as a 16x16 grid (one letter per pixel, one shared palette), lit from the top
left with a dark ink outline, and written at native size to public/assets/revamp/ui/items/<name>.png.
The screen shows them at a whole-number scale only. These are inventory icons: never reuse one as a
carried prop in the world.

Run: python3 scripts/revamp/art/bag_icons.py   (add --sheet to also write /tmp/gogo-bag-icons.png at 8x)
"""
import sys
from pathlib import Path
from PIL import Image

ROOT = Path(__file__).resolve().parents[3]
OUT = ROOT / 'public/assets/revamp/ui/items'

PALETTE = {
    '.': (0, 0, 0, 0),
    'k': (44, 24, 21, 255),        # ink outline
    'z': (40, 20, 16, 70),         # soft ground shadow
    # bread crust
    'a': (142, 78, 36, 255), 'b': (192, 118, 54, 255), 'c': (224, 164, 88, 255), 'd': (246, 208, 140, 255),
    # wood
    'w': (112, 68, 40, 255), 'W': (156, 100, 58, 255), 'v': (198, 142, 88, 255), 'V': (226, 180, 122, 255),
    # paper
    'p': (252, 242, 218, 255), 'q': (228, 212, 172, 255), 'r': (176, 150, 112, 255), 'l': (120, 96, 74, 255),
    # red
    'R': (168, 54, 42, 255), 'S': (212, 90, 62, 255), 'T': (236, 140, 108, 255),
    # blue
    'B': (44, 86, 140, 255), 'C': (84, 138, 192, 255), 'D': (156, 200, 232, 255),
    # green
    'G': (62, 110, 52, 255), 'H': (104, 154, 66, 255), 'I': (160, 196, 92, 255),
    # gold
    'X': (140, 98, 36, 255), 'Y': (208, 162, 62, 255), 'Z': (244, 212, 118, 255),
    # silver
    's': (128, 128, 140, 255), 't': (186, 190, 200, 255), 'u': (236, 238, 244, 255),
    # orange (carrots)
    'O': (204, 102, 34, 255), 'P': (240, 150, 60, 255),
    # dark wool
    'm': (62, 52, 58, 255), 'M': (96, 84, 90, 255), 'N': (134, 120, 122, 255),
    # flour and sacking
    'e': (186, 160, 120, 255), 'f': (214, 192, 150, 255), 'g': (240, 228, 200, 255),
    # purple binding
    'x': (92, 58, 112, 255), 'y': (134, 92, 156, 255),
}

ICONS = {
    # Fatima's warm round loaf, scored on top.
    'bread': [
        '................',
        '................',
        '................',
        '.....kkkkkk.....',
        '...kkcddddckk...',
        '..kcddcddcddck..',
        '.kcddddddddddck.',
        '.kcdcddddddcdbk.',
        'kbccdddcdddccbbk',
        'kbbccccccccccbak',
        'kabbbcccccbbbbak',
        '.kaabbbbbbbbaak.',
        '..kkaaaaaaaakk..',
        '....kkkkkkkk....',
        '...zzzzzzzzzz...',
        '................',
    ],
    # Hassan's dark wool bag, his name stitched on the band in red thread.
    'wool-bag': [
        '................',
        '.....kkkkkk.....',
        '....kNk..kNk....',
        '....kNk..kNk....',
        '...kkMkkkkMkk...',
        '..kMMNNNNNNMMk..',
        '.kMNNMMMMMMNNMk.',
        '.kMNMMMMMMMMNmk.',
        '.kMMRSRRSRRMMmk.',
        '.kMMMMMMMMMMMmk.',
        '.kmMMMMMMMMMmmk.',
        '.kmmMMMMMMMmmmk.',
        '..kmmmmmmmmmmk..',
        '...kkkkkkkkkk...',
        '...zzzzzzzzzz...',
        '................',
    ],
    # Jaddah's small silver ring with a blue stone.
    'ring': [
        '................',
        '................',
        '......kkkk......',
        '.....kDDCBk.....',
        '.....kDCCBk.....',
        '......kBBk......',
        '...kkuuttsskk...',
        '..kuuk....kssk..',
        '..kuk......ksk..',
        '..ktk......ksk..',
        '..ktk......ksk..',
        '..ktsk....kssk..',
        '...kktsssssskk..',
        '.....kkkkkkk....',
        '....zzzzzzzz....',
        '................',
    ],
    # Hassan's price card: a red header and three prices, each with a coin.
    'price-card': [
        '................',
        '................',
        '.kkkkkkkkkkkkkk.',
        '.kRRRRRRRRRRRRk.',
        '.kppppppppppppk.',
        '.kpYpprrrrrrppk.',
        '.kppppppppppppk.',
        '.kpYpprrrrpppqk.',
        '.kppppppppppppk.',
        '.kpYpprrrrrppqk.',
        '.kppppppppppqqk.',
        '.kqqqqqqqqqqqqk.',
        '.kkkkkkkkkkkkkk.',
        '..zzzzzzzzzzzzz.',
        '................',
        '................',
    ],
    # Rafiq's loose pages, each with its place marked in red in the corner.
    'pages': [
        '................',
        '.....kkkkkkkk...',
        '.....kqqqqqqk...',
        '...kkkkkkkkkqk..',
        '...kppppppkkqk..',
        '...kprrrrpkpkk..',
        '...kppppppppkk..',
        '...kprrrrrrpk...',
        '...kppppppppk...',
        '...kprrrrrppk...',
        '...kppppppppk...',
        '...kprrrrrrpk...',
        '...kppppppSRk...',
        '...kkkkkkkkkk...',
        '....zzzzzzzzz...',
        '................',
    ],
    # The bound practice book: leather cover, sewn spine.
    'bound-book': [
        '................',
        '................',
        '....kkkkkkkkkk..',
        '...kWvvvvvvvvk..',
        '..kWWvVVVVVVvk..',
        '..kWkvvvvvvvvk..',
        '..kWkvvYYYYvvk..',
        '..kWkvvvvvvvvk..',
        '..kWkvvvvvvvvk..',
        '..kWkvvvvvvvWk..',
        '..kWkWWWWWWWWk..',
        '..kWkppppppppk..',
        '..kwkkkkkkkkkk..',
        '...kkk..........',
        '...zzzzzzzzzzz..',
        '................',
    ],
    # The dictionary: a thick blue volume with gold bands.
    'dictionary': [
        '................',
        '................',
        '...kkkkkkkkkk...',
        '..kCDDDDDDDCk...',
        '..kCYYYYYYYCkk..',
        '..kCCCCCCCCCkpk.',
        '..kCCCCCCCCCkpk.',
        '..kCCCYYYCCCkpk.',
        '..kCCCCCCCCCkpk.',
        '..kCCCCCCCCCkpk.',
        '..kBYYYYYYYBkpk.',
        '..kBBBBBBBBBkqk.',
        '...kkkkkkkkkkk..',
        '................',
        '...zzzzzzzzzzz..',
        '................',
    ],
    # The story book: a red cover with a gold star.
    'story-book': [
        '................',
        '................',
        '....kkkkkkkkk...',
        '...kSTTTTTTSk...',
        '...kSSSSSSSSkk..',
        '...kSkkkkkkSkpk.',
        '...kSkZZZYkSkpk.',
        '...kSkkkkkkSkpk.',
        '...kSSSSSSSSkpk.',
        '...kSSSZYSSSkpk.',
        '...kRRRRRRRRkqk.',
        '....kkkkkkkkkk..',
        '................',
        '................',
        '....zzzzzzzzzz..',
        '................',
    ],
    # The magazine: thin, folded, a green cover with a picture block.
    'magazine': [
        '................',
        '................',
        '................',
        '...kkkkkkkkkkk..',
        '...kIIIIIIIIIk..',
        '...kHHHHHHHHHk..',
        '...kHppppppHHk..',
        '...kHpDDDDpHHk..',
        '...kHpCCCCpHHk..',
        '...kHppppppHHk..',
        '...kHHrrrrrHHk..',
        '...kGGGGGGGGGk..',
        '...kkkkkkkkkkk..',
        '....zzzzzzzzzz..',
        '................',
        '................',
    ],
    # Tasnim's practice notes: a little stack of clear written cards.
    'notes': [
        '................',
        '................',
        '......kkkkkkkk..',
        '......kqqqqqqk..',
        '....kkkkkkkkqk..',
        '....kqqqqqqkqk..',
        '..kkkkkkkkkqkk..',
        '..kppppppppkkk..',
        '..kpllllllpk....',
        '..kppppppppk....',
        '..kplllllppk....',
        '..kppppppppk....',
        '..kplllllllk....',
        '..kkkkkkkkkk....',
        '...zzzzzzzzz....',
        '................',
    ],
    # Iman's weight note: one folded slip.
    'note': [
        '................',
        '................',
        '................',
        '....kkkkkkkk....',
        '....kpppppqkk...',
        '....kplllpqqkk..',
        '....kpppppkkkk..',
        '....kpllllpppk..',
        '....kppppppppk..',
        '....kplllllppk..',
        '....kppppppppk..',
        '....kpppYYpppk..',
        '....kkkkkkkkkk..',
        '.....zzzzzzzzz..',
        '................',
        '................',
    ],
    # Two bags of fava beans, tied at the neck, beans spilling green.
    'beans': [
        '................',
        '................',
        '................',
        '...kkkk..kkkk...',
        '..kHIHGk.kIHGk..',
        '.kIHGHGkkHGIHGk.',
        '.kgfffffkgffffk.',
        '.kfeeeeekfeeeek.',
        '.kgffffekgfffek.',
        '.kgffffekgfffek.',
        '.kfffffekffffek.',
        '.kffffeekfffeek.',
        '.keeeeeekeeeeek.',
        '..kkkkkk.kkkkk..',
        '..zzzzzzzzzzzz..',
        '................',
    ],
    # A basket of carrots from Zubayr's bed.
    'carrots': [
        '................',
        '.....H.I.H......',
        '....HIGHIHG.....',
        '...kPkkPkPkk....',
        '..kOPkOPkOPk....',
        '.kkkkkkkkkkkkk..',
        '.kVVVVVVVVVVVk..',
        '.kvWvWvWvWvWvk..',
        '..kVvVvVvVvVk...',
        '..kvWvWvWvWvk...',
        '..kVvVvVvVvVk...',
        '...kwwwwwwwk....',
        '...kkkkkkkkk....',
        '..zzzzzzzzzzz...',
        '................',
        '................',
    ],
    # Flour from the mill: a pale sack with a dusting at its neck.
    'flour': [
        '................',
        '......kkk.......',
        '.....kgfgk......',
        '......kRk.......',
        '.....kgffk......',
        '...kkggfffkk....',
        '..kggggffffek...',
        '.kgggggfffffek..',
        '.kggggfffffeek..',
        '.kgggffffffeek..',
        '.kgggffffffeek..',
        '.kfgffffffeeek..',
        '..kffffeeeeek...',
        '...kkkkkkkkk....',
        '..zzzzzzzzzzz...',
        '................',
    ],
    # Imran's new bread tray, sanded smooth, one good plank.
    'tray': [
        '................',
        '................',
        '................',
        '................',
        '..kkkkkkkkkkkk..',
        '.kVVVVVVVVVVVVk.',
        'kVVwwwwwwwwwwWWk',
        'kVWvvvvvvvvvvWWk',
        'kkWvvvVvvvvvvWkk',
        'kVWvvvvvvvVvvWWk',
        'kVWvvvvvvvvvvWWk',
        'kWWWWWWWWWWWWWwk',
        '.kwwwwwwwwwwwwk.',
        '..kkkkkkkkkkkk..',
        '..zzzzzzzzzzzz..',
        '................',
    ],
    # The last harvest portion: a sheaf of wheat tied with a red band.
    'portion': [
        '................',
        '................',
        '......Z..Z......',
        '.....kYkkYk.....',
        '.....kYXkYk.....',
        '....kkZZYYkk....',
        '..kkZZZYYYYXkk..',
        '.kZZYYYYYYXXXXk.',
        'kSTTTTTTTTTTSSRk',
        'kSTSSSSSSSSSSRRk',
        '.kSSSSSSSSSSRRk.',
        '..kRSSSSSSSRRk..',
        '...kkRRRRRRkk...',
        '.....kkkkkk.....',
        '...zzzzzzzzzz...',
        '................',
    ],
    # Anis's water bag: a round leather flask with a stopper, marked with a drop of water.
    'water-bag': [
        '................',
        '......kkkk......',
        '......kwwk......',
        '.....kkWWkk.....',
        '......kvWk......',
        '....kkvVvWkk....',
        '...kvVVvvvvWk...',
        '..kvVvvvvvvvWk..',
        '..kvVvvvDvvvWk..',
        '..kvvvvDCDvvWk..',
        '..kvvvvCBCvWWk..',
        '..kWvvvvCvvWwk..',
        '...kWvvvvvWwk...',
        '....kkWWWwkk....',
        '......kkkk......',
        '....zzzzzzzz....',
    ],
    # A message: a folded letter sealed with red wax.
    'message': [
        '................',
        '................',
        '................',
        '.kkkkkkkkkkkkkk.',
        '.kpqppppppppqpk.',
        '.kppqppppppqppk.',
        '.kpppqppppqpppk.',
        '.kppppqkkqppppk.',
        '.kpppppkSRkpppk.',
        '.kppppkSRRRkppk.',
        '.kpppkpkRRkpkpk.',
        '.kppkpppkkpppkk.',
        '.kqqqqqqqqqqqqk.',
        '.kkkkkkkkkkkkkk.',
        '..zzzzzzzzzzzzz.',
        '................',
    ],
    # A wooden crate off the ship, banded and nailed.
    'crate': [
        '................',
        '................',
        '..kkkkkkkkkkkk..',
        '..kVVVVVVVVVVk..',
        '..kvWwvvvvwWvk..',
        '..kvwvvvvvvwvk..',
        '..kWWWWWWWWWWk..',
        '..kvvvwvvwvvvk..',
        '..kvvvvwwvvvvk..',
        '..kvvvwvvwvvvk..',
        '..kWWWWWWWWWWk..',
        '..kvwvvvvvvwWk..',
        '..kwwwwwwwwwwk..',
        '..kkkkkkkkkkkk..',
        '..zzzzzzzzzzzzz.',
        '................',
    ],
    # Alya's packet: one document in a paper wrapper, tied with a band and an address sticker.
    'packet': [
        '................',
        '................',
        '................',
        '..kkkkkkkkkkkk..',
        '..kffffRffffek..',
        '..kfggfRgfffek..',
        '..kffffRffffek..',
        '..kRRRRRRRRRRk..',
        '..kffffRfpppek..',
        '..kffffRfplpek..',
        '..kffffRfpppek..',
        '..keeeeReeeeek..',
        '..kkkkkkkkkkkk..',
        '...zzzzzzzzzzz..',
        '................',
        '................',
    ],
    # A written petition: a rolled sheet with a ribbon.
    'petition': [
        '................',
        '.kkkkkkkkkkkkkk.',
        '.kqpppppppppqqk.',
        '.kkrqqqqqqqqrkk.',
        '...kppppppppk...',
        '...kplllllppk...',
        '...kppppppppk...',
        '...kpllllllpk...',
        '...kppppppppk...',
        '...kplllllppk...',
        '...kppppppppk...',
        '.kkkkkkkkkkkkkk.',
        '.kqppppCCpppqqk.',
        '.kkrqqkBBkqqrkk.',
        '......kBBk......',
        '......kBkB......',
    ],
}


def draw(name):
    rows = ICONS[name]
    assert len(rows) == 16, (name, len(rows))
    im = Image.new('RGBA', (16, 16))
    for y, row in enumerate(rows):
        assert len(row) == 16, (name, y, row, len(row))
        for x, ch in enumerate(row):
            im.putpixel((x, y), PALETTE[ch])
    return im


def main():
    OUT.mkdir(parents=True, exist_ok=True)
    images = {name: draw(name) for name in ICONS}
    for name, im in images.items():
        im.save(OUT / f'{name}.png')
    if '--sheet' in sys.argv:
        cols, cell, zoom = 6, 20, 8
        rows = (len(images) + cols - 1) // cols
        sheet = Image.new('RGBA', (cols * cell, rows * cell), (243, 221, 178, 255))
        for i, im in enumerate(images.values()):
            sheet.alpha_composite(im, ((i % cols) * cell + 2, (i // cols) * cell + 2))
        sheet.resize((sheet.width * zoom, sheet.height * zoom), Image.NEAREST).save('/tmp/gogo-bag-icons.png')
    print(f'{len(images)} icons -> {OUT.relative_to(ROOT)}')


if __name__ == '__main__':
    main()
