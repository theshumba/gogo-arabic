"""The Script School rooms: the classroom, Najwa's letter workshop and Yusra's vowel room.
Run: python3 scripts/revamp/places/script_rooms.py
"""
import sys
from pathlib import Path
from PIL import Image, ImageDraw

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[2]
sys.path.insert(0, str(HERE))
sys.path.insert(0, str(HERE.parent))
sys.path.insert(0, str(ROOT / 'scripts/revamp/art'))
from placekit import Place, SQ        # noqa: E402
import interior_kit as K               # noqa: E402
import library_kit as B                # noqa: E402
import scholars_kit as Q               # noqa: E402
from downstairs import put, glow       # noqa: E402
from souk_rooms import room, kit       # noqa: E402
from scholars_rooms import board       # noqa: E402

BASE = 57


def notebook(color=(52, 98, 150)):
    im = Image.new('RGBA', (9, 7), (0, 0, 0, 0))
    ImageDraw.Draw(im).rectangle([0, 0, 8, 6], fill=(44, 24, 21))
    ImageDraw.Draw(im).rectangle([1, 1, 7, 5], fill=color)
    return im


def classroom():
    p = room('script-class', 'The script class', 'صَفُّ الْخَطِّ', 10, 8, 5, 'script-court', (9, 9), shell='kitchen')
    put(p, 'slate board', 'board', board(), 56, 18)
    put(p, 'shelf', 'shelf', K.wall_shelf(), 8, 26)
    for y in (70, 94):
        for x in (24, 104):
            tx, ty, timg, _ = put(p, 'desk', 'table', K.low_table(), x, y, solid=[(x // 16 + i, y // 16) for i in range(3)])
            p.obj('notebook', 'paper', notebook(), tx + 14, ty + 1, solid=None, depth=ty + timg.height + 1)
    p.look('slate board', [(3, 3), (4, 3), (5, 3), (6, 3)], word='lawha', text="Today's lesson in chalk, every line straight.")
    p.look('desk', [(1, 4), (2, 4), (3, 4), (6, 4), (7, 4), (8, 4)], word='daftar', text="A pupil's notebook, open at today's page.")
    p.look('lesson', [(1, 5), (2, 5), (3, 5), (6, 5), (7, 5), (8, 5)], word='dars', text='The lesson: twenty letters, and how each one joins.')
    p.person('pupil-in', 'salimlearner', 2, 6, 'up', 'Hamid', talk=['Long letters, short letters. I like the long ones best.'])
    return p


def letter_workshop():
    p = room('letter-workshop', "Najwa's letter workshop", 'وَرْشَةُ الْحُرُوفِ', 10, 8, 5, 'script-court', (24, 9))
    put(p, 'goods shelf', 'shelf', K.goods_shelf(), 3, 44)
    put(p, 'goods shelf', 'shelf', K.goods_shelf(), 112, 44)
    tx, ty, timg, _ = put(p, 'writing table', 'table', K.low_table(), 48, 96, solid=[(3, 5), (4, 5), (5, 5)])
    p.obj('notes', 'paper', B.goods('letters')[0], tx + 6, ty - 2, solid=None, depth=ty + timg.height + 1)
    p.obj('notebook', 'paper', notebook((150, 54, 46)), tx + 26, ty + 1, solid=None, depth=ty + timg.height + 1)
    lines = Image.new('RGBA', (20, 12), (244, 236, 214, 255)); d = ImageDraw.Draw(lines)
    for y in (3, 6, 9):
        d.line([(2, y), (17 if y != 6 else 9, y)], fill=(60, 40, 40))
    p.obj('long and short lines', 'paper', lines, 120, 30, solid=None, flat=True)
    p.look('long and short lines', [(7, 3), (8, 3)], word='tawil', text='A long line of writing, and under it a short one.')
    p.look('short line', [(6, 3)], word='qasir', text='The short line: just three letters.')
    p.look('writing table', [(3, 5), (4, 5), (5, 5)], word='satr', text='Notes being written, line by line.')
    p.person('najwa-in', 'najwawriter', 6, 4, 'down', 'Najwa', note='at her writing table')
    return p


def vowel_room():
    p = room('vowel-room', "Yusra's vowel room", 'غُرْفَةُ الْحَرَكَاتِ', 9, 8, 2, 'script-court', (29, 9), shell='kitchen')
    put(p, 'board', 'board', board(), 40, 18)
    tx, ty, timg, _ = put(p, 'vowel desk', 'table', K.low_table(), 64, 96, solid=[(4, 5), (5, 5), (6, 5)])
    p.obj('shapes', 'paper', Q.reading_stand()[0], tx + 13, ty - 8, solid=None, depth=ty + timg.height + 1)
    p.look('board', [(2, 3), (3, 3), (4, 3), (5, 3)], word='nuqta', text='Dots above and below the letters. One dot can change a whole word.')
    p.look('vowel desk', [(4, 5), (5, 5), (6, 5)], word='shakl', text='Cards showing the shape of every letter at the start, middle and end of a word.')
    p.person('yusra-in', 'yusravowels', 7, 4, 'down', 'Yusra', note='at her vowel desk')
    return p


if __name__ == '__main__':
    for b in (classroom, letter_workshop, vowel_room):
        b().export()
        print('built', b.__name__)
