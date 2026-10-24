"""Add the cast of the rebuilt Coastal Port and Royal Palace to the people atlas.

Each person is our own faceless 16x24 character from docs/stills/sprites.py (style G), drawn in the
four directions with the same four walking frames the opening builder uses, then appended as new rows
at the end of public/assets/opening/people.png with their names at the end of peopleRows in
public/assets/opening/placements.json. Everyone else's rows are left exactly as they are; ours are
drawn again each run, so this can be run again safely. Every person differs: head covering, clothes, skin and colours.
Run: python3 scripts/revamp/art/append_cast.py
"""
import json
import sys
from pathlib import Path
from PIL import Image

ROOT = Path(__file__).resolve().parents[3]
sys.path.insert(0, str(ROOT / 'docs/stills'))
import sprites  # noqa: E402

ATLAS = ROOT / 'public/assets/opening/people.png'
PLACEMENTS = ROOT / 'public/assets/opening/placements.json'

# Cloth colours (main, shade) and head colours (main, shade), mixed so no two people match.
CLOTH = [((70, 112, 150), (46, 78, 108)), ((214, 200, 170), (170, 154, 124)), ((122, 82, 120), (86, 56, 86)),
         ((88, 128, 92), (60, 92, 64)), ((176, 96, 70), (128, 66, 48)), ((232, 226, 214), (188, 180, 164)),
         ((60, 70, 96), (40, 46, 66)), ((150, 136, 98), (108, 96, 66)), ((96, 150, 160), (64, 108, 118)),
         ((168, 70, 80), (120, 46, 56)), ((120, 110, 140), (84, 76, 102)), ((196, 160, 96), (150, 118, 64))]
HEAD = [((236, 228, 210), (190, 180, 160)), ((58, 64, 120), (40, 44, 88)), ((150, 60, 54), (106, 40, 36)),
        ((84, 120, 110), (58, 86, 78)), ((200, 176, 120), (150, 128, 82)), ((110, 70, 100), (76, 46, 70)),
        ((44, 32, 26), (30, 22, 18)), ((190, 196, 204), (146, 152, 162)), ((176, 120, 60), (128, 84, 40)),
        ((70, 96, 140), (48, 66, 100))]
SKINS = ['light', 'medium', 'tan', 'deep', 'dark']
WOMEN_HEADS = [('hijab', ['pin']), ('khimar', ['khimar']), ('shayla', ['tail']), ('wrap', ['pin', 'belt']), ('sport', []), ('hijab', ['pattern', 'pin'])]
MEN_HEADS = [('kufi', ['front']), ('ghutra', ['front', 'belt']), ('shemagh', ['front']), ('turban', ['belt']), ('imamah', ['imamah_tail']), ('hair', ['belt'])]
WOMEN_BODIES = ['abaya', 'dress', 'tunic']
MEN_BODIES = ['thobe', 'jubba', 'bisht', 'tunic']

# (row name, shown name, 'f' or 'm', child?) in the order they first appear.
PEOPLE = [
    # the Coastal Port
    ('coastamin', 'Amin', 'm', False), ('coastadil', 'Adil', 'm', False), ('coastbasma', 'Basma', 'f', False),
    ('coastsalwa', 'Salwa', 'f', False), ('coastfadil', 'Fadil', 'm', False), ('coasthuda', 'Huda', 'f', False),
    ('coastjamil', 'Jamil', 'm', False), ('coastrima', 'Rima', 'f', True),
    ('coastmarwan', 'Marwan', 'm', False), ('coastruqayya', 'Ruqayya', 'f', False), ('coastbilal', 'Bilal', 'm', False),
    ('coastdana', 'Dana', 'f', False), ('coastyasir', 'Yasir', 'm', False), ('coastnasir', 'Nasir', 'm', False),
    ('coastbashir', 'Bashir', 'm', False), ('coastsamir', 'Samir', 'm', False), ('coastluay', 'Luay', 'm', False),
    ('coasthind', 'Hind', 'f', False), ('coastnawal', 'Nawal', 'f', False), ('coastghada', 'Ghada', 'f', False),
    ('coastqasim', 'Qasim', 'm', False), ('coastmays', 'Mays', 'f', False), ('coastrafiq', 'Rafiq', 'm', False),
    ('coastnadia', 'Nadia', 'f', False), ('coastusama', 'Usama', 'm', False), ('coastlayla', 'Layla', 'f', False),
    ('coasthani', 'Hani', 'm', False), ('coastalya', 'Alya', 'f', False), ('coasttaha', 'Taha', 'm', False),
    ('coastsuhaila', 'Suhaila', 'f', False), ('coastnisrin', 'Nisrin', 'f', False), ('coastmazen', 'Mazen', 'm', False),
    ('coastsafiya', 'Safiya', 'f', False), ('coastzaki', 'Zaki', 'm', False), ('coastamira', 'Amira', 'f', False),
    ('coastbassam', 'Bassam', 'm', False), ('coastmaryam', 'Maryam', 'f', False), ('coastyunus', 'Yunus', 'm', True), ('coastlubaba', 'Lubaba', 'f', False),
    # the Royal Palace
    ('palaceshakir', 'Shakir', 'm', False),
    ('palacemundhir', 'Mundhir', 'm', False),
    ('palacelina', 'Lina', 'f', False),
    ('palaceruwayda', 'Ruwayda', 'f', False),
    ('palacesaleh', 'Saleh', 'm', False),
    ('palacehiba', 'Hiba', 'f', False),
    ('palacefaris', 'Faris', 'm', False),
    ('palacenuri', 'Nuri', 'm', False),
    ('palacemaha', 'Maha', 'f', False),
    ('palaceraif', 'Raif', 'm', False),
    ('palacejumana', 'Jumana', 'f', False),
    ('palacetalal', 'Talal', 'm', False),
    ('palacemarwa', 'Marwa', 'f', False),
    ('palacewafiq', 'Wafiq', 'm', False),
    ('palacebadia', 'Badia', 'f', False),
    ('palacehusayn', 'Husayn', 'm', False),
    ('palacerasha', 'Rasha', 'f', False),
    ('palaceanas', 'Anas', 'm', False),
    ('palacethurayya', 'Thurayya', 'f', False),
    ('palacerawan', 'Rawan', 'f', False),
    ('palacekinda', 'Kinda', 'f', False),
    ('palacemuadh', 'Muadh', 'm', False),
    ('palacenaima', 'Naima', 'f', False),
    ('palacehazim', 'Hazim', 'm', False),
    ('palacenashwa', 'Nashwa', 'f', False),
    ('palacezuhair', 'Zuhair', 'm', False),
    ('palacewajdi', 'Wajdi', 'm', False),
    ('palaceyasmin', 'Yasmin', 'f', False),
    ('palacenizar', 'Nizar', 'm', False),
    ('palacesadiqa', 'Sadiqa', 'f', False),
    ('palaceafaf', 'Afaf', 'f', False),
    ('palaceabeer', 'Abeer', 'f', False),
    ('palacelama', 'Lama', 'f', False),
    ('palaceghaydaa', 'Ghaydaa', 'f', False),
    ('palacerafid', 'Rafid', 'm', False),
    ('palacezakiyya', 'Zakiyya', 'f', False),
    ('palaceghassan', 'Ghassan', 'm', False),
    ('palaceafnan', 'Afnan', 'f', False),
    ('palacehilal', 'Hilal', 'm', False),
    ('palacehamid', 'Hamid', 'm', False),
    ('palacesumayya', 'Sumayya', 'f', False),
    ('palacerashida', 'Rashida', 'f', False),
    ('palacesakina', 'Sakina', 'f', False),
]


def design(i, sex, child, attempt=0):
    """A deterministic but well-mixed choice of head, clothes, skin and colours for person i."""
    import random
    rnd = random.Random(i * 7919 + attempt * 104729 + 13)
    heads = WOMEN_HEADS if sex == 'f' else MEN_HEADS
    bodies = WOMEN_BODIES if sex == 'f' else MEN_BODIES
    head, extras = rnd.choice(heads)
    g, G = rnd.choice(CLOTH)
    h, H = HEAD[6] if head == 'hair' else rnd.choice(HEAD)
    return {'name': '', 'head': head, 'body': rnd.choice(bodies), 'skin': rnd.choice(SKINS),
            'h': h, 'H': H, 'g': g, 'G': G, 'extras': list(extras), 'child': child}


def frames(key):
    """The 16 cells of one row: down, left, right, up, four walking frames each (as in build-opening-assets.py)."""
    row = Image.new('RGBA', (256, 24))
    for di, direction in enumerate(('down', 'left', 'right', 'up')):
        base = sprites.cast_sprite(key, 'side' if direction in ('left', 'right') else direction)
        if direction == 'left':
            base = sprites.flip(base)
        for frame in range(4):
            pose = base.copy()
            if frame in (1, 3):
                top, hem = base.crop((0, 0, 16, 17)), base.crop((0, 17, 16, 24))
                pose = Image.new('RGBA', (16, 24)); pose.alpha_composite(top)
                pose.alpha_composite(hem, ((1 if frame == 1 else -1) if direction in ('left', 'right') else 0, 17))
                px = pose.load()
                for x in (range(3, 8) if frame == 1 else range(8, 13)):
                    if px[x, 22][3] and px[x, 22] != sprites.INK:
                        px[x, 22] = sprites.INK
            row.alpha_composite(pose, ((di * 4 + frame) * 16, 0))
    return row


def main():
    data = json.loads(PLACEMENTS.read_text())
    rows = data['peopleRows']
    atlas = Image.open(ATLAS).convert('RGBA')
    assert atlas.height == len(rows) * 24, (atlas.height, len(rows))
    ours = {p[0] for p in PEOPLE}
    base = [r for r in rows if r not in ours]
    assert rows[:len(base)] == base, 'our rows must come after everyone else\'s'
    # Everyone else's people stay byte for byte; ours are drawn again, so the list can grow and change.
    out = Image.new('RGBA', (atlas.width, (len(base) + len(PEOPLE)) * 24))
    out.alpha_composite(atlas.crop((0, 0, atlas.width, len(base) * 24)))
    seen = set()
    for k, (key, name, sex, child) in enumerate(PEOPLE):
        for attempt in range(50):
            look = design(k, sex, child, attempt)
            sig = tuple(sorted((a, str(b)) for a, b in look.items()))
            if sig not in seen:
                break
        seen.add(sig)
        sprites.G_CAST[key] = dict(look, name=name)
        out.alpha_composite(frames(key), (0, (len(base) + k) * 24))
    data['peopleRows'] = base + [p[0] for p in PEOPLE]
    out.save(ATLAS)
    PLACEMENTS.write_text(json.dumps(data, ensure_ascii=False, indent=2) + '\n')
    print(f'drew {len(PEOPLE)} people after {len(base)} existing rows')


if __name__ == '__main__':
    main()
